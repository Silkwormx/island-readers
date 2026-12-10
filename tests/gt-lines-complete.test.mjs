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

test('Foundations big and little line has a clip for all 26 letters', () => {
  const L = lines();
  for (const c of 'abcdefghijklmnopqrstuvwxyz') assert.ok(L['this is big ' + c + ' and little ' + c + ' they both say ' + (c === 'c' || c === 'k' ? 'k' : c === 'q' ? 'kw' : c === 'x' ? 'ks' : c)], 'letter ' + c);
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

test('Foundations direction lines have a full-line clip, not only a word-by-word fallback', () => {
  const L = lines();
  const spoken = JSON.parse(execFileSync('node', ['tools/gt_spoken.js'], { cwd: new URL('.', root).pathname, maxBuffer: 1 << 26 }).toString());
  const key = (t) => String(t).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const dirs = spoken.filter((t) => /^(this is big |this is the letter|let's read|open |lips |teeth |make |lift |push |top teeth|foundations|change one letter|tap the letter|tap the little|tap the next|tap start)/i.test(t)
    || /tap start/i.test(t)
    || /^this is big [a-z] and little [a-z]/i.test(t));
  const missing = dirs.filter((t) => {
    const k = key(t);
    return k.split(' ').length > 1 && !L[k];
  });
  assert.deepEqual(missing.slice(0, 10), [], missing.length + ' direction lines have no full-line clip');
  for (const c of 'abcdefghijklmnopqrstuvwxyz') {
    const sound = (c === 'c' || c === 'k') ? 'k' : c === 'q' ? 'kw' : c === 'x' ? 'ks' : c;
    assert.ok(L['this is big ' + c + ' and little ' + c + ' they both say ' + sound], 'letter ' + c);
  }
  assert.ok(L['open your mouth wide'], 'Open your mouth wide.');
  assert.ok(L['foundations learn the letters tap start'], 'Foundations intro');
});

test('story page lines are in the spoken list so they get a full-line clip', () => {
  const spoken = JSON.parse(execFileSync('node', ['tools/gt_spoken.js'], { cwd: new URL('.', root).pathname, maxBuffer: 1 << 26 }).toString()).map((t) => String(t).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim());
  for (const line of ['a hen got a red wig', 'the wind lifts the wig', 'sam sat', 'viv the vet has a big van']) {
    assert.ok(spoken.includes(line), line);
  }
});

test('direction lines use the instruction pace in the clip builder, not the slow story rate', () => {
  const py = read('tools/build_gt_lines.py');
  assert.match(py, /foundations\|open\|lips\|teeth/);
  assert.match(py, /if story else \('-8%', None\)/);
  assert.match(py, /'-18%'/);
  assert.doesNotMatch(py, /'-36%'/);
});
