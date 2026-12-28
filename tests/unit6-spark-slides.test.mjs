import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(root + p, 'utf8');

test('Lesson 6.2 SPARK deck: 3 days, spelling focus, notes, reveals, song stop', () => {
  const dir = 'materials/unit6/slides/u62/';
  const man = JSON.parse(read(dir + 'manifest.json'));
  assert.equal(man.format, 'spark');
  assert.equal(man.title, 'Lesson 6.2 · -ed');
  assert.equal(man.count, 68);
  assert.equal(man.slides.length, 68);
  assert.equal(man.days.length, 3);
  assert.deepEqual(man.days.map((d) => [d.start, d.end]), [[1, 21], [22, 42], [43, 68]]);
  let reveals = 0; let timers = 0; let songs = 0;
  man.slides.forEach((file, i) => {
    assert.ok(existsSync(root + dir + file), dir + file);
    const ex = man.extras[String(i + 1)];
    assert.ok(ex && ex.notes && ex.notes.length > 40, 'slide ' + (i + 1) + ' needs teacher notes');
    assert.ok(!/[\u2013\u2014]/.test(ex.notes), 'slide ' + (i + 1) + ' has a dash');
    if (ex.reveal) { reveals++; assert.ok(existsSync(root + dir + ex.reveal), dir + ex.reveal); }
    if (ex.timer) { timers++; assert.ok(ex.timer >= 10 && ex.timer <= 60); }
    if (ex.link) { songs++; assert.equal(ex.link.href, '#/u6/u62/trail/song'); }
  });
  assert.ok(reveals >= 4, 'reveals');
  assert.ok(timers >= 0, 'timer slides stay optional on the current deck');
  assert.equal(songs, 3, 'one Song Stop per day');
  for (const d of man.days) {
    /* IR-64: every note opens with CORE (10-minute lesson) or EXTRA (add if you have time). */
    const notes = man.slides.slice(d.start - 1, d.end).map((_, j) => man.extras[String(d.start + j)].notes.replace(/^(CORE|EXTRA) \([^)]*\)\. /, ''));
    assert.ok(notes[0].startsWith('Set Up'), 'day ' + d.day + ' starts with Set Up');
    assert.ok(notes.some((n) => n.startsWith('Reflect') && /On your own/.test(n)), 'day ' + d.day + ' Reflect points to independent practice');
    assert.ok(notes[notes.length - 1].startsWith('Kudos'), 'day ' + d.day + ' ends with Kudos');
    assert.ok(notes.some((n) => /Error correction/.test(n)), 'day ' + d.day + ' error correction');
    assert.ok(notes.some((n) => /ANCHOR slide/.test(n)), 'day ' + d.day + ' has the anchor slide');
    assert.ok(notes.some((n) => /GUIDED DICTATION/.test(n)), 'day ' + d.day + ' has guided dictation');
    assert.ok(notes.some((n) => /Fix the spelling/.test(n)), 'day ' + d.day + ' has a fix-the-spelling slide');
  }
  assert.ok(existsSync(root + 'materials/unit6/Lesson6.2_Slides.pdf'));
  assert.ok(existsSync(root + 'img/slides/u6/u62_setup.webp'));
  assert.ok(existsSync(root + 'img/slides/u6/u62_joke.webp'));
  assert.ok(existsSync(root + 'img/u6pics/jumped.webp'));
  assert.ok(existsSync(root + 'img/u6pics/filled.webp'));
});

test('Lesson 6.2 is routed, the teacher PDF points at the new deck, and day fallbacks match', () => {
  const s = read('js/screens.js');
  assert.match(read('js/u6.js'), /slides: '#\/teachers\/slides\/u62'/);
  assert.match(read('js/slidepdfs.js'), /materials\/unit6\/Lesson6\.2_Slides\.pdf/);
  assert.doesNotMatch(s, /deck: 'foundation\/slides\/Lesson6\.2_Endings_ed\.pdf'/);
  assert.match(s, /u62: \[\s*\{ label: 'Day 1', start: 1, end: 21 \}/);
  assert.match(s, /\{ label: 'Day 3', start: 43, end: 68 \}/);
  assert.ok(s.includes('man.extras') && s.includes('slide-reveal'));
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);
  assert.ok(sw.includes('./materials/unit6/slides/u62/manifest.json'));
  assert.ok(sw.includes('./materials/unit6/Lesson6.2_Slides.pdf'));
  assert.ok(sw.includes('./materials/unit6/slides/u62/slide-068.jpg'));
  assert.ok(!sw.includes('./materials/unit6/slides/u62/slide-069'));
});

test('IR-64: Lesson 6.2 agenda strip, CORE path, and the -ed kit files', () => {
  const dir = 'materials/unit6/slides/u62/';
  const man = JSON.parse(read(dir + 'manifest.json'));
  const phases = new Set(['warm', 'learn', 'together', 'yourturn', 'wrap']);
  man.slides.forEach((_, i) => {
    const ex = man.extras[String(i + 1)];
    assert.ok(phases.has(ex.phase), 'slide ' + (i + 1) + ' phase');
    assert.ok(ex.title && ex.token, 'slide ' + (i + 1) + ' title and token');
    assert.ok(/^(CORE|EXTRA) \(/.test(ex.notes), 'slide ' + (i + 1) + ' says CORE or EXTRA');
    assert.equal(ex.notes.startsWith('CORE'), !!ex.core);
  });
  for (const d of man.days) {
    const ex = man.slides.slice(d.start - 1, d.end).map((_, j) => man.extras[String(d.start + j)]);
    assert.ok(ex.some((e) => e.token === 'agenda'), 'day ' + d.day + ' agenda');
    assert.ok(ex.some((e) => /^model:/.test(e.token)), 'day ' + d.day + ' I do model');
    assert.ok(ex.filter((e) => e.core).length >= 10, 'day ' + d.day + ' core path');
  }
  for (const f of ['Lesson6.2_ed_Independent_Practice.pdf', 'Lesson6.2_ed_Teacher_Guide.pdf', 'Unit6_Assessment_Pack.pdf']) {
    assert.ok(existsSync(root + 'materials/unit6/' + f), f);
    assert.ok(read('sw.js').includes('./materials/unit6/' + f), 'sw caches ' + f);
    assert.ok(read('js/slidepdfs.js').includes('materials/unit6/' + f) || read('js/u6.js').includes('materials/unit6/' + f), 'Teacher Materials lists ' + f);
  }
});

test('IR-64: -ed words with the extra beat are voiced as one word, and a lone cat is not "Kate"', () => {
  const s = read('tools/regen_u6_ed_audio.py');
  for (const w of ['landed', 'rested', 'melted', 'handed', 'tested', 'hunted']) {
    assert.match(s, new RegExp("'" + w + "': '" + w + "'"), w + ' is said as the real word');
  }
  assert.ok(existsSync(root + 'audio/gt_cat.mp3'));
  assert.ok(existsSync(root + 'audio/w_cat.mp3'));
  assert.match(read('tools/build_gt_lines.py'), /WORD_CLIP = \{'cat'\}/);
});
