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
  assert.match(popup, /Print Units 1-22/);
  assert.match(popup, /Print Foundations/);
  assert.equal(popup.includes('Print Units 1-22 chart'), false);
  assert.match(popup, /IR\.printStickerChart\('units'\)/);
  assert.match(popup, /IR\.printStickerChart\('foundations'\)/);
  assert.match(styles, /\.modal\.trailpop \.trailprint/);
  assert.match(html, /js\/stickerchart\.js/);
  assert.match(sw, /"\.\/js\/stickerchart\.js"/);
  assert.match(sw, /const CACHE = 'ir-20270102wordpics2'/);
  assert.match(sw, /"\.\/img\/print\/chest.webp"/);
  assert.match(chart, /heading: 'Level ' \+ level.level/);
  assert.match(chart, /from: 1, to: 5/);
  assert.match(chart, /from: 6, to: 11/);
  assert.match(chart, /from: 12, to: 16/);
  assert.match(chart, /from: 17, to: 22/);
  assert.match(chart, /Reading is a tough job, and it takes hard work!/);
  assert.match(chart, /Just like any job, you can earn things for your work./);
  assert.match(chart, /Talk with your parents about what you can earn for each group of stickers you finish./);
  assert.match(chart, /from: 1, to: 11/);
  assert.match(chart, /from: 12, to: 22/);
  assert.match(chart, /unitStops\(level.from, level.to\)/);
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
  assert.equal(await page.locator('.trailprint-btn').nth(0).innerText(), 'Print Units 1-22');
  assert.equal(await page.locator('.trailprint-btn').nth(1).innerText(), 'Print Foundations');

  async function openChart(label) {
    await page.locator('.trailprint-btn', { hasText: label }).click();
    await page.waitForSelector('#sticker-print', { state: 'attached' });
    await page.waitForFunction(() => {
      const imgs = [...document.querySelectorAll('#sticker-print img')];
      return imgs.length > 0 && imgs.every((img) => img.complete && img.naturalWidth > 0);
    });
  }

  await openChart('Print Units 1-22');
  const units = await page.evaluate(() => {
    const sheet = document.getElementById('sticker-print');
    const cols = [...sheet.querySelectorAll('.sc-col')].map((col) => ({
      heading: col.querySelector('.sc-colhead').textContent,
      level: col.getAttribute('data-level'),
      range: col.getAttribute('data-range'),
      half: col.classList.contains('sc-half-top') ? 'top' : 'bottom',
      prize: (col.querySelector('.sc-prizelabel') || {}).textContent || '',
      prizes: [...col.querySelectorAll('.sc-prizelabel')].map((el) => el.textContent),
      prizeLine: col.querySelectorAll('.sc-prizeline').length === 2,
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
      message: [...sheet.querySelectorAll('.sc-sentence')].map((el) => el.textContent).join(' '),
      text: sheet.innerText,
      cols,
      images: [...sheet.querySelectorAll('img')].map((img) => ({ src: img.getAttribute('src'), w: img.naturalWidth, h: img.naturalHeight }))
    };
  });
  const UNIT_MESSAGE = 'Reading is a tough job, and it takes hard work! Just like any job, you can earn things for your work. Talk with your parents about what you can earn for each group of stickers you finish.';
  assert.equal(units.kind, 'units');
  assert.equal(units.heading, 'Island Readers');
  assert.match(units.name, /Name/);
  assert.equal(units.message, UNIT_MESSAGE);
  assert.equal(units.cols.length, 2);
  assert.deepEqual(units.cols.map((c) => c.heading), ['Level 1', 'Level 2']);
  assert.deepEqual(units.cols.map((c) => c.range), ['1-11', '12-22']);
  assert.deepEqual(units.cols.map((c) => c.prize), [
    'Big prize for Units 1-5:',
    'Big prize for Units 12-16:'
  ]);
  assert.deepEqual(units.cols[0].prizes, ['Big prize for Units 1-5:', 'Big prize for Units 6-11:']);
  assert.deepEqual(units.cols[1].prizes, ['Big prize for Units 12-16:', 'Big prize for Units 17-22:']);
  units.cols.forEach((col) => assert.equal(col.prizeLine, true));
  assert.deepEqual(units.cols[0].stops.map((s) => s.kicker), ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'Unit 5', 'Unit 6', 'Unit 7', 'Unit 8', 'Unit 9', 'Unit 10', 'Unit 11']);
  assert.deepEqual(units.cols[1].stops.map((s) => s.kicker), ['Unit 12', 'Unit 13', 'Unit 14', 'Unit 15', 'Unit 16', 'Unit 17', 'Unit 18', 'Unit 19', 'Unit 20', 'Unit 21', 'Unit 22']);
  assert.deepEqual(units.cols[0].stops.map((s) => s.title), UNIT_NAMES.slice(1, 12));
  assert.deepEqual(units.cols[1].stops.map((s) => s.title), UNIT_NAMES.slice(12));
  assert.deepEqual(units.cols.map((c) => c.bridges), [12, 12]);
  assert.equal(units.cols.flatMap((c) => c.stops).length, 22);
  assert.equal(units.text.includes('Foundations'), false);
  assert.equal(units.text.includes('Team '), false);
  units.cols.forEach((col) => col.stops.forEach((s) => assert.equal(s.sticker, true)));
  assert.ok(units.images.every((img) => img.w > 0 && img.h > 0));
  assert.ok(units.images.some((img) => img.src.includes('img/print/stops/u01.webp')));
  assert.ok(units.images.some((img) => img.src.includes('img/print/bridges/bridge-v1.webp')));
  assert.ok(units.images.some((img) => img.src.includes('img/print/chest.webp')));
  assert.ok(units.images.some((img) => img.src.includes('img/zip.webp')));
  assert.ok(units.images.some((img) => img.src.includes('img/frill.webp')));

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
  async function assertPrintFit(kind, format) {
    const label = kind === 'foundations' ? 'Print Foundations' : 'Print Units 1-22';
    await page.emulateMedia({ media: 'screen' });
    if (!(await page.locator('#sticker-print').count())) {
      if (!(await page.locator('.modal.trailpop').count())) await page.click('button.trailtab');
      await openChart(label);
    }
    const landscape = kind === 'foundations';
    const marginPx = Math.round(0.28 * 96);
    const pagePx = format === 'A4'
      ? (landscape ? { width: 1123, height: 794 } : { width: 794, height: 1123 })
      : (landscape ? { width: 1056, height: 816 } : { width: 816, height: 1056 });
    const view = { width: pagePx.width - marginPx * 2, height: pagePx.height - marginPx * 2 };
    await page.setViewportSize(view);
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => {
      const sheet = document.getElementById('sticker-print');
      if (sheet && sheet.classList.contains('sc-units') && window.IR && IR.stickerChart) IR.stickerChart.layoutBridges(sheet);
    });
    const report = await page.evaluate((chartKind) => {
      const sheet = document.getElementById('sticker-print');
      const pageBox = {
        left: 0,
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        width: window.innerWidth,
        height: window.innerHeight
      };
      const sheetBox = sheet.getBoundingClientRect();
      const inside = (el, box, pad) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.left >= box.left - pad && r.top >= box.top - pad && r.right <= box.right + pad && r.bottom <= box.bottom + pad;
      };
      const touches = (a, b) => {
        const A = a.getBoundingClientRect();
        const B = b.getBoundingClientRect();
        return !(A.right < B.left - 3 || B.right < A.left - 3 || A.bottom < B.top - 3 || B.bottom < A.top - 3);
      };
      const overlap = (a, b) => {
        const A = a.getBoundingClientRect ? a.getBoundingClientRect() : a;
        const B = b.getBoundingClientRect ? b.getBoundingClientRect() : b;
        const w = Math.min(A.right, B.right) - Math.max(A.left, B.left);
        const h = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
        return w > 1 && h > 1;
      };
      const inkBox = (el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getBoundingClientRect();
      };
      const bridgeHits = (bridge, target) => {
        if (!bridge || bridge.style.display === 'none') return false;
        const t = target.getBoundingClientRect ? target.getBoundingClientRect() : target;
        const r = bridge.getBoundingClientRect();
        if (r.right < t.left || t.right < r.left || r.bottom < t.top || t.bottom < r.top) return false;
        const cs = getComputedStyle(bridge);
        const nums = (cs.transform || '').match(/matrix\(([^)]+)\)/);
        if (!nums) return overlap(r, t);
        const p = nums[1].split(',').map(Number);
        const w = bridge.offsetWidth;
        const h = bridge.offsetHeight;
        const parent = bridge.offsetParent ? bridge.offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
        const originX = parent.left + bridge.offsetLeft;
        const originY = parent.top + bridge.offsetTop;
        for (let i = 0; i <= 18; i++) {
          const lx = w * (i / 18);
          for (let j = 1; j <= 4; j++) {
            const ly = h * (j / 5);
            const px = originX + p[0] * lx + p[2] * ly + p[4];
            const py = originY + p[1] * lx + p[3] * ly + p[5];
            if (px >= t.left && px <= t.right && py >= t.top && py <= t.bottom) return true;
          }
        }
        return false;
      };
      const problems = [];
      if (sheetBox.left < -1 || sheetBox.top < -1 || sheetBox.right > pageBox.right + 1 || sheetBox.bottom > pageBox.bottom + 1) {
        problems.push('sheet outside page');
      }
      const nodes = chartKind === 'units'
        ? [...sheet.querySelectorAll('.sc-sticker, .sc-island, .sc-kicker, .sc-title, .sc-heading, .sc-name, .sc-colhead, .sc-message, .sc-prizelabel, .sc-prizeline, .sc-prizeart, .sc-bridge')]
        : [...sheet.querySelectorAll('.sc-sticker, .sc-cart, .sc-engine, .sc-letter, .sc-cartteam, .sc-bm-title, .sc-bm-brand, .sc-name, .sc-chimney, .sc-zip, .sc-wheel, .sc-bm-art')];
      nodes.forEach((el) => {
        if (!inside(el, pageBox, 1.5)) problems.push('outside page: ' + (el.className || el.textContent));
        if (!inside(el, sheetBox, 1.5)) problems.push('outside sheet: ' + (el.className || el.textContent));
      });
      if (chartKind === 'units') {
        const prizes = [...sheet.querySelectorAll('.sc-prize')];
        if (prizes.length !== 4) problems.push('prize count ' + prizes.length);
        const message = sheet.querySelector('.sc-message');
        if (!message || [...message.querySelectorAll('.sc-sentence')].map((el) => el.textContent).join(' ') !== 'Reading is a tough job, and it takes hard work! Just like any job, you can earn things for your work. Talk with your parents about what you can earn for each group of stickers you finish.') {
          problems.push('message text');
        }
        const colBoxes = [...sheet.querySelectorAll('.sc-col')].map((col) => col.getBoundingClientRect());
        if (colBoxes.length === 2 && (Math.abs(colBoxes[0].width - colBoxes[1].width) > 2 || Math.abs(colBoxes[0].height - colBoxes[1].height) > 2 || Math.abs(colBoxes[0].top - colBoxes[1].top) > 2)) {
          problems.push('level boxes unequal');
        }
        const prizeTops = [...sheet.querySelectorAll('.sc-col')].map((col) => [...col.querySelectorAll('.sc-prize')].map((prize) => prize.getBoundingClientRect().top));
        if (prizeTops.length === 2) {
          prizeTops[0].forEach((top, i) => {
            if (Math.abs(top - prizeTops[1][i]) > 3) problems.push('prize stops unaligned ' + i);
          });
        }
        sheet.querySelectorAll('.sc-col').forEach((col) => {
          const box = col.getBoundingClientRect();
          col.querySelectorAll('.sc-sticker, .sc-island, .sc-kicker, .sc-title, .sc-prize, .sc-prizelabel, .sc-prizeline, .sc-prizeart, .sc-bridge, .sc-colhead').forEach((el) => {
            if (!inside(el, box, 2)) problems.push('outside column: ' + (el.getAttribute('data-range') || el.className || el.textContent));
          });
          const nodesIn = [...col.querySelectorAll('.sc-island, .sc-prize')];
          const bridges = [...col.querySelectorAll('.sc-bridge')];
          bridges.forEach((bridge, i) => {
            if (bridge.style.display === 'none') problems.push('bridge omitted ' + col.getAttribute('data-range') + ' ' + i);
            if (!nodesIn[i] || !nodesIn[i + 1] || !touches(bridge, nodesIn[i]) || !touches(bridge, nodesIn[i + 1])) {
              problems.push('bridge misses neighbor ' + col.getAttribute('data-range') + ' ' + i);
            }
            col.querySelectorAll('.sc-kicker, .sc-title, .sc-sticker').forEach((el) => {
              const target = el.classList.contains('sc-sticker') ? el : inkBox(el);
              if (bridgeHits(bridge, target)) problems.push('bridge hits text or circle ' + col.getAttribute('data-range') + ' ' + i);
            });
          });
          const prizes = [...col.querySelectorAll('.sc-prize')];
          if (prizes.length !== 2) problems.push('prize count in column ' + prizes.length);
          prizes.forEach((prize) => {
            const chest = prize.querySelector('.sc-prizeart');
            const label = prize.querySelector('.sc-prizelabel');
            const line = prize.querySelector('.sc-prizeline');
            const incoming = bridges.find((bridge) => bridge.getAttribute('data-prize-bridge') === 'in' && touches(bridge, prize));
            if (!incoming || !touches(incoming, chest)) problems.push('prize bridge misses chest ' + prize.getAttribute('data-prize'));
            if (incoming && (bridgeHits(incoming, label) || bridgeHits(incoming, line))) problems.push('prize bridge covers writing ' + prize.getAttribute('data-prize'));
            if (chest.getBoundingClientRect().left > label.getBoundingClientRect().left) problems.push('prize chest not left ' + prize.getAttribute('data-prize'));
            if (getComputedStyle(label).textAlign !== 'left' && getComputedStyle(label).textAlign !== 'start') problems.push('prize label not left ' + prize.getAttribute('data-prize'));
            if (!line || line.getBoundingClientRect().height < 0.3 * 96 - 1) problems.push('prize line short ' + prize.getAttribute('data-prize'));
          });
          const copyBg = getComputedStyle(col.querySelector('.sc-copy')).backgroundColor;
          if (copyBg && copyBg !== 'rgba(0, 0, 0, 0)' && copyBg !== 'transparent') problems.push('title patch ' + col.getAttribute('data-range'));
          const stickers = [...col.querySelectorAll('.sc-sticker')];
          const islands = [...col.querySelectorAll('.sc-island')];
          const texts = [...col.querySelectorAll('.sc-kicker, .sc-title, .sc-prizelabel')];
          stickers.forEach((sticker, i) => {
            islands.forEach((island) => { if (overlap(sticker, island)) problems.push('sticker overlaps island ' + (island.getAttribute('data-island') || '')); });
            texts.forEach((text) => { if (overlap(sticker, text)) problems.push('sticker overlaps text'); });
            stickers.slice(i + 1).forEach((other) => { if (overlap(sticker, other)) problems.push('stickers overlap'); });
          });
        });
      } else {
        sheet.querySelectorAll('.sc-bookmark').forEach((strip) => {
          const box = strip.getBoundingClientRect();
          strip.querySelectorAll('.sc-sticker, .sc-cart, .sc-engine, .sc-letter, .sc-cartteam, .sc-bm-title, .sc-name, .sc-chimney, .sc-wheel, .sc-bm-art').forEach((el) => {
            if (!inside(el, box, 1.5)) problems.push('outside strip: ' + (el.className || el.textContent));
          });
          const front = strip.querySelector('.sc-bm-front').getBoundingClientRect();
          const back = strip.querySelector('.sc-bm-back').getBoundingClientRect();
          if (Math.abs(front.height - back.height) > 4) problems.push('unequal panels');
          strip.querySelectorAll('.sc-cart, .sc-engine, .sc-chimney, .sc-wheel, .sc-sticker').forEach((el) => {
            if (!inside(el, front, 1.5)) problems.push('outside front: ' + (el.className || el.textContent));
          });
          strip.querySelectorAll('.sc-cart').forEach((cart) => {
            const body = cart.querySelector('.sc-cartbody');
            cart.querySelectorAll('.sc-sticker').forEach((circle) => {
              if (!inside(circle, body.getBoundingClientRect(), 0.6)) problems.push('circle outside cart ' + cart.getAttribute('data-team'));
              cart.querySelectorAll('.sc-wheel').forEach((wheel) => {
                if (overlap(circle, wheel)) problems.push('circle hits wheel ' + cart.getAttribute('data-team'));
                if (wheel.getBoundingClientRect().top < body.getBoundingClientRect().bottom - 0.8) problems.push('wheel overlaps cart body ' + cart.getAttribute('data-team'));
              });
            });
            cart.querySelectorAll('.sc-letterspot').forEach((spot) => {
              const letter = spot.querySelector('.sc-letter');
              const circle = spot.querySelector('.sc-sticker');
              if (overlap(inkBox(letter), circle) || inkBox(letter).bottom > circle.getBoundingClientRect().top - 1.5) problems.push('letter hits circle ' + letter.textContent);
            });
          });
          const team7 = strip.querySelector('.sc-cart[data-team="7"]');
          if (team7) {
            const body = team7.querySelector('.sc-cartbody').getBoundingClientRect();
            const circles = [...team7.querySelectorAll('.sc-sticker')].map((el) => el.getBoundingClientRect());
            const mid = (Math.min(...circles.map((c) => c.top)) + Math.max(...circles.map((c) => c.bottom))) / 2;
            const bodyMid = (body.top + body.bottom) / 2;
            if (Math.abs(mid - bodyMid) > body.height * 0.12) problems.push('team 7 circles not centered');
          }
          const folds = strip.querySelectorAll('.sc-fold');
          if (folds.length !== 1) problems.push('fold count ' + folds.length);
          else {
            const fold = folds[0].getBoundingClientRect();
            const mid = (box.top + box.bottom) / 2;
            if (Math.abs(((fold.top + fold.bottom) / 2) - mid) > box.height * 0.04) problems.push('fold not centered');
          }
          const backEl = strip.querySelector('.sc-bm-back');
          const cs = getComputedStyle(backEl);
          if (cs.transform && cs.transform !== 'none') problems.push('back transform ' + cs.transform);
          const title = strip.querySelector('.sc-bm-title');
          if (getComputedStyle(title).transform !== 'none') problems.push('title transform');
          if (getComputedStyle(backEl.querySelector('.sc-name')).transform !== 'none') problems.push('name transform');
        });
        if (sheet.querySelectorAll('.sc-cut').length !== 1) problems.push('cut count');
        if (sheet.querySelectorAll('.sc-fold').length !== 2) problems.push('sheet fold count');
      }
      return problems;
    }, kind);
    assert.deepEqual(report, [], kind + ' ' + format + ' print fit');
  }
  const letterUnits = await chartPdf('Letter', false, 'Print Units 1-22');
  const a4Units = await chartPdf('A4', false, 'Print Units 1-22');
  assert.equal(pdfPageCount(letterUnits), 1, 'units Letter PDF is one page');
  assert.equal(pdfPageCount(a4Units), 1, 'units A4 PDF is one page');
  assert.ok(pdfPageSize(letterUnits).h > pdfPageSize(letterUnits).w, 'units Letter PDF is portrait');
  assert.ok(pdfPageSize(a4Units).h > pdfPageSize(a4Units).w, 'units A4 PDF is portrait');
  assert.ok(letterUnits.length > 100000, 'units Letter PDF contains the chart art');
  assert.ok(a4Units.length > 100000, 'units A4 PDF contains the chart art');
  assert.ok(letterUnits.length < 4 * 1024 * 1024, 'units Letter PDF is under 4 MB');
  assert.ok(a4Units.length < 4 * 1024 * 1024, 'units A4 PDF is under 4 MB');
  await assertPrintFit('units', 'Letter');
  await assertPrintFit('units', 'A4');

  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => {
    document.documentElement.classList.remove('print-stickers');
    const sheet = document.getElementById('sticker-print');
    if (sheet) sheet.remove();
  });
  await openChart('Print Foundations');
  const found = await page.evaluate(() => {
    const sheet = document.getElementById('sticker-print');
    return {
      kind: sheet.getAttribute('data-chart'),
      text: sheet.innerText,
      bookmarks: [...sheet.querySelectorAll('.sc-bookmark')].map((bm) => ({
        engines: bm.querySelectorAll('.sc-engine').length,
        zip: bm.querySelector('.sc-zip') && bm.querySelector('.sc-zip').getAttribute('src'),
        fold: (bm.querySelector('.sc-fold') || {}).textContent || '',
        back: (bm.querySelector('.sc-bm-back') || {}).textContent || '',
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
    assert.equal(bm.zip, 'img/print/zip.webp');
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

  await page.setViewportSize({ width: 1056 - Math.round(0.28 * 96) * 2, height: 816 - Math.round(0.28 * 96) * 2 });
  await page.emulateMedia({ media: 'print' });
  const circles = await page.evaluate(() => [...document.querySelectorAll('.sc-foundations .sc-sticker')].map((el) => {
    const r = el.getBoundingClientRect();
    return { w: r.width / 96, h: r.height / 96 };
  }));
  assert.equal(circles.length, 52);
  circles.forEach((c) => {
    assert.ok(c.w >= 0.445 && c.h >= 0.445, 'sticker circle is at least 0.45 inch');
    assert.ok(c.w <= 0.52 && c.h <= 0.52, 'sticker circle stays near half an inch');
    assert.ok(Math.abs(c.w - c.h) < 0.03, 'sticker circle is round');
  });

  const letterFound = await chartPdf('Letter', true, 'Print Foundations');
  const a4Found = await chartPdf('A4', true, 'Print Foundations');
  assert.equal(pdfPageCount(letterFound), 1, 'Foundations Letter PDF is one page');
  assert.equal(pdfPageCount(a4Found), 1, 'Foundations A4 PDF is one page');
  assert.ok(pdfPageSize(letterFound).w > pdfPageSize(letterFound).h, 'Foundations Letter PDF is landscape');
  assert.ok(pdfPageSize(a4Found).w > pdfPageSize(a4Found).h, 'Foundations A4 PDF is landscape');
  assert.ok(letterFound.length > 20000, 'Foundations Letter PDF contains the chart art');
  assert.ok(a4Found.length > 20000, 'Foundations A4 PDF contains the chart art');
  assert.ok(letterFound.length < 4 * 1024 * 1024, 'Foundations Letter PDF is under 4 MB');
  assert.ok(a4Found.length < 4 * 1024 * 1024, 'Foundations A4 PDF is under 4 MB');
  await assertPrintFit('foundations', 'Letter');
  await assertPrintFit('foundations', 'A4');

  const noisy = errors.filter((msg) => !/favicon|Download the React DevTools/i.test(msg));
  assert.deepEqual(noisy, []);
});
