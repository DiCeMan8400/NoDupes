// No Dupes game server.
// Serves the game page and keeps every table in sync between players.
// Needs Node.js 18 or newer. The only optional package is @anthropic-ai/sdk,
// which lets the bots think with Claude; without it they use a built-in word list.
import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;
const PORT = Number(env.PORT || 3000);
const HOST = env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(here, 'public');
const DATA_DIR = path.resolve(env.DATA_DIR || path.join(here, 'data'));
const STORE_FILE = path.join(DATA_DIR, 'tables.json');
const TABLE_TTL_MS = Number(env.TABLE_TTL_DAYS || 7) * 86400e3;
const MAX_TABLES = Number(env.MAX_TABLES || 5000);
const MAX_DOCS_PER_TABLE = 4000;
const MAX_BODY = 64 * 1024;
const MODEL = env.NODUPES_MODEL || 'claude-opus-5-5';
const PASSWORD = env.NODUPES_PASSWORD || '';
if (env.NODE_ENV === 'production' && !PASSWORD) throw new Error('Set NODUPES_PASSWORD before starting in production.');
// With PFX_PATH set, the server speaks HTTPS using that certificate.
const TLS = env.PFX_PATH ? { pfx: fs.readFileSync(env.PFX_PATH), passphrase: env.PFX_PASSPHRASE } : null;

/* ---------- storage: one JSON file, written a moment after each change ---------- */
// docs: path -> data, e.g. "tables/KQTX", "tables/KQTX/members/u-1", "tables/KQTX/clues/0-3-u-1"
let docs = new Map();
let users = new Map();        // player id -> { name, t }
const touched = new Map();    // table code -> last change time

async function loadStore() {
  try {
    const raw = JSON.parse(await fsp.readFile(STORE_FILE, 'utf8'));
    docs = new Map(Object.entries(raw.docs || {}));
    users = new Map(Object.entries(raw.users || {}));
    for (const [c, t] of Object.entries(raw.touched || {})) touched.set(c, t);
    for (const p of docs.keys()) if (!touched.has(codeOf(p))) touched.set(codeOf(p), Date.now());
    console.log(`Loaded ${touched.size} table(s) from ${STORE_FILE}`);
  } catch (e) {
    if (e.code === 'ENOENT') return;
    // Never save over a file that couldn't be read: move it aside first so nothing in it is lost.
    const aside = `${STORE_FILE}.unreadable-${Date.now()}`;
    try { await fsp.rename(STORE_FILE, aside); }
    catch (e2) { throw new Error(`Could not read ${STORE_FILE} (${e.message}) or move it aside (${e2.message}). Not starting, so it isn't overwritten.`); }
    console.error(`Could not read saved tables (${e.message}). Moved the file to ${aside} and starting empty.`);
    docs = new Map(); users = new Map(); touched.clear();
  }
}
// Write the store to a temporary file, then swap it in, so a crash mid-write never leaves a half-written store.
function saveNowSync(body) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = STORE_FILE + '.exit.tmp';
  fs.writeFileSync(tmp, body);
  fs.renameSync(tmp, STORE_FILE);
}
let saveTimer = null, saving = Promise.resolve();
function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    const body = JSON.stringify({ docs: Object.fromEntries(docs), users: Object.fromEntries(users), touched: Object.fromEntries(touched) });
    saving = saving.then(async () => {
      await fsp.mkdir(DATA_DIR, { recursive: true });
      const tmp = STORE_FILE + '.tmp';
      await fsp.writeFile(tmp, body);
      await fsp.rename(tmp, STORE_FILE);
    }).catch(e => console.error('Could not save tables:', e.message));
  }, 1500);
}

const CODE = '[A-Z0-9]{4,8}';
const DOC_RE = new RegExp(`^tables/${CODE}(?:/(?:members|clues)/[A-Za-z0-9_-]{1,80})?$`);
const COL_RE = new RegExp(`^tables/${CODE}/(?:members|clues)$`);
const CODE_RE = new RegExp(`^${CODE}$`);
const codeOf = p => p.split('/')[1];
const depth = p => p.split('/').length;

