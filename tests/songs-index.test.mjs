import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));
const screens = read('js/screens.js');
const songs = read('js/songs.js');
const gt = read('js/gemtrail.js');
const tiles = read('hometiles.css');
const songsCss = read('songs.css');
const html = read('index.html');
const sw = read('sw.js');

test('home has an About bar above the picture and square tiles under it', () => {
  const home = screens.slice(screens.indexOf('function homeScreen()'), screens.indexOf('function gemScreen()'));
  assert.match(home, /const booksDrop = IR.sideDrop\(\{[\s\S]*?short: 'Story Books'/);
  assert.match(home, /const songsDrop = IR.sideDrop\(\{[\s\S]*?short: 'Songs'/);
  assert.match(home, /const gamesDrop = IR.sideDrop\(\{[\s\S]*?short: 'Word Games'/);
  assert.match(home, /tab\('#\/find', 'Search', TILE.search\)/);
  assert.match(home, /short: 'About'/);
  assert.match(home, /short: 'Heart Words'/);
  assert.match(home, /'My Progress'\)/);
  assert.match(home, /My Progress\. Opens the trail map of your bells/);
  assert.match(home, /homepanel' \}, aboutDrop, hero, tabs\)/);
  assert.equal(home.includes('aboutDrop, trailBtn'), false);
  assert.match(tiles, /aspect-ratio:1 \/ 1/);
  assert.match(tiles, /flex-direction:row/);
  assert.match(tiles, /grid-template-columns:repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(tiles, /background:#0E7C7C/);
  /* The Library button moved from the map corner into the sidebar. */
  assert.equal(home.includes("class: 'skybook'"), false);
});

test('Songs index reads the gem trail song data and has a play button only when an MP3 is wired in', () => {
  assert.match(gt, /songIndex: songIndex/);
  assert.match(gt, /songPlayer: songPlayer/);
  assert.match(songs, /IR\.gemTrail\.songIndex\(\)/);
  assert.match(songs, /Coming soon/);
  assert.match(songs, /ready \? playButton\(song\)/);
  assert.match(screens, /hash\.startsWith\('#\/songs'\) && IR\.songsScreen/);
  assert.match(gt, /'Back to Songs'/);
  assert.equal(/confirm\(/.test(songs), false);
});

test('every MP3 named in a song config exists, and every MP3 in audio/songs is used', () => {
  const named = new Set();
  const files = ['js/gemtrail.js', 'js/u11trail.js'].concat(fs.readdirSync(new URL('../', import.meta.url)).filter((f) => /^data_gt_u\d+\.js$/.test(f)));
  for (const f of files) for (const m of read(f).matchAll(/\bsrc\b['"]?:\s*['"]audio\/songs\/([A-Za-z0-9_]+\.mp3)['"]|SONG_SRC = 'audio\/songs\/([A-Za-z0-9_]+\.mp3)'/g)) named.add(m[1] || m[2]);
  for (const f of named) assert.ok(exists('audio/songs/' + f), 'missing audio/songs/' + f);
  for (const f of fs.readdirSync(new URL('../audio/songs/', import.meta.url))) {
    if (/\.mp3$/.test(f)) assert.ok(named.has(f), f + ' is not wired to a song');
  }
});

test('the new files are loaded, cached, cream, Andika, and free of em dashes', () => {
  assert.match(html, /songs\.css/);
  assert.match(html, /hometiles\.css/);
  assert.match(html, /js\/songs\.js/);
  for (const a of ['./songs.css', './hometiles.css', './js/songs.js']) assert.ok(sw.includes('"' + a + '"'), a);
  assert.ok(sw.includes("const CACHE = 'ir-20270102wordpics2'"));
  assert.match(songsCss, /Andika/);
  for (const [name, text] of [['songs.js', songs], ['songs.css', songsCss], ['hometiles.css', tiles]]) {
    assert.equal(/[\u2014\u2013]/.test(text), false, name + ' has a dash');
  }
});

test('home remembers the last unit, and the header opens the Sound Wall', () => {
  const home = screens.slice(screens.indexOf('function homeScreen()'), screens.indexOf('function gemScreen()'));
  const head = screens.slice(0, screens.indexOf('function homeScreen()'));
  assert.match(head, /ir_home_last_unit/);
  assert.match(head, /function rememberHomeUnit/);
  assert.match(head, /function lastHomeUnit/);
  assert.match(head, /function setupHomeScroll/);
  assert.match(home, /#\/soundboard/);
  assert.match(home, /Sound/);
  assert.doesNotMatch(home, /Jump to unit/);
  assert.match(home, /homeGrownMenus/);
  assert.match(home, /home-corner/);
  assert.match(home, /homejump-btn/);
  assert.match(home, /setupHomeScroll\(scr, grid, banner\)/);
  assert.match(screens, /rememberHomeUnit\(remembered\)/);
  assert.match(tiles, /homejump-btn/);
  assert.equal(tiles.includes('is-slim'), false);
  assert.equal(screens.includes('is-slim'), false);
  assert.match(tiles, /position:sticky/);
  assert.match(tiles, /h1::after/);
  assert.match(tiles, /ledges .bellslot/);
  assert.match(tiles, /ledges .homefeature/);
  assert.match(tiles, /bellgridhome .bellgrid/);
  assert.match(tiles, /flex-shrink:0/);
  assert.match(tiles, /bellslot.is-scrolled/);
  assert.match(tiles, /border-top-width:1.5px/);
  assert.match(tiles, /border:4px solid #7A5430/);
  assert.match(tiles, /homefeature::after/);
  assert.match(screens, /classList.toggle\('is-scrolled'/);
  assert.equal(/[\u2014\u2013]/.test(head + tiles), false);
});
