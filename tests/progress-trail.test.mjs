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

  assert.match(progress, /class: 'screen home simplepage trailpage'/);
  assert.match(screens, /hash\.startsWith\('#\/trail'\)\) islandTrailPage\(\)/);
  // The 23-tree banyan map is gone.
  assert.equal(screens.includes('progresstrail'), false);
  assert.equal(screens.includes('progressmap'), false);
  assert.ok(fs.existsSync(new URL('../img/trail/trail_map.webp', import.meta.url)));
  assert.match(sw, /"\.\/img\/trail\/trail_map\.webp"/);
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);
});

test('painted trail map popup CSS is still present', () => {
  assert.match(styles, /\.modal\.trailpop\{/);
  assert.match(styles, /\.trailmap-art\{/);
  assert.match(tiles, /bellgridhome \.bellgrid\{\s*grid-template-columns:repeat\(4, minmax\(0, 1fr\)\)/);
});
