import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const screens = read('js/screens.js');
const tiles = read('hometiles.css');
const sw = read('sw.js');
const home = screens.slice(screens.indexOf('function homeScreen()'), screens.indexOf('function gemScreen()'));
const progress = screens.slice(screens.indexOf('function islandTrailPage()'), screens.indexOf('function openTrailMap()'));

test('My Progress opens the banyan-bell ledge trail and Home stays the bell-art grid', () => {
  assert.match(home, /skyhome ledges bellgridhome/);
  assert.match(home, /class: 'bellgrid'/);
  assert.equal(home.includes("class: 'bellpath skytrail'"), false);
  assert.match(screens, /function openTrailMap\(\) \{\s*Snd\.stop\(\);\s*location\.hash = '#\/trail';/);
  assert.match(screens, /hash\.startsWith\('#\/trail'\)/);
  assert.match(progress, /progresstrail/);
  assert.match(progress, /class: 'bellpath skytrail'/);
  assert.match(progress, /img\/sky\/stops\/f\.webp/);
  assert.match(progress, /img\/sky\/stops\/u/);
  assert.match(progress, /You are here/);
  assert.match(progress, /Zip and Frill are on the trail/);
  assert.match(progress, /pageNav\('#\/home'\)/);
  assert.match(progress, /IR\.progressTabs \? IR\.progressTabs\('map'\)/);
  assert.match(progress, /standOnTrail\(trail, hereUnit, zipFig, frillFig/);
  assert.match(progress, /openTrailBell\(n\)/);
  assert.match(progress, /location\.hash = '#\/foundation'/);
  for (let n = 1; n <= 22; n++) {
    const file = 'img/sky/stops/u' + String(n).padStart(2, '0') + '.webp';
    assert.ok(fs.existsSync(new URL('../' + file, import.meta.url)), file);
  }
  assert.ok(fs.existsSync(new URL('../img/sky/stops/f.webp', import.meta.url)));
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
});

test('progress trail CSS shows Zip and Frill and keeps Home grid rules separate', () => {
  assert.match(tiles, /\.screen\.progresstrail\.skyhome\.ledges \.skywalk\{display:block\}/);
  assert.match(tiles, /\.screen\.progresstrail \.skystop \.herechip/);
  assert.match(tiles, /@media \(min-width:1000px\)\{[\s\S]*progresstrail[\s\S]*overflow-y:scroll/);
  assert.match(tiles, /@media \(max-width:999px\)\{[\s\S]*progresstrail[\s\S]*overflow:visible/);
  assert.match(tiles, /bellgridhome \.bellgrid\{\s*grid-template-columns:repeat\(4, minmax\(0, 1fr\)\)/);
});
