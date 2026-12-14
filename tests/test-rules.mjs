// How to play: open by default, collapsible, and each reader's choice kept. Private server, headless Edge.
// Usage: node test-rules.mjs <appDir> <scratchDir>
import path from 'node:path';
import fs from 'node:fs';
import { server, player, newTable, check, finish, wait } from './harness.mjs';

const [app, scratch] = process.argv.slice(2);
const shots = path.join(scratch, 'shots-rules'); fs.mkdirSync(shots, { recursive: true });
try {
  const s = await server(app, path.join(scratch, 'data-rules'), 39011), base = s.base;
  const ana = await player('Ana', { base, profile: path.join(scratch, 'edge-rules'), port: 9335, height: 900 });
  await ana.go(base + '/?as=Ana');
  await ana.waitFor(`document.querySelector('[data-a="create"]')`);
  const rules = () => ana.run(`(() => { const r = document.querySelector('.rules'); if (!r) return null; const s = r.querySelector('summary');
    return { open: r.open, rotate: getComputedStyle(s, '::before').rotate, hint: getComputedStyle(s, '::after').content, stored: localStorage.getItem('nodupes-rules') }; })()`);
  const shot = async n => { await ana.run(`document.querySelector('.rules').scrollIntoView({ block: 'center' })`); await wait(400); await ana.shot(path.join(shots, n + '.png')); };

  console.log('--- 1. Start page, first visit');
  let r = await rules();
  check('How to play is open', r?.open === true, JSON.stringify(r));
  check('the chevron points down and the hint says Hide', r?.rotate === '45deg' && /Hide/.test(r?.hint), `${r?.rotate} ${r?.hint}`);
  check('only one disclosure marker', await ana.run(`getComputedStyle(document.querySelector('.rules summary')).listStyleType`) === 'none');
  await shot('1-home-open');
  await ana.click('.rules summary');
  r = await rules();
  check('clicking the heading collapses it', r?.open === false && r?.rotate === '-45deg' && /Show/.test(r?.hint), JSON.stringify(r));
  check('the choice is remembered', r?.stored === 'closed');

  console.log('--- 2. At the table');
  const code = await newTable(ana, 'classic');
  check('it stays collapsed at the table', (await rules())?.open === false, JSON.stringify(await rules()));
  await ana.click('.rules summary');
  check('and opens again with a click', (await rules())?.open === true);
  await s.seat(code, 'Ben'); await ana.waitFor(`document.querySelectorAll('.pl li').length === 2`, 4000);
  check('it stays open when the table re-renders', (await rules())?.open === true, JSON.stringify(await rules()));
  await s.seat(code, 'Cal'); await ana.waitFor(`document.querySelector('[data-a="start"]')?.disabled === false`, 4000);
  await ana.click('[data-a="start"]'); await ana.waitFor(`document.querySelector('.steps')`);
  check('and once the game starts', (await rules())?.open === true);
  await shot('2-table-open');

  console.log('--- 3. Collapsing just before a re-render');
  const raced = await ana.run(`(() => { document.querySelector('.rules summary').click(); document.getElementById('app').dataset.last = ''; render(); return document.querySelector('.rules').open; })()`);
  check('the click still wins', raced === false && (await rules())?.stored === 'closed', JSON.stringify(await rules()));

  console.log('--- 4. Coming back later');
  // Same URL with a hash is a same-document navigation, so reload explicitly; the marker proves it really reloaded.
  const reload = async () => { await ana.run(`window.__before = 1`); await ana.send('Page.reload', { ignoreCache: true }); await wait(1500);
    await ana.waitFor(`document.querySelector('.steps')`); return await ana.run(`typeof window.__before`) === 'undefined'; };
  check('the page reloaded', await reload());
  check('still collapsed after a reload', (await rules())?.open === false, JSON.stringify(await rules()));
  await ana.run(`localStorage.removeItem('nodupes-rules')`);
  check('the page reloaded again', await reload());
  check('a new visitor sees it open at the table', (await rules())?.open === true, JSON.stringify(await rules()));
  await ana.run(`location.hash = ''`); await ana.waitFor(`document.querySelector('[data-a="create"]')`);
  check('and on the start page', (await rules())?.open === true);
  check('no page errors', !ana.errors.length, ana.errors.join(' / ').slice(0, 300));
} catch (e) { check('test ran to the end', false, e.stack); }
finish();
