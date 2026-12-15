// The mode screen, Parameter Sniffing and Phrases, played in headless Edge against a private server.
// Mode screen: Ana (leader) and Ben. Parameter Sniffing: Ana, Ben, Cal and Dan, each in a browser.
// Phrases: Ana, with Ben and Cal as seats. The deck is fast-forwarded through the server API to reach the vote.
// Usage: node test-modes.mjs <appDir> <scratchDir> [screen|sniff|phrases|all]
import path from 'node:path';
import fs from 'node:fs';
import { server, player, newTable, chooseMode, check, finish, wait } from './harness.mjs';

const [app, scratch, which = 'all'] = process.argv.slice(2);
const shots = path.join(scratch, 'shots-modes'); fs.mkdirSync(shots, { recursive: true });
const shot = (p, n) => p.shot(path.join(shots, n + '.png'));
// The page scrambles the sniffer and the parameter; the test reads them the same way the page does.
const unseal = (s, key) => { const t = Buffer.from(String(s), 'base64').toString().split('').reverse().join(''), i = t.indexOf('|'); return t.slice(0, i) === String(key) ? t.slice(i + 1) : null; };
// A deck played to the end: the first `won` cards won, the rest passed (one card each).
const finishedDeck = (n, won = n) => Array.from({ length: n }, (_, i) => ({ word: 'card' + i, guess: 'card' + i, outcome: i < won ? 'correct' : 'pass', by: 'u-ana', practice: false, clues: [] }));
let port = 9340;
const mk = (s, name) => player(name, { base: s.base, profile: path.join(scratch, 'edge-modes-' + name + port), port: port++ });
const join = async (p, base, code) => { await p.go(`${base}/?as=${p.name}#table-${code}`); await p.waitFor(`document.querySelector('[data-a="join"]')`); await p.click('[data-a="join"]'); };

async function screenPart(s) {
  console.log('=== MODE SCREEN');
  const ana = await mk(s, 'Ana'); await ana.go(s.base + '/?as=Ana');
  await ana.waitFor(`document.querySelector('[data-a="create"]')`); await ana.click('[data-a="create"]');
  const code = await ana.waitFor(`location.hash.startsWith('#table-') && document.querySelector('.modes') ? location.hash.slice(7) : ''`);
  const tiles = () => ana.run(`[...document.querySelectorAll('.mode')].map(m => ({ name: m.querySelector('.mname').childNodes[0].textContent.trim(), open: m.querySelector('.mhead').getAttribute('aria-expanded') === 'true', shown: !m.querySelector('.mdetail').hidden, choose: !!m.querySelector('.mdetail:not([hidden]) [data-a="chooseMode"]') }))`);
  let t = await tiles();
  check('a new table opens on three mode tiles', t.map(x => x.name).join(', ') === 'Classic, Phrases, Parameter Sniffing', t.map(x => x.name).join(', '));
  check('with none opened and nothing chosen yet', t.every(x => !x.open && !x.shown) && (await s.table(code)).phase === 'mode');
  check('each tile has a short description', (await ana.run(`[...document.querySelectorAll('.mshort')].every(e => e.textContent.length > 15)`)) === true);
  await shot(ana, 'screen-1-closed');
  await ana.run(`document.getElementById('mh-classic').focus()`);
  await ana.click('[data-a="modeInfo"][data-id="classic"]');
  t = await tiles();
  check('opening Classic shows its details and Choose this mode', t[0].open && t[0].shown && t[0].choose && t.slice(1).every(x => !x.shown), JSON.stringify(t[0]));
  check('focus stays on the tile', await ana.run(`document.activeElement?.id`) === 'mh-classic');
  await ana.click('[data-a="modeInfo"][data-id="sniff"]');
  t = await tiles();
  check('opening another closes the first', !t[0].open && t[2].open && t[2].choose, JSON.stringify(t));
  await ana.click('[data-a="modeInfo"][data-id="sniff"]');
  check('clicking an open tile closes it', (await tiles()).every(x => !x.open));
  await ana.click('[data-a="modeInfo"][data-id="phrases"]'); await shot(ana, 'screen-2-open');

  const ben = await mk(s, 'Ben'); await join(ben, s.base, code);
  await ben.waitFor(`document.querySelector('.modes')`);
  check('Ben, seated, sees the same tiles and is told Ana is choosing', /Ana is choosing/.test(await ben.text('.stage .sub')));
  await ben.click('[data-a="modeInfo"][data-id="sniff"]');
  check('Ben can read a mode but not choose it', !(await ben.has('[data-a="chooseMode"]')) && /Only the room leader can choose/.test(await ben.text('.mode.open')));
  await ben.run(`(() => { const b = document.createElement('button'); b.dataset.a = 'chooseMode'; b.dataset.id = 'phrases'; document.body.append(b); b.click(); b.remove(); })()`); await wait(1200);
  check('a forged choice from Ben does nothing', (await s.table(code)).phase === 'mode');
  await ana.click('[data-a="chooseMode"][data-id="phrases"]');
  check('choosing moves both on to the room setup', !!(await ben.waitFor(`!document.querySelector('.modes') && document.querySelector('.lname')?.textContent === 'Phrases'`, 4000)) && (await ana.text('.lname')) === 'Phrases');
  check('the leader can change the mode, Ben can’t', await ana.has('[data-a="changeMode"]') && !(await ben.has('[data-a="changeMode"]')));
  await shot(ana, 'screen-3-lobby');
  await ana.click('[data-a="changeMode"]');
  check('Change mode goes back to the tiles for both', !!(await ben.waitFor(`!!document.querySelector('.modes')`, 4000)) && await ana.has('.modes'));
  check('with the current mode marked and opened for the leader', /Current/.test(await ana.text('.mode.open .mname')) && (await ana.text('.mode.open .mname')).startsWith('Phrases'));
  await chooseMode(ana, 'classic');
  check('a different choice sticks', (await s.table(code)).mode === 'classic' && (await ana.text('.lname')) === 'Classic');
  // Phone width and dark mode, for the screenshots.
  await ana.click('[data-a="changeMode"]'); await ana.click('[data-a="modeInfo"][data-id="sniff"]');
  await ana.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
  await ana.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  await wait(600); await shot(ana, 'screen-4-phone-dark');
  check('no sideways scroll at phone width', await ana.run(`document.documentElement.scrollWidth <= 375`) === true, String(await ana.run(`document.documentElement.scrollWidth`)));
  const errs = [ana, ben].flatMap(p => p.errors);
  check('no page errors', !errs.length, errs.join(' / ').slice(0, 300));
  ana.kill(); ben.kill();
}

