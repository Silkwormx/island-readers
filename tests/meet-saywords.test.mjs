import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('..', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

function meetFiles() {
  const dir = new URL('.', root);
  return fs.readdirSync(dir).filter((n) => /^(data_gt_u(?!0)\d+|data_u4)\.js$/.test(n)).sort();
}

function textsAndSay(src) {
  const items = [];
  const re = /(?:who:\s*'([^']+)'|"who":\s*"([^"]+)")[\s\S]{0,900}?(?:audio:\s*'([^']+)'|"audio":\s*"([^"]+)")[\s\S]{0,1200}?(?:text:\s*'([^']*)'|"text":\s*"([^"]*)")/g;
  // parse more reliably by objects later; also pull sayWords near audio
  const chunks = src.split(/\{(?=[^}]*who\s*:)/);
  for (const c of chunks) {
    const audio = (c.match(/audio:\s*'([^']+)'/) || c.match(/"audio":\s*"([^"]+)"/) || [])[1];
    const text = (c.match(/text:\s*'([^']*)'/) || c.match(/"text":\s*"([^"]*)"/) || [])[1];
    const say = c.match(/sayWords:\s*\[([^\]]*)\]/) || c.match(/"sayWords":\s*\[([^\]]*)\]/);
    const chips = c.match(/chips:\s*\[([^\]]*)\]/) || c.match(/"chips":\s*\[([^\]]*)\]/);
    if (audio && (text != null || say || chips)) {
      const words = say ? Array.from(say[1].matchAll(/['"]([^'"]+)['"]/g), (m) => m[1]) : [];
      const chip = chips ? Array.from(chips[1].matchAll(/['"]([^'"]+)['"]/g), (m) => m[1]) : [];
      items.push({ audio, text: text || '', say: words, chips: chip });
    }
  }
  return items;
}

test('service worker cache is ir-20261228chestfilter', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20261228chestfilter'/);
});

test('gem trail meet items name sayWords and do not rush a list in the teaching line', () => {
  const rushed = [];
  const missing = [];
  for (const name of meetFiles()) {
    const items = textsAndSay(read(name));
    for (const it of items) {
      if (!it.audio) continue;
      if (!it.audio.includes('_m')) continue;
      const words = it.say.length ? it.say : it.chips;
      if (words.length && !it.say.length) missing.push(name + ' ' + it.audio);
      // 3+ title-case words in a comma or period list in the teaching text
      if (/\b([A-Z][a-z]{1,12}, ){2}[A-Za-z]/.test(it.text) || /\b([A-Z][a-z]{1,12}\. ){2}[A-Z]/.test(it.text)) {
        rushed.push(name + ' ' + it.audio + ': ' + it.text);
      }
    }
  }
  assert.deepEqual(missing.slice(0, 8), [], missing.length + ' meet items still lack sayWords');
  assert.deepEqual(rushed.slice(0, 8), [], rushed.length + ' meet texts still list words in the teaching line');
});

test('Unit 5, 7, 8 and 4 meet pages split the named word lists', () => {
  const u5 = read('data_gt_u5.js');
  const u7 = read('data_gt_u7.js');
  const u8 = read('data_gt_u8.js');
  const u4 = read('data_u4.js');
  assert.doesNotMatch(u5, /Kite, bone, cube, Pete/);
  assert.match(u5, /sayWords: \['kite', 'bone', 'cube', 'Pete'\]/);
  assert.match(u5, /In these words, the o says this sound/);
  assert.match(u5, /In these words, the e is silent/);
  assert.doesNotMatch(u7, /Me, he, we, she\./);
  assert.match(u7, /sayWords: \['me', 'he', 'we', 'she'\]/);
  assert.doesNotMatch(u8, /Bridge\. Fridge\. Fudge\. Judge\./);
  assert.match(u8, /"sayWords": \["bridge", "fridge", "fudge", "judge"\]/);
  assert.match(u4, /"sayWords":\s*\[\s*"king",\s*"ring",\s*"sing",\s*"long"\s*\]/);
  assert.match(u4, /"sayWords":\s*\[\s*"bank",\s*"honk",\s*"junk",\s*"tank"\s*\]/);
});

test('the trail engine pauses between meet words, and older meet pages use playMeetTeach', () => {
  const gt = read('js/gemtrail.js');
  const core = read('js/core.js');
  assert.match(gt, /const WORD_PAUSE = 180/);
  assert.match(gt, /sayWords && m\.sayWords\.length/);
  assert.match(gt, /function lightWord\(w\)/);
  assert.match(core, /function playMeetTeach/);
  assert.match(read('js/u123.js'), /IR\.playMeetTeach/);
  assert.match(read('js/u6.js'), /IR\.playMeetTeach/);
  assert.match(read('js/u789.js'), /IR\.playMeetTeach/);
  assert.match(read('js/u1012.js'), /IR\.playMeetTeach/);
});

test('the sort word is one card, with no second box behind it', () => {
  const css = read('gemtrail.css');
  assert.match(css, /\.gtrail\[data-view="sort"\] \.gt-sortwordbtn\{[^}]*background:transparent;[^}]*border:0/);
  assert.match(css, /\.gt-sortwordbtn \.u11t-sortword/);
  assert.doesNotMatch(css, /\.gtrail\[data-view="sort"\] \.gt-sortwordbtn\{[^}]*background:#fff;[^}]*border:3px solid #2B2540/);
});
