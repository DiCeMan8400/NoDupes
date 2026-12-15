// Shared test harness for No Dupes: a private local server, players in headless Edge driven over CDP, and the
// server API for setting up state and for seats that have no browser behind them.
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';

export const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
export const wait = ms => new Promise(r => setTimeout(r, ms));

const results = [], procs = [];
export const check = (name, ok, detail = '') => { const l = `${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  -- ' + detail : ''}`; results.push(l); console.log(l); };
export function finish() {
  for (const p of procs) try { p.kill(); } catch {}
  console.log(`\n${results.filter(r => r.startsWith('PASS')).length} passed, ${results.filter(r => r.startsWith('FAIL')).length} failed`);
  process.exit(results.some(r => r.startsWith('FAIL')) ? 1 : 0);
}

// Starts server.js from appDir on its own port and data folder, and returns API helpers bound to it.
export async function server(appDir, dataDir, port) {
  fs.rmSync(dataDir, { recursive: true, force: true });
  const proc = spawn(process.execPath, [path.join(appDir, 'server.js')], { cwd: appDir, env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', DATA_DIR: dataDir, NODUPES_AI: 'off', PFX_PATH: '' }, stdio: 'ignore' });
  procs.push(proc);
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 50; i++) { try { await fetch(base + '/api/health'); break; } catch { await wait(200); } }
  const get = p => fetch(base + p).then(r => r.json());
  const post = (p, body) => fetch(base + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.json());
  const s = {
    base, get, post,
    table: code => get('/api/doc?path=tables/' + code).then(j => j.data),
    update: (code, data) => post('/api/write', { op: 'update', path: 'tables/' + code, data }),
    seated: code => get(`/api/col?path=tables/${code}/members`).then(j => j.docs.map(d => d.id)),
    clues: code => get(`/api/col?path=tables/${code}/clues`).then(j => j.docs.map(d => d.data)),
    // A person with no browser: a name and a seat, nothing else. Tests write their moves through the API.
    seat: async (code, name) => { const id = 'u-' + name.toLowerCase(); await post('/api/users', { id, name }); await post('/api/write', { op: 'set', path: `tables/${code}/members/${id}`, data: { joined: Date.now(), seen: Date.now() } }); return id; },
    unseat: (code, id) => post('/api/write', { op: 'delete', path: `tables/${code}/members/${id}` }),
    clue: async (code, by, text) => { const t = await s.table(code); return post('/api/write', { op: 'set', path: `tables/${code}/clues/${t.game}-${(t.history || []).length}-${by}`, data: { game: t.game, round: (t.history || []).length, by, text } }); },
  };
  return s;
}

// The guesser of the round in play, worked out the way the page does.
export const guesserOf = t => { const order = (t.order || []).filter(Boolean), h = t.history || [];
  return t.phase === 'result' ? h.at(-1)?.by : order[(h.length + (t.skip || 0)) % order.length]; };

// One player in their own headless Edge. `name` gives the id u-<name> through ?as=<name>.
export async function player(name, { base, profile, port, width = 1280, height = 1000 }) {
  fs.rmSync(profile, { recursive: true, force: true });
  const proc = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', `--window-size=${width},${height}`, 'about:blank'], { stdio: 'ignore' });
  procs.push(proc);
  let targets; for (let i = 0; i < 50 && !targets; i++) { await wait(200); targets = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json()).catch(() => null); }
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  let id = 0; const pending = new Map(), errors = [];
  ws.addEventListener('message', ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map(a => a.value ?? a.description).join(' '));
  });
  const send = (method, params = {}) => new Promise(r => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async expr => { const r = (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result; return r.exceptionDetails ? 'EXCEPTION ' + r.exceptionDetails.text : r.result.value; };
  const p = {
    name, id: 'u-' + name.toLowerCase(), errors, send, run,
    waitFor: async (expr, ms = 8000) => { for (let t = 0; t < ms; t += 250) { const v = await run(expr); if (v) return v; await wait(250); } return null; },
    click: async sel => { const ok = await run(`(() => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b || b.disabled) return false; b.click(); return true; })()`); await wait(600); return ok; },
    // A button that asks first: click, check it asked, click again.
    confirm: async sel => { if (!(await p.click(sel))) return false; const asked = await run(`!!document.querySelector(${JSON.stringify(sel)})?.classList.contains('armed')`); await p.click(sel); return asked; },
    has: sel => run(`!!document.querySelector(${JSON.stringify(sel)})`),
    text: sel => run(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`),
    submit: async (form, input, v) => { await run(`(() => { document.getElementById(${JSON.stringify(input)}).value = ${JSON.stringify(v)}; document.getElementById(${JSON.stringify(form)}).requestSubmit(); })()`); await wait(700); },
    shot: async file => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(file, Buffer.from(r.result.data, 'base64')); },
    go: async url => { await send('Page.navigate', { url }); await wait(1500);
      await run(`(() => { const f = document.getElementById('namef'); if (f) { document.getElementById('namein').value = ${JSON.stringify(name)}; f.requestSubmit(); } })()`); },
    kill: () => { try { proc.kill(); } catch {} },
  };
  await send('Runtime.enable'); await send('Page.enable');
  return p;
}

// Opens a new table from the start page and chooses a mode on the mode screen. Returns the table code.
export async function newTable(p, mode = 'classic') {
  await p.waitFor(`document.querySelector('[data-a="create"]')`);
  await p.click('[data-a="create"]');
  const code = await p.waitFor(`location.hash.startsWith('#table-') && document.querySelector('.modes') ? location.hash.slice(7) : ''`);
  await chooseMode(p, mode);
  return code;
}
export async function chooseMode(p, mode) {
  await p.waitFor(`document.querySelector('[data-a="modeInfo"][data-id="${mode}"]')`);
  if (await p.run(`document.querySelector('[data-a="modeInfo"][data-id="${mode}"]').getAttribute('aria-expanded')`) !== 'true') await p.click(`[data-a="modeInfo"][data-id="${mode}"]`);
  await p.click(`[data-a="chooseMode"][data-id="${mode}"]`);
  await p.waitFor(`!!document.querySelector('[data-a="invite"]') && !document.querySelector('.modes')`);
}

// Each player does whatever their screen offers for the round: pick, write a clue unique to them, show the
// clues, or guess. Stops when the table's history grows or after `ms`.
const CLUES = ['apple', 'banjo', 'cactus', 'dolphin', 'easel', 'falcon', 'gazebo', 'harbor'];
export async function playRound(s, code, pages, ms = 40000) {
  const start = ((await s.table(code)).history || []).length;
  for (let t = 0; t < ms; t += 500) {
    const now = await s.table(code);
    if ((now.history || []).length > start) return now;
    for (const [i, p] of pages.entries()) await p.run(`(() => { const q = s => document.querySelector(s);
      if (q('[data-a="pick"]')) { q('[data-a="pick"]').click(); return; }
      const c = q('#cluein'); if (c && !c.value) { c.value = ${JSON.stringify(CLUES[i % CLUES.length])}; q('#cluef').requestSubmit(); return; }
      if (q('[data-a="show"]') && !q('[data-a="show"]').disabled) { q('[data-a="show"]').click(); return; }
      const g = q('#guessin'); if (g && !g.value) { g.value = 'banana'; q('#guessf').requestSubmit(); } })()`);
    await wait(500);
  }
  return null;
}
