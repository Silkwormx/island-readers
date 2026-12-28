import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const gt = read('js/gemtrail.js');
const u11 = read('js/u11trail.js');
const core = read('js/core.js');

test('teacher mode opens every stop; a locked tap says "This one is still locked"', () => {
  assert.match(core, /MODE: 'teacher'/);
  assert.match(core, /IR\.studentLocks = function \(\) \{ return window\.IR\.MODE === 'student'/);
  assert.match(core, /STILL_LOCKED = 'This one is still locked\.'/);
  for (const src of [gt, u11]) {
    assert.match(src, /IR\.studentLocks\(\) && !done && i > here/);
    assert.match(src, /IR\.stillLocked\(btn\)/);
    assert.match(src, /IR\.stillLocked\(end\)/);
    assert.doesNotMatch(src, /btn\.disabled = true/);
    assert.doesNotMatch(src, /end\.disabled = true/);
  }
  assert.match(read('js/gtlines.js'), /'this one is still locked': 'audio\/gt_this_one_is_still_locked\.mp3'/);
  assert.ok(fs.existsSync(new URL('../audio/gt_this_one_is_still_locked.mp3', import.meta.url)));
});

test('Read and choose waits for the spoken sentence before the next slide', () => {
  const helper = gt.slice(gt.indexOf('function goAfterRight'), gt.indexOf('function playRounds'));
  assert.match(helper, /whenDone\(said, SAID_CAP\)/);
  assert.match(gt, /const SAID_CAP = 8000/);
  assert.match(gt, /const said = o\.after \? o\.after\(item\) : sayText\(ans\);\s*goAfterRight\(view, goOn, said\);/);
  assert.match(gt, /goAfterRight\(view, \(\) => \{ i\+\+; show\(\); \}, sayAnswer\(q.line\)\)/);
  assert.match(u11, /goAfterRight\(view, goOn, sayText\(item\.full \|\| item\.line/);
});

test('no double word hints, and Find the sound says each picture word', () => {
  assert.match(gt, /function cueWord\(w\) \{ return sayText\(w\); \}/);
  const pick = gt.slice(gt.indexOf('/* pick */'), gt.indexOf('function readStory'));
  assert.match(pick, /function sayChoices\(item\)/);
  assert.match(pick, /gt-saying/);
  assert.match(pick, /item\.tapped = w/);
});

test('bell ending names each lesson\'s own sounds', () => {
  assert.match(gt, /u131: \['oo words, like book', 'O O words, like book'\]/);
  assert.match(gt, /const endLine = endLineFor\(L\);/);
  assert.match(gt, /gt-canread/);
  const lines = read('js/gtlines.js');
  assert.match(lines, /'you rang every bell you can read oo words like book'/);
  assert.match(lines, /'you rang every bell you can read ew ui and ue words'/);
  for (const k of ['81', '91', '101', '111', '121', '131', '141', '151', '161', '171', '181', '191', '201', '211', '221']) assert.match(gt, new RegExp('u' + k + ': \\['));
});

test('stories and sentences are voiced without the echo-y time stretch; oo and push clips replaced', () => {
  assert.doesNotMatch(read('tools/build_gt_lines.py'), /rate, tempo = \('-20%', 0\.8\)/);
  assert.doesNotMatch(read('tools/build_u11_lines.py'), /'-20%', 0\.75/);
  assert.match(read('tools/regen_story_audio.py'), /without the rubberband/i);
  assert.doesNotMatch(read('data_gt_u13.js'), /"word": "posh"/);
});

test('lesson cards show the whole picture; the odd last card stays card-sized on phones', () => {
  const css = read('unitlanding.css');
  assert.match(css, /\.ul-lessons\.ul-n3 \.ul-card:last-child\{grid-column:1 \/ -1;justify-self:center;width:calc\(50% - \.225rem\)\}/);
  assert.match(css, /\.unitlanding \.ul-lessons\.ul-n7 \.ul-img\{height:auto;aspect-ratio:16\/9\}/);
  assert.doesNotMatch(css, /ul-card:last-child \.ul-img\{height:6\.4rem\}/);
});

test('the trail back pill names the unit, Foundations, or a review pack', () => {
  assert.match(core, /IR\.backToLabel = function/);
  const start = core.indexOf('window.IR.backToLabel = function');
  const end = core.indexOf('};\n', start) + 2;
  const IR = {};
  eval(core.slice(start, end).replace('window.IR', 'IR'));
  assert.equal(IR.backToLabel(13), 'Back to Unit 13');
  assert.equal(IR.backToLabel('#/u13/u131/trail/2'), 'Back to Unit 13');
  assert.equal(IR.backToLabel({ unit: 13 }), 'Back to Unit 13');
  assert.equal(IR.backToLabel(0), 'Back to Foundations');
  assert.equal(IR.backToLabel('#/foundation/letters/g1'), 'Back to Foundations');
  assert.equal(IR.backToLabel({ unit: 0, kicker: 'Foundations' }), 'Back to Foundations');
  assert.equal(IR.backToLabel('#/island3/foo'), 'Back to Unit 4');
  assert.equal(IR.backToLabel('Review Reef'), 'Back to Review Reef');
  assert.equal(IR.backToLabel({ packName: 'Silent e review' }), 'Back to Silent e review');
  assert.match(gt, /isMap \? null : h\('div', \{ class: 'u11t-barrow' \}/);
  assert.match(gt, /const trailLab = fromGames \? 'Back to Word Games' : \(onStop \? 'Return to Trail' : IR\.backToLabel\(T\)\)/);
  assert.match(gt.slice(gt.indexOf('function sidebar'), gt.indexOf('function sparkle')), /unitBackTile\(T\)/);
  assert.match(u11, /o\.view === 'map' \? 'Back to Unit' : \(onStop \? 'Return to Trail' : IR\.backToLabel\(1\)\)/);
  assert.match(read('js/screens.js'), /IR\.backToLabel\(up\)/);
  assert.match(read('js/screens.js'), /IR\.backToLabel\(r\.n\)/);
  assert.match(read('js/foundation/day1.js'), /IR\.backToLabel\(0\)/);
  assert.doesNotMatch(gt, /'Back to Trail'/);
  assert.doesNotMatch(u11, /'Back to Trail'/);
  const css = read('u11trail.css');
  assert.match(css, /\.u11t-unit\{white-space:nowrap\}/);
  assert.match(css, /max-width:400px/);
});
