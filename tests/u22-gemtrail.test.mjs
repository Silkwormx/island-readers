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
const KEYS = '["u221","u222","u223"]';

function pack() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_gt_u22.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u22.js'), ctx);
  return ctx.window.IR_DATA_U22;
}

test('Unit 22 pack: u221, u222, u223 (-tion, -ture, -ment) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), KEYS);
  const files = [];
  for (const L of P.lessons) {
    assert.ok(L.routine, L.key + ' uses the IR-30 routine');
    assert.equal(L.focusKind, 'suffix');
    assert.equal(L.pa.length, 2, L.key + ' two sound games');
    for (const g of L.pa) {
      const n = (g.items || g.rounds).length;
      assert.ok(n >= 4 && n <= 6, L.key + ' ' + g.title + ' has 4 to 6 items');
      assert.ok(!/^Listen\b/i.test(g.line || g.prompt || ''), 'no Listen opener');
      (g.rounds || []).forEach((r) => r.choices.forEach((c) => assert.ok((g.pics || L.pics)[c], 'pic for ' + c)));
      (g.items || []).forEach((it) => {
        const src = (g.pics && g.pics[it.word]) || (L.pics && L.pics[it.word]);
        assert.ok(src && exists(src), L.key + ' ' + g.title + ' has a picture for ' + it.word);
      });
    }
    assert.equal(L.story.length, 6, L.key + ' six story pages');
    L.story.forEach((p) => { files.push(p.img, p.audio); });
    L.meet.forEach((m) => { files.push('audio/' + m.audio + '.mp3'); });
    assert.ok(L.meet.every((m) => !m.mode), L.key + ' has no I do / We do / You do tag');
    assert.ok(L.meet.every((m) => !/^((I|We|You) do)[.:]/i.test(m.text || '')), L.key + ' teaching line does not announce a phase');
    assert.ok(L.meet.every((m) => !/^Listen\b/i.test(m.text || '')), L.key + ' teaching line does not start with Listen');
    Object.values(L.pics).forEach((f) => files.push(f));
    assert.equal(L.sentences.length, 4);
    assert.ok(L.build.every((b) => b.word === b.a + b.b && /^(tion|ture|ment)$/.test(b.b)), L.key + ' build is first part, then the ending');
    assert.ok(L.practice && /^#\/u22\/u22\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  const T = P.themes[22];
  assert.equal(T.name, 'Big Endings');
  assert.equal(T.sounds, '-tion \u00b7 -ture \u00b7 -ment');
  assert.equal(T.intro, 'Unit 22. Big Endings. Tap a lesson.');
  assert.equal(T.trail, 'infinity');
  assert.equal(T.bellName, 'gold');
  assert.equal(T.bell, '#d4a017');
  assert.ok(!T.rainbow, 'gold bells, no rainbow mechanic');
  for (const f of ['hero', 'trail-wide', 'trail-phone', 'cheer', 'cheer-phone', 'bell']) assert.ok(exists('img/u22-' + f + '.webp'), f);
  for (const L of P.lessons) assert.ok(exists(P.songs[L.key].cover.src));
});

test('Unit 22 text has no em dashes', () => {
  for (const f of ['data_gt_u22.js', 'data_u22.js', 'unit22-songs.md']) assert.ok(read(f).indexOf('\u2014') < 0, f);
});

test('Unit 22 old games pack has the same three lessons, real ending words only', () => {
  const D = old();
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), KEYS);
  D.lessons.forEach((L) => {
    assert.ok(L.meet.every((m) => !m.mode));
    assert.ok(L.story.length === 6);
    assert.ok(Array.isArray(L.focusWords) && L.focusWords.length > 8);
    for (const w of ['moment', 'cement', 'lemon', 'teacher', 'kitchen', 'basket']) assert.ok(!L.focusWords.includes(w), w + ' is not a target word');
  });
  assert.equal(D.units['22'].name, 'Big Endings');
});

