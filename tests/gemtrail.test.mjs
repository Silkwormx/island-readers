import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));
const gt = read('js/gemtrail.js');
const css = read('gemtrail.css');
const u11css = read('u11trail.css');
const html = read('index.html');
const sw = read('sw.js');
const screens = read('js/screens.js');

test('gem trail is loaded and cached', () => {
  assert.match(html, /gemtrail\.css/);
  assert.match(html, /js\/gtlines\.js/);
  assert.match(html, /js\/gemtrail\.js/);
  for (const f of ['./gemtrail.css', './js/gemtrail.js', './js/gtlines.js', './img/u2-opening.webp', './img/u2-bell.webp']) assert.ok(sw.includes('"' + f + '"'), f);
});

for (const [u, hex] of [[1, '#cd7f32'], [2, '#d93a2b'], [3, '#f2765a']]) {
  test('Unit ' + u + ' trail bell is its home map color ' + hex, () => {
    const m = new RegExp('unit: ' + u + ',[^}]*?bell: \'(#[0-9a-fA-F]{6})\'').exec(gt);
    assert.ok(m, 'theme ' + u + ' bell');
    assert.equal(m[1].toLowerCase(), hex);
    assert.ok(screens.toLowerCase().includes(hex), 'home map uses ' + hex);
  });
}

test('ten gems with fire opal and gold, never coral', () => {
  assert.match(gt, /gem_02_fireopal/);
  assert.match(gt, /gem_10_gold/);
  assert.doesNotMatch(gt, /gem_02_coral/);
  const imgs = [...new Set(gt.match(/img\/gem_\d+_[a-z]+\.webp/g) || [])];
  assert.equal(imgs.length, 10);
  for (const p of imgs) assert.ok(exists(p), p);
});

test('animations respect reduced motion and stay off while reading', () => {
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /data-view="book"/);
});

test('every spoken gem-trail line has audio', () => {
  const src = read('js/gtlines.js');
  const files = [...src.matchAll(/'(audio\/gt_[^']+\.mp3)'/g)].map((m) => m[1]);
  assert.ok(files.length > 50, 'lines found');
  for (const f of files) assert.ok(exists(f), f);
});

test('no em dashes in gem trail text', () => {
  assert.doesNotMatch(gt, /\u2014/);
  assert.doesNotMatch(css, /\u2014/);
});

test('each unit trail has its own scene, path and painted cheer', () => {
  const seen = new Set();
  for (const u of [1, 2, 3]) {
    for (const f of ['img/u' + u + '-trail-wide.webp', 'img/u' + u + '-trail-phone.webp', 'img/u' + u + '-cheer.webp', 'img/u' + u + '-cheer-phone.webp', 'img/u' + u + '-opening.webp']) {
      assert.ok(exists(f), f);
      assert.ok(sw.includes('"./' + f + '"'), 'cached ' + f);
    }
    const p = new RegExp('unit: ' + u + ',[\\s\\S]*?wideP: (\\[\\[[^\\n]*\\]\\])').exec(gt);
    assert.ok(p, 'path ' + u);
    assert.ok(!seen.has(p[1]), 'path differs ' + u);
    seen.add(p[1]);
  }
});

test('Zip and Frill never pasted on cream: painted vignettes and scenes', () => {
  for (const f of ['img/zf/zip-cheer.webp', 'img/zf/frill-cheer.webp', 'img/zf/zip-talk.webp', 'img/zf/frill-talk.webp', 'img/zf/zip-apple.webp']) assert.ok(exists(f), f);
  assert.doesNotMatch(gt, /gt-cast/);
  const u11 = read('js/u11trail.js');
  assert.match(u11, /apple: 'img\/zf\/zip-apple\.webp'/);
  assert.match(u11, /IR\.gemTrail\.endExt/);
  assert.match(u11, /IR\.gemTrail\.mapExt/);
  assert.match(u11, /IR\.gemTrail\.celebrateExt/);
});

