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
  vm.runInNewContext(read('data_gt_u20.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u20.js'), ctx);
  return ctx.window.IR_DATA_U20;
}

test('Unit 20 pack: u201, u202, u203 (double, drop e, y to i) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u201","u202","u203"]');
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
    assert.ok(L.practice && /^#\/u20\/u20\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  const T = P.themes[20];
  assert.equal(T.name, 'Suffix Spelling Rules');
  assert.equal(T.intro, 'Unit 20. Suffix Spelling Rules. Tap a lesson.');
  assert.equal(T.trail, 'hopstones');
  assert.equal(T.bell, '#e8609a');
  assert.ok(T.intro.indexOf('Start') < 0);
  assert.ok(exists('img/u20-hero.webp'));
  assert.ok(exists('img/u20-trail-wide.webp'));
  assert.ok(exists('img/u20-trail-phone.webp'));
  assert.ok(exists('img/u20-cheer.webp'));
  assert.ok(exists('img/u20-cheer-phone.webp'));
  assert.ok(exists('img/u20-bell.webp'));
  for (const L of P.lessons) {
    const sg = P.songs[L.key];
    assert.equal(sg.src, null);
    assert.ok(sg.title);
    assert.ok(exists(sg.cover.src));
  }
});

test('Unit 20 old games pack has the same three lessons and no Listen openers on meet', () => {
  const D = old();
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), '["u201","u202","u203"]');
  D.lessons.forEach((L) => {
    assert.ok(L.meet.every((m) => !m.mode));
    assert.ok(L.story.length === 6);
  });
});

test('Unit 20 trail shape hopstones is registered and not stairs, hook, crescent, ridge, swoop, saw, or zed', () => {
  assert.match(gt, /hopstones:\s*\{/);
  assert.match(gt, /20:\s*'hopstones'/);
  for (const n of ['stairs', 'hook', 'crescent', 'ridge', 'swoop', 'saw', 'zed']) assert.doesNotMatch(gt, new RegExp("20:\\s*'" + n + "'"));
});

test('Unit 20 home tiles count three lessons for Suffix Spelling Rules', () => {
  const sc = read('js/screens.js');
  assert.match(sc, /\['Suffix Spelling Rules', 'double \\u00b7 drop e \\u00b7 y to i', 3,/);
  assert.match(sc, /\['double \\u00b7 drop e \\u00b7 y to i', 3\]/);
});

test('Unit 20 service worker cache is bumped', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail';/);
});

test('Unit 20 songs have no audio yet and use the draft titles', () => {
  const P = pack();
  assert.equal(P.songs.u201.title, 'Double It!');
  assert.equal(P.songs.u202.title, 'Goodbye, Little e');
  assert.equal(P.songs.u203.title, 'Y Turns to I');
  for (const k of ['u201', 'u202', 'u203']) assert.equal(P.songs[k].src, null);
});

test('Unit 20 songs colour only real rule words, and only their endings', () => {
  const S = pack().songs;
  assert.deepEqual(Object.keys(S.u201.marks('hopping,')), ['2', '3', '4', '5', '6']);
  assert.equal(S.u201.marks('Hop'), null);
  assert.deepEqual(Object.keys(S.u202.marks('baking,')), ['3', '4', '5']);
  assert.equal(S.u202.marks('cake'), null);
  assert.equal(S.u202.marks('ride!'), null);
  assert.deepEqual(Object.keys(S.u203.marks('happiest,')), ['4', '5', '6', '7']);
  assert.equal(S.u203.marks('Happy,'), null);
  assert.equal(S.u203.marks('muddy'), null);
});

test('Unit 20 story words colour the rule ending only on real rule words', () => {
  const P = pack();
  const L1 = P.lessons[0], L2 = P.lessons[1];
  assert.ok(L1.focusWords.includes('hopping') && !L1.focusWords.includes('jumped'));
  assert.ok(!L1.focusWords.includes('taller'), 'tall already had two l');
  assert.ok(L2.focusWords.includes('baking'));
  for (const w of ['asked', 'jumping', 'hopping', 'tallest', 'ridding']) assert.ok(!L2.focusWords.includes(w), w + ' is not a drop-e word');
});

test('Unit 20 mini walker hides only beside painted Zip and Frill, and the stepping stones cross wide then climb to the bells', () => {
  const T = pack().themes[20];
  assert.equal(T.zipPhone.length, 4);
  assert.equal(T.zipWide.length, 4);
  assert.match(gt, /const zb = isWide \? T\.zipWide : T\.zipPhone;/);
  assert.match(gt, /if \(zipArt && boxHit\(stones\[i\], zipArt, 8\)\) return null;/);
  const m = /hopstones:\s*\{[^}]*phone:\s*(\[\[[^\n]*?\]\]),\s*\n\s*wide:\s*(\[\[.*?\]\])/s.exec(gt);
  assert.ok(m, 'hopstones points found');
  const phone = JSON.parse(m[1]), wide = JSON.parse(m[2]);
  assert.equal(phone.length, 10);
  assert.equal(wide.length, 10);
  const xs = wide.map((p) => p[0]);
  assert.ok(Math.max(...xs) - Math.min(...xs) >= 60, 'wide trail stretches across the scene');
  for (let i = 1; i < 7; i++) assert.ok(wide[i][0] > wide[i - 1][0], 'wide stones hop left to right across the lagoon');
  assert.ok(wide[9][1] < 30 && wide[9][0] > 80, 'wide trail ends at the bells top right');
  assert.ok(wide[6][1] - wide[9][1] >= 40, 'then climbs the cliff');
  const hit = (p, b) => p[0] > b[0] - 8 && p[0] < b[2] + 8 && p[1] > b[1] - 8 && p[1] < b[3] + 8;
  wide.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipWide) && !hit(p, T.frillWide), 'wide mid stop clear of the painted pair'));
  phone.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipPhone) && !hit(p, T.frillPhone), 'phone mid stop clear of the painted pair'));
});

test('Unit 20 bell art has a transparent background like the other bells', () => {
  const b = readFileSync(join(ROOT, 'img/u20-bell.webp'));
  assert.equal(b.toString('ascii', 0, 4), 'RIFF');
  assert.ok(b.includes(Buffer.from('ALPH')) || b.includes(Buffer.from('VP8L')), 'bell webp has alpha');
});
