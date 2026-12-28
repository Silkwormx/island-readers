import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

function stop1() {
  const src = read('js/data_stop1_u6_10.js');
  const start = src.indexOf('u61: {');
  const end = src.indexOf('u62: {');
  assert.ok(start > 0 && end > start, 'u61 Stop 1 config');
  return src.slice(start, end);
}

function spokenEnd(file) {
  const py = `
import sys, subprocess, array
thr = 10 ** (-42 / 20) * 32768
raw = subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar','16000','-f','s16le','-'])
a = array.array('h'); a.frombytes(raw)
frame = 160
last = -1
for i in range(0, len(a) - frame, frame):
    s = a[i:i+frame]
    rms = (sum(x*x for x in s) / frame) ** 0.5
    if rms > thr:
        last = i
dur = len(a) / 16000.0
end = 0.0 if last < 0 else (last + frame) / 16000.0
tail = dur if last < 0 else dur - end
print(f'{dur:.3f} {end:.3f} {tail:.3f}')
`;
  const run = spawnSync('python3', ['-c', py, file], { encoding: 'utf8' });
  if (run.status !== 0) throw new Error(run.stderr || file);
  const [dur, end, tail] = run.stdout.trim().split(/\s+/).map(Number);
  return { dur, end, tail };
}

test('cache bumped for the Unit 6.1 -s/-es fixes', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20261228chestfilter'/);
});

test('Stop 1 waits through -es word endings instead of an 800 ms cutoff', () => {
  const src = read('js/stop1_direct.js');
  assert.doesNotMatch(src, /WORD_SPOKEN_MS = 800/);
  assert.match(src, /function wordSpoken\(done\)/);
  assert.match(src, /Math\.max\(1\.12, d - 0\.78\)/);
  assert.match(src, /boxes and foxes/);
});

test('Unit 6.1 Stop 1 teaching text, pictures, and examples stay aligned', () => {
  const cfg = stop1();
  assert.match(cfg, /word: 'rocks'/);
  assert.match(cfg, /pic: 'img\/u6pics\/rocks\.webp'/);
  assert.match(cfg, /word: 'boxes'/);
  assert.match(cfg, /pic: 'img\/u6pics\/boxes\.webp'/);
  assert.match(cfg, /whyByTeam: \{ s: "Most words add s\.", es: "Hissing ends add es\." \}/);
  assert.match(cfg, /whySlots: false/);
  assert.match(cfg, /After s, x, sh, ch, or z, add es so you can hear the extra beat, like boxes/);
  assert.match(cfg, /b1Anim: 'ses'/);
  assert.match(cfg, /stage: 'snap-s'/);
  assert.match(cfg, /stage: 'hiss', hiss: 'z'/);
  assert.match(cfg, /stage: 'snap-es'/);
  assert.match(cfg, /word: 'wishes'/);
  assert.match(cfg, /\{ team: 's', where: 'Add -s', pic: 'img\/u6pics\/rocks\.webp'/);
  assert.match(cfg, /\{ team: 'es', where: 'Add -es', pic: 'img\/u6pics\/boxes\.webp'/);
  assert.match(read('js/stop1_direct.js'), /b1Cues/);
  assert.match(read('js/stop1_direct.js'), /playBeat1/);
  assert.match(read('js/stop1_direct.js'), /audio\.currentTime|onTime/);
  for (const f of [
    'img/u6pics/rocks.webp', 'img/u6pics/boxes.webp',
    'audio/stop1/b1_u61_a.mp3', 'audio/stop1/b1_u61_b.mp3', 'audio/stop1/b1_u61_c.mp3',
    'audio/stop1/b2_u61_build.mp3', 'audio/w_boxes.mp3', 'audio/w_foxes.mp3',
    'audio/w_dishes.mp3', 'audio/w_wishes.mp3'
  ]) assert.ok(exists(f), f);
});

test('boxes, foxes, and the other -es words keep a full ending and a quiet tail', () => {
  for (const w of ['boxes', 'foxes', 'dishes', 'wishes', 'cats', 'rocks']) {
    const r = spokenEnd(new URL('audio/w_' + w + '.mp3', root).pathname);
    assert.ok(r.tail >= 0.15, w + ' tail ' + r.tail);
    if (/(es)$/.test(w) && w !== 'wishes' || w === 'wishes' || /es$/.test(w)) {
      assert.ok(r.end > 0.80, w + ' spoken ending was cut in the file: ' + r.end);
    }
  }
  for (const w of ['boxes', 'foxes', 'dishes', 'wishes']) {
    const r = spokenEnd(new URL('audio/w_' + w + '.mp3', root).pathname);
    assert.ok(r.end > 0.80, w + ' needs more than 800 ms so the old Stop 1 cap would clip it');
    assert.ok(r.end < 1.12, w + ' still finishes before the new wait');
  }
});

test('Unit 6.1 Stop 1 narration keeps a quiet tail and a calm build direction', () => {
  for (const f of ['b1_u61_a', 'b1_u61_b', 'b1_u61_c', 'b2_u61_build']) {
    const r = spokenEnd(new URL('audio/stop1/' + f + '.mp3', root).pathname);
    assert.ok(r.tail >= 0.18, f + ' tail ' + r.tail);
    assert.ok(r.end > 0.4, f + ' has spoken audio');
  }
  const build = spokenEnd(new URL('audio/stop1/b2_u61_build.mp3', root).pathname);
  assert.ok(build.dur >= 2.6, 'build direction is no longer rushed: ' + build.dur);
  const boxesLine = spokenEnd(new URL('audio/stop1/b1_u61_c.mp3', root).pathname);
  assert.ok(boxesLine.end >= 0.7, 'like boxes keeps the -es ending: ' + boxesLine.end);
});

test('gem trail 6.1 still teaches -s and -es with Zip and Frill', () => {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_gt_u6.js'), ctx);
  const L = ctx.window.IR_GT_PACKS[0].lessons.find((x) => x.key === 'u61');
  assert.equal(L.n, '6.1');
  assert.equal(L.name, '-s and -es');
  const meet = L.meet.map((m) => m.text).join(' ');
  assert.match(meet, /Box already ends with a hiss/);
  assert.match(L.meet.map((m) => (m.sayWords || []).join(',')).join(' '), /boxes/);
  assert.doesNotMatch(read('data_gt_u6.js') + read('js/data_stop1_u6_10.js'), /\bPip\b|\bGigi\b/);
});
