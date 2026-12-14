// Checks topics.js (the Parameter Sniffing decks) with the page's own matcher, lifted from index.html: level counts,
// distinct topic names, name and word shapes, 16 words a topic, and no two words in a topic that the game counts as
// the same word (norm equal, or stems meet).
// Usage: node check-topics.mjs [index.html] [topics.js]   (defaults: ../public/ beside this script)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pub = path.join(here, '..', 'public');
const [page = path.join(pub, 'index.html'), deckFile = path.join(pub, 'topics.js')] = process.argv.slice(2);

const src = fs.readFileSync(page, 'utf8');
const a = src.indexOf('const norm = s =>'), p = src.indexOf('const phraseKey =');
if (a < 0 || p < 0) { console.log(`matcher not found in ${page}`); process.exit(2); }
const { norm, stems, meet } = new Function(src.slice(a, src.indexOf('\n', p)) + '\nreturn { norm, stems, meet };')();
const same = (x, y) => norm(x) === norm(y) || meet(stems(x), stems(y));

const text = fs.readFileSync(deckFile, 'utf8');
const win = {}; new Function('window', text)(win);

const WANT = { easy: 24, medium: 20, hard: 16 };
const bad = [];
const fail = (lvl, topic, msg) => bad.push(`${lvl}: ${topic} -> ${msg}`);
if (text.includes('\r')) fail('file', path.basename(deckFile), 'has CR characters; use LF line endings');

const parse = t => String(t || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  const i = l.indexOf(':');
  return i < 0 ? [l, null] : [l.slice(0, i).trim(), l.slice(i + 1).split(',').map(s => s.trim())];
});

const seenTopic = new Map(), usedIn = new Map(), counts = {};
let words = 0;
for (const lvl of Object.keys(WANT)) {
  const raw = win.NODUPES_TOPICS?.[lvl];
  if (typeof raw !== 'string') { fail(lvl, '-', 'level missing or not a string'); counts[lvl] = 0; continue; }
  const topics = parse(raw);
  counts[lvl] = topics.length;
  if (topics.length !== WANT[lvl]) fail(lvl, '-', `${topics.length} topics, want ${WANT[lvl]}`);
  for (const [topic, ws] of topics) {
    if (!ws) { fail(lvl, topic, 'no colon'); continue; }
    if (!/^[a-z]+( [a-z]+){0,3}$/.test(topic)) fail(lvl, topic, 'topic name must be 1-4 lowercase words, letters and spaces only');
    if (seenTopic.has(topic)) fail(lvl, topic, `topic name also used in ${seenTopic.get(topic)}`);
    else seenTopic.set(topic, lvl);
    if (ws.length !== 16) fail(lvl, topic, `${ws.length} words, want 16`);
    words += ws.length;
    ws.forEach((w, i) => {
      if (!/^[a-z]{3,12}$/.test(w)) fail(lvl, topic, `word "${w}" must be 3-12 letters a-z`);
      for (const v of ws.slice(i + 1)) if (same(w, v)) fail(lvl, topic, `"${w}" and "${v}" are the same word to the matcher`);
      usedIn.set(w, [...(usedIn.get(w) || []), `${lvl}/${topic}`]);
    });
  }
}

for (const line of bad) console.log(line);
const repeats = [...usedIn].filter(([, at]) => at.length > 1);
if (repeats.length) console.log(`note (allowed): ${repeats.length} words in more than one topic: ` +
  repeats.map(([w, at]) => `${w} (${at.join(', ')})`).join('; '));
console.log(`topics: easy ${counts.easy}, medium ${counts.medium}, hard ${counts.hard}; ${seenTopic.size} distinct names; ${words} words`);
console.log(`${bad.length} violations`);
process.exit(bad.length ? 1 : 0);
