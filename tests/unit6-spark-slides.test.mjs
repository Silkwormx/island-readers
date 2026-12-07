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
  assert.equal(man.count, 69);
  assert.equal(man.slides.length, 69);
  assert.equal(man.days.length, 3);
  assert.deepEqual(man.days.map((d) => [d.start, d.end]), [[1, 22], [23, 44], [45, 69]]);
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
  assert.ok(timers >= 1, 'at least one Beat the Timer');
  assert.equal(songs, 3, 'one Song Stop per day');
  for (const d of man.days) {
    const notes = man.slides.slice(d.start - 1, d.end).map((_, j) => man.extras[String(d.start + j)].notes);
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
  assert.match(s, /board: '#\/teachers\/slides\/u62'/);
  assert.match(s, /deck: 'materials\/unit6\/Lesson6\.2_Slides\.pdf'/);
  assert.doesNotMatch(s, /deck: 'foundation\/slides\/Lesson6\.2_Endings_ed\.pdf'/);
  assert.match(s, /u62: \[\s*\{ label: 'Day 1', start: 1, end: 22 \}/);
  assert.match(s, /\{ label: 'Day 3', start: 45, end: 69 \}/);
  assert.ok(s.includes('man.extras') && s.includes('slide-reveal'));
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261207names2'/);
  assert.ok(sw.includes('./materials/unit6/slides/u62/manifest.json'));
  assert.ok(sw.includes('./materials/unit6/Lesson6.2_Slides.pdf'));
  assert.ok(!sw.includes('./materials/unit6/slides/u62/slide-070'));
});
