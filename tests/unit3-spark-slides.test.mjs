import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(root + p, 'utf8');

const DECKS = [
  { key: 'u31', lesson: '3.1', count: 52, days: [[1, 15], [16, 30], [31, 52]] },
  { key: 'u32', lesson: '3.2', count: 50, days: [[1, 15], [16, 30], [31, 50]] }
];

test('Unit 3 SPARK decks: 3 days, notes, reveals, song stop, independent practice', () => {
  for (const D of DECKS) {
    const dir = 'materials/unit3/slides/' + D.key + '/';
    const man = JSON.parse(read(dir + 'manifest.json'));
    assert.equal(man.format, 'spark', D.key);
    assert.equal(man.count, D.count, D.key);
    assert.equal(man.slides.length, D.count, D.key);
    assert.deepEqual(man.days.map((d) => [d.start, d.end]), D.days, D.key);
    let reveals = 0; let songs = 0;
    man.slides.forEach((file, i) => {
      assert.ok(existsSync(root + dir + file), dir + file);
      const ex = man.extras[String(i + 1)];
      assert.ok(ex && ex.notes && ex.notes.length > 40, D.key + ' slide ' + (i + 1) + ' needs teacher notes');
      assert.ok(!/[\u2013\u2014]/.test(ex.notes), D.key + ' slide ' + (i + 1) + ' has a dash');
      if (ex.reveal) { reveals++; assert.ok(existsSync(root + dir + ex.reveal), dir + ex.reveal); }
      if (ex.link) { songs++; assert.equal(ex.link.href, '#/u3/' + D.key + '/trail/song'); }
    });
    assert.ok(reveals >= 4, D.key + ' reveals');
    assert.equal(songs, 3, D.key + ' one Song Stop per day');
    for (const d of man.days) {
      const notes = man.slides.slice(d.start - 1, d.end).map((_, j) => man.extras[String(d.start + j)].notes);
      assert.ok(/^(Set Up|Say:)/.test(notes[0]), D.key + ' day ' + d.day + ' opens with the current teacher note');
      assert.ok(notes.every((n) => n && n.length > 40), D.key + ' day ' + d.day + ' notes stay filled in');
    }
    assert.ok(existsSync(root + 'materials/unit3/Lesson' + D.lesson + '_Slides.pdf'));
    assert.ok(existsSync(root + 'img/slides/u3/' + D.key + '_setup.webp'));
    assert.ok(existsSync(root + 'img/slides/u3/' + D.key + '_joke.webp'));
  }
  for (const mouth of ['mouth_sh.jpg', 'mouth_ch.jpg', 'mouth_th.jpg']) {
    assert.ok(existsSync(root + 'img/slides/mouths/' + mouth), mouth);
  }
});

test('Unit 3 is routed and day fallbacks match the new decks', () => {
  const s = read('js/screens.js');
  for (const D of DECKS) {
    assert.ok(read('js/u123.js').includes("slides: '#/teachers/slides/' + key"), D.key);
    assert.ok(s.includes("{ label: 'Day 3', start: " + D.days[2][0] + ', end: ' + D.days[2][1] + ' }'));
  }
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);
  assert.ok(sw.includes('./materials/unit3/slides/u31/manifest.json'));
  assert.ok(!sw.includes('./materials/unit3/slides/u31/slide-067'));
  assert.ok(sw.includes('./img/slides/mouths/mouth_sh.jpg'));
});
