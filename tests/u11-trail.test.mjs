import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const trail = read('js/u11trail.js');
const css = read('u11trail.css');
const html = read('index.html');
const sw = read('sw.js');
const u123 = read('js/u123.js');
const screens = read('js/screens.js');
const OK = new Set('a i am an at as mat map man sat sap pat pan tap tan nap fan fat sam pam nat tam'.split(' '));

test('short a trail is wired and other units stay on the old route', () => {
  assert.match(html, /u11trail\.css/);
  assert.match(html, /js\/u11trail\.js/);
  assert.match(u123, /L\.key === 'u11' && IR\.u11Trail/);
  assert.match(sw, /const CACHE = 'ir-20270102wordpics2'/);
  assert.match(sw, /u11-zip-frill-cheer\.png/);
  assert.match(sw, /js\/u11trail\.js/);
  assert.match(screens, /#\/library/);
  assert.doesNotMatch(screens, /class: 'homebook'/);
  /* The Library button now sits in the square sidebar tiles (it used to float in the map corner). */
  assert.match(screens, /short: 'Story Books'/);
  assert.match(screens, /class: 'sidecard sbunit'/);
  assert.doesNotMatch(screens.slice(screens.indexOf("short: 'Story Books'"), screens.indexOf("const songsDrop")), /href: '#\/library\/u' \+ u/);
  assert.match(screens, /h\('div', \{ class: 'homepanel' \}, aboutDrop, hero, tabs\)/);
  assert.match(screens, /h\('div', \{ class: 'bellslot' \}, grid\)/);
});

test('preview Next is one flag, and exits sit in the top corners', () => {
  assert.match(trail, /const PREVIEW_NEXT = true/);
  assert.match(trail, /Back to Unit/);
  assert.match(trail, /IR\.backToLabel\(1\)/);
  assert.doesNotMatch(trail, /Leave this game\?/);
  assert.doesNotMatch(trail, /u11t-leave/);
  assert.match(css, /\.u11t-unit/);
  assert.match(css, /\.u11t-home/);
  assert.match(css, /html\.teach \.u11trail \.u11t-nav \.ir-back\{display:inline-flex\}/);
  assert.match(css, /\.u11trail \.u11t-nav \.ir-back\{display:none\}/);
  assert.match(css, /\.u11trail \.u11t-nav \.ir-forward\{display:inline-flex\}/);
});

test('choices are numbered, misses are calm, and a sitting stays short', () => {
  assert.match(trail, /function badge\(n\) \{ return IR\.numBadge\(n\); \}/);
  assert.match(trail, /badge\(n \+ 1\)/);
  assert.match(trail, /aria-label': '1\. Yes'/);
  assert.match(trail, /aria-label': '2\. No'/);
  assert.match(trail, /data-pic/);
  assert.doesNotMatch(trail, /tryagain/);
  assert.match(trail, /sittingDefault: 5/);
  assert.match(trail, /const DOSE = \{/);
  assert.match(trail, /firstTryGem: 0\.9/);
  assert.match(trail, /Great job, see you next time/);
  assert.match(trail, /ir_u11_prog/);
  assert.match(trail, /Warm-up/);
  assert.match(trail, /beats: \['where', 'linechant'\]/);
  assert.match(trail, /id: 'song', name: 'Sing the song'/);
  assert.match(trail, /beats: \['buildword', 'reef'\]/);
  assert.match(trail, /beats: \['picsent', 'twist'\]/);
  assert.match(trail, /beats: \['sort'\]/);
  assert.match(trail, /beats: \['fill'\]/);
  assert.match(trail, /beats: \['satchel', 'chant', 'lanterns'\]/);
  assert.match(trail, /book: 'map-pan'/);
  assert.match(trail, /is-done/);
  assert.match(trail, /is-walk/);
  assert.match(trail, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(trail, /u11t-find/);
});

test('book lines stay inside Unit 1 short a', () => {
  const lines = [...trail.matchAll(/\bline: '([^']+)'/g)].map((m) => m[1]);
  assert.ok(lines.length > 8);
  for (const line of lines) {
    const words = line.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean);
    for (const w of words) assert.ok(OK.has(w), line + ' -> ' + w);
  }
  assert.doesNotMatch(trail, /\u2014/);
});

test('IR-26 Dec 4: no "fat", story pages wait for Next, every line has a clip, hearts above heart words', () => {
  assert.doesNotMatch(trail.replace(/fat-fan/g, ''), /\bfat\b/i);
  const rb = trail.slice(trail.indexOf('function readBook('), trail.indexOf('function library('));
  assert.doesNotMatch(rb.slice(0, rb.indexOf('function showAsk')), /view\.auto\(/);
  assert.match(rb, /alwaysNext: true/);
  assert.match(trail, /u11t-hwmark/);
  assert.doesNotMatch(trail, /Recording needed/);
  assert.match(trail, /audio\/phonemes\/a\.mp3/);
  const lines = read('js/u11lines.js');
  for (const k of ['sam sat at a blank', 'sam sat at a mat', 'what does sam tap', 'a man sat']) assert.match(lines, new RegExp("'" + k + "'"));
});


test('short-a games and stories use the small quiet Repeat/Next pills and keep Next visible', () => {
  const css = read('u11trail.css');
  const js = read('js/u11trail.js');
  assert.match(js, /alwaysNext: true/);
  assert.match(css, /Quiet Repeat and Next on every short-a screen/);
  assert.match(css, /\.u11trail \.u11t-nav \.ir-forward\{display:inline-flex\}/);
  assert.match(css, /height:38px/);
  assert.match(css, /min-height:36px/);
  assert.match(css, /teacher-controls/);
  assert.match(css, /pointer-events:none/);
});

test('picture and sentence and read and choose show the real item, not a stuck Watch card', () => {
  const js = read('js/u11trail.js');
  assert.doesNotMatch(js, /setCount\('Watch'\)/);
  assert.match(js, /function whenDone\(p, cap\)/);
  assert.match(js, /const AFTER_RIGHT = 750/);
  assert.match(js, /function goAfterRight\(view, fn, said\)/);
  assert.ok(([...js.matchAll(/goAfterRight\(view,/g)]).length >= 5, 'goAfterRight on short-a games');
  const helper = js.slice(js.indexOf('function goAfterRight'), js.indexOf('const HEART'));
  assert.doesNotMatch(helper, /teach/i);
  assert.match(js, /student and teacher/);
  const picsent = js.slice(js.indexOf("picsent(ctx) {"), js.indexOf("yesno(ctx) {"));
  assert.match(picsent, /u11t-bigpic/);
  assert.match(picsent, /u11t-blank/);
  assert.match(picsent, /choiceRow/);
  const fill = js.slice(js.indexOf("fill(ctx) {"), js.indexOf("picsent(ctx) {"));
  assert.match(fill, /u11t-bigpic/);
  assert.match(fill, /u11t-blank/);
  assert.match(fill, /choiceRow/);
});

test('library is unit-only from the sidebar and from a home unit picker', () => {
  const js = read('js/u11trail.js');
  const screens = read('js/screens.js');
  const gt = read('js/gemtrail.js');
  assert.match(js, /function libraryPicker\(/);
  assert.match(js, /function libraryUnit\(app, u\)/);
  assert.match(js, /lessonLabel/);
  assert.match(gt, /href: '#\/library\/u' \+ T\.unit/);
  assert.match(gt, /lessonLabel:/);
  assert.doesNotMatch(js, /Unit 2 and later stories come from the gem trails/);
  assert.match(screens, /short: 'Story Books'/);
  assert.match(screens, /class: 'sidecard sbunit'/);
  assert.doesNotMatch(screens.slice(screens.indexOf("short: 'Story Books'"), screens.indexOf("const songsDrop")), /href: '#\/library\/u' \+ u/);
});

test('home Word Games expands a unit in the dropdown and stays with the other units', () => {
  const screens = read('js/screens.js');
  const gt = read('js/gemtrail.js');
  assert.match(screens, /short: 'Word Games'/);
  assert.match(screens, /hub: 'games'/);
  assert.match(screens, /Each unit expands in place/);
  assert.match(screens, /function practiceUnitPicker\(/);
  assert.match(screens, /hash === '#\/practice'\) practiceUnitPicker\(\)/);
  assert.match(screens, /practiceUnitHref/);
  assert.doesNotMatch(screens, /picCard\(practiceUnitHref\(u\)/);
  assert.doesNotMatch(screens, /mixed practice across units/i);
  assert.doesNotMatch(gt, /goTile\('trail'/);
  assert.match(gt, /const songsLabel = word \+ ' Songs'/);
  assert.doesNotMatch(gt.slice(gt.indexOf('function sidebar'), gt.indexOf('function sparkle')), /label: 'Practice'/);
});

test('picture and sentence and read and choose sit the picture up under the title', () => {
  const css = read('u11trail.css');
  assert.match(css, /no empty band/);
  assert.match(css, /\[data-view="picsent"\] \.u11t-card\.u11t-picsent/);
  assert.match(css, /justify-content:flex-start/);
  assert.match(css, /max-height:36vh/);
});

test('short-a Repeat and Next pills are centered under the stage', () => {
  assert.match(css, /\.u11trail \.u11t-nav\{[^}]*justify-content:center/);
  assert.doesNotMatch(css, /\.u11trail \.u11t-nav\{[^}]*justify-content:flex-start/);
  assert.doesNotMatch(css, /padding:\.18rem 7\.4rem/);
});

test('short a stories come last, after read and choose', () => {
  const trail = fs.readFileSync(new URL('../js/u11trail.js', import.meta.url), 'utf8');
  const block = trail.slice(trail.indexOf('const STOPS = ['), trail.indexOf('];', trail.indexOf('const STOPS = [')) + 2);
  const ids = [...block.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['listen', 'song', 'pics', 'sort', 'spell', 'satchel', 'read', 'book-map-pan', 'book-fat-fan']);
  assert.ok(ids.indexOf('read') < ids.indexOf('book-map-pan'));
  assert.match(trail, /beats: \['book', 'ask'\]/);
});

test('lesson 1.1 starts with the short a song, then a beginning/middle/end game', () => {
  const js = read('js/u11trail.js');
  const css = read('u11trail.css');
  assert.match(js, /beats: \['where', 'linechant'\]/);
  assert.match(js, /id: 'song', name: 'Sing the song'/);
  assert.match(js, /audio\/songs\/u11_short_a\.mp3/);
  assert.match(js, /foundation\/img\/mouths\/mouth_a\.jpg/);
  assert.match(js, /img\/u11-song-cover\.jpg/);
  assert.match(js, /Open wide, say \/a\/! \(\/a\/!\)/);
  assert.match(js, /\/a\/, \/a\/, \/a\/! \(\/a\/, \/a\/, \/a\/!\)/);
  assert.match(js, /Ant and apple start with \/a\/\./);
  assert.doesNotMatch(js, /say aa! \(aa!\)/);
  assert.match(js, /Where is the a sound\?/);
  assert.match(js, /pos: 'beginning'/);
  assert.match(js, /pos: 'middle'/);
  assert.match(js, /word: 'ask'/);
  assert.match(js, /word: 'apple'/);
  assert.match(js, /word: 'hat'/);
  assert.doesNotMatch(js, /pos: 'end',/);
  assert.match(js, /function posIcon\(place\)/);
  assert.match(js, /view\.setReplay\(playWord\)/);
  assert.match(css, /u11t-songplay/);
  assert.match(css, /u11t-lyrics/);
  assert.match(css, /u11t-posbox/);
  assert.match(js, /The song file is not in the app yet/);
  assert.match(js, /function lyricBits\(text\)/);
  assert.match(js, /appendLyricTok\(word, tok, shortAMarks, 'u11t-aa'\)/);
  assert.match(js, /const SHORT_A_WORDS/);
  assert.match(js, /function appendShortA\(/);
  assert.doesNotMatch(js, /split\(\/\(aa\|a\)/);
  const shortA = js.slice(js.indexOf('const SHORT_A_WORDS'), js.indexOf('};', js.indexOf('const SHORT_A_WORDS')) + 2);
  for (const w of ['aa', 'ant', 'and', 'apple', 'cat', 'cap', 'nap', 'map', 'flat', 'mat', 'sat', 'clap', 'ha']) {
    assert.match(shortA, new RegExp('\\b' + w + '\\s*:'));
  }
  for (const w of ['say', 'yawn', 'laugh', 'start', 'wide', 'like']) {
    assert.doesNotMatch(shortA, new RegExp('\\b' + w + '\\s*:'));
  }
  assert.match(js, /const CUT_END = 30\.65/);
  assert.match(js, /filter\(\(row\) => \(row\.at \|\| 0\) < CUT_END\)/);
  assert.doesNotMatch(js, /Now let's find it in the middle|Now let’s find it in the middle/);
  assert.match(js, /function paint\(i\)/);
  assert.match(js, /class: 'u11t-lyricsscroll'/);
  assert.match(css, /u11t-lyric\.is-edge/);
  assert.match(css, /u11t-lyrics::after/);
  assert.match(js, /at: 12\.24/);
  assert.match(js, /at: 28\.94/);
  assert.doesNotMatch(js, /video\/|\.gif/i);
  assert.match(css, /u11a-pulse/);
  assert.match(css, /u11song-bounce/);
  assert.match(css, /box-shadow:0 0 \.65rem/);
  assert.match(css, /u11t-lyrics::before/);
  assert.match(css, /linear-gradient\(#FFF8E7/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  const reduce = css.slice(css.lastIndexOf('@media (prefers-reduced-motion:reduce)'));
  assert.match(reduce, /u11a-pulse|u11t-aa/);
  assert.match(reduce, /animation:none/);
});

test('Back to Unit leaves at once, recap has no One more look, and hear-and-tap has a speaker', () => {
  const js = read('js/u11trail.js');
  const gt = read('js/gemtrail.js');
  assert.doesNotMatch(js, /Leave this game\?/);
  assert.doesNotMatch(gt, /Leave this game\?/);
  assert.doesNotMatch(js, /One more look/);
  assert.doesNotMatch(js, /Watch\. Tap the word/);
  assert.match(js, /title: 'Tap the word', view: 'recap'/);
  assert.match(js, /function hearPrompt\(/);
  assert.match(js, /hearPrompt\('Tap the word\.'/);
  assert.match(js, /aria-label': label \|\| 'Hear the word'/);
  assert.match(gt, /Snd\.stop\(\); Promise\.resolve\(fn\(\)\)/);
});

test('Repeat and Next are slim teacher-controls pills, centered, and hide for a student build', () => {
  const css = read('u11trail.css');
  const styles = read('styles.css');
  const js = read('js/u11trail.js');
  const core = read('js/core.js');
  assert.match(js, /class: 'lesson-nav ir-controls u11t-nav teacher-controls'/);
  assert.match(core, /teacherControls: true/);
  assert.match(styles, /html:not\(\.teacher-controls\) \.teacher-controls\{display:none/);
  assert.match(css, /height:38px/);
  assert.match(css, /min-height:36px/);
  assert.match(css, /\.u11trail \.u11t-nav\{[^}]*justify-content:center/);
});
