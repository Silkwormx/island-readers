import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const screens = fs.readFileSync(new URL('../js/screens.js', import.meta.url), 'utf8');
const teachers = screens.slice(screens.indexOf('function teachersScreen()'), screens.indexOf('function slidesViewer'));
const slidepdfs = fs.readFileSync(new URL('../js/slidepdfs.js', import.meta.url), 'utf8');
const gemtrail = fs.readFileSync(new URL('../js/gemtrail.js', import.meta.url), 'utf8');

test('All Teacher Guides and Printables is the calm unit-by-unit layout', () => {
  assert.match(teachers, /All Teacher Guides and Printables/);
  assert.ok(teachers.includes("for (let u = 0; u <= 22; u++)"));
  assert.match(teachers, /IR\.unitMaterialsData/);
  assert.match(teachers, /IR\.materialsUnitList/);
  assert.ok(teachers.includes("class: 'tmsec'"));
  assert.ok(teachers.includes("class: 'tmjumpbox'"));
  assert.ok(teachers.includes('Open all units'));
  assert.equal(teachers.includes('tmcard'), false);
  assert.equal(teachers.includes('Coming soon'), false);
  assert.equal(teachers.includes('Print slides'), false);
  assert.match(gemtrail, /IR\.unitMaterialsData = function/);
  assert.match(slidepdfs, /IR\.materialsUnitList = function/);
  assert.equal(slidepdfs.includes('Print slides'), false);
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.tmsec\{/);
  assert.match(css, /body:has\(\.tmscreen\) #soundfix/);
});



test('Home has two grown-up dropdowns, Slideshows and Printables and Settings, with no Print slides', () => {
  assert.equal(screens.includes("label: 'Materials\\n& Settings'"), false);
  assert.match(screens, /homeDropButton\('slides', \['Slideshows', '& Printables'\]/);
  assert.match(screens, /homeDropButton\('settings', \['Settings'\]/);
  assert.match(screens, /IR\.materialsUnitList/);
  assert.ok(screens.includes("h('b', null, 'Where to Start'), h('small', null, 'Find the right starting lesson with a short check')"));
  assert.equal(screens.includes('Quick Start'), false);
  for (const item of ['Student progress report', 'Install on this device', "Reset this child's progress", 'Treasure chest word checks (optional)']) {
    assert.ok(screens.includes(item), item);
  }
  assert.ok(screens.includes("'My Progress'"));
  const tiles = fs.readFileSync(new URL('../hometiles.css', import.meta.url), 'utf8');
  assert.match(tiles, /\.homedrop-panel\{/);
});