test('Unit 22 trail shape infinity is registered and not an earlier shape', () => {
  assert.match(gt, /infinity:\s*\{/);
  assert.match(gt, /22:\s*'infinity'/);
  for (const n of ['hopstones', 'stairs', 'hook', 'crescent', 'ridge', 'swoop', 'saw', 'zed', 'horseshoe']) assert.doesNotMatch(gt, new RegExp("22:\\s*'" + n + "'"));
});

test('Unit 22 home tiles count three lessons for Big Endings with gold bells', () => {
  const sc = read('js/screens.js');
  assert.match(sc, /\['Big Endings', '-tion \\u00b7 -ture \\u00b7 -ment', 3, \['gold', 'gold', 'gold'\]\]/);
  assert.match(sc, /\['-tion \\u00b7 -ture \\u00b7 -ment', 3\]/);
  const bells = JSON.parse(/const UNIT_BELL = (\[[^\]]*\]);/.exec(sc)[1].replace(/'/g, '"'));
  assert.equal(bells[22], 'gold', 'UNIT_BELL for Unit 22 is gold');
});

test('Unit 22 gold finish is styling only', () => {
  const css = read('gemtrail.css');
  assert.match(css, /\.gt-u22 \.gt-stop\.is-now/);
  assert.match(css, /\.gt-u22 \.gt-badge\{/);
});

test('Unit 22 service worker cache is bumped', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail';/);
  assert.ok(sw.includes('"./data_gt_u22.js"') && sw.includes('"./data_u22.js"'));
});

test('Unit 22 songs have no audio yet and use the draft titles', () => {
  const P = pack();
  assert.equal(P.songs.u221.title, 'Motion Potion');
  assert.equal(P.songs.u222.title, 'Picture This');
  assert.equal(P.songs.u223.title, 'Basement Band');
  for (const k of ['u221', 'u222', 'u223']) assert.equal(P.songs[k].src, null);
});

test('Unit 22 songs colour only the ending of real ending words', () => {
  const S = pack().songs;
  assert.deepEqual(Object.keys(S.u221.marks('motion')), ['2', '3', '4', '5']);
  assert.deepEqual(Object.keys(S.u221.marks('station!')), ['3', '4', '5', '6']);
  assert.deepEqual(Object.keys(S.u222.marks('picture,')), ['3', '4', '5', '6']);
  assert.deepEqual(Object.keys(S.u223.marks('movement.')), ['4', '5', '6', '7']);
  for (const [k, w] of [['u223', 'moment'], ['u223', 'cement'], ['u221', 'lemon'], ['u222', 'teacher'], ['u221', '/tion/']]) assert.equal(S[k].marks(w), null, w);
});

test('Unit 22 suffix focus colours the end of real target words only', () => {
  const i = gt.indexOf("if (L.focusKind === 'suffix')");
  assert.match(gt.slice(i, i + 400), /focusWords/);
  const P = pack();
  assert.ok(P.lessons[0].focusWords.includes('motion'));
  assert.ok(P.lessons[2].focusWords.includes('basement') && !P.lessons[2].focusWords.includes('moment'));
});

test('Unit 22 mini walker hides only beside painted Zip and Frill, and the figure eight stretches wide', () => {
  const T = pack().themes[22];
  assert.equal(T.zipPhone.length, 4);
  assert.equal(T.zipWide.length, 4);
  const m = /infinity:\s*\{[^}]*phone:\s*(\[\[[^\n]*?\]\]),\s*\n\s*wide:\s*(\[\[.*?\]\])/s.exec(gt);
  assert.ok(m, 'infinity points found');
  const phone = JSON.parse(m[1]), wide = JSON.parse(m[2]);
  assert.equal(phone.length, 10);
  assert.equal(wide.length, 10);
  assert.equal(JSON.stringify(wide), JSON.stringify(T.wideP));
  assert.equal(JSON.stringify(phone), JSON.stringify(T.phoneP));
  const xs = wide.map((p) => p[0]);
  assert.ok(Math.max(...xs) - Math.min(...xs) >= 70, 'wide trail stretches across the scene');
  assert.ok(wide[9][1] < wide[0][1] - 30, 'ends higher, at the bells');
  assert.ok(phone[9][1] < phone[0][1] - 20, 'phone ends at the bells at the top');
  const hit = (p, b) => p[0] > b[0] - 8 && p[0] < b[2] + 8 && p[1] > b[1] - 8 && p[1] < b[3] + 8;
  wide.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipWide) && !hit(p, T.frillWide), 'wide mid stop clear of the painted pair'));
  phone.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipPhone) && !hit(p, T.frillPhone), 'phone mid stop clear of the painted pair'));
});

test('Unit 22 bell art has a transparent background like the other bells', () => {
  const b = readFileSync(join(ROOT, 'img/u22-bell.webp'));
  assert.equal(b.toString('ascii', 0, 4), 'RIFF');
  assert.ok(b.includes(Buffer.from('ALPH')) || b.includes(Buffer.from('VP8L')), 'bell webp has alpha');
});
