// Word forms and the one-word clue rules: the page's own matcher, joined-up clues refused, forms struck on the
// review screen, guesses unchanged. Ana plays in headless Edge; Ben and Cal are seats with no browser.
// Usage: node test-forms.mjs <appDir> <scratchDir>
import path from 'node:path';
import fs from 'node:fs';
import { server, player, newTable, check, finish, wait } from './harness.mjs';

const [app, scratch] = process.argv.slice(2);
const shots = path.join(scratch, 'shots-forms'); fs.mkdirSync(shots, { recursive: true });
// Each group is one word in its forms; every pair inside a group must match.
const SAME = [
  'run runs running ran runner', 'bake baked baking baker bakers', 'happy happier happiest happily', 'stop stopped stopping',
  'cry cries cried crying', 'fly flies flying flew flown', 'swim swims swam swum swimming swimmer', 'big bigger biggest',
  'write writes wrote written writing writer', 'mouse mice', 'child children', 'go goes went gone going', 'eat ate eaten eating',
  'answer answered answering', 'power powered', 'teach teacher taught', 'tooth teeth', 'foot feet', 'knife knives', 'leaf leaves',
  'quick quickly', 'dance dancing danced dancer', 'study studies studied studying', 'tree trees', 'potato potatoes',
  'box boxes', 'easy easily', 'sing sang sung singing singer', 'think thought thinking', 'buy bought buying', 'lie lying',
  'Café cafés', 'Apple APPLES'];
// Pairs that only look alike, or are related but not forms of one word: none may match.
const DIFFERENT = ['corn corner', 'moth mother', 'show shower', 'flow flower', 'man manner', 'bell belly', 'ear early',
  'care career', 'even evening', 'dig digest', 'leave leaf', 'see saw', 'rise rose', 'leave left', 'happy happiness',
  'rain rainy', 'snow snowman', 'star start', 'ring spring', 'ham hammer', 'cop copper', 'let letter', 'tall tally', 'sum summer',
  'hug huge', 'plan plane', 'win wine', 'not note', 'cut cute', 'tub tube', 'star stare', 'car care', 'pin pine', 'hop hope'];

