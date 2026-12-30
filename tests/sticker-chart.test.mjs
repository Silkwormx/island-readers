import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const screens = read('js/screens.js');
const chart = read('js/stickerchart.js');
const styles = read('styles.css');
const sw = read('sw.js');
const html = read('index.html');
const popup = screens.slice(screens.indexOf('function openTrailMap()'), screens.indexOf('function findCatalog()'));

const UNIT_NAMES = [null, 'Short Vowels & Floss', 'Blends', 'Digraphs', 'Glued Sounds', 'Silent e', 'Endings', 'Syllables', 'Tricky Sounds', 'Bossy R', 'More Bossy R', 'Long A & E Teams', 'Long O & I Teams', 'The oo Sounds', 'The au Sounds', 'Sliding Vowels', 'Tricky Teams', 'Soft c and g', 'Silent Letters', 'Suffixes', 'Suffix Spelling Rules', 'Prefixes', 'Big Endings'];
const TEAM_LABELS = ['a m s t', 'p f i n', 'o d c u', 'g b e k', 'h r l w', 'j y x q', 'v z'];
const TEAM_LETTERS = TEAM_LABELS.map((label) => label.split(' '));

function pdfPageCount(buf) {
  const text = buf.toString('latin1');
  const pages = text.match(/\/Type\s*\/Page(?![s\w])/g);
  return pages ? pages.length : 0;
}
function pdfPageSize(buf) {
  const m = buf.toString('latin1').match(/\/MediaBox\s*\[\s*([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)\s*\]/);
  if (!m) return { w: 0, h: 0 };
  return { w: Number(m[3]) - Number(m[1]), h: Number(m[4]) - Number(m[2]) };
}

function loadPlaywright() {
  const tries = [
    () => createRequire(path.join(root, 'package.json'))('playwright'),
    () => createRequire('/tmp/pw/package.json')('playwright'),
    () => createRequire(import.meta.url)('playwright')
  ];
  for (const load of tries) {
    try { return load(); } catch (e) { /* try next */ }
  }
  throw new Error('Playwright is required for sticker chart PDF tests');
}

test('My Progress popup keeps the painted trail map and adds two print buttons', () => {
  assert.match(popup, /class: 'modal trailpop'/);
  assert.match(popup, /class: 'trailmap-art'/);
  assert.match(popup, /class: 'trailmap'/);
  assert.match(popup, /class: 'trailpins'/);
  assert.match(popup, /Print Units 1-22 chart/);
  assert.match(popup, /Print Foundations chart/);
  assert.match(popup, /IR\.printStickerChart\('units'\)/);
  assert.match(popup, /IR\.printStickerChart\('foundations'\)/);
  assert.match(styles, /\.modal\.trailpop \.trailprint/);
  assert.match(html, /js\/stickerchart\.js/);
  assert.match(sw, /"\.\/js\/stickerchart\.js"/);
  assert.match(sw, /const CACHE = 'ir-20261231stickers'/);
  assert.match(chart, /heading: 'Level 1'/);
  assert.match(chart, /heading: 'Level 2'/);
  assert.match(chart, /unitStops\(1, 11\)/);
  assert.match(chart, /unitStops\(12, 22\)/);
  UNIT_NAMES.slice(1).forEach((name) => assert.ok(chart.includes("'" + name + "'"), name));
  TEAM_LABELS.forEach((label) => {
    const letters = label.split(' ').map((ch) => "'" + ch + "'").join(', ');
    assert.ok(chart.includes(letters) || read('js/foundation/letters.js').includes(letters), label);
  });
  assert.equal(chart.includes('Foundations') && chart.includes("kind: 'units'"), true);
  const unitsSpec = chart.slice(chart.indexOf("kind: 'units'"), chart.indexOf('function sticker'));
  assert.equal(unitsSpec.includes('foundationTeams'), false);
});

test('shared renderer prints both charts as one Letter page and one A4 page', async (t) => {
  const { chromium } = loadPlaywright();
  const mime = {
    '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
    '.json': 'application/json', '.webmanifest': 'application/manifest+json'
  };
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    const file = path.join(root, url === '/' ? 'index.html' : url.replace(/^\//, ''));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404); res.end('missing'); return;
    }
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/local/bin/google-chrome',
    args: ['--no-sandbox', '--disable-gpu']
  });
  t.after(async () => {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  });

  const errors = [];
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  page.on('pageerror', (err) => errors.push(String(err)));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.addInitScript(() => { window.print = () => { window.__stickerPrint = (window.__stickerPrint || 0) + 1; }; });
  await page.goto('http://127.0.0.1:' + port + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('button.trailtab');
  await page.click('button.trailtab');
  await page.waitForSelector('.modal.trailpop');
  assert.equal(await page.locator('.trailmap-art').count(), 1);
  assert.equal(await page.locator('.trailprint-btn').count(), 2);
  assert.equal(await page.locator('.trailprint-btn').nth(0).innerText(), 'Print Units 1-22 chart');
  assert.equal(await page.locator('.trailprint-btn').nth(1).innerText(), 'Print Foundations chart');

  async function openChart(label) {
    await page.locator('.trailprint-btn', { hasText: label }).click();
    await page.waitForSelector('#sticker-print', { state: 'attached' });
    await page.waitForFunction(() => {
      const imgs = [...document.querySelectorAll('#sticker-print img')];
      return imgs.length > 0 && imgs.every((img) => img.complete && img.naturalWidth > 0);
    });
  }

  await openChart('Print Units 1-22 chart');
  const units = await page.evaluate(() => {
    const sheet = document.getElementById('sticker-print');
    const cols = [...sheet.querySelectorAll('.sc-col')].map((col) => ({
      heading: col.querySelector('.sc-colhead').textContent,
      stops: [...col.querySelectorAll('.sc-stop')].map((stop) => ({
        id: stop.getAttribute('data-stop'),
        kicker: stop.querySelector('.sc-kicker').textContent,
        title: stop.querySelector('.sc-title').textContent,
        img: stop.querySelector('.sc-island').getAttribute('src'),
        sticker: !!stop.querySelector('.sc-sticker')
      })),
      bridges: col.querySelectorAll('.sc-bridge').length
    }));
    return {
      kind: sheet.getAttribute('data-chart'),
      heading: sheet.querySelector('.sc-heading').textContent,
      name: sheet.querySelector('.sc-name').textContent,
      text: sheet.innerText,
      cols,
      images: [...sheet.querySelectorAll('img')].map((img) => ({ src: img.getAttribute('src'), w: img.naturalWidth, h: img.naturalHeight }))
    };
  });
  assert.equal(units.kind, 'units');
  assert.equal(units.heading, 'Island Readers');
  assert.match(units.name, /Name/);
  assert.equal(units.cols.length, 2);
  assert.equal(units.cols[0].heading, 'Level 1');
  assert.equal(units.cols[1].heading, 'Level 2');
  assert.deepEqual(units.cols[0].stops.map((s) => s.kicker), Array.from({ length: 11 }, (_, i) => 'Unit ' + (i + 1)));
  assert.deepEqual(units.cols[1].stops.map((s) => s.kicker), Array.from({ length: 11 }, (_, i) => 'Unit ' + (i + 12)));
  assert.deepEqual(units.cols[0].stops.map((s) => s.title), UNIT_NAMES.slice(1, 12));
  assert.deepEqual(units.cols[1].stops.map((s) => s.title), UNIT_NAMES.slice(12));
  assert.equal(units.cols[0].bridges, 10);
  assert.equal(units.cols[1].bridges, 10);
  assert.equal(units.cols.flatMap((c) => c.stops).length, 22);
  assert.equal(units.text.includes('Foundations'), false);
  assert.equal(units.text.includes('Team '), false);
  units.cols.forEach((col) => col.stops.forEach((s) => assert.equal(s.sticker, true)));
  assert.ok(units.images.every((img) => img.w > 0 && img.h > 0));
  assert.ok(units.images.some((img) => img.src.includes('img/sky/stops/u01.webp')));
  assert.ok(units.images.some((img) => img.src.includes('img/sky/bridges/bridge-v1.webp')));

  const pdfMargin = { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' };
  async function chartPdf(format, landscape, label) {
    await page.emulateMedia({ media: 'screen' });
    const present = await page.locator('#sticker-print').count();
    if (!present) {
      if (!(await page.locator('.modal.trailpop').count())) await page.click('button.trailtab');
      await openChart(label);
    }
    const margin = landscape
      ? { top: '0.25in', right: '0.25in', bottom: '0.25in', left: '0.25in' }
      : pdfMargin;
    await page.emulateMedia({ media: 'print' });
    return page.pdf({ format: format, landscape: !!landscape, printBackground: true, margin: margin, preferCSSPageSize: true });
  }
  const letterUnits = await chartPdf('Letter', false, 'Print Units 1-22 chart');
  const a4Units = await chartPdf('A4', false, 'Print Units 1-22 chart');
  assert.equal(pdfPageCount(letterUnits), 1, 'units Letter PDF is one page');
  assert.equal(pdfPageCount(a4Units), 1, 'units A4 PDF is one page');
  assert.ok(pdfPageSize(letterUnits).h > pdfPageSize(letterUnits).w, 'units Letter PDF is portrait');
  assert.ok(pdfPageSize(a4Units).h > pdfPageSize(a4Units).w, 'units A4 PDF is portrait');
  assert.ok(letterUnits.length > 100000, 'units Letter PDF contains the chart art');
  assert.ok(a4Units.length > 100000, 'units A4 PDF contains the chart art');

  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => {
    document.documentElement.classList.remove('print-stickers');
    const sheet = document.getElementById('sticker-print');
    if (sheet) sheet.remove();
  });
  await openChart('Print Foundations chart');
  const found = await page.evaluate(() => {
    const sheet = document.getElementById('sticker-print');
    return {
      kind: sheet.getAttribute('data-chart'),
      text: sheet.innerText,
      bookmarks: [...sheet.querySelectorAll('.sc-bookmark')].map((bm) => ({
        engines: bm.querySelectorAll('.sc-engine').length,
        zip: bm.querySelector('.sc-zip') && bm.querySelector('.sc-zip').getAttribute('src'),
        fold: (bm.querySelector('.sc-fold') || {}).textContent || '',
        back: (bm.querySelector('.sc-bm-backinner') || {}).textContent || '',
        carts: [...bm.querySelectorAll('.sc-cart')].map((cart) => ({
          team: cart.getAttribute('data-team'),
          label: cart.querySelector('.sc-cartteam').textContent,
          letters: [...cart.querySelectorAll('.sc-letterspot')].map((spot) => ({
            letter: spot.getAttribute('data-letter'),
            shown: spot.querySelector('.sc-letter').textContent,
            sticker: !!spot.querySelector('.sc-sticker')
          }))
        }))
      })),
      cut: (sheet.querySelector('.sc-cut') || {}).textContent || '',
      turns: sheet.querySelectorAll('.sc-turn').length,
      islands: sheet.querySelectorAll('.sc-island, .sc-bridge, .sc-stop').length,
      images: [...sheet.querySelectorAll('img')].map((img) => ({ src: img.getAttribute('src'), w: img.naturalWidth }))
    };
  });
  assert.equal(found.kind, 'foundations');
  assert.equal(found.bookmarks.length, 2);
  assert.match(found.cut, /cut/);
  found.bookmarks.forEach((bm) => {
    assert.equal(bm.engines, 1);
    assert.equal(bm.zip, 'img/zipA.webp');
    assert.match(bm.fold, /fold/);
    assert.match(bm.back, /Foundations/);
    assert.match(bm.back, /Island Readers/);
    assert.match(bm.back, /Name/);
    assert.equal(bm.carts.length, 7);
    assert.deepEqual(bm.carts.map((c) => c.team), ['1', '2', '3', '4', '5', '6', '7']);
    bm.carts.forEach((cart, i) => {
      assert.deepEqual(cart.letters.map((spot) => spot.letter), TEAM_LETTERS[i]);
      assert.equal(cart.letters.length, TEAM_LETTERS[i].length);
      cart.letters.forEach((spot) => assert.equal(spot.sticker, true));
    });
    assert.equal(bm.carts[6].letters.length, 2);
  });
  assert.equal(found.turns, 0);
  assert.equal(found.islands, 0);
  assert.equal(found.text.includes('Unit '), false);
  assert.equal(/Pip|Gigi/.test(found.text), false);
  assert.ok(found.images.every((img) => img.w > 0));

  await page.emulateMedia({ media: 'print' });
  const circles = await page.evaluate(() => [...document.querySelectorAll('.sc-foundations .sc-sticker')].map((el) => {
    const r = el.getBoundingClientRect();
    return { w: r.width / 96, h: r.height / 96 };
  }));
  assert.equal(circles.length, 52);
  circles.forEach((c) => {
    assert.ok(c.w >= 0.45 && c.h >= 0.45, 'sticker circle is at least 0.45 inch');
    assert.ok(Math.abs(c.w - c.h) < 0.03, 'sticker circle is round');
  });

  const letterFound = await chartPdf('Letter', true, 'Print Foundations chart');
  const a4Found = await chartPdf('A4', true, 'Print Foundations chart');
  assert.equal(pdfPageCount(letterFound), 1, 'Foundations Letter PDF is one page');
  assert.equal(pdfPageCount(a4Found), 1, 'Foundations A4 PDF is one page');
  assert.ok(pdfPageSize(letterFound).w > pdfPageSize(letterFound).h, 'Foundations Letter PDF is landscape');
  assert.ok(pdfPageSize(a4Found).w > pdfPageSize(a4Found).h, 'Foundations A4 PDF is landscape');
  assert.ok(letterFound.length > 20000, 'Foundations Letter PDF contains the chart art');
  assert.ok(a4Found.length > 20000, 'Foundations A4 PDF contains the chart art');

  const noisy = errors.filter((msg) => !/favicon|Download the React DevTools/i.test(msg));
  assert.deepEqual(noisy, []);
});
