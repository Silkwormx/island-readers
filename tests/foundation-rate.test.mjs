import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const core = fs.readFileSync(new URL('../js/core.js', import.meta.url), 'utf8');
function rateFn(hash) {
  const m = /FOUNDATION_RATE: ([\d.]+),\s*rateFor\(src\) \{([\s\S]*?)\n    \},/.exec(core);
  assert.ok(m, 'rateFor found in core.js');
  const obj = vm.runInNewContext('({ FOUNDATION_RATE: ' + m[1] + ', rateFor(src) {' + m[2] + '\n} })', { location: { hash } });
  return (src) => obj.rateFor(src);
}

test('Foundations read-aloud plays at 1.2x, everything else at 1x', () => {
  const f = rateFn('#/u0/u01');
  assert.equal(f('audio/fs_a_cat_sat_5c09e.mp3'), 1.2);
  assert.equal(f('audio/t1/frill_allit_a1.mp3'), 1.2);
  assert.equal(f('audio/w_cat.mp3'), 1.2);
  assert.equal(rateFn('#/foundation/letters/g1/read')('audio/u01_s_2.mp3'), 1.2);
  assert.equal(rateFn('#/u2/u21')('audio/w_cat.mp3'), 1, 'Unit 2 unchanged');
  assert.equal(rateFn('#/u1/u11')('audio/fs_a_cat_sat_5c09e.mp3'), 1, 'Unit 1 unchanged');
  assert.equal(rateFn('#/u01/x')('audio/w_cat.mp3'), 1, 'u01 is not u0');
});

test('Justine\'s letter sounds, songs and sound effects are never sped up', () => {
  const f = rateFn('#/u0/u01');
  assert.equal(f('audio/phonemes/m.mp3'), 1);
  assert.equal(f('audio/songs/u01.mp3'), 1);
  assert.equal(f('audio/sfx_ding.mp3'), 1);
});

test('Snd.play sets the rate after the src, with pitch kept', () => {
  const i = core.indexOf('a.src = src; a.currentTime = 0;');
  const j = core.indexOf('a.playbackRate = r;');
  assert.ok(i > 0 && j > i);
  assert.match(core, /a\.preservesPitch = true/);
});