function tableDocs(code) {
  const out = {}, pre = `tables/${code}`;
  for (const [p, d] of docs) if (p === pre || p.startsWith(pre + '/')) out[p] = d;
  return out;
}
function dropTable(code) {
  const pre = `tables/${code}`;
  for (const p of [...docs.keys()]) if (p === pre || p.startsWith(pre + '/')) docs.delete(p);
  touched.delete(code);
}
// Forget tables nobody has touched for a while, and players who haven't been seen.
function sweep() {
  const now = Date.now();
  for (const [c, t] of touched) if (now - t > TABLE_TTL_MS) dropTable(c);
  for (const [id, u] of users) if (now - (u.t || 0) > TABLE_TTL_MS * 4) users.delete(id);
  scheduleSave();
}

/* ---------- live updates: Server-Sent Events, one stream per open table ---------- */
const streams = new Map(); // code -> Set<res>
const pending = new Set();
function broadcast(code) {
  if (pending.has(code)) return;
  pending.add(code);
  setTimeout(() => {
    pending.delete(code);
    const msg = `data: ${JSON.stringify({ docs: tableDocs(code) })}\n\n`;
    for (const res of streams.get(code) || []) res.write(msg);
  }, 15);
}

/* ---------- writes ---------- */
const isPlainObject = v => v && typeof v === 'object' && !Array.isArray(v);
// Deck sizes the game offers. public/index.html has the same list.
const DECK_SIZES = [8, 13, 20];
function write(op, p, data) {
  if (typeof p !== 'string' || !DOC_RE.test(p)) return [400, { code: 'invalid_argument', message: 'Bad path' }];
  const code = codeOf(p);
  if (op === 'delete') {
    // Nothing to delete: say so without marking the table as in use.
    if (!docs.has(p)) return [200, { ok: true, docs: tableDocs(code) }];
    docs.delete(p);
  }
  else {
    if (!isPlainObject(data)) return [400, { code: 'invalid_argument', message: 'Data must be an object' }];
    if (depth(p) === 2 && Object.hasOwn(data, 'cards') && !DECK_SIZES.includes(data.cards)) return [400, { code: 'invalid_argument', message: 'Bad deck size' }];
    const isNewTable = !touched.has(code);
    if (isNewTable && touched.size >= MAX_TABLES) { sweep(); if (touched.size >= MAX_TABLES) return [503, { code: 'resource_exhausted', message: 'The server is full. Try again later.' }]; }
    if (!docs.has(p) && Object.keys(tableDocs(code)).length >= MAX_DOCS_PER_TABLE) return [413, { code: 'resource_exhausted', message: 'This table is full.' }];
    if (op === 'set') docs.set(p, data);
    else if (op === 'update') {
      const cur = docs.get(p);
      if (!cur) return [404, { code: 'not_found' }];
      const next = { ...cur, ...data };
      // When a new game starts, the previous game's clues are no longer needed.
      if (depth(p) === 2 && typeof next.game === 'number' && next.game !== cur.game) {
        for (const [q, d] of docs) if (q.startsWith(p + '/clues/') && d.game < next.game) docs.delete(q);
      }
      docs.set(p, next);
    } else return [400, { code: 'invalid_argument', message: 'Unknown operation' }];
  }
  // A table counts as in use only while it has documents.
  const now = tableDocs(code);
  if (Object.keys(now).length) touched.set(code, Date.now()); else touched.delete(code);
  scheduleSave();
  broadcast(code);
  return [200, { ok: true, docs: now }];
}

