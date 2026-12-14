// Starts the No Dupes server in HTTP and HTTPS modes and checks each.
// Usage: node test-server.mjs <appDir> <pfx> <passphrase> <dataDir>
import { spawn } from 'node:child_process';
import http from 'node:http';
import https from 'node:https';
import tls from 'node:tls';
import path from 'node:path';

const [appDir, pfx, pass, dataDir] = process.argv.slice(2);
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  -- ' + detail : ''}`);

function start(env) {
  return new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [path.join(appDir, 'server.js')], {
      cwd: appDir,
      env: { ...process.env, NODUPES_AI: 'off', DATA_DIR: dataDir, HOST: '127.0.0.1', PFX_PATH: '', PFX_PASSPHRASE: '', ...env },
    });
    let out = '', err = '', done = false;
    p.stdout.on('data', d => { out += d; if (!done && out.includes('is running at')) { done = true; resolve({ p, out: () => out }); } });
    p.stderr.on('data', d => { err += d; });
    p.on('exit', code => { if (!done) { done = true; reject(Object.assign(new Error(`exited ${code}`), { out, err, code })); } });
    setTimeout(() => { if (!done) { done = true; p.kill(); reject(new Error('timeout: ' + out + err)); } }, 10000);
  });
}
const stop = s => new Promise(r => { s.p.on('exit', r); s.p.kill(); });

function request(mod, opts, body) {
  return new Promise((resolve, reject) => {
    const r = mod.request({ rejectUnauthorized: false, ...opts }, res => {
      const proto = res.socket.getProtocol?.();
      let b = '';
      res.on('data', d => b += d);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: b, proto }));
    });
    r.on('error', reject);
    r.end(body);
  });
}

// ---- HTTP mode ----
{
  const s = await start({ PORT: '39001' });
  check('http: startup message', s.out().includes('http://127.0.0.1:39001/'), s.out().trim().split('\n')[0]);
  const h = await request(http, { host: '127.0.0.1', port: 39001, path: '/api/health' });
  check('http: /api/health', h.status === 200 && JSON.parse(h.body).ok === true, `${h.status} ${h.body}`);
  await stop(s);
}

// ---- HTTPS mode ----
{
  const s = await start({ PORT: '39002', PFX_PATH: pfx, PFX_PASSPHRASE: pass });
  const o = { host: '127.0.0.1', port: 39002 };
  check('https: startup message', s.out().includes('https://127.0.0.1:39002/'), s.out().trim().split('\n')[0]);

  const h = await request(https, { ...o, path: '/api/health' });
  check('https: /api/health', h.status === 200 && JSON.parse(h.body).ok === true, `${h.status} ${h.body} over ${h.proto}`);

  const page = await request(https, { ...o, path: '/' });
  check('https: / is the game page', page.status === 200 && page.headers['content-type'].startsWith('text/html') && page.body.includes('<html'), page.headers['content-type']);
  check('https: page keeps nosniff + CSP', page.headers['x-content-type-options'] === 'nosniff' && !!page.headers['content-security-policy']);

  const js = await request(https, { ...o, path: '/words.js' });
  check('https: words.js content type', js.status === 200 && js.headers['content-type'].startsWith('text/javascript'), js.headers['content-type']);

  const t12 = await request(https, { ...o, path: '/api/health', maxVersion: 'TLSv1.2' });
  check('https: TLS 1.2 client accepted', t12.status === 200 && t12.proto === 'TLSv1.2', t12.proto);

  const t13 = await request(https, { ...o, path: '/api/health' });
  check('https: TLS 1.3 client accepted', t13.status === 200 && t13.proto === 'TLSv1.3', t13.proto);

  const t11 = await new Promise(resolve => {
    const sock = tls.connect({ ...o, minVersion: 'TLSv1', maxVersion: 'TLSv1.1', ciphers: 'DEFAULT@SECLEVEL=0', rejectUnauthorized: false });
    sock.on('secureConnect', () => { resolve({ ok: false, msg: 'connected with ' + sock.getProtocol() }); sock.destroy(); });
    sock.on('error', e => resolve({ ok: true, msg: e.code || e.message }));
  });
  check('https: TLS 1.1 client refused', t11.ok, t11.msg);

  const plain = await request(http, { ...o, path: '/api/health' }).then(r => `${r.status}`, e => e.code || e.message);
  check('https: plain HTTP on the HTTPS port gets no game', plain !== '200', plain);

  // Live updates: open the event stream, make a write, and wait for it to arrive on the stream.
  const sse = await new Promise((resolve, reject) => {
    const events = [];
    const r = https.get({ ...o, path: '/api/events?code=TEST1', rejectUnauthorized: false }, res => {
      res.setEncoding('utf8');
      let buf = '';
      res.on('data', d => {
        buf += d;
        for (let i; (i = buf.indexOf('\n\n')) >= 0;) {
          const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
          const line = chunk.split('\n').find(l => l.startsWith('data: '));
          if (line) events.push(JSON.parse(line.slice(6)));
          if (events.length === 1) {
            request(https, { ...o, path: '/api/write', method: 'POST', headers: { 'content-type': 'application/json' } },
              JSON.stringify({ op: 'set', path: 'tables/TEST1', data: { cards: 8 } }))
              .then(w => events.writeStatus = w.status, reject);
          }
          if (events.length === 2) { r.destroy(); resolve({ type: res.headers['content-type'], events }); }
        }
      });
    });
    r.on('error', e => { if (e.code !== 'ECONNRESET') reject(e); });
    setTimeout(() => reject(new Error('no second event within 5s')), 5000);
  }).catch(e => ({ error: e.message }));
  check('https: event stream opens', sse.type === 'text/event-stream', sse.type || sse.error);
  check('https: a write reaches the open stream', !!sse.events?.[1]?.docs?.['tables/TEST1'], sse.error || `write ${sse.events?.writeStatus}, event docs: ${Object.keys(sse.events?.[1]?.docs || {})}`);

  const form = await request(https, { ...o, path: '/api/write', method: 'POST', headers: { 'content-type': 'text/plain' } }, '{}');
  check('https: non-JSON POST still refused', form.status === 403, `${form.status}`);
  await stop(s);
}

// ---- HTTPS with a bad certificate setting fails at startup ----
for (const [name, env] of [
  ['wrong passphrase', { PFX_PATH: pfx, PFX_PASSPHRASE: 'wrong' }],
  ['missing .pfx file', { PFX_PATH: path.join(path.dirname(pfx), 'nope.pfx'), PFX_PASSPHRASE: pass }],
]) {
  const r = await start({ PORT: '39003', ...env }).then(async s => { await stop(s); return { started: true }; }, e => e);
  const firstErr = (r.err || '').split('\n').find(l => /Error|error:/.test(l)) || '';
  check(`https: ${name} stops startup`, !r.started && r.code !== 0, firstErr.trim().slice(0, 140));
}

console.log(results.join('\n'));
process.exit(results.some(r => r.startsWith('FAIL')) ? 1 : 0);
