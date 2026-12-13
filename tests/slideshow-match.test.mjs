import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
/* IR-81: every slideshow matches the Unit 3 style: mission slide, SPARK strip, no step or cue pills, one player. */
test('slide builders draw no step pill and no cue pill, and keep the SPARK strip', () => {
  const src = read('tools/build_spark_slides.py');
  assert.doesNotMatch(src, /<span class="chip">/);
  assert.doesNotMatch(src, /<span class="cue">/);
  assert.match(src, /def agenda_strip\(h_, phase\):\n    return h_/);
});
test('Units 11 and 12 and every Foundations team open with a mission slide', () => {
  for (const key of ['u111', 'u112', 'u121', 'u122', 'u123']) {
    const unit = key.slice(1, 3);
    const man = JSON.parse(read('materials/unit' + unit + '/slides/' + key + '/manifest.json'));
    assert.equal(man.format, 'spark');
    assert.equal(man.extras['1'].title, 'Set Up: mission');
    for (const d of man.days) assert.equal(man.extras[String(d.start)].title, 'Set Up: mission');
    assert.equal(man.count, man.slides.length);
  }
  const letters = read('js/foundation/letters.js');
  for (let n = 1; n <= 7; n++) {
    assert.match(letters, new RegExp("mission: 'materials/team" + n + "/mission.jpg'"));
    assert.ok(fs.existsSync(new URL('../materials/team' + n + '/mission.jpg', import.meta.url)));
  }
});
test('Units 11 and 12 use the same player (Back to Unit, Notes, Full, side arrows) as every other deck', () => {
  const s = read('js/screens.js');
  assert.match(s, /\(u101\|u102\|u111\|u112\|u121\|u122\|u123\)/);
  assert.match(s, /u123: 'materials\/unit12\/slides\/u123\/'/);
  const fl = read('js/foundation/letters.js');
  assert.match(fl, /class: 'slide-nav slide-prev'/);
});
