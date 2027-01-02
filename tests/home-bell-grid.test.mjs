import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const screens = read('js/screens.js');
const tiles = read('hometiles.css');
const css = read('styles.css');
const sw = read('sw.js');
const home = screens.slice(screens.indexOf('function homeScreen()'), screens.indexOf('function gemScreen()'));

test('home keeps the current header and sidebar and shows the bell-art grid', () => {
  assert.match(home, /h\('header', \{ class: 'hbanner' \}, h\('h1', null, 'Island Readers'\), kidChip\(\), corner\)/);
  assert.match(home, /#\/soundboard/);
  assert.doesNotMatch(home, /Jump to unit/);
  assert.match(home, /homeGrownMenus/);
  assert.match(home, /h\('div', \{ class: 'homepanel' \}, aboutDrop, hero, tabs\)/);
  assert.match(home, /short: 'About'/);
  assert.match(home, /'My Progress'\)/);
  assert.match(home, /short: 'Story Books'/);
  assert.match(home, /short: 'Songs'/);
  assert.match(home, /short: 'Heart Words'/);
  assert.match(home, /short: 'Word Games'/);
  assert.match(home, /tab\('#\/find', 'Search'/);
  assert.match(home, /skyhome ledges bellgridhome/);
  assert.match(home, /class: 'bellgrid'/);
  assert.match(home, /img\/units\/tile/);
  assert.match(home, /foundation\/img\/foundations_cover\.jpg/);
  assert.equal(home.includes("class: 'bellpath skytrail'"), false);
  assert.equal(home.includes('standOnTrail(grid'), false);
  for (let n = 1; n <= 22; n++) {
    const file = 'img/units/tile' + String(n).padStart(2, '0') + '.webp';
    assert.ok(fs.existsSync(new URL('../' + file, import.meta.url)), file);
    assert.ok(sw.includes('"./' + file + '"'), file);
  }
  assert.ok(fs.existsSync(new URL('../foundation/img/foundations_cover.jpg', import.meta.url)));
  assert.ok(sw.includes('"./foundation/img/foundations_cover.jpg"'));
  assert.match(sw, /const CACHE = 'ir-20270102wordpics2'/);
});

test('desktop bell grid is four across and phone stays three across, with whole bells and unclipped labels', () => {
  assert.match(tiles, /@media \(min-width:1000px\)\{[\s\S]*bellgridhome \.bellgrid\{\s*grid-template-columns:repeat\(4, minmax\(0, 1fr\)\)/);
  assert.match(tiles, /@media \(max-width:999px\)\{[\s\S]*bellgridhome \.bellgrid\{\s*grid-template-columns:repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(tiles, /object-fit:contain/);
  assert.match(tiles, /overflow:visible/);
  assert.match(tiles, /overflow-wrap:anywhere/);
  assert.match(css, /\.bellpath \.tpic img\{width:100%;height:100%;object-fit:contain/);
  assert.match(home, /\['Short Vowels & Floss'/);
  assert.match(home, /\['Big Endings'/);
  assert.match(home, /location\.hash = '#\/foundation'/);
  assert.match(home, /builtUnitHref\(n\)/);
});

test('desktop bell grid keeps a visible warm scrollbar and phone does not add an inner bar', () => {
  assert.match(tiles, /@media \(min-width:1000px\)\{[\s\S]*bellgridhome \.bellslot\{[\s\S]*overflow-y:scroll/);
  assert.match(tiles, /scrollbar-gutter:stable/);
  assert.match(tiles, /bellslot::-webkit-scrollbar\{/);
  assert.match(tiles, /bellslot::-webkit-scrollbar-track\{/);
  assert.match(tiles, /bellslot::-webkit-scrollbar-thumb\{/);
  assert.match(tiles, /scrollbar-color:#C9841A #F6EBD2/);
  assert.match(tiles, /@media \(max-width:999px\)\{[\s\S]*bellgridhome \.bellslot\{[\s\S]*overflow:visible/);
});
