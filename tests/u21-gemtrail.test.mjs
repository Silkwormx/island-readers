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
  vm.runInNewContext(read('data_gt_u21.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u21.js'), ctx);
  return ctx.window.IR_DATA_U21;
}

test('Unit 21 pack: u211, u212 (un- dis-, re- pre-) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u211","u212"]');
  const files = [];
  for (const L of P.lessons) {
    assert.ok(L.routine, L.key + ' uses the IR-30 routine');
    assert.equal(L.focusKind, 'prefix');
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
    assert.ok(L.build.every((b) => b.a.length <= 3 && b.word === b.a + b.b), L.key + ' build is prefix, then base word');
    assert.ok(L.practice && /^#\/u21\/u21\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  const T = P.themes[21];
  assert.equal(T.name, 'Prefixes');
  assert.equal(T.sounds, 'un- \u00b7 pre- \u00b7 re- \u00b7 dis-');
  assert.equal(T.intro, 'Unit 21. Prefixes. Tap a lesson.');
  assert.equal(T.trail, 'horseshoe');
  assert.equal(T.rainbow, true);
  assert.equal(T.bellName, 'rainbow');
  for (const f of ['hero', 'trail-wide', 'trail-phone', 'cheer', 'cheer-phone', 'bell']) assert.ok(exists('img/u21-' + f + '.webp'), f);
  for (const L of P.lessons) assert.ok(exists(P.songs[L.key].cover.src));
});

test('Unit 21 text has no em dashes', () => {
  for (const f of ['data_gt_u21.js', 'data_u21.js', 'unit21-songs.md']) assert.ok(read(f).indexOf('\u2014') < 0, f);
});

test('Unit 21 old games pack has the same two lessons, real prefix words only', () => {
  const D = old();
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), '["u211","u212"]');
  D.lessons.forEach((L) => {
    assert.ok(L.meet.every((m) => !m.mode));
    assert.ok(L.story.length === 6);
    assert.ok(Array.isArray(L.focusWords) && L.focusWords.length > 8);
    for (const w of ['uncle', 'under', 'until', 'dish', 'fun', 'ready', 'real', 'pretty', 'there', 'red']) assert.ok(!L.focusWords.includes(w), w + ' has no prefix');
  });
  assert.equal(D.units['21'].name, 'Prefixes');
});

