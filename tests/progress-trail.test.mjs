import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const screens = read('js/screens.js');
const tiles = read('hometiles.css');
const sw = read('sw.js');
const home = screens.slice(screens.indexOf('function homeScreen()'), screens.indexOf('function gemScreen()'));
const progress = screens.slice(screens.indexOf('function islandTrailPage()'), screens.indexOf('function openTrailMap()'));

test('My Progress opens a one-screen banyan-bell map and Home stays the bell-art grid', () => {
  assert.match(home, /skyhome ledges bellgridhome/);
  assert.match(home, /class: 'bellgrid'/);
  assert.equal(home.includes("class: 'bellpath skytrail'"), false);
  assert.match(screens, /function openTrailMap\(\) \{\s*Snd\.stop\(\);\s*location\.hash = '#\/trail';/);
  assert.match(screens, /hash\.startsWith\('#\/trail'\)/);
  assert.match(progress, /progresstrail/);
  assert.match(progress, /progressmap/);
  assert.match(progress, /img\/sky\/stops\/f\.webp/);
  assert.match(progress, /img\/zipA\.webp/);
  assert.match(progress, /img\/frill\.webp/);
  assert.equal(progress.includes('img/zip-show/frill-glide.webp'), false);
  assert.match(progress, /img\/sky\/stops\/u/);
  assert.match(progress, /You are here/);
  assert.match(progress, /pageNav\('#\/home'\)/);
  assert.match(progress, /IR\.progressTabs \? IR\.progressTabs\('map'\)/);
  assert.match(progress, /placeMap/);
  assert.match(progress, /cols = phone \? 4 : 6/);
  assert.match(progress, /openTrailBell\(n\)/);
  assert.match(progress, /location\.hash = '#\/foundation'/);
  assert.equal(progress.includes('standOnTrail(trail'), false);
  for (let n = 1; n <= 22; n++) {
    const file = 'img/sky/stops/u' + String(n).padStart(2, '0') + '.webp';
    assert.ok(fs.existsSync(new URL('../' + file, import.meta.url)), file);
  }
  assert.ok(fs.existsSync(new URL('../img/sky/stops/f.webp', import.meta.url)));
  assert.match(sw, /const CACHE = 'ir-20261228style'/);
});

test('progress map CSS keeps every island on one non-scrolling screen', () => {
  assert.match(tiles, /\.screen\.progresstrail\.skyhome\.ledges\{[\s\S]*overflow:hidden/);
  assert.match(tiles, /\.screen\.progresstrail\.skyhome\.ledges \.bellslot\{[\s\S]*overflow:hidden/);
  assert.match(tiles, /\.screen\.progresstrail \.progressmap/);
  assert.match(tiles, /\.screen\.progresstrail \.mappath/);
  assert.match(tiles, /bellgridhome \.bellgrid\{\s*grid-template-columns:repeat\(4, minmax\(0, 1fr\)\)/);
});