try {
  const s = await server(app, path.join(scratch, 'data-forms'), 39013), base = s.base;
  const ana = await player('Ana', { base, profile: path.join(scratch, 'edge-forms'), port: 9339, height: 1400 });
  await ana.go(base + '/?as=Ana');
  await ana.waitFor(`document.querySelector('[data-a="create"]')`);

  console.log('--- 1. The matcher');
  const have = await ana.run(`typeof sameForms`);
  check('the page has a word-form matcher', have === 'function', have);
  const miss = [];
  for (const g of SAME) { const ws = g.split(' '); for (const a of ws) for (const b of ws) if (a < b && await ana.run(`!sameForms(${JSON.stringify(a)}, ${JSON.stringify(b)})`)) miss.push(`${a}/${b}`); }
  check(`forms of the same word match (${SAME.length} words)`, !miss.length, miss.join(', '));
  const wrong = [];
  for (const p of DIFFERENT) { const [a, b] = p.split(' '); if (await ana.run(`sameForms(${JSON.stringify(a)}, ${JSON.stringify(b)})`)) wrong.push(`${a}/${b}`); }
  check(`look-alikes don’t (${DIFFERENT.length} pairs)`, !wrong.length, wrong.join(', '));

  console.log('--- 2. Joined-up clues are refused');
  const code = await newTable(ana, 'classic');
  await s.seat(code, 'Ben'); await s.seat(code, 'Cal');
  await ana.waitFor(`document.querySelector('[data-a="start"]')?.disabled === false`, 4000);
  await ana.click('[data-a="start"]'); await ana.waitFor(`document.querySelector('.steps')`);
  await s.update(code, { skip: 1, phase: 'clues', pick: 0, word: 'bake' });
  await ana.waitFor(`document.getElementById('cluein')`, 5000);
  const mine = async () => (await s.clues(code)).filter(c => c.by === 'u-ana').map(c => c.text);
  for (const [w, msg] of [['big-apple', 'No hyphens'], ['big–apple', 'No hyphens'], ['x-ray', 'No hyphens'], ['BigApple', 'No capitals in the middle'], ['big apple', 'no spaces']]) {
    await ana.submit('cluef', 'cluein', w);
    const t = await ana.text('#toast');
    check(`"${w}" is refused`, !(await mine()).length && t.includes(msg), t);
  }

  console.log('--- 3. Forms on the review screen');
  await s.clue(code, 'u-cal', 'oven');
  await ana.submit('cluef', 'cluein', 'Testing');
  await ana.waitFor(`document.querySelector('[data-a="show"]')`, 8000);
  const t = await s.table(code), r = (t.history || []).length;
  const extra = { 'u-t1': 'baking', 'u-t2': 'running', 'u-t3': 'ran', 'u-t4': 'happier', 'u-t5': 'happily', 'u-t6': 'corner', 'u-t7': 'corn', 'u-t8': 'mice', 'u-t9': 'mouse' };
  for (const [by, text] of Object.entries(extra)) await s.post('/api/write', { op: 'set', path: `tables/${code}/clues/${t.game}-${r}-${by}`, data: { game: t.game, round: r, by, text } });
  await ana.waitFor(`[...document.querySelectorAll('.clue .t')].some(e => e.textContent === 'mouse')`, 5000);
  const cards = await ana.run(`Object.fromEntries([...document.querySelectorAll('.clues .clue')].map(c => [c.querySelector('.t').textContent, { out: c.classList.contains('out'), why: c.querySelector('.why')?.textContent || '' }]))`);
  const say = w => `${w}: ${cards[w]?.out ? 'struck' : 'kept'}${cards[w]?.why ? ' (' + cards[w].why + ')' : ''}`;
  check('"baking" is struck as a form of the mystery word "bake"', cards.baking?.out && /mystery word/.test(cards.baking.why), say('baking'));
  for (const [a, b] of [['running', 'ran'], ['happier', 'happily'], ['mice', 'mouse']])
    check(`"${a}" and "${b}" strike each other`, cards[a]?.out && cards[b]?.out && /form/.test(cards[a].why + cards[b].why), `${say(a)}; ${say(b)}`);
  check('"corner" and "corn" both stay', cards.corner && !cards.corner.out && cards.corn && !cards.corn.out, `${say('corner')}; ${say('corn')}`);
  await ana.run(`document.querySelector('.clues').scrollIntoView({ block: 'start' })`); await wait(400); await ana.shot(path.join(shots, 'review.png'));
  const keep = await ana.run(`(() => { const c = [...document.querySelectorAll('.clues .clue')].find(c => c.querySelector('.t').textContent === 'running'); const b = c?.querySelector('[data-a="toggle"]'); if (!b) return ''; b.click(); return b.textContent; })()`);
  await wait(1200);
  check('Keep it still overrides a form strike', keep === 'Keep it' && await ana.run(`!([...document.querySelectorAll('.clues .clue')].find(c => c.querySelector('.t').textContent === 'running')?.classList.contains('out'))`) === true, keep);

  console.log('--- 4. Guesses are unchanged');
  await s.update(code, { history: [], skip: 0, phase: 'guess', word: 'dance', shown: [] });
  await ana.waitFor(`!!document.getElementById('guessin')`, 5000);
  const hint = await ana.text('.stage .sub');
  check('the guesser sees the letter count without the mystery word', hint.includes('5 letters') && !hint.includes('dance'), hint);
  // Ana is made the guesser of a fresh round on "dance", guesses through the page, and the outcome is read back.
  const guessAs = async (g, word = 'dance') => {
    await s.update(code, { history: [], skip: 0, phase: 'guess', word, shown: [] });
    await ana.waitFor(`!!document.getElementById('guessin') && !document.querySelector('#guessf [type=submit]').disabled`, 5000);
    await ana.submit('guessf', 'guessin', g);
    for (let i = 0; i < 20; i++) { const d = await s.table(code); if (d.phase === 'result') { await ana.waitFor(`!!document.querySelector('.verdict')`, 3000); await wait(800); return d.history.at(-1).outcome; } await wait(250); }
    return 'no result';
  };
  let o = await guessAs('dances');
  check('a plural guess still counts ("dances" for "dance")', o === 'correct', o);
  o = await guessAs('dancing');
  check('another form is still a wrong guess ("dancing" for "dance")', o === 'wrong', o);
  for (const [g, w] of [['cookies', 'cookie'], ['mazes', 'maze'], ['knives', 'knife'], ['mice', 'mouse'], ['potatoes', 'potato']]) {
    o = await guessAs(g, w);
    check(`the plural "${g}" counts for "${w}"`, o === 'correct', o);
  }
  o = await guessAs('dancing');
  const said = await ana.run(`(() => { const s = document.querySelector('.said'); return s && { size: parseFloat(getComputedStyle(s).fontSize), word: getComputedStyle(s.querySelector('b')).fontFamily, text: s.textContent }; })()`);
  check('the result line is large, with the guess in marker', said && said.size >= 21 && /Permanent Marker/.test(said.word) && said.text === 'You guessed dancing', JSON.stringify(said));
  check('no page errors', !ana.errors.length, ana.errors.join(' / ').slice(0, 300));
} catch (e) { check('test ran to the end', false, e.stack); }
finish();
