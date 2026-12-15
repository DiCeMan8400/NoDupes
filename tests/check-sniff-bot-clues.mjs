import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = name => fs.readFileSync(new URL('../public/' + name, import.meta.url), 'utf8');
const source = read('index.html');
const context = vm.createContext({ window: {}, document: { querySelector: () => null } });
for (const file of ['words.js', 'phrases.js', 'topics.js', 'sniff-clues.js']) vm.runInContext(read(file), context);
const start = source.indexOf('const LEVELS =');
const end = source.indexOf('const AVATARS =');
assert(start >= 0 && end > start);
const { topics, sniffBotDeck, sniffBotClue, botGuessFromClues, sameForms, sniffLegal } =
  vm.runInContext(source.slice(start, end) +
    '({ topics: Object.assign({}, ...Object.values(TDECKS)), sniffBotDeck, sniffBotClue, botGuessFromClues, sameForms, sniffLegal })', context);

let rounds = 0;
for (const [topic, grid] of Object.entries(topics)) {
  const vocabulary = sniffBotDeck(topic, grid);
  const uniqueBroad = [];
  for (const clue of vocabulary.broad) if (!uniqueBroad.some(c => sameForms(c, clue))) uniqueBroad.push(clue);
  assert(uniqueBroad.length >= 7, topic + ': insufficient distinct broad clues');
  for (const word of [grid[0], grid.at(-1)]) {
    const shown = [uniqueBroad[0]]; // A human has already spent one broad clue.
    for (let bot = 0; bot < 6; bot++) {
      const clue = bot === 0 ? sniffBotClue(vocabulary, bot, shown) : sniffBotClue(vocabulary, bot, shown, word);
      assert(typeof clue === 'string' && sniffLegal(clue, grid), topic + '/' + word + ': invalid clue ' + clue);
      assert(!shown.some(s => sameForms(s, clue)), topic + '/' + word + ': repeated clue ' + clue);
      shown.push(clue);
    }
    assert.equal(shown[1], sniffBotClue(vocabulary, 0, [uniqueBroad[0]]), 'sniffer has only public inputs');
    rounds++;
  }
}

const focused = [
  ['desserts', 'eclair', ['glazed', 'filled']],
  ['vegetables', 'zucchini', ['spiralized', 'grilled']],
  ['pets', 'gerbil', ['burrowing', 'tunnels']],
];
for (const [topic, word, clues] of focused) {
  const v = sniffBotDeck(topic, topics[topic]);
  assert(v.deck[word].includes(sniffBotClue(v, 0, [], word)), 'regular bot knows ' + word);
  assert(v.broad.includes(sniffBotClue(v, 0, [])), 'opening sniffer can blend in: ' + topic);
  assert.equal(botGuessFromClues(clues, v.deck), word);
  assert.equal(botGuessFromClues([v.broad[0]], v.deck), null, 'broad clues do not expose an answer');
}
assert.match(source, /id === r\.sniffer\s*\? sniffBotClue\(vocabulary, botIndex\(id\), seen\)\s*:\s*sniffBotClue\(vocabulary, botIndex\(id\), seen, r\.word\)/);
console.log('PASS: ' + rounds + ' round simulations across ' + Object.keys(topics).length + ' topics, plus targeted clue and guess checks.');