/* ---------- bots: optional Claude brain ---------- */
let claude = null, Anthropic = null, aiReason = '';
async function setupAI() {
  if (env.NODUPES_AI === 'off') { aiReason = 'turned off with NODUPES_AI=off'; return; }
  const hasCreds = env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN || env.NODUPES_AI === 'on';
  if (!hasCreds) { aiReason = 'no ANTHROPIC_API_KEY set'; return; }
  try {
    ({ default: Anthropic } = await import('@anthropic-ai/sdk'));
    claude = new Anthropic({ timeout: 30_000, maxRetries: 1 });
  } catch {
    aiReason = '@anthropic-ai/sdk is not installed (run npm install)';
  }
}
// Server-side refusal fallback is offered on these models; other models just fall back to the word list.
const FALLBACK_MODELS = new Set(['claude-fable-5-2', 'claude-fable-5-1', 'claude-opus-5-5', 'claude-opus-5', 'claude-sonnet-5-5']);
async function askClaude(prompt, schema) {
  const req = {
    model: MODEL,
    max_tokens: 4000,
    output_config: { effort: 'low', format: { type: 'json_schema', schema } },
    messages: [{ role: 'user', content: prompt }],
  };
  const r = FALLBACK_MODELS.has(MODEL)
    ? await claude.beta.messages.create({ ...req, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
    : await claude.messages.create(req);
  if (r.stop_reason === 'refusal') throw Object.assign(new Error('Claude declined'), { status: 502 });
  const text = r.content.find(b => b.type === 'text')?.text || '';
  return JSON.parse(text);
}
const STYLES = ['plays it safe and gives the most obvious clue', 'thinks a little sideways and avoids the first clue that comes to mind', 'likes specific, quirky clues such as a famous example or a place'];
const STYLE_NAMES = ['Safe', 'Sideways', 'Quirky'];
const WORD_RE = /^[\p{L}\p{N}'’ -]{1,40}$/u;

async function botClues(body) {
  const word = String(body?.word || '').trim();
  const styles = Array.isArray(body?.styles) ? body.styles.slice(0, 12).map(s => [0, 1, 2].includes(s) ? s : 0) : [];
  if (!WORD_RE.test(word) || !styles.length) return [400, { code: 'invalid_argument' }];
  const list = styles.map((s, i) => `${i + 1}. ${STYLE_NAMES[s]}: ${STYLES[s]}`).join('\n');
  const out = await askClaude(`You are playing bots in a cooperative party word game. A teammate must guess the secret word "${word}" from one-word clues.
Write one clue for each bot below, in order, following its style. Each clue must be exactly ONE common English word: no spaces, not "${word}" itself, not a plural or other form of it, not a word containing it, and no translations. Bots don't see each other's clues, so two bots may land on the same clue if their styles lead there.
${list}`, {
    type: 'object',
    properties: { clues: { type: 'array', items: { type: 'string' }, description: 'One clue per bot, in the order listed' } },
    required: ['clues'], additionalProperties: false,
  });
  const clues = Array.isArray(out?.clues) ? out.clues : [];
  return [200, Object.fromEntries(styles.map((_, i) => [String(i + 1), String(clues[i] || '').slice(0, 30)]))];
}
// What the guesser is told about the secret word at each level. public/index.html has the same list.
const LEVEL_HINTS = { easy: 'an everyday thing a child would know, usually a common English noun', medium: 'a familiar English noun, such as an object, animal, place, job or event', hard: 'an English word that may be an abstract idea or a less common thing' };
async function botGuess(body) {
  const clues = Array.isArray(body?.clues) ? body.clues.slice(0, 20).map(c => String(c).slice(0, 30)) : [];
  if (!clues.length) return [400, { code: 'invalid_argument' }];
  const hint = Object.hasOwn(LEVEL_HINTS, String(body?.level)) ? LEVEL_HINTS[body.level] : LEVEL_HINTS.medium;
  const out = await askClaude(`You are the guesser in a cooperative party word game. Your teammates each wrote a one-word clue for a secret word: ${hint}. Clues that matched each other were removed. The surviving clues are: ${clues.map(t => JSON.stringify(t)).join(', ')}.
Make your single best guess. If the clues give you no real idea, pass instead, because a wrong guess costs more than passing.`, {
    type: 'object',
    properties: { pass: { type: 'boolean' }, guess: { type: 'string', description: 'Your one-word guess, or an empty string when passing' } },
    required: ['pass', 'guess'], additionalProperties: false,
  });
  return [200, { guess: out?.pass ? null : String(out?.guess || '').slice(0, 40) || null }];
}

/* ---------- a little rate limiting, per address ---------- */
const buckets = new Map();
function allow(ip, kind, perMinute) {
  const k = kind + ip, now = Date.now();
  let b = buckets.get(k);
  if (!b || now - b.t > 60e3) { b = { t: now, n: 0 }; buckets.set(k, b); }
  return ++b.n <= perMinute;
}
setInterval(() => { const now = Date.now(); for (const [k, b] of buckets) if (now - b.t > 60e3) buckets.delete(k); }, 60e3).unref();

/* ---------- HTTP ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.woff2': 'font/woff2' };
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'self'";
function send(res, status, obj) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(obj));
}
// A web page on another site can make a browser send a POST here without asking first,
// but only if the body isn't JSON. So insist on JSON, which forces the browser to ask (and this
// server never says yes), and turn away anything the browser itself labels as coming from elsewhere.
function fromAnotherSite(req) {
  const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/json') return true;
  const site = req.headers['sec-fetch-site'];
  return site !== undefined && site !== 'same-origin' && site !== 'none';
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    // Past the limit, keep reading (so the reply arrives cleanly) but drop the data; cut off truly huge uploads.
    req.on('data', c => { size += c.length; if (size <= MAX_BODY) chunks.push(c); else if (size > MAX_BODY * 16) req.destroy(); });
    req.on('end', () => {
      if (size > MAX_BODY) return reject(Object.assign(new Error('Too large'), { status: 413 }));
      let body;
      try { body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}; }
      catch { return reject(Object.assign(new Error('Bad JSON'), { status: 400 })); }
      if (!isPlainObject(body)) return reject(Object.assign(new Error('Body must be a JSON object'), { status: 400 }));
      resolve(body);
    });
    req.on('error', reject);
  });
}
async function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found'); }
  rel = rel.replace(/^\/+/, '') || 'index.html';
  const file = path.resolve(PUBLIC_DIR, rel);
  if (!file.startsWith(PUBLIC_DIR + path.sep)) { res.writeHead(404); return res.end(); }
  try {
    const st = await fsp.stat(file);
    if (!st.isFile()) throw new Error('not a file');
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      'content-type': TYPES[ext] || 'application/octet-stream',
      'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'same-origin',
      'content-security-policy': CSP,
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  } catch { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found'); }
}

// TRUST_PROXY is how many proxies sit in front of the server (usually 1). Each one appends the address
// it saw to X-Forwarded-For, so the player's address is that many entries from the end. Anything further
// left came from the client itself and can't be trusted.
const proxyHops = (() => { const n = Number.parseInt(env.TRUST_PROXY ?? '', 10); return Number.isNaN(n) ? (env.TRUST_PROXY ? 1 : 0) : Math.max(0, n); })();
function clientIp(req) {
  if (proxyHops) {
    const seen = String(req.headers['x-forwarded-for'] || '').split(',').map(s => s.trim()).filter(Boolean);
    if (seen.length >= proxyHops) return seen[seen.length - proxyHops];
  }
  return req.socket.remoteAddress || '';
}

// HTTP Basic authentication protects the page, game APIs and event streams alike.
// TLS must be terminated by the host or enabled above when used outside localhost.
const passwordHash = PASSWORD && crypto.createHash('sha256').update(PASSWORD).digest();
const loginFailures = new Map();
function authorized(req, res, ip) {
  if (!PASSWORD) return true;
  const now = Date.now();
  let failures = loginFailures.get(ip);
  if (failures && now - failures.since >= 60_000) { loginFailures.delete(ip); failures = null; }
  if (failures?.count >= 10) { res.writeHead(429, { 'retry-after': '60', 'cache-control': 'no-store' }); res.end('Too many attempts. Try again later.'); return false; }
  const header = String(req.headers.authorization || '');
  if (header.startsWith('Basic ')) {
    const credentials = Buffer.from(header.slice(6), 'base64').toString('utf8');
    const colon = credentials.indexOf(':');
    const candidate = crypto.createHash('sha256').update(colon < 0 ? '' : credentials.slice(colon + 1)).digest();
    if (colon >= 0 && credentials.slice(0, colon) === 'nodupes' && crypto.timingSafeEqual(candidate, passwordHash)) {
      loginFailures.delete(ip);
      return true;
    }
    if (!failures) { failures = { since: now, count: 0 }; loginFailures.set(ip, failures); }
    failures.count++;
  }
  res.writeHead(401, { 'www-authenticate': 'Basic realm="No Dupes", charset="UTF-8"', 'cache-control': 'no-store' });
  res.end('Password required');
  return false;
}
setInterval(() => { const now = Date.now(); for (const [ip, f] of loginFailures) if (now - f.since >= 60_000) loginFailures.delete(ip); }, 60_000).unref();

const server = (TLS ? https : http).createServer(TLS || {}, async (req, res) => {
  let url;
  try { url = new URL(req.url, 'http://x'); } catch { res.writeHead(400, { 'content-type': 'text/plain' }); return res.end('Bad request'); }
  const p = url.pathname, q = url.searchParams;
  const ip = clientIp(req);
  try {
    if (req.method === 'GET' && p === '/api/health') return send(res, 200, { ok: true });
    if (!authorized(req, res, ip)) return;
    if (!p.startsWith('/api/')) {
      if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
      return await serveStatic(req, res, p);
    }

    if (req.method === 'GET' && p === '/api/events') {
      const code = String(q.get('code') || '').toUpperCase();
      if (!CODE_RE.test(code)) return send(res, 400, { code: 'invalid_argument' });
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive', 'x-accel-buffering': 'no' });
      res.write(`retry: 2000\ndata: ${JSON.stringify({ docs: tableDocs(code) })}\n\n`);
      if (!streams.has(code)) streams.set(code, new Set());
      streams.get(code).add(res);
      const ping = setInterval(() => res.write(': ping\n\n'), 25e3);
      req.on('close', () => { clearInterval(ping); const s = streams.get(code); s?.delete(res); if (s && !s.size) streams.delete(code); });
      return;
    }
    if (req.method === 'GET' && p === '/api/doc') {
      const dp = String(q.get('path') || '');
      if (!DOC_RE.test(dp)) return send(res, 400, { code: 'invalid_argument' });
      return send(res, 200, { exists: docs.has(dp), data: docs.get(dp) ?? null });
    }
    if (req.method === 'GET' && p === '/api/col') {
      const cp = String(q.get('path') || '');
      if (!COL_RE.test(cp)) return send(res, 400, { code: 'invalid_argument' });
      const n = depth(cp) + 1, out = [];
      for (const [k, d] of docs) if (k.startsWith(cp + '/') && depth(k) === n) out.push({ id: k.split('/').pop(), data: d });
      out.sort((a, b) => a.id < b.id ? -1 : 1);
      return send(res, 200, { docs: out });
    }
    if (req.method === 'GET' && p === '/api/users') {
      const ids = String(q.get('ids') || '').split(',').filter(Boolean).slice(0, 50);
      return send(res, 200, Object.fromEntries(ids.map(id => [id, { name: users.get(id)?.name || '' }])));
    }
    if (req.method !== 'POST') return send(res, 405, { code: 'method_not_allowed' });
    if (fromAnotherSite(req)) return send(res, 403, { code: 'permission_denied', message: 'Send JSON from the game page' });

    const body = await readBody(req);
    if (p === '/api/write') {
      if (!allow(ip, 'w', 900)) return send(res, 429, { code: 'rate_limited' });
      const [s, out] = write(body.op, body.path, body.data);
      return send(res, s, out);
    }
    if (p === '/api/users') {
      const id = String(body.id || ''), name = String(body.name || '').trim().slice(0, 24);
      if (!/^[A-Za-z0-9_-]{1,80}$/.test(id) || !name) return send(res, 400, { code: 'invalid_argument' });
      users.set(id, { name, t: Date.now() }); scheduleSave();
      return send(res, 200, { ok: true });
    }
    if (p === '/api/bot/clues' || p === '/api/bot/guess') {
      if (!claude) return send(res, 503, { code: 'ai_off', message: aiReason });
      if (!allow(ip, 'ai', 40)) return send(res, 429, { code: 'rate_limited' });
      try {
        const [s, out] = await (p.endsWith('clues') ? botClues(body) : botGuess(body));
        return send(res, s, out);
      } catch (e) {
        if (Anthropic && e instanceof Anthropic.AuthenticationError) { claude = null; aiReason = 'the Anthropic credentials were rejected'; console.error('Claude: credentials rejected; bots will use the word list.'); return send(res, 503, { code: 'ai_off' }); }
        if (Anthropic && e instanceof Anthropic.RateLimitError) return send(res, 429, { code: 'rate_limited' });
        if (Anthropic && e instanceof Anthropic.APIError) console.error(`Claude error ${e.status}:`, e.message);
        else console.error('Claude call failed:', e.message);
        return send(res, 502, { code: 'ai_failed' });
      }
    }
    return send(res, 404, { code: 'not_found' });
  } catch (e) {
    if (!res.headersSent) send(res, e.status || 500, { code: e.status === 413 ? 'too_large' : e.status === 400 ? 'invalid_argument' : 'internal' });
    if (!e.status) console.error(e);
  }
});

await loadStore();
await setupAI();
sweep();
setInterval(sweep, 3600e3).unref();
server.listen(PORT, HOST, () => {
  console.log(`No Dupes is running at ${TLS ? 'https' : 'http'}://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}/`);
  console.log(claude ? `Bots think with Claude (${MODEL}).` : `Bots use the built-in word list (${aiReason}).`);
});
const shutdown = () => { for (const s of streams.values()) for (const r of s) r.end(); server.close(); clearTimeout(saveTimer); saveTimer = null;
  const body = JSON.stringify({ docs: Object.fromEntries(docs), users: Object.fromEntries(users), touched: Object.fromEntries(touched) });
  try { saveNowSync(body); } catch (e) { console.error('Could not save tables:', e.message); }
  process.exit(0); };
process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);
