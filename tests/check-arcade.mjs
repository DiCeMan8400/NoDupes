import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = file => fs.readFileSync(new URL('../public/' + file, import.meta.url), 'utf8');
const context = vm.createContext({ window: {}, document: { querySelector: () => null } });
for (const file of ['words.js', 'phrases.js', 'topics.js', 'sniff-clues.js', 'arcade-topics.js']) vm.runInContext(read(file), context);
const source = read('index.html');
const { deck, hints, sniffLegal, sniffBotDeck, sniffBotClue, sameForms } = vm.runInContext(source.slice(source.indexOf('const LEVELS ='), source.indexOf('const AVATARS =')) + '({ deck: ARCADE_DECK, hints: ARCADE_HINTS, sniffLegal, sniffBotDeck, sniffBotClue, sameForms })', context);
assert.equal(Object.keys(deck).length, 12);
for (const [topic, grid] of Object.entries(deck)) {
  assert.equal(new Set(grid).size, 16, topic);
  for (const word of grid) {
    assert.match(word, /^[a-z]+$/, topic);
    const v = sniffBotDeck(topic, grid);
    const shown = [];
    for (let i = 0; i < 7; i++) {
      const clue = sniffBotClue(v, i, shown, i === 0 ? null : word);
      assert(clue && sniffLegal(clue, grid), `${topic}/${word}: ${clue}`);
      assert(!shown.some(s => sameForms(s, clue)), `${topic}/${word}: repeat ${clue}`);
      shown.push(clue);
    }
  }
}
console.log('PASS: 12 arcade boards and bot turns for all 192 answers');
