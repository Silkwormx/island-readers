import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const screens = read('js/screens.js');
const styles = read('styles.css');
const tiles = read('hometiles.css');
const sw = read('sw.js');
const home = screens.slice(screens.indexOf('function homeScreen()'), screens.indexOf('function gemScreen()'));
const progress = screens.slice(screens.indexOf('function islandTrailPage()'), screens.indexOf('function findCatalog()'));

test('My Progress opens the original painted winding-island trail map popup and Home stays the bell-art grid', () => {
  assert.match(home, /skyhome ledges bellgridhome/);
  assert.match(home, /class: 'bellgrid'/);
  assert.equal(home.includes("class: 'bellpath skytrail'"), false);
  assert.match(home, /onclick: \(\) => openTrailMap\(\)/);
  // My Progress button opens the popup, it does not navigate to a separate map page.
  assert.match(screens, /function openTrailMap\(\) \{\s*const place = trailPlace\(\);/);
  assert.match(progress, /class: 'modal trailpop'/);
  assert.match(progress, /'aria-label': 'My Progress'/);
  assert.match(progress, /class: 'trailmap-art'/);
  assert.match(screens, /src: 'img\/trail\/trail_map\.webp'/);
  assert.match(progress, /class: 'trailmap'/);
  assert.match(progress, /class: 'trailpins'/);
  assert.match(progress, /'You are here: Unit ' \+ here/);
  assert.match(progress, /Golden Bell/);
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
  assert.match(sw, /const CACHE = 'ir-20261228u61anim'/);
});

test('painted trail map popup CSS is still present', () => {
  assert.match(styles, /\.modal\.trailpop\{/);
  assert.match(styles, /\.trailmap-art\{/);
  assert.match(tiles, /bellgridhome \.bellgrid\{\s*grid-template-columns:repeat\(4, minmax\(0, 1fr\)\)/);
});
