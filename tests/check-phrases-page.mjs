// Checks phrases.js with the page's own matcher, lifted from index.html: every phrase has words that count, and no
// sample clue would be struck by the game itself (too close to its phrase, or a dupe of another sample clue).
// Usage: node check-phrases-page.mjs <index.html> <phrases.js>
import fs from 'node:fs';
const [page, deckFile] = process.argv.slice(2);
const src = fs.readFileSync(page, 'utf8');
const a = src.indexOf('const norm = s =>'), b = src.indexOf('\n', src.indexOf('const phraseKey ='));
const lib = new Function(src.slice(a, b) + '\nreturn { stems, meet, keyWords, wordsOf, phraseKey };')();
const window = {}; new Function('window', fs.readFileSync(deckFile, 'utf8'))(window);
const parse = t => String(t || '').split('\n').map(l => l.trim()).filter(l => l.includes(':')).map(l => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).split(',').map(s => s.trim()).filter(Boolean)]; });
const near = (x, y) => (y.length >= 4 && x.includes(y)) || (x.length >= 4 && y.includes(x));
let bad = 0, n = 0;
for (const lvl of ['easy', 'medium', 'hard']) for (const [p, clues] of parse(window.NODUPES_PHRASES[lvl])) {
  n++;
  const pw = lib.keyWords(p), pk = pw.flatMap(lib.stems), pall = lib.wordsOf(p).filter(x => !['a', 'an', 'the'].includes(x)).flatMap(lib.stems), why = [];
  if (!pw.length || p.split(' ').length > 5) why.push('phrase shape');
  if (clues.length !== 3) why.push('clue count');
  const ck = clues.map(c => lib.keyWords(c).flatMap(lib.stems));
  clues.forEach((c, i) => {
    const w = lib.keyWords(c);
    if (c.split(' ').length > 3 || !/^[a-z' ]+$/.test(c)) why.push(`clue shape "${c}"`);
    const close = w.length ? lib.meet(ck[i], pk) || w.some(x => pw.some(y => near(x, y))) : lib.meet(lib.wordsOf(c).flatMap(lib.stems), pall);
    if (close) why.push(`"${c}" would be struck as too close`);
    clues.forEach((d, j) => { if (j > i && lib.meet(ck[i], ck[j])) why.push(`"${c}" and "${d}" would be dupes`); });
  });
  if (lib.phraseKey(p) !== lib.phraseKey(p.toUpperCase())) why.push('guess key unstable');
  if (why.length) { bad++; console.log(`${lvl}: ${p} -> ${why.join('; ')}`); }
}
console.log(`${n} phrases checked with the page's matcher, ${bad} with problems`);
process.exit(bad ? 1 : 0);
