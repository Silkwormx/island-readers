import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const key = (t) => String(t).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();

function lines() {
  const ctx = { window: {} };
  vm.runInNewContext(read('js/gtlines.js'), ctx);
  return ctx.window.IR_GT_LINES;
}

test('every line the gem trails say (Foundations and Units 5 to 22) has a recording, so none falls back to word-by-word speech', () => {
  const spoken = JSON.parse(execFileSync('node', ['tools/gt_spoken.js'], { cwd: new URL('.', root).pathname, maxBuffer: 1 << 26 }).toString());
  const L = lines();
  const missing = spoken.filter((t) => {
    const k = key(t);
    return k && !L[k] && !fs.existsSync(new URL('audio/w_' + k.replace(/ /g, '_') + '.mp3', root));
  });
  assert.deepEqual(missing.slice(0, 10), [], missing.length + ' lines have no clip');
});

test('every clip in the gem trail line index exists on disk', () => {
  for (const [k, f] of Object.entries(lines())) assert.ok(fs.existsSync(new URL(f, root)), f + ' missing for "' + k + '"');
});

test('Foundations "This is the letter X" has a clip for all 26 letters', () => {
  const L = lines();
  for (const c of 'abcdefghijklmnopqrstuvwxyz') assert.ok(L['this is the letter ' + c], 'letter ' + c);
});

test('a word with no clip is skipped in the last-resort fallback, and Unit 1 hints say the word once', () => {
  const gt = read('js/gemtrail.js');
  const u11 = read('js/u11trail.js');
  assert.match(gt, /function seqSoft/);
  assert.match(u11, /function seqSoft/);
  assert.doesNotMatch(gt, /Snd\.seq\(files, 90\)/);
  assert.doesNotMatch(u11, /Snd\.seq\(files, 90\)/);
  assert.match(u11, /function cueWord\(word\) \{ return sayText\(word\); \}/);
});
