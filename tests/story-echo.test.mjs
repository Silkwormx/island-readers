import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const rules = read('js/gamerules.js');
const gt = read('js/gemtrail.js');
const u11 = read('js/u11trail.js');
const sw = read('sw.js');

test('service worker cache is bumped for the story echo fix', () => {
  assert.match(sw, /const CACHE = 'ir-20261207songfocus'/);
});

test('IR.readPage stops leftover audio, waits two frames, and plays once', () => {
  assert.match(rules, /IR\.afterOpenTap = function/);
  assert.match(rules, /IR\.readPage = function/);
  const block = rules.slice(rules.indexOf('IR.readPage = function'), rules.indexOf('IR.pinStoryNav'));
  assert.match(block, /Snd\.stop\(\)/);
  assert.match(block, /afterOpenTap/);
  assert.match(block, /Snd\.play\(src\)/);
  assert.equal((block.match(/Snd\.play\(src\)/g) || []).length, 1);
  assert.doesNotMatch(block, /setTimeout\(go, 300\)/);
});

test('gem trail story pages do not start the clip twice on open', () => {
  const block = gt.slice(gt.indexOf('function readStory'), gt.indexOf('function runStop'));
  assert.match(block, /IR\.readPage \? IR\.readPage\(src\)/);
  assert.match(block, /view\.setReplay\(\(\) => \{ Snd\.stop\(\); return play\(\); \}\)/);
  /* Autoplay must not call the same play() used for Repeat in this turn (that plus the tap sounded like an echo). */
  assert.doesNotMatch(block, /view\.setReplay\(play\);\s*Promise\.resolve\(play\(\)\)/);
  assert.match(block, /afterOpenTap/);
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
  assert.deepEqual(ids, ['meet', 'hear', 'build', 'pics', 'sort', 'chain', 'story', 'ask', 'fill']);
  assert.match(gt, /const BELL_GEM = GEMS.length - 1;/);
  const u11Stops = u11.slice(u11.indexOf('const STOPS = ['), u11.indexOf('];', u11.indexOf('const STOPS = [')) + 2);
  const u11Ids = [...u11Stops.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
  assert.equal(u11Ids.length, 9);
  assert.ok(u11Ids.indexOf('pics') < u11Ids.findIndex((id) => id.startsWith('book')));
  assert.equal(u11Ids[u11Ids.length - 1], 'read');
});
