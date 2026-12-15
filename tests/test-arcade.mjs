import path from 'node:path';
import { server, player, newTable, check, finish, wait } from './harness.mjs';
const [app, scratch] = process.argv.slice(2);
try {
  const s = await server(app, path.join(scratch, 'data-arcade'), 39139);
  const p = await player('Ana', { base: s.base, profile: path.join(scratch, 'browser-arcade'), port: 9401 });
  await p.go(s.base + '/?as=Ana');
  const code = await newTable(p, 'arcade');
  check('arcade mode and themed bots appear in lobby', await p.run(`document.querySelector('.lname')?.textContent === 'Arcade Afterparty' && document.querySelectorAll('.pl .tag:not(.lead)').length === 6 && !document.querySelector('.pl')?.textContent.includes('Bloop')`) === true);
  await p.click('[data-a="start"]');
  check('arcade board is dealt', !!(await p.waitFor(`document.querySelector('.arcade-panel .rrow')`, 8000)));
  const t = await s.table(code), key = `${t.game}.0.0`;
  const seal = v => Buffer.from(`${key}|${v}`.split('').reverse().join('')).toString('base64');
  await s.update(code, { order: ['bot-0','bot-1','bot-2','bot-3','bot-4','bot-5','u-ana'], first: 0, sn: seal('bot-0'), sx: seal(0), deal: 0, phase: 'sclues' });
  const humanTurn = await p.waitFor(`!!document.querySelector('#cluein')`, 25000);
  check('six bots give clues', !!humanTurn && (await s.clues(code)).filter(c => c.by?.startsWith('bot-')).length === 6, JSON.stringify({humanTurn, state: await s.table(code), clues: await s.clues(code)}).slice(0, 1200));
  if (humanTurn) await p.submit('cluef', 'cluein', 'pumpernickel');
  const discussion = await p.waitFor(`!!document.querySelector('[data-a="sopen"]')`, 10000);
  check('round advances to discussion', !!discussion);
  if (discussion) await p.click('[data-a="sopen"]');
  let voted = false; for (let i = 0; i < 80; i++) { const state = await s.table(code); if (state.phase === 'svote' && Object.keys(state.botVotes || {}).length >= 6) { voted = true; break; } await wait(250); }
  check('bots vote', voted);
  await s.update(code, { phase: 'sguess' });
  check('caught bot completes the round', !!(await p.waitFor(`!!document.querySelector('.verdict')`, 12000)));
  check('no browser errors', !p.errors.length, p.errors.join(' / ').slice(0, 400));
} catch (e) { check('test ran to the end', false, e.stack); }
finish();