async function sniffPart(s) {
  console.log('=== PARAMETER SNIFFING');
  const ana = await mk(s, 'Ana'); await ana.go(s.base + '/?as=Ana');
  const code = await newTable(ana, 'sniff');
  const ben = await mk(s, 'Ben'), cal = await mk(s, 'Cal'), dan = await mk(s, 'Dan');
  for (const p of [ben, cal]) await join(p, s.base, code);
  await ana.waitFor(`document.querySelectorAll('.pl li').length === 3`);
  const all = [ana, ben, cal, dan], byId = id => all.find(p => p.id === id);
  const seatedPages = async () => { const ids = await s.seated(code); return all.filter(p => ids.includes(p.id)); };
  // Asked of a page still at the table: one that has left keeps its last player list, and may name itself.
  const leaderPage = async () => { for (const p of all) if (await p.run(`location.hash.startsWith('#table-') && !!document.querySelector('.pl')`)) return byId(await p.run(`leader()`)) || p; return ana; };

  console.log('--- 1. Room setup');
  check('3 players can’t start it', await ana.run(`document.querySelector('[data-a="start"]').disabled`) === true && /needs at least 4 players/.test(await ana.text('.stage')));
  check('it offers rounds, not deck size', await ana.has('#rounds') && !(await ana.has('#deck')) && /topics at this level/.test(await ana.text('.stage')));
  await join(dan, s.base, code);
  check('a fourth person and it can start', !!(await ana.waitFor(`document.querySelector('[data-a="start"]')?.disabled === false`, 4000)));
  await ana.run(`(() => { const s = document.getElementById('rounds'); s.value = '5'; s.dispatchEvent(new Event('change', { bubbles: true })); })()`); await wait(800);
  check('the leader picks 5 rounds', (await s.table(code)).rounds === 5);
  await ana.click('[data-a="start"]');
  for (const p of all) await p.waitFor(`document.querySelector('.sq')`);

  // What a deal holds, read the way the page reads it.
  const deal = async () => { const t = await s.table(code), key = `${t.game}.${t.history.length}.${t.deal}`, sn = unseal(t.sn, key), sx = Number(unseal(t.sx, key));
    return { t, key, sniffer: sn, secret: sx, word: t.grid[sx] }; };
  // Plays the clue step: each turn, the player whose box is showing locks in their word.
  const WORDS = ['quasar', 'origami', 'tundra', 'gazebo', 'monsoon', 'falafel', 'yodel', 'pixel'];
  const playClues = async (pick = id => null) => {
    for (let k = 0; k < 10; k++) {
      const t = await s.table(code); if (t.phase !== 'sclues') return t;
      const next = await ana.run(`sround().next`), p = byId(next);
      if (!p) { await wait(500); continue; }
      await p.waitFor(`!!document.getElementById('cluein')`, 5000);
      for (const w of [pick(next), ...WORDS.slice(k % 4)].filter(Boolean)) {
        await p.submit('cluef', 'cluein', w);
        if (!(await p.run(`!!document.getElementById('cluein')`))) break;
      }
    }
    return s.table(code);
  };
  const voteAll = async target => { for (const p of await seatedPages()) { await p.waitFor(`document.querySelector('.suspects')`, 6000); await p.click(`.sus[data-id="${target(p.id)}"]`); } };
  const reveal = async () => { const L = await leaderPage(); await L.waitFor(`document.querySelector('[data-a="sreveal"]')?.disabled === false`, 6000); await L.click('[data-a="sreveal"]'); };

  console.log('--- 2. Round 1: the sniffer is caught and misses');
  let d = await deal();
  check('a sniffer and a parameter are dealt', ['u-ana', 'u-ben', 'u-cal', 'u-dan'].includes(d.sniffer) && d.secret >= 0 && d.secret < 16 && d.t.grid.length === 16, `${d.sniffer}, ${d.word}`);
  check('the table doesn’t carry them in plain text', !d.t.sn.includes(d.sniffer) && !String(d.t.sx).includes(d.word));
  const views = {}; for (const p of all) views[p.name] = await p.run(`({ hit: document.querySelector('.rrow.hit .rw')?.textContent || null, nul: !!document.querySelector('.sqcode .nul') })`);
  check('only the sniffer’s screen hides the parameter', all.every(p => p.id === d.sniffer ? views[p.name].hit === null && views[p.name].nul : views[p.name].hit === d.word), JSON.stringify(views));
  check('only the player whose turn it is has a clue box', (await Promise.all(all.map(p => p.has('#cluein')))).filter(Boolean).length === 1);
  // The first player who knows the word tries to say it; the next tries to repeat a clue in another form.
  const first = await ana.run(`sround().next`), fp = byId(first);
  if (first !== d.sniffer) {
    await fp.submit('cluef', 'cluein', d.word);
    check('saying the word itself is refused', /word itself/.test(await fp.text('#toast')) && await fp.has('#cluein'), await fp.text('#toast'));
  }
  await fp.submit('cluef', 'cluein', 'Quasar');
  const second = await ana.run(`sround().next`), sp = byId(second);
  await sp.waitFor(`!!document.getElementById('cluein')`, 5000);
  await sp.submit('cluef', 'cluein', 'quasars');
  check('repeating a clue in another form is refused', /Already said/.test(await sp.text('#toast')) && await sp.has('#cluein'), await sp.text('#toast'));
  check('the clue log shows who said what, in order', /Quasar/.test(await cal.text('.qlog')) && (await cal.run(`document.querySelectorAll('.qlog li').length`)) >= 2);
  await shot(byId(d.sniffer), 'sniff-1-sniffer'); await shot(all.find(p => p.id !== d.sniffer), 'sniff-2-knows');
  await playClues();
  check('after the last clue the table talks', !!(await ana.waitFor(`document.querySelector('.qtimer')`, 5000)) && /Vote opens in \d:\d\d/.test(await ana.text('.qtimer')), await ana.text('.qtimer'));
  await (await leaderPage()).click('[data-a="sopen"]');
  check('the leader can open the vote early', (await s.table(code)).phase === 'svote');
  check('vote buttons carry a session id', /spid \d+/.test(await ben.text('.suspects')));
  await voteAll(id => id === d.sniffer ? ['u-ana', 'u-ben', 'u-cal', 'u-dan'].find(x => x !== id) : d.sniffer);
  await reveal();
  const sp1 = byId(d.sniffer);
  check('caught: the sniffer gets the guessing grid', !!(await sp1.waitFor(`document.querySelectorAll('button.rrow').length === 16`, 5000)));
  check('the others are told they were caught', /was caught/.test(await all.find(p => p.id !== d.sniffer).text('.stage h2')));
  const wrongI = d.secret === 0 ? 1 : 0;
  await sp1.click(`button.rrow[data-i="${wrongI}"]`);
  const other = all.find(p => p.id !== d.sniffer);
  await other.waitFor(`document.querySelector('.verdict')`, 5000);
  check('a wrong guess: the team wins the round', /Sniffer caught/.test(await other.text('.verdict')) && /Everyone else scores 1/.test(await other.text('.stage')), await other.text('.verdict'));
  const pts1 = await other.run(`sniffScores()`);
  check('everyone but the sniffer has 1 point', Object.keys(pts1).length === 3 && !pts1[d.sniffer] && Object.values(pts1).every(v => v === 1), JSON.stringify(pts1));
  await shot(other, 'sniff-3-result');

  console.log('--- 3. Round 2: caught, but names the word');
  const last = d.sniffer;
  await (await leaderPage()).click('[data-a="snext"]');
  d = await deal();
  check('a new sniffer, not last round’s', d.sniffer && d.sniffer !== last, `${last} then ${d.sniffer}`);
  await playClues();
  await (await leaderPage()).waitFor(`document.querySelector('[data-a="sopen"]')`, 5000); await (await leaderPage()).click('[data-a="sopen"]');
  await voteAll(id => id === d.sniffer ? ['u-ana', 'u-ben', 'u-cal', 'u-dan'].find(x => x !== id) : d.sniffer);
  await reveal();
  await byId(d.sniffer).waitFor(`document.querySelectorAll('button.rrow').length === 16`, 5000);
  await byId(d.sniffer).click(`button.rrow[data-i="${d.secret}"]`);
  const o2 = all.find(p => p.id !== d.sniffer); await o2.waitFor(`document.querySelector('.verdict')`, 5000);
  check('the right guess: the sniffer scores 1', /named the word/.test(await o2.text('.verdict')) && (await o2.run(`sniffScores()`))[d.sniffer] === (pts1[d.sniffer] || 0) + 1, await o2.text('.verdict'));

  console.log('--- 4. Round 3: the vote splits and the sniffer gets away, after the timer');
  await (await leaderPage()).click('[data-a="snext"]');
  d = await deal(); const before3 = await ana.run(`sniffScores()`);
  await playClues();
  const talk = Date.now();
  check('the vote opens by itself when the 90-second timer runs out', !!(await ana.waitFor(`document.querySelector('.suspects')`, 110000)), `${Math.round((Date.now() - talk) / 1000)} s`);
  const ring = ['u-ana', 'u-ben', 'u-cal', 'u-dan'];
  await voteAll(id => ring[(ring.indexOf(id) + 1) % 4]);
  await reveal();
  const o3 = all.find(p => p.id !== d.sniffer); await o3.waitFor(`document.querySelector('.verdict')`, 5000);
  check('a tie: the sniffer gets away and scores 2', /got away/.test(await o3.text('.verdict')) && (await o3.run(`sniffScores()`))[d.sniffer] === (before3[d.sniffer] || 0) + 2, await o3.text('.verdict'));
  await shot(o3, 'sniff-4-escaped');

  console.log('--- 5. The sniffer leaves mid-round');
  await (await leaderPage()).click('[data-a="snext"]');
  d = await deal(); const left = byId(d.sniffer), topic = d.t.topic;
  await left.confirm('[data-a="leave"]');
  const stay = all.filter(p => p !== left);
  const fresh = await stay[0].waitFor(`(() => { const t = document.querySelector('.sqcode .str')?.textContent; return t && t !== ${JSON.stringify(`'${topic}'`)} ? t : ''; })()`, 6000);
  const d5 = await deal();
  check('the round is dealt again, with a new topic and a seated sniffer', !!fresh && d5.t.deal === 1 && stay.some(p => p.id === d5.sniffer), `${topic} -> ${d5.t.topic}, deal ${d5.t.deal}, sniffer ${d5.sniffer}`);
  check('and everyone is told why', /dealt again/.test(await stay[0].text('#toast')), await stay[0].text('#toast'));

  console.log('--- 6. The last round ends on the leaderboard');
  const t6 = await s.table(code), scores = await stay[0].run(`sniffScores()`), top = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  // Two made-up finished rounds bring the game to 5; then the leader asks for the final scores.
  const fake = i => ({ topic: 'x' + i, word: 'y', sniffer: 'u-nobody', clues: [], votes: {}, caught: false, guess: null, outcome: 'escaped', points: {}, practice: false });
  await s.update(code, { history: [...t6.history, fake(1), fake(2)], phase: 'sresult' });
  const L6 = await leaderPage();
  check('the leader sees Final scores', !!(await L6.waitFor(`document.querySelector('[data-a="snext"]')?.textContent === 'Final scores'`, 5000)));
  await L6.click('[data-a="snext"]');
  await stay[0].waitFor(`document.querySelector('.board')`, 5000);
  check('the leaderboard names the winner', new RegExp(`(${top[0] === stay[0].id ? 'You' : nameOf(top[0])}).*(win|share)`).test(await stay[0].text('.stage .sub')), await stay[0].text('.stage .sub'));
  await shot(stay[0], 'sniff-5-over');
  const errs = all.flatMap(p => p.errors);
  check('no page errors', !errs.length, errs.join(' / ').slice(0, 300));
  for (const p of all) p.kill();
}
const nameOf = id => id.slice(2, 3).toUpperCase() + id.slice(3);

