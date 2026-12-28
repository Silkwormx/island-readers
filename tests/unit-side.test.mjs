/* IR-61: Story Books unit cards expand in place, and every unit page uses the same side tiles. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const screens = read('js/screens.js');
const gt = read('js/gemtrail.js');
const ul = read('js/unitlanding.js');
const side = gt.slice(gt.indexOf('function sidebar(T, L, here)'), gt.indexOf('function sparkle'));

test('Story Books unit cards expand in place into that unit\'s stories', () => {
  const fill = screens.slice(screens.indexOf("short: 'Story Books'"), screens.indexOf("const songsDrop"));
  assert.match(fill, /class: 'sidecard sbunit'/);
  assert.match(fill, /class: 'sbnest'/);
  assert.match(fill, /class: 'sbstory'/);
  assert.match(fill, /aria-expanded/);
  assert.match(fill, /if \(openUnit === u\) \{ closeNest\(\); return; \}/);
  assert.doesNotMatch(fill, /See all ' \+ unitName\(u\) \+ ' stories/);
  assert.doesNotMatch(fill, /href: '#\/library\/u' \+ u/);
  assert.match(fill, /n === 0 \? 'Foundations'/);
  assert.match(fill, /books\.some\(\(b\) => b\.unit === 0\)/);
  assert.match(screens, /lessonsIn\(0\)/);
});

test('unit side tiles use one set of labels for every unit and Foundations', () => {
  assert.doesNotMatch(side, /goTile\('trail'/);
  assert.match(side, /'Lesson Song'/);
  assert.match(side, /'Lesson Story'/);
  assert.match(side, /'Lesson Games'/);
  assert.match(side, /team \+ ' Songs'/);
  assert.match(side, /team \+ ' Stories'/);
  assert.match(side, /team \+ ' Games'/);
  assert.match(side, /const onLesson = here === 'trail'/);
  assert.doesNotMatch(side, /Return to Unit Trail/);
  assert.match(side, /const storiesLabel = word \+ ' Stories'/);
  assert.match(side, /const gamesLabel = word \+ ' Games'/);
  assert.match(side, /const songsLabel = word \+ ' Songs'/);
  assert.match(gt, /T\.unit === 0 \? 'Foundations'/);
  assert.match(side, /data-unit-side/);
  assert.match(gt, /img\/home-tiles\/songs\.webp/);
  assert.match(gt, /img\/home-tiles\/word-games\.webp/);
  assert.match(gt, /img\/home-tiles\/story-books\.webp/);
  assert.match(ul, /IR\.gemTrail\.sidebar\(u, null, 'home'\)/);
  assert.doesNotMatch(side, /label: 'Practice'/);
  assert.doesNotMatch(side, /label: 'Trail'/);
  assert.doesNotMatch(side, /label: 'Library'/);
  assert.doesNotMatch(side, /More games/);
});

test('the unit row has songs, stories and games, and Practice redirects home', () => {
  assert.doesNotMatch(side, /goTile\('trail'/);
  assert.match(side, /songsDrop\(songsLabel, unitSongCards\(u\)\)/);
  assert.match(side, /storyDrop\(storiesLabel, unitStoryList\(u, null\)/);
  assert.match(side, /gamesDrop\(gamesLabel, unitGameList\(u\)\)/);
  assert.match(gt, /function practice\(app, L\) \{\s*location\.replace\('#\/u' \+ \(L && L\.unit != null \? L\.unit : ''\)\);/);
  assert.match(read('js/u6.js'), /rest === 'more'\) \{ location\.replace\('#\/u6'\)/);
  assert.match(read('js/u789.js'), /sub === 'more'\) \{ location\.replace\('#\/u' \+ u\)/);
  assert.doesNotMatch(read('data_gt_u6.js'), /More -ing games/);
  assert.doesNotMatch(read('data_gt_u6.js'), /\/more'/);
  assert.doesNotMatch(read('data_gt_u7.js'), /\/more'/);
});

test('Lesson Games lists every playable stop in the unit', () => {
  const fn = gt.slice(gt.indexOf('function unitGameList'), gt.indexOf('function unitStoryList'));
  assert.match(fn, /lessonsIn\(u\)/);
  assert.match(fn, /stopList\(L\)/);
  assert.match(fn, /st\.id === 'story'/);
  assert.match(fn, /st\.id === 'song'/);
  assert.match(fn, /base\(L\) \+ '\/trail\/' \+ i/);
  assert.match(side, /unitGameList\(u\)/);
});

test('the unit page names where you are and lines the lesson column up with the other boxes', () => {
  assert.match(ul, /\+ ': ' \+ cfg\.name/);
  assert.match(ul, /class: 'ul-where'/);
  assert.match(gt, /function whereLabel/);
  assert.match(gt, /Foundations: Team /);
  const css = read('unitlanding.css');
  assert.match(css, /100dvh/);
  assert.match(css, /\.unitlanding \.ul-strips\{flex-direction:row/);
  assert.match(css, /\.unitlanding \.gt-side\.unitside\.unitdock/);
  assert.match(css, /#D9EFE6/);
  assert.match(css, /@media \(max-width:800px\)\{[\s\S]*?\.unitlanding \.unitdock \.us-tile[\s\S]*?background:#D9EFE6/);
  assert.match(css, /@media \(max-width:800px\)\{[\s\S]*?\.unitlanding \.unitdock \.us-tile[\s\S]*?border:2\.5px solid #2F6B5E/);
  assert.match(css, /@media \(max-width:800px\)\{[\s\S]*?\.unitlanding \.unitdock \.us-tile[\s\S]*?color:#2B2540/);
  assert.match(css, /\.unitlanding \.ul-where\{display:none\}/);
  assert.match(css, /\.unitlanding \.ul-card\{height:100%/);
  assert.match(css, /\.unitlanding \.ul-lessons\.ul-n4\{grid-template-columns:repeat\(4/);
  assert.match(css, /\.unitlanding \.ul-lessons\.ul-n7\{/);
});
