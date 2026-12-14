// The room leader: who gets which controls, the hand-over when the leader's page goes quiet or leaves, the
// close-enough wait, and the joined-up clue check. Ana and Ben in two browsers; Cal is a seat with no browser.
// Takes about four minutes: it waits out the real two-minute hand-over.
// Usage: node test-leader.mjs <appDir> <scratchDir>
import path from 'node:path';
import fs from 'node:fs';
import { server, player, newTable, guesserOf, check, finish, wait } from './harness.mjs';

const [app, scratch] = process.argv.slice(2);
const shots = path.join(scratch, 'shots-leader'); fs.mkdirSync(shots, { recursive: true });
try {
  const s = await server(app, path.join(scratch, 'data-leader'), 39012), base = s.base;
  const ana = await player('Ana', { base, profile: path.join(scratch, 'edge-ana'), port: 9336 });
  await ana.go(base + '/?as=Ana');
  const code = await newTable(ana, 'classic');
  const ben = await player('Ben', { base, profile: path.join(scratch, 'edge-ben'), port: 9337 });
  await ben.go(`${base}/?as=Ben#table-${code}`); await ben.waitFor(`document.querySelector('[data-a="join"]')`); await ben.click('[data-a="join"]');
  await s.seat(code, 'Cal');
  await ana.waitFor(`document.querySelectorAll('.pl li').length === 3`);
  await ben.waitFor(`document.querySelectorAll('.pl li').length === 3`);
  const rail = p => p.run(`(() => { const lis = [...document.querySelectorAll('.pl li')];
    return { leader: lis.filter(li => li.querySelector('.tag.lead')).map(li => li.querySelector('.n').textContent), kicks: document.querySelectorAll('[data-a="kick"]').length }; })()`);
  const forge = async (p, a, extra = '') => { await p.run(`(() => { const b = document.createElement('button'); b.dataset.a = ${JSON.stringify(a)}; ${extra} document.body.append(b); b.click(); b.remove(); })()`); await wait(1500); };

  console.log('--- 1. Lobby');
  let ra = await rail(ana), rb = await rail(ben);
  check('Ana, who started the table, is marked leader for both', ra.leader.join() === 'You' && rb.leader.join() === 'Ana', `Ana sees ${ra.leader}, Ben sees ${rb.leader}`);
  check('Ana can remove the other two', ra.kicks === 2, String(ra.kicks));
  check('Ben can remove nobody', rb.kicks === 0, String(rb.kicks));
  check('Ana has start, practice and Change mode', await ana.has('[data-a="start"]') && await ana.has('[data-a="practice"]') && await ana.has('[data-a="changeMode"]'));
  check('Ben has none of them', !(await ben.has('[data-a="start"]')) && !(await ben.has('[data-a="practice"]')) && !(await ben.has('[data-a="changeMode"]')));
  check('Ben sees the level and deck size but can’t change them', await ben.run(`document.getElementById('level').disabled && document.getElementById('deck').disabled`) === true);
  check('Ben is told who starts the game', /Ana is the room leader/.test(await ben.text('.stage .sub')));
  check('both have Copy invite', await ana.has('.stage [data-a="invite"]') && await ben.has('.stage [data-a="invite"]'));
  await forge(ben, 'kick', `b.dataset.id = 'u-ana';`);
  check('a forged Remove from Ben does nothing', (await s.seated(code)).includes('u-ana'));
  await forge(ben, 'start');
  check('a forged Start from Ben does nothing', (await s.table(code)).phase === 'lobby');
  await forge(ben, 'changeMode');
  check('a forged Change mode from Ben does nothing', (await s.table(code)).phase === 'lobby');
  await ben.run(`(() => { const s = document.getElementById('level'); s.disabled = false; s.value = 'hard'; s.dispatchEvent(new Event('change', { bubbles: true })); })()`); await wait(1500);
  check('a forced level change from Ben does nothing', (await s.table(code)).level !== 'hard', (await s.table(code)).level);

  console.log('--- 2. Ana guessing');
  await ana.click('[data-a="start"]');
  await ben.waitFor(`document.querySelector('.steps')`);
  check('Ana guesses first', await ana.has('[data-a="pick"]'));
  check('Ben can’t skip the leader’s turn', !(await ben.has('[data-a="skip"]')));
  await ana.click('[data-a="pick"]');
  await ben.waitFor(`document.getElementById('cluein')`);
  await s.clue(code, 'u-cal', 'orbit');
  check('with Cal’s clue in, the guessing leader can stop waiting', !!(await ana.waitFor(`document.querySelector('[data-a="review"]')`, 5000)));
  check('Ben can’t', !(await ben.has('[data-a="review"]')));
  const mine = async () => (await s.clues(code)).filter(c => c.by === 'u-ben').map(c => c.text);
  for (const w of ['BigApple', 'bigApple', 'iPhone']) {
    await ben.submit('cluef', 'cluein', w);
    const t = await ben.text('#toast');
    check(`"${w}" is refused`, (await mine()).length === 0 && /No capitals in the middle/.test(t), t);
  }
  await ben.submit('cluef', 'cluein', 'NASA');
  check('"NASA" (all capitals) is accepted', (await mine()).join() === 'NASA', (await mine()).join());
  check('Ben, a clue-giver, still shows the clues', !!(await ben.waitFor(`document.querySelector('[data-a="show"]')`, 4000)) && await ben.click('[data-a="show"]'));
  await ana.waitFor(`document.getElementById('guessin')`);
  await ana.submit('guessf', 'guessin', 'banana');
  await ben.waitFor(`document.querySelector('.verdict')`);
  check('Ana has Next round', !!(await ana.waitFor(`document.querySelector('[data-a="next"]')`, 3000)));
  const voteOpen = Date.now(); await wait(1200);
  const nextText = () => ana.run(`(() => { const b = document.querySelector('[data-a="next"]'); return (b.disabled ? 'disabled: ' : 'enabled: ') + b.textContent; })()`);
  check('it waits, counting down, while the others can vote', /^disabled: Next round \(1[2-5]\)$/.test(await nextText()), await nextText());
  check('Ben has the close-enough vote', await ben.has('[data-a="close"]'));
  check('Ben doesn’t have Next round, and is told who does', !(await ben.has('[data-a="next"]')) && /Waiting for Ana to start the next round/.test(await ben.text('.stage')));
  await ben.shot(path.join(shots, 'result-player.png')); await ana.shot(path.join(shots, 'result-leader-waiting.png'));
  await forge(ben, 'next');
  check('a forged Next round from Ben does nothing', (await s.table(code)).phase === 'result');
  // Ben and Cal vote it close enough, then Ben takes it back with Undo: everyone sees who did.
  await ben.click('[data-a="close"]');
  let t = await s.table(code);
  await s.post('/api/write', { op: 'update', path: `tables/${code}/members/u-cal`, data: { close: `${t.game}-${t.history.length}-0` } });
  check('two votes make it close enough', !!(await ana.waitFor(`/Close enough/.test(document.querySelector('.verdict')?.textContent || '')`, 5000)));
  await ben.waitFor(`document.querySelector('[data-a="undoClose"]')`, 3000); await ben.click('[data-a="undoClose"]');
  check('an undo says who did it', /Ben undid the close-enough win/.test(await ana.waitFor(`document.querySelector('.stage')?.textContent.includes('undid') && document.querySelector('.stage').textContent`, 4000) || ''));
  const opened = await ana.waitFor(`document.querySelector('[data-a="next"]')?.disabled === false`, 20000);
  check('Next round opens after about 15 seconds', !!opened && Date.now() - voteOpen >= 12000, `${Math.round((Date.now() - voteOpen) / 1000)} s, ${await nextText()}`);
  await ana.click('[data-a="next"]');
  await ben.waitFor(`document.querySelector('[data-a="pick"]')`);
  check('round 2: Ben guesses, and Ana can skip his turn if he’s away', await ben.has('[data-a="pick"]') && await ana.has('[data-a="skip"]'));

  console.log('--- 3. The leader’s page goes quiet');
  ana.kill(); const quiet = Date.now();
  const lead = who => `(() => { const l = [...document.querySelectorAll('.pl li')].find(li => li.querySelector('.tag.lead')); return l && l.querySelector('.n').textContent === ${JSON.stringify(who)}; })()`;
  const took = await ben.waitFor(lead('You'), 200000);
  check('Ben takes over after about two minutes', !!took, `after ${Math.round((Date.now() - quiet) / 1000)} s`);
  check('and can remove players', (await rail(ben)).kicks === 2, String((await rail(ben)).kicks));
  // Ben reloads: his fresh page must not hand the lead back to Ana, who is still gone.
  await ben.send('Page.reload', { ignoreCache: true }); await wait(1500); await ben.waitFor(`document.querySelector('.steps')`, 6000);
  check('Ben keeps the lead after reloading', !!(await ben.waitFor(lead('You'), 5000)), JSON.stringify(await rail(ben)));

  console.log('--- 4. Ana comes back');
  await wait(2000);
  const ana2 = await player('Ana', { base, profile: path.join(scratch, 'edge-ana2'), port: 9338 });
  await ana2.go(`${base}/?as=Ana#table-${code}`); await ana2.waitFor(`document.querySelector('.steps')`);
  const back = Date.now();
  check('Ana gets the lead back as soon as her page opens', !!(await ben.waitFor(lead('Ana'), 20000)), `${Math.round((Date.now() - back) / 1000)} s after loading`);
  check('Ben loses the remove buttons', (await rail(ben)).kicks === 0);
  check('Ana’s page agrees she leads', (await rail(ana2)).leader.join() === 'You');

  console.log('--- 5. The leader leaves');
  check('leaving mid-game asks first', await ana2.confirm('[data-a="leave"]'));
  check('Ben leads at once', !!(await ben.waitFor(lead('You'), 5000)));
  check('with two seated the game pauses, and Ben can take everyone back to the lobby', await ben.waitFor(`document.querySelector('.stage h2')?.textContent === 'Game paused' && !!document.querySelector('[data-a="lobby"]')`, 5000) === true);
  const errs = [ana, ana2, ben].flatMap(p => p.errors);
  check('no page errors', !errs.length, errs.join(' / ').slice(0, 300));
} catch (e) { check('test ran to the end', false, e.stack); }
finish();