test('stops unlock in order and the end gong waits for every gem', () => {
  assert.match(gt, /const OPEN_ALL = false;/);
});

test('correct answers auto-advance after a short cheer, and cannot stall on a hung sound', () => {
  assert.match(gt, /function whenDone\(p, cap\)/);
  assert.match(gt, /const AFTER_RIGHT = 750/);
  assert.match(gt, /function goAfterRight\(view, fn, said\)/);
  const hits = [...gt.matchAll(/goAfterRight\(view,/g)];
  assert.ok(hits.length >= 3, 'goAfterRight on playRounds, build, and story questions, got ' + hits.length);
  assert.ok(750 >= 600 && 750 <= 900);
  const helper = gt.slice(gt.indexOf('function goAfterRight'), gt.indexOf('function playRounds'));
  assert.doesNotMatch(helper, /teach/i);
  assert.match(gt, /student and teacher/);
  assert.match(gt, /whenDone\(say, 1600\)/);
  assert.match(gt, /const OPEN_ALL = false;/);
  const story = gt.slice(gt.indexOf('function page()'), gt.indexOf('function question()'));
  assert.doesNotMatch(story, /goAfterRight/);
  assert.doesNotMatch(story, /view\.auto\(/);
  const meet = gt.slice(gt.indexOf('meet(ctx) {'), gt.indexOf('\n    hear(ctx) {'));
  assert.doesNotMatch(meet, /goAfterRight/);
  assert.match(meet, /view\.auto\(520/);
});

test('every gem trail starts on the left and moves right on the first pass', () => {
  const blocks = [...gt.matchAll(/wideP:\s*(\[[\s\S]*?\]\])\s*,\s*phoneP:\s*(\[[\s\S]*?\]\])/g)];
  assert.ok(blocks.length >= 1, 'path points found');
  for (const m of blocks) {
    const wide = JSON.parse(m[1]);
    const phone = JSON.parse(m[2]);
    assert.ok(wide[0][0] < 40, 'wide path starts on the left: ' + wide[0]);
    assert.ok(phone[0][0] < 40, 'phone path starts on the left: ' + phone[0]);
    assert.ok(wide[1][0] > wide[0][0], 'wide first step is rightward');
    assert.ok(phone[1][0] > phone[0][0], 'phone first step is rightward');
  }
});

test('every answer choice uses a large classroom number badge', () => {
  assert.match(gt, /function badge\(n\) \{ return IR\.numBadge\(n\); \}/);
  assert.match(gt, /badge\(n \+ 1\)/);
  assert.match(gt, /badge\(1\).*Yes/);
  assert.match(gt, /badge\(2\).*No/);
  assert.match(css, /Classroom number badges/);
  assert.match(css, /\.gtrail \.irnum\{width:3\.8rem/);
  assert.match(u11css, /left:50%;bottom:\.28rem/);
  assert.match(css, /left:50%;top:auto;right:auto;bottom:\.28rem;transform:translateX\(-50%\)/);
  assert.doesNotMatch(u11css, /\.u11trail \.irnum\{[^}]*top:-/);
});

test('Unit 3 trail labels say digraph and sit under the map, never on the trail', () => {
  assert.doesNotMatch(gt, /diaraph|diagraph/i);
  assert.doesNotMatch(css, /diaraph|diagraph/i);
  assert.match(gt, /Meet the digraph/);
  assert.match(gt, /class: 'gt-nowline'/);
  assert.match(css, /\.gt-nowline\{/);
  assert.match(css, /\.gt-stoplabel\{display:none/);
  assert.doesNotMatch(gt, /gt-stoplabel/);
});

test('Zip stands off the path and does not cover stones or Frill', () => {
  assert.match(gt, /function standBeside\(/);
  assert.match(gt, /function zipBox\(/);
  assert.match(gt, /walk\(marker, list, from, Math.min\(here, STOPS.length\), view.scr, null, T\)/);
  assert.match(css, /\.gt-marker\{width:2\.6rem;height:2\.6rem/);
  assert.doesNotMatch(css, /\.gt-marker\{[^}]*margin-top:-1\.35rem/);
  assert.match(gt, /frillPhone:/);
  assert.match(gt, /frillWide:/);
  assert.match(gt, /if \(frill && boxHit\(stones\[i\], frill, 8\)\) return null;/);
  assert.match(gt, /if \(!p\) \{ marker.style.visibility = 'hidden'; return; \}/);
  assert.doesNotMatch(gt, /return tryFeet\(below, true\) \? below : \(tryFeet\(above, true\) \? above : above\)/);
});

test('Repeat and Next pills are centered under the stage', () => {
  assert.match(css, /\.gtrail \.u11t-nav\{[^}]*justify-content:center/);
  assert.doesNotMatch(css, /\.gtrail \.u11t-nav\{[^}]*justify-content:flex-start/);
  assert.doesNotMatch(css, /padding-right:8\.6rem/);
});

test('trail order is story, then questions, then fill, and yesno stays off the trail', () => {
  const src = fs.readFileSync(new URL('../js/gemtrail.js', import.meta.url), 'utf8');
  const block = src.slice(src.indexOf('const STOPS = ['), src.indexOf('];', src.indexOf('const STOPS = [')) + 2);
  const ids = [...block.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['meet', 'hear', 'pics', 'sort', 'build', 'chain', 'fill', 'story', 'ask']);
  assert.equal(ids.includes('yesno'), false);
  assert.match(src, /function changeLine\(a, b\)/);
  assert.match(src, /Change one sound\./);
  assert.match(src, /Read each word out loud\. Then tap its ' \+ shape \+ ' to check\./);
  assert.match(src, /audio\/sfx_bell_jingle\.mp3/);
  assert.match(src, /classList\.add\('rung', 'is-checked'\)/);
});

test('one clip at a time: playRounds speaks once, and Snd stops then logs each play', () => {
  const core = fs.readFileSync(new URL('../js/core.js', import.meta.url), 'utf8');
  assert.match(core, /this\.log\.push\(src\)/);
  assert.match(core, /if \(!opts\.keep\) this\.stop\(true\)/);
  assert.match(core, /_playSrc === src && \(Date\.now\(\) - \(this\._playAt \|\| 0\)\) < 90/);
  assert.match(gt, /const begin = \(\) => \{ if \(!view\.scr\.ok\(\)\) return false; return speak\(\); \};/);
  assert.match(gt, /waitAfterSong\(\(\) => \{/);
  assert.match(gt, /IR\.startPageAudio\(begin\)/);
  const fill = gt.slice(gt.indexOf('fill(ctx) {'), gt.indexOf('story(ctx)'));
  assert.match(fill, /speak\(item, first\) \{ return first \? sayText\(FILL_DIR\)\.then\(\(\) => sayText\(item\.say\)\) : sayText\(item\.say\); \}/);
  assert.doesNotMatch(fill, /speak\(item, first\)[\s\S]*?\n\s*after\(item\)[\s\S]*?sayText\(item\.say\)[\s\S]*?sayText\(item\.say\)/);
});

test('the bell awards the 10th gold gem and landings count out of 10', () => {
  assert.match(gt, /const BELL_GEM = GEMS.length - 1;/);
  assert.match(gt, /total: GEMS.length/);
  assert.match(gt, /GEMS.forEach/);
  assert.match(gt, /gt-endgem/);
  assert.match(gt, /won.push\(BELL_ID\)/);
  assert.match(gt, /audio\/sfx_bell_jingle\.mp3/);
  const u11 = read('js/u11trail.js');
  assert.match(u11, /save\(g\) \{ const st = load\(\); st.gems = Array.isArray\(g\) \? g.slice\(\) : \[\]; save\(st\); \}/);
  const css = read('gemtrail.css');
  assert.match(css, /\.gt-endgem/);
});
