import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));

test('fallback speech stays at a natural rate of 1.0 or faster', () => {
  const files = [
    'js/soundboard.js', 'js/fluency.js', 'js/placement.js', 'js/placement-student.js',
    'js/placement-classic.js', 'js/foundation/voice.js', 'js/foundation/letters.js',
    'js/foundation/day1.js', 'js/screens.js'
  ];
  for (const f of files) {
    const src = read(f);
    const rates = [...src.matchAll(/\.rate\s*=\s*([^;]+)/g)].map((m) => m[1].trim());
    for (const raw of rates) {
      if (/soft/.test(raw)) assert.fail(f + ' still slows speech: ' + raw);
      const n = Number(raw);
      if (!Number.isNaN(n)) assert.ok(n >= 1, f + ' rate ' + raw);
    }
  }
});

test('stopped audio resolves so games cannot stall on a hung clip', () => {
  const core = read('js/core.js');
  assert.match(core, /_finPlay/);
  assert.match(core, /A stopped clip must settle its play\(\) promise/);
  const gt = read('js/gemtrail.js');
  const u11 = read('js/u11trail.js');
  assert.match(gt, /const SAID_CAP = 8000/);
  assert.match(u11, /const SAID_CAP = 8000/);
  assert.doesNotMatch(gt, /isWordClip \? 850 : 20000/);
  assert.doesNotMatch(u11, /isWordClip \? 850 : 20000/);
});

test('spelling games show a kid-facing direction on screen', () => {
  const sg = read('js/spellgames.js');
  assert.match(sg, /Hear the word\. Tap the sounds in order to spell it\./);
  assert.match(sg, /Tap the missing letters to spell the word\./);
  assert.match(sg, /Change one sound\. Tap the new word\./);
  assert.match(sg, /Change one letter\. Tap the new word\./);
});

test('Unit 1 picture-and-sentence does not print the answer on the first visit', () => {
  const u11 = read('js/u11trail.js');
  assert.match(u11, /Do not print or glow the answer/);
  assert.doesNotMatch(u11, /st\.textContent = item\.word && item\.word !== ans \? '' : 'Tap ' \+ ans/);
  assert.match(u11, /Look at the picture\. Tap the missing word\./);
});

test('teaching pages auto-advance after the line is read', () => {
  assert.match(read('js/foundation/trail.js'), /view\.auto\(520/);
  const gt = read('js/gemtrail.js');
  const chant = gt.slice(gt.indexOf('function showChant'), gt.indexOf('\n    hear(ctx) {'));
  assert.match(chant, /view\.auto\(520/);
});

test('isolated letter sounds stay on the recorded phoneme clips', () => {
  for (const L of 'abcdefghijklmnopqrstuvwxyz') {
    assert.ok(exists('audio/phonemes/' + L + '.mp3'), L);
  }
  const voice = read('js/foundation/voice.js');
  assert.match(voice, /audio\/phonemes\//);
  assert.match(read('sw.js'), /const CACHE = 'ir-20261228chestfilter'/);
});
