import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(root + p, 'utf8');

const DECKS = [
  { key: 'u11', count: 48, days: [[1, 14], [15, 29], [30, 48]] },
  { key: 'u12', count: 50, days: [[1, 15], [16, 30], [31, 50]] },
  { key: 'u13', count: 50, days: [[1, 15], [16, 30], [31, 50]] },
  { key: 'u14', count: 54, days: [[1, 17], [18, 34], [35, 54]] }
];

test('Unit 1 SPARK decks: 3 days, notes, reveals, song stop, independent practice', () => {
  for (const D of DECKS) {
    const dir = 'materials/unit1/slides/' + D.key + '/';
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
      if (ex.link) { songs++; assert.equal(ex.link.href, '#/u1/' + D.key + '/trail/song'); }
    });
    assert.ok(reveals >= 4, D.key + ' reveals');
    assert.equal(songs, 3, D.key + ' one Song Stop per day');
    for (const d of man.days) {
      const notes = man.slides.slice(d.start - 1, d.end).map((_, j) => man.extras[String(d.start + j)].notes);
      assert.ok(notes[0].startsWith('Set Up'), D.key + ' day ' + d.day + ' starts with Set Up');
      assert.ok(notes.some((n) => n.startsWith('Reflect') && /Unit 1 independent workbook, page \d+/.test(n)), D.key + ' day ' + d.day + ' Reflect');
      assert.ok(notes[notes.length - 1].startsWith('Kudos'), D.key + ' day ' + d.day + ' ends with Kudos');
      assert.ok(notes.some((n) => /Error correction/.test(n)), D.key + ' day ' + d.day + ' error correction');
    }
    assert.ok(existsSync(root + 'materials/unit1/Lesson' + D.key[1] + '.' + D.key[2] + '_Slides.pdf'));
    assert.ok(existsSync(root + 'img/slides/u1/' + D.key + '_setup.webp'));
    assert.ok(existsSync(root + 'img/slides/u1/' + D.key + '_joke.webp'));
  }
});

test('Unit 1 Song Stop routes reach a song, and day fallbacks match the new decks', () => {
  const s = read('js/screens.js');
  for (const D of DECKS) {
    assert.ok(s.includes("board: '#/teachers/slides/" + D.key + "'"), D.key);
    assert.ok(s.includes("{ label: 'Day 3', start: " + D.days[2][0] + ', end: ' + D.days[2][1] + ' }'));
  }
  assert.match(read('js/u11trail.js'), /rest === 'song'/);
  assert.match(read('js/gemtrail.js'), /beats \|\| \[\]\)\.indexOf\('song'\)/);
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  assert.ok(sw.includes('./materials/unit1/slides/u11/manifest.json'));
  assert.ok(!sw.includes('./materials/unit1/slides/u11/slide-067'));
});
