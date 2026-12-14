// Loads the live page in headless Edge and checks the phrase decks arrived and nothing threw. Creates no table.
import { spawn } from 'node:child_process';
const [edge, profile, url] = process.argv.slice(2);
const b = spawn(edge, ['--headless=new', '--remote-debugging-port=9350', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const wait = ms => new Promise(r => setTimeout(r, ms));
let t; for (let i = 0; i < 50 && !t; i++) { await wait(200); t = await fetch('http://127.0.0.1:9350/json').then(r => r.json()).catch(() => null); }
const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(), errs = [];
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errs.push(m.params.entry.text + ' ' + (m.params.entry.url || '')); });
const send = (method, params = {}) => new Promise(r => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
await send('Runtime.enable'); await send('Log.enable'); await send('Page.navigate', { url }); await wait(3000);
const r = await send('Runtime.evaluate', { expression: `JSON.stringify({ levels: Object.fromEntries(Object.entries(window.NODUPES_PHRASES || {}).map(([k, v]) => [k, v.split(String.fromCharCode(10)).filter(l => l.includes(':')).length])), topics: Object.fromEntries(Object.entries(window.NODUPES_TOPICS || {}).map(([k, v]) => [k, v.split(String.fromCharCode(10)).filter(l => l.includes(':')).length])), sameForms: typeof sameForms, sniffView: typeof sniffView, icon: document.querySelector('link[rel="icon"]')?.getAttribute('href'), home: !!document.querySelector('[data-a="create"]') || !!document.getElementById('namef') })`, returnByValue: true });
console.log('live page:', r.result.result.value); console.log('errors:', errs.length ? errs.join(' / ') : 'none');
b.kill(); process.exit(0);