async function phrasesPart(s) {
  console.log('=== PHRASES');
  const ana = await mk(s, 'Ana'); await ana.go(s.base + '/?as=Ana');
  const code = await newTable(ana, 'phrases');
  await s.seat(code, 'Ben'); await s.seat(code, 'Cal');
  check('the room setup counts phrases', /\d+ phrases in this deck/.test(await ana.text('.stage')), (await ana.text('.stage')).match(/\d+ \w+ in this deck/)?.[0]);
  await ana.waitFor(`document.querySelector('[data-a="start"]')?.disabled === false`, 4000);
  await ana.click('[data-a="start"]'); await ana.waitFor(`document.querySelector('.steps')`);
  await s.update(code, { skip: 1, phase: 'clues', pick: 0, word: 'hot air balloon' });
  await ana.waitFor(`document.getElementById('cluein')`, 5000);
  check('the card shows the phrase in the smaller size', await ana.has('.mystery .w.ph'));
  const mine = async () => (await s.clues(code)).filter(c => c.by === 'u-ana').map(c => c.text);
  for (const [w, msg] of [['one two three four', 'Three words at most'], ['one-two-three-four', 'Three words at most'], ['!!!', 'Include at least one word']]) {
    await ana.submit('cluef', 'cluein', w);
    const tt = await ana.text('#toast');
    check(`"${w}" is refused`, !(await mine()).length && tt.includes(msg), tt);
  }
  for (const clue of ['big-apple pie!', 'BigApple & tree', 'Sweet treat now']) {
    await ana.submit('cluef', 'cluein', clue);
    check(`phrase clue accepts ${clue}`, (await mine()).join() === clue, (await mine()).join());
  }
  await s.clue(code, 'u-cal', 'basket ride');
  await ana.click('[data-a="review"]');

  console.log('--- Dupes between phrase clues');
  await ana.waitFor(`document.querySelector('[data-a="show"]')`, 10000);
  const t = await s.table(code), r = (t.history || []).length;
  await s.update(code, { word: 'piece of cake' });
  const extra = { 'u-t1': 'yellow zebra', 'u-t2': 'zebra stripe', 'u-t3': 'cakes', 'u-t4': 'easy task', 'u-t5': 'the end', 'u-t6': 'an ending', 'u-t7': 'simple', 'u-t8': 'pieceful', 'u-t12': 'GREEN birthday-party!', 'u-t13': 'birthday party hats', 'u-t14': 'solo', 'u-t15': 'solo' };
  for (const [by, text] of Object.entries(extra)) await s.post('/api/write', { op: 'set', path: `tables/${code}/clues/${t.game}-${r}-${by}`, data: { game: t.game, round: r, by, text } });
  await ana.waitFor(`[...document.querySelectorAll('.clue .t')].some(e => e.textContent === 'pieceful')`, 5000);
  const cards = await ana.run(`Object.fromEntries([...document.querySelectorAll('.clues .clue')].map(c => [c.querySelector('.t').textContent, { out: c.classList.contains('out'), why: c.querySelector('.why')?.textContent || '', stamp: c.querySelector('.stamp')?.textContent || '' }]))`);
  const say = w => `${w}: ${cards[w]?.out ? 'struck' : 'kept'}${cards[w]?.why ? ' (' + cards[w].why + ', ' + cards[w].stamp + ')' : ''}`;
  check('one shared word stays', !cards['yellow zebra']?.out && !cards['zebra stripe']?.out, `${say('yellow zebra')}; ${say('zebra stripe')}`);
  check('two shared words are dupes', cards['GREEN birthday-party!']?.out && cards['birthday party hats']?.out, `${say('GREEN birthday-party!')}; ${say('birthday party hats')}`);
  check('matching single-word clues stay', !cards.solo?.out, say('solo'));
  check('one shared word in another form stays', !cards['the end']?.out && !cards['an ending']?.out, `${say('the end')}; ${say('an ending')}`);
  check('"cakes" uses a word from "piece of cake"', cards.cakes?.out && /word from the phrase/.test(cards.cakes.why), say('cakes'));
  check('"pieceful" contains a word from the phrase', cards.pieceful?.out, say('pieceful'));
  check('"easy task" and "simple" stay', cards['easy task'] && !cards['easy task'].out && cards.simple && !cards.simple.out, `${say('easy task')}; ${say('simple')}`);
  // A clue of only little words is checked against every word of the phrase; little words don't make clues dupes.
  await s.update(code, { word: 'wake up early' });
  for (const [by, text] of Object.entries({ 'u-t9': 'up', 'u-t10': 'not moving', 'u-t11': 'not fun' })) await s.post('/api/write', { op: 'set', path: `tables/${code}/clues/${t.game}-${r}-${by}`, data: { game: t.game, round: r, by, text } });
  await ana.waitFor(`[...document.querySelectorAll('.clue .t')].some(e => e.textContent === 'not fun')`, 5000);
  const c2 = await ana.run(`Object.fromEntries([...document.querySelectorAll('.clues .clue')].map(c => [c.querySelector('.t').textContent, { out: c.classList.contains('out'), why: c.querySelector('.why')?.textContent || '' }]))`);
  check('"up" alone is too close to "wake up early"', c2.up?.out && /word from the phrase/.test(c2.up.why), JSON.stringify(c2.up));
  check('"not moving" and "not fun" aren\'t dupes over "not"', c2['not moving'] && !c2['not moving'].out && c2['not fun'] && !c2['not fun'].out, JSON.stringify([c2['not moving'], c2['not fun']]));

  console.log('--- Guessing a phrase');
  const guessAs = async (word, g) => {
    await s.update(code, { history: [], skip: 0, phase: 'guess', word, shown: [] });
    await ana.waitFor(`!!document.getElementById('guessin') && !document.querySelector('#guessf [type=submit]').disabled`, 5000);
    await ana.submit('guessf', 'guessin', g);
    for (let i = 0; i < 20; i++) { const d = await s.table(code); if (d.phase === 'result') { await ana.waitFor(`!!document.querySelector('.verdict')`, 3000); await wait(800); return d.history.at(-1).outcome; } await wait(250); }
    return 'no result';
  };
  for (const [g, want, p] of [['Piece of the cake!', 'correct', 'piece of cake'], ['pieces of cake', 'correct', 'piece of cake'], ['piece cake', 'wrong', 'piece of cake'],
    ['the ball is in your court', 'correct', "ball's in your court"], ["the jury's still out", 'correct', 'the jury is still out'], ['devils advocate', 'correct', "devil's advocate"]]) {
    const o = await guessAs(p, g);
    check(`"${g}" for "${p}" is ${want}`, o === want, o);
  }
  check('no page errors', !ana.errors.length, ana.errors.join(' / ').slice(0, 300));
  ana.kill();
}

try {
  const s = await server(app, path.join(scratch, 'data-modes'), 39014);
  if (which === 'all' || which === 'screen') await screenPart(s);
  if (which === 'all' || which === 'sniff') await sniffPart(s);
  if (which === 'all' || which === 'phrases') await phrasesPart(s);
} catch (e) { check('test ran to the end', false, e.stack); }
finish();
