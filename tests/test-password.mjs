import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import net from 'node:net';

test('shared password protects the game and production requires configuration', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nodupes-auth-'));
  const listener = net.createServer();
  await new Promise(resolve => listener.listen(0, '127.0.0.1', resolve));
  const port = listener.address().port;
  await new Promise(resolve => listener.close(resolve));
  const env = { ...process.env, NODE_ENV: 'production', NODUPES_PASSWORD: 'test-password', DATA_DIR: dir, PORT: String(port), HOST: '127.0.0.1' };
  const server = spawn(process.execPath, ['server.js'], { env, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  const good = 'Basic ' + Buffer.from('nodupes:test-password').toString('base64');
  const bad = 'Basic ' + Buffer.from('nodupes:wrong').toString('base64');
  try {
    for (let i = 0; ; i++) {
      try { await fetch(base + '/api/health'); break; }
      catch (e) { if (i === 99) throw e; await new Promise(r => setTimeout(r, 50)); }
    }
    assert.equal((await fetch(base + '/api/health')).status, 200);
    for (const url of ['/', '/words.js', '/api/doc?path=tables/ABCD', '/api/events?code=ABCD']) {
      const response = await fetch(base + url);
      assert.equal(response.status, 401, url);
      assert.match(response.headers.get('www-authenticate'), /^Basic /);
    }
    assert.equal((await fetch(base + '/api/write', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })).status, 401);
    assert.equal((await fetch(base + '/', { headers: { authorization: good } })).status, 200);
    assert.equal((await fetch(base + '/api/doc?path=tables/ABCD', { headers: { authorization: good } })).status, 200);
    for (let i = 0; i < 10; i++) assert.equal((await fetch(base + '/', { headers: { authorization: bad } })).status, 401);
    assert.equal((await fetch(base + '/', { headers: { authorization: bad } })).status, 429);
  } finally {
    server.kill('SIGTERM');
    await new Promise(resolve => server.once('exit', resolve));
    await rm(dir, { recursive: true, force: true });
  }
  const missing = spawn(process.execPath, ['server.js'], { env: { ...env, NODUPES_PASSWORD: '' }, stdio: 'ignore' });
  const exitCode = await new Promise(resolve => missing.once('exit', resolve));
  assert.notEqual(exitCode, 0);
});
