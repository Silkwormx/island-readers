/* Trail map titles use kidLesson. The unit is not repeated when Back to Unit already shows it. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

function kidLesson(code) {
  const m = /\.(\d+)\s*$/.exec(String(code || ''));
  return m ? String(+m[1]) : String(code || '');
}

function lessons() {
  const out = [];
  const files = fs.readdirSync(new URL('../', import.meta.url)).filter((f) => /^data_gt_u\d+\.js$/.test(f) || f === 'data_u123.js' || f === 'data_u4.js');
  for (const file of files) {
    const ctx = { window: { IR_GT_PACKS: [] } };
    vm.runInNewContext(read(file), ctx);
    (ctx.window.IR_GT_PACKS || []).forEach((p) => (p.lessons || []).forEach((L) => out.push(L)));
    if (ctx.window.IR_DATA_U123) (ctx.window.IR_DATA_U123.lessons || []).forEach((L) => out.push(L));
    if (ctx.window.IR_DATA_U4) (ctx.window.IR_DATA_U4.lessons || []).forEach((L) => out.push(L));
  }
  return out;
}

test('trail map title uses kidLesson and does not repeat the unit beside Back to Unit', () => {
  const gt = read('js/gemtrail.js');
  assert.match(gt, /function mapTitleFor\(L, unitShown\)/);
  assert.match(gt, /IR\.kidLesson\(L\.n\)/);
  assert.match(gt, /title: mapTitleFor\(L, true\)/);
  assert.match(gt, /gt-mapback/);
  assert.match(gt, /if \(unitShown !== false\) return core/);
  assert.doesNotMatch(gt, /'Lesson ' \+ L\.n/);
  assert.match(read('js/u11trail.js'), /mapExt\(app, 'u11'\)/);
  assert.match(read('js/u11trail.js'), /Lesson 1 \\u00b7 Short a/);
  assert.doesNotMatch(read('js/u11trail.js'), /title: 'Unit 1/);
});

test('every unit lesson trail title is Lesson K · name, without a dotted lesson number', () => {
  const all = lessons().filter((L) => L && L.unit >= 1);
  assert.ok(all.length > 40, 'loaded unit lessons');
  const seen = {};
  for (const L of all) {
    if (seen[L.key]) continue;
    seen[L.key] = 1;
    const title = 'Lesson ' + kidLesson(L.n) + ' \u00b7 ' + L.name;
    assert.match(title, /^Lesson \d+ \u00b7 .+/);
    assert.equal(title.indexOf('Unit ') === 0, false, L.key + ' title repeats the unit');
    assert.equal(/\d+\.\d+/.test(title), false, L.key + ' title still has a dotted lesson number: ' + title);
  }
  const u151 = all.filter((L) => L.key === 'u151')[0];
  assert.equal('Lesson ' + kidLesson(u151.n) + ' \u00b7 ' + u151.name, 'Lesson 1 \u00b7 oi, oy');
  const u12 = all.filter((L) => L.key === 'u12')[0];
  assert.equal('Lesson ' + kidLesson(u12.n) + ' \u00b7 ' + u12.name, 'Lesson 2 \u00b7 ' + u12.name);
});
