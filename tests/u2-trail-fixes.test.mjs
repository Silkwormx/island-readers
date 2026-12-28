import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

function loadCore() {
  const IR = { MODE: 'teacher', DEMO_UNLOCK_ALL: false };
  const ctx = {
    window: { IR },
    document: { documentElement: { classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } } } },
    location: { hash: '' }
  };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(read('js/core.js'), ctx);
  return ctx.window.IR;
}

test('Unit + Lesson labels appear on trail games', () => {
  const core = loadCore();
  const info = core.trailStopInfo('#/u2/u23/trail/5');
  assert.equal(core.trailStopLabel({ unit: 2, lesson: 3, unitName: 'Blends', lessonName: 's-blends' }, info), 'Unit 2 · Lesson 3 · s-blends · Stop 6 of 10');
  assert.equal(core.trailStopLabel({ unit: 1, lesson: 1, unitName: 'Short Vowels' }, info), 'Unit 1 · Lesson 1 · Short Vowels · Stop 6 of 10');
  assert.equal(core.trailStopLabel({ unit: 6, unitName: 'Endings' }, core.trailStopInfo('#/u6/u63/trail/3')), 'Unit 6 · Endings · Stop 4 of 10');
});

test('Stop 6 Change one sound fixes eager speak() bug and uses clear swap mode', () => {
  const gt = read('js/gemtrail.js');
  assert.ok(!gt.includes('const word = sayText(item.answer);'));
  assert.ok(gt.includes('return sayText(line).then(() => sayText(item.answer));'));
  assert.match(gt, /Change one sound. Tap the new word./);
  assert.match(gt, /gt-swapcue/);
});

test('Stop 7 blank audio generator has no hmm hum and u22 uses Tap, tap, tap on the drum', () => {
  const py = read('tools/build_gt_lines.py');
  assert.ok(!py.includes('... hmm ...'));
  const py11 = read('tools/build_u11_lines.py');
  assert.ok(!py11.includes('... hmm ...'));
  const u123 = read('data_u123.js');
  assert.match(u123, /"text": "Tap, tap, tap on the drum."/);
  assert.doesNotMatch(u123, /"text": "Drip, drip, drip on the drum."/);
});

test('Stop 9 Unit 2.3 Q2 is unambiguous against the story', () => {
  const gt = read('js/gemtrail.js');
  assert.match(gt, /Where is the slug snug?/);
  assert.doesNotMatch(gt, /choices:s*['stem',s*'step',s*'sled']/);
});

test('Unit 2 Stop 1 chants are single-sentence alliterations with illustrations', () => {
  const chantsSrc = read('data_stop1_chants.js');
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(chantsSrc, ctx);
  const C = ctx.window.IR_STOP1_CHANTS;
  for (const k of ['u21', 'u22', 'u23', 'u24']) {
    assert.equal(C[k].lines.length, 3, k + ' has 3 chants');
    assert.equal(C[k].pics.length, 3, k + ' has 3 pictures');
    for (let i = 0; i < 3; i++) {
      const line = C[k].lines[i];
      assert.equal((line.match(/[.!?]/g) || []).length, 1, k + ' chant ' + i + ' is 1 sentence: ' + line);
      assert.doesNotMatch(line, /[–—]/, 'no em/en dashes');
      assert.ok(fs.existsSync(path.join(root, C[k].pics[i])), 'pic exists: ' + C[k].pics[i]);
    }
  }
  // All lessons in IR_STOP1_CHANTS have only 1 sentence per screen
  for (const [k, v] of Object.entries(C)) {
    for (const line of v.lines) {
      assert.ok((line.match(/[.!?]/g) || []).length <= 1, k + ' has single sentence: ' + line);
    }
  }
});

test('Lesson 2.3 has pictures for all 6 sentences', () => {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(read('data_u123.js'), ctx);
  const u23 = ctx.window.IR_DATA_U123.lessons.find((l) => l.key === 'u23');
  assert.ok(u23.sentencePics, 'u23 has sentencePics');
  for (const s of u23.sentences) {
    const pic = u23.sentencePics[s.text];
    assert.ok(pic, 'u23 sentence has pic: ' + s.text);
    assert.ok(fs.existsSync(path.join(root, pic)), 'pic exists on disk: ' + pic);
  }
});

test('App-wide speed audit: no slow TTS rates below 1.0 or 460ms chant drag', () => {
  assert.doesNotMatch(read('js/foundation/letters.js'), /u.rates*=s*0.82/);
  assert.doesNotMatch(read('js/placement.js'), /u.rates*=s*0.85/);
  assert.doesNotMatch(read('js/gemtrail.js'), /IR.sleep(460)/);
  assert.match(read('sw.js'), /const CACHE = 'ir-20261228chestfilter'/);
});
