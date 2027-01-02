import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const rules = read('js/gamerules.js');
const gt = read('js/gemtrail.js');
const u11 = read('js/u11trail.js');
const sw = read('sw.js');

test('service worker cache is bumped for the story echo fix', () => {
  assert.match(sw, /const CACHE = 'ir-20270102wordpics2'/);
});

test('IR.startPageAudio stops leftover audio, waits two frames, and plays once', () => {
  assert.match(rules, /IR\.afterOpenTap = function/);
  assert.match(rules, /IR\.startPageAudio = function/);
  assert.match(rules, /IR\.readPage = function/);
  const block = rules.slice(rules.indexOf('IR.startPageAudio = function'), rules.indexOf('IR.pinStoryNav'));
  assert.match(block, /Snd\.stop\(\)/);
  assert.match(block, /afterOpenTap/);
  assert.match(block, /IR\.readPage = function/);
  assert.match(block, /IR\.startPageAudio\(\(\) => IR\.Snd\.play\(src\)\)/);
  assert.equal((block.match(/IR\.Snd\.play\(src\)/g) || []).length, 1);
  assert.doesNotMatch(block, /setTimeout\(go, 300\)/);
});

test('gem trail story pages do not start the clip twice on open', () => {
  const block = gt.slice(gt.indexOf('function readStory'), gt.indexOf('function runStop'));
  assert.match(block, /IR\.startPageAudio \? IR\.startPageAudio\(play\)/);
  assert.match(block, /view\.setReplay\(\(\) => \{ Snd\.stop\(\); return play\(\); \}\)/);
  /* Autoplay must not call the same play() used for Repeat in this turn (that plus the tap sounded like an echo). */
  assert.doesNotMatch(block, /view\.setReplay\(play\);\s*Promise\.resolve\(play\(\)\)/);
  assert.match(block, /startPageAudio|afterOpenTap/);
  /* A missing page file (Foundations Teams 2-7 had no u0N_s_N.mp3) falls back to the line clip. */
  assert.match(block, /Snd\.play\(src\)\.then\(\(ok\) => ok \|\| sayText\(p\.text\)\)/);
});

test('Unit 1.1 story pages play once after the opening tap', () => {
  const block = u11.slice(u11.indexOf('function readBook'), u11.indexOf('function libraryBooks'));
  assert.match(block, /afterOpenTap/);
  assert.match(block, /Snd\.stop\(\)/);
  assert.doesNotMatch(block, /view\.setReplay\(\(\) => sayText\(page\.line\)\);\s*sayText\(page\.line\)/);
});

test('trail order stays story, then questions, then Read and choose, with the bell as gem 10', () => {
  const block = gt.slice(gt.indexOf('const STOPS = ['), gt.indexOf('];', gt.indexOf('const STOPS = [')) + 2);
  const ids = [...block.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['meet', 'hear', 'pics', 'sort', 'build', 'chain', 'fill', 'story', 'ask']);
  assert.match(gt, /const BELL_GEM = GEMS.length - 1;/);
  const u11Stops = u11.slice(u11.indexOf('const STOPS = ['), u11.indexOf('];', u11.indexOf('const STOPS = [')) + 2);
  const u11Ids = [...u11Stops.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
  assert.equal(u11Ids.length, 9);
  assert.ok(u11Ids.indexOf('pics') < u11Ids.findIndex((id) => id.startsWith('book')));
  assert.equal(u11Ids[1], 'song');
  assert.equal(u11Ids[u11Ids.length - 1], 'book-fat-fan');
  assert.ok(u11Ids.indexOf('read') < u11Ids.findIndex((id) => id.startsWith('book')));
});

test('Foundations meet and alliteration pages play once after the opening tap', () => {
  const trail = read('js/foundation/trail.js');
  const block = trail.slice(trail.indexOf('function fmeet'), trail.indexOf('function fsort'));
  assert.match(block, /IR\.startPageAudio \? IR\.startPageAudio\(play\)/);
  assert.match(block, /view\.setReplay\(\(\) => \{ Snd\.stop\(\); return play\(\); \}\)/);
  assert.doesNotMatch(block, /view\.setReplay\(play\);\s*Promise\.resolve\(play\(\)\)/);
});
