// Layout and accessibility: equal mode tiles, How to play per mode, the phone layout, clue cards that don't break
// words, contrast in both themes, focus that survives other people's moves, labelled buttons and announcements.
// Ana plays in headless Edge; Ben and Cal are seats with no browser.
// Usage: node test-layout.mjs <appDir> <scratchDir>
import path from 'node:path';
import fs from 'node:fs';
import { server, player, chooseMode, check, finish, wait } from './harness.mjs';

const [app, scratch] = process.argv.slice(2);
const shots = path.join(scratch, 'shots-layout'); fs.mkdirSync(shots, { recursive: true });
try {
  const s = await server(app, path.join(scratch, 'data-layout'), 39015), base = s.base;
  const ana = await player('Ana', { base, profile: path.join(scratch, 'edge-layout'), port: 9350, height: 900 });
  const size = async (width, height, mobile = false) => { await ana.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile }); await wait(500); await ana.run(`dispatchEvent(new Event('resize'))`); await wait(300); };
  const theme = async v => { await ana.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: v }] }); await wait(300); };
  await ana.go(base + '/?as=Ana');
  await ana.waitFor(`document.querySelector('[data-a="create"]')`);

  console.log('--- 1. How to play follows the mode');
  check('the start page shows the Classic rules', (await ana.text('.rules summary .rmode')) === 'Classic' && !/sniffer|three words/i.test(await ana.text('.rules ol')));
  const ways = await ana.run(`[...document.querySelectorAll('.ways .way')].map(w => w.querySelector('h3').textContent + ': ' + w.querySelector('p:last-child').textContent)`);
  check('the start page describes all three modes', ways.length === 3 && /^Classic: One of you/.test(ways[0]) && /^Phrases: .*piece of cake/.test(ways[1]) && /^Parameter Sniffing: .*sniffer/.test(ways[2]), ways.join(' | '));
  const wh = await ana.run(`[...document.querySelectorAll('.ways .way')].map(w => w.getBoundingClientRect().height)`);
  check('the three mode cards are one height', Math.max(...wh) - Math.min(...wh) < 1, wh.map(Math.round).join(', '));
  await ana.run(`document.querySelector('.ways').scrollIntoView({ block: 'center' })`); await wait(1200);
  await ana.shot(path.join(shots, 'home-ways.png'));
  await theme('dark'); await ana.shot(path.join(shots, 'home-ways-dark.png')); await theme('light');
  await size(375, 812, true);
  check('the start page has no sideways scroll on a phone', await ana.run(`document.documentElement.scrollWidth`) <= 375);
  await ana.run(`document.querySelector('.ways').scrollIntoView({ block: 'start' })`); await wait(300);
  await ana.shot(path.join(shots, 'home-ways-phone.png'));
  await size(1280, 900); await ana.run(`scrollTo(0, 0)`);
  await ana.click('[data-a="create"]');
  const code = await ana.waitFor(`location.hash.startsWith('#table-') && document.querySelector('.modes') ? location.hash.slice(7) : ''`);
  check('the mode screen starts on Classic', (await ana.text('.rules summary .rmode')) === 'Classic');
  await ana.click('[data-a="modeInfo"][data-id="phrases"]');
  check('opening Phrases shows the Phrases rules', (await ana.text('.rules summary .rmode')) === 'Phrases' && /up to three words/.test(await ana.text('.rules ol')) && !/saboteur/i.test(await ana.text('.rules ol')));
  await ana.click('[data-a="modeInfo"][data-id="sniff"]');
  check('opening Parameter Sniffing shows its own rules', (await ana.text('.rules summary .rmode')) === 'Parameter Sniffing' && /sniffer/.test(await ana.text('.rules ol')) && /Gather 4 to 10/.test(await ana.text('.rules ol')) && !/three words/.test(await ana.text('.rules ol')));

  console.log('--- 2. Mode tiles are all one size');
  for (const [w, h, m] of [[1280, 900, false], [800, 900, false], [375, 812, true]]) {
    await size(w, h, m);
    const hs = await ana.run(`[...document.querySelectorAll('.mhead')].map(e => e.getBoundingClientRect().height)`);
    check(`at ${w}px the three tile heads are one height`, hs.length === 3 && Math.max(...hs) - Math.min(...hs) < 1, hs.map(Math.round).join(', '));
  }
  await ana.shot(path.join(shots, 'tiles-phone.png'));
  await size(1280, 900);
  await chooseMode(ana, 'classic');
  check('the room setup shows the Classic rules', (await ana.text('.rules summary .rmode')) === 'Classic');

  console.log('--- 3. Contrast in both themes');
  // Contrast ratio of an element's text against its own background, or the nearest one that has a background.
  const contrast = sel => ana.run(`(() => {
    const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return 0;
    const rgb = c => (c.match(/[\\d.]+/g) || []).map(Number);
    const lum = ([r, g, b]) => [r, g, b].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
    let bg = el; while (bg && (rgb(getComputedStyle(bg).backgroundColor)[3] === 0 || getComputedStyle(bg).backgroundColor === 'transparent')) bg = bg.parentElement;
    const a = lum(rgb(getComputedStyle(el).color)), b = lum(rgb(getComputedStyle(bg || document.body).backgroundColor));
    return Math.round((Math.max(a, b) + .05) / (Math.min(a, b) + .05) * 100) / 100; })()`);
  await ana.run(`document.body.insertAdjacentHTML('beforeend', '<div id="probe"><span class="tag ok">Won</span><section class="panel"><p class="err">Could not reach the server</p></section><button class="sus"><span class="note">(left)</span></button><ol class="steps"><li class="done"><i>✓</i></li></ol><span class="dot won"></span></div>')`);
  for (const v of ['light', 'dark']) {
    await theme(v);
    const r = { tag: await contrast('#probe .tag.ok'), err: await contrast('#probe .panel .err'), left: await contrast('#probe .sus .note'), tick: await contrast('#probe .steps li.done i') };
    check(`${v}: green tags, ticks, the name-screen error and "(left)" all reach 4.5:1`, Object.values(r).every(x => x >= 4.5), JSON.stringify(r));
  }
  await ana.run(`document.getElementById('probe').remove()`);
  await theme('light');

  console.log('--- 4. A clue round, with a mouse');
  await s.seat(code, 'Ben'); await s.seat(code, 'Cal');
  await ana.waitFor(`document.querySelector('[data-a="practice"]')?.disabled === false`, 4000);
  await ana.click('[data-a="practice"]'); await ana.waitFor(`document.querySelector('.steps')`);
  await s.update(code, { skip: 1, phase: 'clues', pick: 0, word: 'apple' });
  await ana.waitFor(`!!document.getElementById('cluein')`, 5000); await wait(300);
  check('the clue box is ready to type in when the step starts', await ana.run(`document.activeElement?.id`) === 'cluein', await ana.run(`document.activeElement?.tagName + '#' + document.activeElement?.id`));
  check('the new step is announced', /Write a clue/.test(await ana.text('#sr')) && await ana.run(`document.getElementById('sr').getAttribute('role')`) === 'status', await ana.text('#sr'));
  await ana.submit('cluef', 'cluein', 'big apple');
  check('a refused clue’s message is announced too', /one word/i.test(await ana.text('#sr')), await ana.text('#sr'));

  console.log('--- 5. On a phone');
  await size(375, 812, true);
  const ph = await ana.run(`({ header: document.querySelector('header').getBoundingClientRect().height, steps: document.querySelector('.steps').getBoundingClientRect().height,
    box: document.getElementById('cluein').getBoundingClientRect().bottom, scroll: document.documentElement.scrollWidth })`);
  check('the header keeps to one row', ph.header <= 76, `${Math.round(ph.header)}px`);
  // Table codes are random, so the widest one is tried by hand: the chip is the only part of the header that varies.
  const wide = await ana.run(`(() => { const c = document.querySelector('header .chip'), was = c.textContent; c.textContent = 'Table WWWW';
    const h = document.querySelector('header').getBoundingClientRect().height; c.textContent = was; return h; })()`);
  check('the header keeps to one row with the widest table code', wide <= 76, `${Math.round(wide)}px`);
  check('the round tracker keeps to one row', ph.steps <= 40, `${Math.round(ph.steps)}px`);
  check('the clue box is in view without scrolling, even with the practice coach', ph.box <= 812, `bottom at ${Math.round(ph.box)}px`);
  check('no sideways scroll', ph.scroll <= 375, String(ph.scroll));
  check('header buttons keep their words for screen readers', (await ana.run(`[...document.querySelectorAll('header .hbtn')].map(b => b.textContent.trim()).join('|')`)) === 'Copy invite|Leave table');
  await ana.shot(path.join(shots, 'phone-clue.png'));
  await size(1280, 900);

  console.log('--- 6. Clue cards and the review screen');
  await s.clue(code, 'u-cal', 'orchard');
  await ana.submit('cluef', 'cluein', 'Fruit');
  await ana.waitFor(`document.querySelector('[data-a="show"]')`, 8000);
  const t = await s.table(code), r = t.history.length;
  const extra = { 'u-t1': 'restaurant', 'u-t2': 'locomotives', 'u-t3': 'extraordinarily', 'u-t4': 'chandelier', 'u-t5': 'chandeliers' };
  for (const [by, text] of Object.entries(extra)) await s.post('/api/write', { op: 'set', path: `tables/${code}/clues/${t.game}-${r}-${by}`, data: { game: t.game, round: r, by, text } });
  await ana.waitFor(`[...document.querySelectorAll('.clue .t')].some(e => e.textContent === 'chandeliers')`, 5000);
  check('Strike and Keep buttons name their clue', await ana.run(`[...document.querySelectorAll('[data-a="toggle"]')].every(b => /^(Strike|Keep) \\S/.test(b.getAttribute('aria-label') || ''))`) === true,
    await ana.run(`[...document.querySelectorAll('[data-a="toggle"]')].map(b => b.getAttribute('aria-label')).join(' | ')`));
  // Focus a Strike button, then let someone else's clue redraw the screen.
  await ana.run(`document.querySelector('[data-a="toggle"][data-id$="u-t1"]').focus()`);
  await s.post('/api/write', { op: 'set', path: `tables/${code}/clues/${t.game}-${r}-u-t6`, data: { game: t.game, round: r, by: 'u-t6', text: 'harvest' } });
  await ana.waitFor(`[...document.querySelectorAll('.clue .t')].some(e => e.textContent === 'harvest')`, 5000);
  check('focus stays on the same button when someone else acts', await ana.run(`document.activeElement?.matches('[data-a="toggle"][data-id$="u-t1"]')`) === true, await ana.run(`document.activeElement?.outerHTML.slice(0, 80)`));
  // Lines per clue word: a word broken across lines shows up as more than one line box.
  const breaks = () => ana.run(`[...document.querySelectorAll('.clues .clue .t')].filter(t => !/\\s/.test(t.textContent)).map(t => { const r = document.createRange(); r.selectNodeContents(t);
    return [t.textContent, new Set([...r.getClientRects()].map(x => Math.round(x.top))).size]; }).filter(([, n]) => n > 1)`);
  const stamps = () => ana.run(`[...document.querySelectorAll('.clues .clue.out')].map(c => [c.querySelector('.t').textContent, Math.round(c.querySelector('.stamp').getBoundingClientRect().bottom - c.querySelector('.t').getBoundingClientRect().top)]).filter(([, d]) => d > 2)`);
  for (const [w, h, m, label] of [[1280, 900, false, 'on a laptop'], [375, 812, true, 'on a phone']]) {
    await size(w, h, m);
    check(`no clue word breaks across lines ${label}`, !(await breaks()).length, JSON.stringify(await breaks()));
    check(`Dupe stamps clear the struck word ${label}`, !(await stamps()).length, JSON.stringify(await stamps()));
  }
  await ana.run(`document.querySelector('.clues').scrollIntoView({ block: 'start' })`); await wait(300);
  await ana.shot(path.join(shots, 'phone-review.png'));
  await theme('dark'); await ana.shot(path.join(shots, 'phone-review-dark.png')); await theme('light');
  await size(1280, 900);
  await ana.click('[data-a="show"]');
  check('the guess step is announced', !!(await ana.waitFor(`/is guessing/.test(document.getElementById('sr').textContent)`, 4000)), await ana.text('#sr'));
  check('no page errors', !ana.errors.length, ana.errors.join(' / ').slice(0, 300));
} catch (e) { check('test ran to the end', false, e.stack); }
finish();
