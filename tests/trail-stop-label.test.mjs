import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const core = read('js/core.js');
const gt = read('js/gemtrail.js');
const u11 = read('js/u11trail.js');
const css = read('u11trail.css');
const mapCss = read('gemtrail.css');
const sw = read('sw.js');

function lessonsByUnit() {
  const by = {};
  const add = (key) => {
    const m = /^u(\d+)$/.exec(key);
    if (!m) return;
    const d = m[1];
    const unit = d.length === 2 && d[0] === '0' ? 0 : (d.length <= 2 ? parseInt(d[0], 10) : parseInt(d.slice(0, -1), 10));
    (by[unit] || (by[unit] = new Set())).add(key);
  };
  for (const name of fs.readdirSync(root)) {
    if (!/^data.*\.js$/.test(name)) continue;
    const txt = read(name);
    for (const m of txt.matchAll(/["']key["']\s*:\s*["'](u\d+)["']/g)) add(m[1]);
    /* Foundations teams 2 to 7 are built as 'u0' + n */
    if (name === 'data_gt_u0.js') {
      for (const n of [1, 2, 3, 4, 5, 6, 7]) add('u0' + n);
    }
  }
  const out = {};
  for (const u of Object.keys(by)) out[Number(u)] = [...by[u]].sort();
  return out;
}

function loadCore() {
  const IR = { MODE: 'teacher', DEMO_UNLOCK_ALL: false };
  const ctx = { window: { IR }, document: { documentElement: { classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } } } }, location: { hash: '' } };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(core, ctx);
  return ctx.window.IR;
}
function loadInfo() { return loadCore().trailStopInfo; }
function ctxLabel() { return loadCore().trailStopLabel; }

test('cache bumped for the trail stop label', () => {
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
});

test('the stop pill names the unit and the stop', () => {
  const info = loadInfo();
  const label = ctxLabel();
  assert.equal(label({ unit: 6, unitName: 'Endings' }, info('#/u6/u63/trail/3')), 'Unit 6 · Endings · Stop 4 of 10');
  assert.equal(label({ unit: 0, lessonName: 'Team 3: o d c u' }, info('#/u0/u03/trail/2')), 'Foundations: Team o d c u, Stop 3 of 10');
  assert.match(read('js/gemtrail.js'), /trailStopLabel/);
  assert.match(read('js/u11trail.js'), /trailStopLabel/);
  assert.match(read('js/gemtrail.js'), /Change the end/);
});

test('shared parser: trail hashes only, bell is stop 10 of 10', () => {
  const info = loadInfo();
  assert.equal(info('#/u6/u62/trail/2').n, 3);
  assert.equal(info('#/u6/u62/trail/2').total, 10);
  assert.equal(info('#/u0/u01/trail/0').n, 1);
  assert.equal(info('#/u13/u131/trail/8').n, 9);
  const bell = info('#/u13/u131/trail/end');
  assert.equal(bell.n, 10);
  assert.equal(bell.total, 10);
  assert.equal(bell.i, 9);
  assert.equal(bell.kind, 'bell');
  assert.equal(info('#/u1/u11/trail/song', 0).n, 1);
  assert.equal(info('#/u6/u62/trail/song', 1).n, 2);
  assert.equal(info('#/u6/u62'), null);
  assert.equal(info('#/u6/u62/trail'), null);
  assert.equal(info('#/u6/u62/practice'), null);
  assert.equal(info('#/u6/u62/practice/build'), null);
  assert.equal(info('#/u6/u62/story'), null);
  assert.equal(info('#/songs/u62'), null);
  assert.equal(info('#/u6/u62/trail/bye'), null);
  assert.equal(info('#/library/u6'), null);
});

test('every unit with a gem trail has lessons, and every stop hash is Stop N of 10', () => {
  const info = loadInfo();
  const by = lessonsByUnit();
  const units = [...Array(23).keys()]; /* Foundations plus Units 1 to 22 */
  for (const u of units) {
    const keys = by[u] || [];
    assert.ok(keys.length, 'unit ' + u + ' should have at least one lesson key');
    const key = keys[0];
    for (let i = 0; i <= 8; i++) {
      const got = info('#/u' + u + '/' + key + '/trail/' + i);
      assert.ok(got, 'unit ' + u + ' stop ' + i);
      assert.equal(got.n, i + 1, 'unit ' + u + ' ' + key + ' stop ' + i);
      assert.equal(got.total, 10);
    }
    const bell = info('#/u' + u + '/' + key + '/trail/end');
    assert.equal(bell.n, 10, 'unit ' + u + ' bell');
    assert.equal(bell.kind, 'bell');
    assert.equal(info('#/u' + u + '/' + key + '/practice'), null, 'practice stays unlabeled on unit ' + u);
  }
});

test('both trail shells put the Stop N of 10 pill in the top bar, and prefix in-stop counts with Step', () => {
  for (const [name, src] of [['gemtrail', gt], ['u11trail', u11]]) {
    assert.match(src, /function stopMark\(info/, name);
    assert.match(src, /class: 'gt-stopmark'/, name);
    assert.match(src, /Stop ' \+ info\.n \+ ' of ' \+ info\.total/, name);
    assert.match(src, /IR\.trailStopInfo\(location\.hash/, name);
    assert.match(src, /stopMark\(stopInfo/, name);
    assert.match(src, /function stepCount\(t, info\)/, name);
    assert.match(src, /return 'Step ' \+ s/, name);
    assert.doesNotMatch(src, /gt-stoplabel/, name + ' must not reuse the hidden map labels');
  }
  /* Every play beat goes through shell or playRounds (which calls shell). */
  assert.match(gt, /function playRounds\(ctx, o\) \{[\s\S]*?shell\(ctx\.app, L,/);
  assert.match(u11, /function shell\(app, o\) \{/);
});

test('stop pill sits above Back to Unit, hides dots on phones, and keeps map name labels hidden', () => {
  assert.match(css, /\.gt-stopmark\{/);
  assert.match(css, /font-family:Andika/);
  assert.match(css, /background:#FFF8E7/);
  assert.match(css, /flex-direction:column/);
  assert.match(css, /order:-1/);
  assert.doesNotMatch(css, /\.gt-stopmark\{[^}]*margin-left:auto/);
  assert.match(css, /@media \(max-width:700px\)\{\s*\.gt-stopdots\{display:none\}/);
  assert.match(css, /\.u11t-bar\.is-unit:has\(\.gt-stopmark\) \.u11t-unit/);
  assert.match(css, /white-space:normal/);
  assert.doesNotMatch(css, /flex:1 0 100%/);
  assert.doesNotMatch(css, /max-width:7\.4rem/);
  assert.match(mapCss, /\.gt-stoplabel\{display:none/);
  assert.doesNotMatch(css, /\.gt-stoplabel\{display:(?!none)/);
});

test('Zip walk saves a from-index on every trail, including Unit 1.1', () => {
  assert.match(gt, /if \(x\.setFrom\) x\.setFrom\(v\);/);
  assert.match(u11, /setFrom\(v\) \{ const st = load\(\); st.moveFrom = v; save\(st\); \}/);
  assert.match(gt, /if \(fromI > toI\) samples.reverse\(\);/);
});

test('Unit 6 Frill box still covers her, but desktop stop 1 is not treated as at her feet', () => {
  const src = read('data_gt_u6.js');
  const m = /frillWide:\s*\[(\d+),\s*(\d+),\s*(\d+),\s*(\d+)\]/.exec(src);
  assert.ok(m, 'frillWide found');
  const box = m.slice(1).map(Number);
  const stop1 = [70, 90];
  const r = 3.4;
  const stone = { x0: stop1[0] - r, y0: stop1[1] - r, x1: stop1[0] + r, y1: stop1[1] + r };
  const pad = 8;
  const hits = stone.x0 < box[2] + pad && stone.x1 > box[0] - pad && stone.y0 < box[3] + pad && stone.y1 > box[1] - pad;
  assert.equal(hits, false, 'pond desktop stop 1 must not hide Zip: ' + box);
  assert.ok(box[0] <= 72 && box[2] >= 98 && box[1] <= 26, 'box still covers Frill on the right');
});