test('Unit 21 trail shape horseshoe is registered and not hopstones, stairs, hook, crescent, ridge, swoop, saw, or zed', () => {
  assert.match(gt, /horseshoe:\s*\{/);
  assert.match(gt, /21:\s*'horseshoe'/);
  for (const n of ['hopstones', 'stairs', 'hook', 'crescent', 'ridge', 'swoop', 'saw', 'zed']) assert.doesNotMatch(gt, new RegExp("21:\\s*'" + n + "'"));
});

test('Unit 21 home tiles count two lessons for Prefixes with rainbow bells', () => {
  const sc = read('js/screens.js');
  assert.match(sc, /\['Prefixes', 'un- \\u00b7 pre- \\u00b7 re- \\u00b7 dis-', 2, \['rainbow', 'rainbow'\]\]/);
  assert.match(sc, /\['un- \\u00b7 pre- \\u00b7 re- \\u00b7 dis-', 2\]/);
  const bells = JSON.parse(/const UNIT_BELL = (\[[^\]]*\]);/.exec(sc)[1].replace(/'/g, '"'));
  assert.equal(bells[21], 'rainbow', 'UNIT_BELL for Unit 21 is the rainbow');
});

test('Unit 21 rainbow bells are six solid colors, never a striped bell', () => {
  assert.match(gt, /T\.rainbow/);
  assert.doesNotMatch(gt, /gtbell-rainbow|linearGradient id="gtbell-rainbow"/);
  const colors = ['#d93a2b', '#f08a1c', '#f2c21b', '#2fa84f', '#5fb4ec', '#8e3fc9'];
  for (const c of colors) assert.ok(gt.includes(c), 'gemtrail ' + c);
  const ul = read('js/unitlanding.js');
  assert.doesNotMatch(ul, /ul-rainbow|linearGradient id="ul-rainbow"/);
  assert.match(ul, /!!cfg\.rainbow/);
  for (const c of colors) assert.ok(ul.includes(c), 'landing ' + c);
  const sc = read('js/screens.js');
  assert.doesNotMatch(sc, /pinbell-rainbow|linearGradient id="pinbell-rainbow"/);
  for (const c of colors) assert.ok(sc.includes(c), 'map ' + c);
  const css = read('styles.css');
  assert.match(css, /\.trailpin\.rainbow\{/);
  assert.doesNotMatch(css, /\.trailpin\.rainbow\{background:conic-gradient\(#d93a2b,#f2c21b/);
  assert.match(read('gemtrail.css'), /\.gt-u21 \.gt-stone\.is-next \.gt-stone-n\{background:conic-gradient/);
  assert.match(read('gemtrail.css'), /#f08a1c 0 120deg/);
  assert.match(read('gemtrail.css'), /\.gt-u21 \.gt-end > img\{[^}]*opacity:0/);
});

test('Unit 21 service worker cache is bumped', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail';/);
  assert.ok(sw.includes('"./data_gt_u21.js"') && sw.includes('"./data_u21.js"'));
});

test('Unit 21 songs have no audio yet and use the draft titles', () => {
  const P = pack();
  assert.equal(P.songs.u211.title, 'Flip It!');
  assert.equal(P.songs.u212.title, 'Again and Before');
  for (const k of ['u211', 'u212']) assert.equal(P.songs[k].src, null);
});

test('Unit 21 songs colour only the prefix of real prefixed words', () => {
  const S = pack().songs;
  assert.deepEqual(Object.keys(S.u211.marks('unlock')), ['0', '1']);
  assert.deepEqual(Object.keys(S.u211.marks('disagree!')), ['0', '1', '2']);
  assert.deepEqual(Object.keys(S.u211.marks('unzipped')), ['0', '1']);
  for (const w of ['fun', 'uncle', 'under', 'kind', '/un/']) assert.equal(S.u211.marks(w), null, w);
  assert.deepEqual(Object.keys(S.u212.marks('rebuild,')), ['0', '1']);
  assert.deepEqual(Object.keys(S.u212.marks('preview,')), ['0', '1', '2']);
  for (const w of ['there', 'ready', 'pretty', 'more', '/re/']) assert.equal(S.u212.marks(w), null, w);
});

test('Unit 21 prefix focus colours the start of real prefixed words only', () => {
  const src = gt.slice(gt.indexOf("if (L.focusKind === 'prefix')"), gt.indexOf("if (L.focusKind === 'prefix')") + 600);
  assert.match(src, /indexOf\(f\) === 0|startsWith\(f\)/);
  const P = pack();
  assert.ok(P.lessons[0].focusWords.includes('unlock') && !P.lessons[0].focusWords.includes('uncle'));
  assert.ok(P.lessons[1].focusWords.includes('rebuild') && !P.lessons[1].focusWords.includes('ready'));
});

test('Unit 21 mini walker hides only beside painted Zip and Frill, and the horseshoe stretches wide to the bells', () => {
  const T = pack().themes[21];
  assert.equal(T.zipPhone.length, 4);
  assert.equal(T.zipWide.length, 4);
  assert.match(gt, /const zb = isWide \? T\.zipWide : T\.zipPhone;/);
  const m = /horseshoe:\s*\{[^}]*phone:\s*(\[\[[^\n]*?\]\]),\s*\n\s*wide:\s*(\[\[.*?\]\])/s.exec(gt);
  assert.ok(m, 'horseshoe points found');
  const phone = JSON.parse(m[1]), wide = JSON.parse(m[2]);
  assert.equal(phone.length, 10);
  assert.equal(wide.length, 10);
  assert.equal(JSON.stringify(wide), JSON.stringify(T.wideP));
  assert.equal(JSON.stringify(phone), JSON.stringify(T.phoneP));
  const xs = wide.map((p) => p[0]);
  assert.ok(Math.max(...xs) - Math.min(...xs) >= 70, 'wide trail stretches across the scene');
  for (let i = 1; i < 5; i++) assert.ok(wide[i][0] > wide[i - 1][0], 'out along the bottom');
  for (let i = 7; i < 10; i++) assert.ok(wide[i][0] < wide[i - 1][0], 'back along the top');
  assert.ok(wide[9][1] < wide[0][1] - 30, 'ends higher, at the bells');
  const hit = (p, b) => p[0] > b[0] - 8 && p[0] < b[2] + 8 && p[1] > b[1] - 8 && p[1] < b[3] + 8;
  wide.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipWide) && !hit(p, T.frillWide), 'wide mid stop clear of the painted pair'));
  phone.slice(1, 9).forEach((p) => assert.ok(!hit(p, T.zipPhone) && !hit(p, T.frillPhone), 'phone mid stop clear of the painted pair'));
});

test('Unit 21 bell art has a transparent background like the other bells', () => {
  const b = readFileSync(join(ROOT, 'img/u21-bell.webp'));
  assert.equal(b.toString('ascii', 0, 4), 'RIFF');
  assert.ok(b.includes(Buffer.from('ALPH')) || b.includes(Buffer.from('VP8L')), 'bell webp has alpha');
});
