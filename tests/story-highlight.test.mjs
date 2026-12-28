import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const root = new URL('../', import.meta.url).pathname;
const sw = read('sw.js');
const html = read('index.html');
const core = read('js/core.js');

test('read-along highlight is wired into the app, the service worker and the audio player', () => {
  assert.match(html, /<script src="js\/wordhl\.js"><\/script>/);
  assert.match(html, /<script src="data_story_splits\.js"><\/script>/);
  assert.ok(html.indexOf('js/wordhl.js') > html.indexOf('js/core.js'), 'wordhl.js loads after core.js');
  assert.ok(html.indexOf('data_story_splits.js') > html.indexOf('data_gt_u22.js'), 'splits load after the story data');
  ['./js/wordhl.js', './data_story_splits.js', './audio/story-times.json'].forEach((f) => assert.ok(sw.includes('"' + f + '"'), f + ' is in the service worker list'));
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  assert.match(core, /IR\.Hl\.start\(src, a,/);
  assert.match(core, /IR\.Hl\.stop\(\)/);
  assert.match(read('styles.css'), /\.irw-on\{background-color:#ffe38a/);
});

test('highlight is a background only, so the text never moves', () => {
  const css = read('styles.css');
  const rule = css.slice(css.indexOf('.irw-on{'), css.indexOf('}', css.indexOf('.irw-on{')) + 1);
  assert.doesNotMatch(rule, /padding|margin|font|width|height|border:|transform/);
});

test('startPageAudio still plays a page once and the highlight never plays audio itself', () => {
  const rules = read('js/gamerules.js');
  const block = rules.slice(rules.indexOf('IR.startPageAudio = function'), rules.indexOf('IR.pinStoryNav'));
  assert.equal((block.match(/IR\.Snd\.play\(src\)/g) || []).length, 1);
  assert.doesNotMatch(read('js/wordhl.js'), /Snd\.play|new Audio|\.play\(/);
});

const times = JSON.parse(read('audio/story-times.json'));
const report = fs.existsSync(root + 'tools/story_times_report.json') ? JSON.parse(read('tools/story_times_report.json')) : {};
const norm = (s) => String(s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

test('every timing entry has one start and end per word, in order', () => {
  const keys = Object.keys(times);
  assert.ok(keys.length > 500, 'timings exist for the story clips (' + keys.length + ')');
  for (const k of keys) {
    const e = times[k];
    assert.ok(fs.existsSync(root + k), k + ' exists');
    assert.equal(e.w.length, e.t.split(' ').length, k + ' has one timing per word');
    let prev = -1;
    e.w.forEach(([a, b]) => { assert.ok(b > a && a >= prev, k + ' is in order'); prev = a; });
  }
});

test('story pages in the gem trail all have word timings, or are on the mismatch list', () => {
  const sandbox = { window: {}, matchMedia: () => ({ matches: false }) };
  sandbox.window = sandbox; vm.createContext(sandbox);
  fs.readdirSync(root).filter((f) => /^data_gt_u\d+\.js$/.test(f)).concat(['data_story_splits.js']).forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
  let pages = 0; const missing = [];
  sandbox.IR_GT_PACKS.forEach((p) => p.lessons.forEach((L) => (L.story || []).forEach((pg, i) => {
    pages++;
    const src = pg.audio || 'audio/' + L.key + '_s_' + (i + 1) + '.mp3';
    if (!fs.existsSync(root + src)) return;
    if (!times[src]) { if (!report[src]) missing.push(src); }
    else assert.equal(times[src].t, norm(pg.text), src + ' timings are for the text on screen');
  })));
  assert.ok(pages > 300);
  assert.deepEqual(missing, [], 'story clips without timings');
});

test('long story pages are split, and every part has its own clip', () => {
  const sandbox = { window: {}, matchMedia: () => ({ matches: false }) };
  sandbox.window = sandbox; vm.createContext(sandbox);
  fs.readdirSync(root).filter((f) => /^data_gt_u\d+\.js$/.test(f)).concat(['data_story_splits.js']).forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
  const u62 = sandbox.IR_GT_PACKS.flatMap((p) => p.lessons).find((L) => L.key === 'u62');
  assert.equal(u62.story.length, 11, 'the -ed kite story now has 11 pages');
  assert.equal(u62.story[9].text, 'Frill swapped the crab a snack for the kite.');
  assert.equal(u62.story[10].text, 'Zip fixed the string, and the pals yelled as it lifted up!');
  assert.notEqual(u62.story[9].img, u62.story[10].img, 'each half has its own picture');
  const longPages = [];
  sandbox.IR_GT_PACKS.forEach((p) => p.lessons.forEach((L) => (L.story || []).forEach((pg) => {
    assert.ok(!pg.audio || fs.existsSync(root + pg.audio), pg.audio + ' exists');
    if (pg.text.split(/\s+/).length >= 16) longPages.push(L.key + ': ' + pg.text);
  })));
  /* Only single long sentences stay whole (they cannot be split at a full stop). */
  longPages.forEach((t) => assert.equal((t.match(/[.!?]["\u201d]?(\s|$)/g) || []).length, 1, 'still too long: ' + t));
});

test('sentence gaps inside story clips are capped, so a page does not sound finished mid-page', () => {
  const sample = Object.keys(times).filter((k) => /_s_\d+[ab]?\.mp3$/.test(k)).filter((k, i) => i % 12 === 0).slice(0, 40);
  assert.ok(sample.length >= 20);
  for (const f of sample) {
    let out = '';
    try { execFileSync('ffmpeg', ['-hide_banner', '-nostats', '-i', root + f, '-af', 'silencedetect=n=-40dB:d=0.9', '-f', 'null', '-'], { stdio: ['ignore', 'ignore', 'pipe'] }); } catch (e) { out = String(e.stderr || ''); }
    if (!out) out = execFileSync('sh', ['-c', 'ffmpeg -hide_banner -nostats -i ' + root + f + ' -af silencedetect=n=-40dB:d=0.9 -f null - 2>&1 || true']).toString();
    const starts = [...out.matchAll(/silence_start: ([\d.]+)/g)].map((x) => +x[1]);
    const ends = [...out.matchAll(/silence_end: ([\d.]+)/g)].map((x) => +x[1]);
    const dur = (() => { const d = out.match(/Duration: (\d+):(\d+):([\d.]+)/); return d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0; })();
    starts.forEach((st, i) => {
      const en = ends[i] === undefined ? dur : ends[i];
      /* Silence at the very start or end of a clip is not a sentence gap. */
      if (st < 0.1 || en >= dur - 0.15) return;
      assert.fail(f + ' has a long pause inside at ' + st);
    });
  }
});
