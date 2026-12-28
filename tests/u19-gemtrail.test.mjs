import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { test } from 'node:test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const exists = (p) => existsSync(join(ROOT, p));
const gt = read('js/gemtrail.js');

function pack() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_gt_u19.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u19.js'), ctx);
  return ctx.window.IR_DATA_U19;
}

test('Unit 19 pack: u191, u192 (-er -est, -ly -ful) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u191","u192"]');
  const files = [];
  for (const L of P.lessons) {
    assert.ok(L.routine, L.key + ' uses the IR-30 routine');
    assert.equal(L.pa.length, 2, L.key + ' two sound games');
    for (const g of L.pa) {
      const n = (g.items || g.rounds).length;
      assert.ok(n >= 4 && n <= 6, L.key + ' ' + g.title + ' has 4 to 6 items');
      (g.rounds || []).forEach((r) => r.choices.forEach((c) => assert.ok((g.pics || L.pics)[c], 'pic for ' + c)));
      (g.items || []).forEach((it) => {
        const src = (g.pics && g.pics[it.word]) || (L.pics && L.pics[it.word]);
        assert.ok(src && exists(src), L.key + ' ' + g.title + ' has a picture for ' + it.word);
      });
    }
    assert.equal(L.story.length, 6, L.key + ' six story pages');
    L.story.forEach((p) => { files.push(p.img, p.audio); });
    L.meet.forEach((m) => { files.push('audio/' + m.audio + '.mp3'); if (m.mouth) files.push(m.mouth); (m.sounds || []).forEach((s) => files.push(s)); });
    assert.ok(L.meet.every((m) => !m.mode), L.key + ' has no I do / We do / You do tag');
    assert.ok(L.meet.every((m) => !/^((I|We|You) do)[.:]/i.test(m.text || '')), L.key + ' teaching line does not announce a phase');
    assert.ok(L.meet.every((m) => !/^Listen\b/i.test(m.text || '')), L.key + ' teaching line does not start with Listen');
    Object.values(L.pics).forEach((f) => files.push(f));
    assert.equal(L.sentences.length, 4);
    assert.ok(L.practice && /^#\/u19\/u19\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  const T = P.themes[19];
  assert.equal(T.name, 'Suffixes');
  assert.equal(T.intro, 'Unit 19. Suffixes. Tap a lesson.');
  assert.equal(T.trail, 'stairs');
  assert.equal(T.bell, '#8e3fc9');
  assert.ok(T.intro.indexOf('Start') < 0);
  assert.ok(exists('img/u19-hero.webp'));
  assert.ok(exists('img/u19-trail-wide.webp'));
  assert.ok(exists('img/u19-trail-phone.webp'));
  assert.ok(exists('img/u19-cheer.webp'));
  assert.ok(exists('img/u19-cheer-phone.webp'));
  assert.ok(exists('img/u19-bell.webp'));
  for (const L of P.lessons) {
    const sg = P.songs[L.key];
    assert.equal(sg.src, null);
    assert.ok(sg.title);
    assert.ok(exists(sg.cover.src));
  }
});

test('Unit 19 old games pack has the same two lessons and no Listen openers on meet', () => {
  const D = old();
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), '["u191","u192"]');
  D.lessons.forEach((L) => {
    assert.ok(L.meet.every((m) => !m.mode));
    assert.ok(L.story.length === 6);
  });
});

test('Unit 19 trail shape stairs is registered and not hook, crescent, ridge, swoop, saw, or zed', () => {
  assert.match(gt, /stairs:\s*\{/);
  assert.match(gt, /19:\s*'stairs'/);
  for (const n of ['hook', 'crescent', 'ridge', 'swoop', 'saw', 'zed']) assert.doesNotMatch(gt, new RegExp("19:\\s*'" + n + "'"));
});

test('Unit 19 home tiles count two lessons for Suffixes and for Soft c and g', () => {
  const sc = read('js/screens.js');
  assert.match(sc, /\['Suffixes', '-er \\u00b7 -est \\u00b7 -ly \\u00b7 -ful', 2,/);
  assert.match(sc, /\['Soft c and g', 'soft c \\u00b7 soft g', 2,/);
  assert.match(sc, /\['-er \\u00b7 -est \\u00b7 -ly \\u00b7 -ful', 2\]/);
  assert.match(sc, /\['soft c \\u00b7 soft g', 2\]/);
});

test('Unit 19 service worker cache is bumped', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail';/);
});

test('Unit 19 songs have no audio yet and use the approved titles', () => {
  const P = pack();
  assert.equal(P.songs.u191.title, 'Tall, Taller, Tallest');
  assert.equal(P.songs.u192.title, 'The Helpful Gull');
  assert.equal(P.songs.u191.src, null);
  assert.equal(P.songs.u192.src, null);
});

test('Unit 19 mini walker hides only beside painted Zip and Frill, and the stairs end at the bells', () => {
  const T = pack().themes[19];
  assert.equal(T.zipPhone.length, 4);
  assert.equal(T.zipWide.length, 4);
  assert.match(gt, /const zb = isWide \? T\.zipWide : T\.zipPhone;/);
  assert.match(gt, /if \(zipArt && boxHit\(stones\[i\], zipArt, 8\)\) return null;/);
  const m = /stairs:\s*\{[^}]*phone:\s*(\[\[[^\n]*?\]\]),\s*\n\s*wide:\s*(\[\[.*?\]\])/s.exec(gt);
  assert.ok(m, 'stairs points found');
  const phone = JSON.parse(m[1]), wide = JSON.parse(m[2]);
  assert.equal(phone.length, 10);
  assert.equal(wide.length, 10);
  const xs = wide.map((p) => p[0]);
  assert.ok(Math.max(...xs) - Math.min(...xs) >= 60, 'wide trail stretches across the scene');
  for (let i = 1; i < 10; i++) assert.ok(wide[i][1] <= wide[i - 1][1], 'wide stairs only climb');
  const hit = (p, b) => p[0] > b[0] - 8 && p[0] < b[2] + 8 && p[1] > b[1] - 8 && p[1] < b[3] + 8;
  wide.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipWide) && !hit(p, T.frillWide), 'wide mid stop clear of the painted pair'));
  phone.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipPhone) && !hit(p, T.frillPhone), 'phone mid stop clear of the painted pair'));
});

test('Unit 19 bell art has a transparent background like the other bells', () => {
  const b = readFileSync(join(ROOT, 'img/u19-bell.webp'));
  assert.equal(b.toString('ascii', 0, 4), 'RIFF');
  assert.ok(b.includes(Buffer.from('ALPH')) || b.includes(Buffer.from('VP8L')), 'bell webp has alpha');
});
