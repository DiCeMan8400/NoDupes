// People leaving and joining mid-game, with four players in four headless Edge browsers on a private server.
// Usage: node test-people.mjs <appDir> <scratchDir>
import path from 'node:path';
import { server, player, newTable, playRound, guesserOf, check, finish, wait } from './harness.mjs';

const [app, scratch] = process.argv.slice(2);
try {
  const s = await server(app, path.join(scratch, 'data-people'), 39010), base = s.base;
  const mk = (n, i) => player(n, { base, profile: path.join(scratch, 'edge-people-' + n), port: 9380 + i });
  const ana = await mk('Ana', 0); await ana.go(base + '/?as=Ana');

  console.log('--- 1. A table of people');
  check('the start page has no solo-with-bots option', !(await ana.has('[data-a="solo"]')) && !/\bbots?\b/i.test(await ana.text('.hero')), (await ana.text('.hero')).match(/[^.]*\bbots?\b[^.]*/i)?.[0] || '');
  const code = await newTable(ana, 'classic');
  check('one person can’t start', await ana.run(`document.querySelector('[data-a="start"]').disabled`) === true);
  check('there is no Add a bot', !(await ana.has('[data-a="addBot"]')) && !/\bbots?\b/i.test(await ana.text('#app')), (await ana.text('#app')).match(/[^.]*\bbots?\b[^.]*/i)?.[0] || '');
  const [ben, cal, dan] = [await mk('Ben', 1), await mk('Cal', 2), await mk('Dan', 3)];
  for (const p of [ben, cal]) { await p.go(`${base}/?as=${p.name}#table-${code}`); await p.waitFor(`document.querySelector('[data-a="join"]')`); await p.click('[data-a="join"]'); }
  check('three people can start', !!(await ana.waitFor(`document.querySelector('[data-a="start"]')?.disabled === false`, 5000)));

  console.log('--- 2. Two people removed while one of them is guessing');
  await ana.click('[data-a="start"]'); await ana.waitFor(`document.querySelector('.steps')`);
  await s.update(code, { skip: 1 });
  check('Ben is guessing', guesserOf(await s.table(code)) === 'u-ben');
  await ana.waitFor(`document.querySelectorAll('[data-a="kick"]').length === 2`);
  await ana.click('[data-a="kick"][data-id="u-ben"]');
  check('removing someone asks first', await ana.run(`document.querySelector('[data-a="kick"][data-id="u-ben"]').textContent`) === 'Remove?' && (await s.seated(code)).includes('u-ben'));
  await ana.click('[data-a="kick"][data-id="u-ben"]');
  check('and a second click removes them', !(await s.seated(code)).includes('u-ben'));
  await ana.confirm('[data-a="kick"][data-id="u-cal"]');
  check('the game pauses', await ana.waitFor(`document.querySelector('.stage h2')?.textContent === 'Game paused'`, 4000) === true && /you’re the only one/.test(await ana.text('.stage .sub')));
  const frozen = JSON.stringify(await s.table(code)); await wait(4000);
  check('nothing moves while paused', JSON.stringify(await s.table(code)) === frozen);

  console.log('--- 3. People take seats again');
  await cal.waitFor(`document.querySelector('[data-a="join"]')`); await cal.click('[data-a="join"]');
  await dan.go(`${base}/?as=Dan#table-${code}`); await dan.waitFor(`document.querySelector('[data-a="join"]')`); await dan.click('[data-a="join"]');
  check('with three seated, Ana is told Ben left', await ana.waitFor(`document.querySelector('.stage h2')?.textContent === 'Ben left the table'`, 5000) === true, await ana.text('.stage h2'));
  check('Cal is told Ana will pass the turn on', /Waiting for Ana to pass the turn/.test(await cal.text('.stage')) && !(await cal.has('[data-a="handOn"]')));
  await ana.click('[data-a="handOn"]');
  let t = await s.table(code), seated = await s.seated(code);
  check('the turn goes to a seated person', t.phase === 'pick' && seated.includes(guesserOf(t)), `guesser ${guesserOf(t)}`);
  const r1 = await playRound(s, code, [ana, cal, dan]);
  check('the round plays out', !!r1 && seated.includes(r1.history.at(-1).by), r1 ? `${r1.history.at(-1).by} guessed "${r1.history.at(-1).guess}"` : 'timed out');
  check('Ben is out of the order', !(r1?.order || []).includes('u-ben'), (r1?.order || []).join());

  console.log('--- 4. Too few on the result screen');
  await ana.waitFor(`document.querySelector('[data-a="next"]')`);
  await ana.confirm('[data-a="kick"][data-id="u-cal"]');
  check('Next round is blocked with two seated', await ana.waitFor(`document.querySelector('[data-a="next"]')?.disabled === true`, 3000) === true);
  check('and it says why', /next round needs at least 3 players/.test(await ana.text('.stage')));
  check('Cal, now watching, can take a seat from the result screen', !!(await cal.waitFor(`document.querySelector('[data-a="join"]')`, 4000)));
  await cal.click('[data-a="join"]');
  check('which unblocks Next round', await ana.waitFor(`document.querySelector('[data-a="next"]')?.disabled === false`, 20000) === true);

  console.log('--- 5. Next round rotates');
  const before = await s.table(code), prev = before.history.at(-1).by, s5 = await s.seated(code);
  await ana.click('[data-a="next"]');
  t = await s.table(code);
  const expect = (() => { const old = before.order, i = old.indexOf(prev); for (let k = 1; k <= old.length; k++) { const c = old[(i + k) % old.length]; if (s5.includes(c)) return c; } return t.order[0]; })();
  check('the next seated person guesses', t.phase === 'pick' && guesserOf(t) === expect, `previous ${prev}, now ${guesserOf(t)}, expected ${expect}`);
  check('the order is exactly the seated people', t.order.length === s5.length && s5.every(x => t.order.includes(x)), t.order.join());
  const r2 = await playRound(s, code, [ana, cal, dan]);
  check('round 2 plays out', !!r2 && r2.history.length === 2, r2 ? `${r2.history.at(-1).by} guessed "${r2.history.at(-1).guess}"` : 'timed out');

  console.log('--- 6. A round never freezes in Clues');
  // Ben comes back; then round 3 with Ana guessing: Cal and Dan write, and Ana removes Ben, who hadn't.
  await ben.waitFor(`document.querySelector('[data-a="join"]')`, 4000); await ben.click('[data-a="join"]');
  await ana.waitFor(`document.querySelector('[data-a="next"]')?.disabled === false`, 20000); await ana.click('[data-a="next"]');
  t = await s.table(code);
  await s.update(code, { skip: ((t.order.indexOf('u-ana') - t.history.length) % t.order.length + t.order.length) % t.order.length });
  await ana.waitFor(`document.querySelector('[data-a="pick"]')`, 5000); await ana.click('[data-a="pick"]');
  for (const [p, w] of [[cal, 'violin'], [dan, 'trumpet']]) { await p.waitFor(`document.getElementById('cluein')`); await p.submit('cluef', 'cluein', w); }
  check('with Ben still writing, the round waits', (await s.table(code)).phase === 'clues');
  await ana.confirm('[data-a="kick"][data-id="u-ben"]');
  check('removing the last one still writing moves the round on', !!(await cal.waitFor(`document.querySelector('[data-a="show"]')`, 5000)), (await s.table(code)).phase);
  // Everyone but the guesser leaves; two people sit down and are told to wait for the next round.
  await cal.click('[data-a="show"]');
  await ana.waitFor(`document.getElementById('guessin')`, 5000);
  await ana.confirm('[data-a="kick"][data-id="u-cal"]'); await ana.confirm('[data-a="kick"][data-id="u-dan"]');
  // Back to an empty Clues step of the same round, as if they had left before writing.
  t = await s.table(code);
  for (const d of (await s.get(`/api/col?path=tables/${code}/clues`)).docs) if (d.data.game === t.game && d.data.round === t.history.length) await s.post('/api/write', { op: 'delete', path: `tables/${code}/clues/${d.id}` });
  await s.update(code, { phase: 'clues', shown: [] });
  for (const p of [cal, dan]) { await p.waitFor(`document.querySelector('[data-a="join"]')`, 4000); await p.click('[data-a="join"]'); }
  check('with nobody else left to write, the newcomers write this round’s clues', !!(await cal.waitFor(`!!document.getElementById('cluein')`, 5000)) && !!(await dan.waitFor(`!!document.getElementById('cluein')`, 5000)));
  const r3 = await playRound(s, code, [ana, cal, dan]);
  check('and the round finishes', !!r3 && r3.history.length === 3, r3 ? `${r3.history.at(-1).by} guessed "${r3.history.at(-1).guess}"` : 'timed out');

  console.log('--- 7. Late clicks and bad data');
  await ana.waitFor(`document.querySelector('[data-a="next"]')?.disabled === false`, 20000); await ana.click('[data-a="next"]');
  t = await s.table(code);
  const g4 = guesserOf(t), gp = [ana, cal, dan].find(p => p.id === g4);
  if (g4 !== 'u-ana') {
    await ana.waitFor(`document.querySelector('[data-a="skip"]')`, 4000);
    await gp.click('[data-a="pick"]');
    // Ana's Skip, drawn before the pick landed, arrives after it.
    await ana.run(`(() => { const b = document.createElement('button'); b.dataset.a = 'skip'; document.body.append(b); b.click(); b.remove(); })()`); await wait(1500);
    t = await s.table(code);
    check('a Skip that lands after the pick does nothing', t.phase === 'clues' && guesserOf(t) === g4, `phase ${t.phase}, guesser ${guesserOf(t)}`);
  }
  await s.update(code, { history: [...(await s.table(code)).history, null, 'junk', { word: 7, clues: 'x' }] });
  await wait(1500);
  check('a malformed write doesn’t freeze the table', await ana.run(`!!document.querySelector('.steps') || !!document.querySelector('.verdict')`) === true && !/went wrong/.test(await ana.text('.stage')), (await ana.text('.stage h2')));
  await s.update(code, { order: 'nonsense' });
  await wait(1000);
  check('nor does a broken turn order', await ana.run(`!!document.querySelector('.stage h2')`) === true, await ana.text('.stage h2'));
  const errs = [ana, ben, cal, dan].flatMap(p => p.errors);
  check('no page errors', !errs.length, errs.join(' / ').slice(0, 300));
} catch (e) { check('test ran to the end', false, e.stack); }
finish();
