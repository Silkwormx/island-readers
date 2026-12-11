import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const SUFFIXES = ['_Slides.pdf', '_Teacher_Notes.pdf', '_Independent_Practice.pdf', '_Teacher_Guide.pdf', '_Assessments.pdf'];

function onDisk() {
  const out = [];
  function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      const abs = path.join(dir, name);
      if (fs.statSync(abs).isDirectory()) walk(abs);
      else if (SUFFIXES.some((s) => name.endsWith(s))) out.push(path.relative(root, abs).split(path.sep).join('/'));
    }
  }
  walk(path.join(root, 'materials'));
  return out.sort();
}

test('the materials list is the slideshow and printable PDFs on disk', () => {
  const src = read('js/slidepdfs.js');
  const listed = [...src.matchAll(/'(materials\/unit\d+\/Lesson[^']+\.pdf)'/g)].map((m) => m[1]).sort();
  assert.deepEqual(listed, onDisk());
  assert.match(src, /IR\.materialsButton = function/);
  assert.match(src, /Slides & Printables/);
  assert.match(src, /label: 'Slideshow'/);
  assert.match(src, /label: 'Teacher Notes'/);
  assert.match(src, /label: 'Independent Practice'/);
  assert.match(src, /label: 'Teacher Guide'/);
  assert.match(src, /label: 'Assessments'/);
  assert.match(src, /_Teacher_Notes\.pdf/);
  assert.match(src, /indexOf\(base \+ '_'\)/);
  assert.match(read('index.html'), /js\/slidepdfs\.js/);
  assert.match(read('sw.js'), /\.\/js\/slidepdfs\.js/);
  assert.match(read('js/unitlanding.js'), /materialsButton/);
  assert.match(read('js/gemtrail.js'), /materialsButton/);
  assert.match(read('js/gemtrail.js'), /\/trail/);
  assert.doesNotMatch(read('js/gemtrail.js'), /lessonLayout/);

  const win = { IR: {}, addEventListener() {} };
  vm.runInNewContext(src, { window: win });
  const ed = win.IR.slideLinks(6, '6.2');
  assert.deepEqual(Array.from(ed.files, (f) => f.label), ['Slideshow', 'Independent Practice', 'Teacher Guide', 'Assessments']);
  assert.equal(ed.slideshow, 'materials/unit6/Lesson6.2_Slides.pdf');
  assert.equal(ed.notes, '');
  assert.equal(ed.practice, 'materials/unit6/Lesson6.2_ed_Independent_Practice.pdf');
  assert.equal(ed.guide, 'materials/unit6/Lesson6.2_ed_Teacher_Guide.pdf');
  assert.equal(ed.assessments, 'materials/unit6/Lesson6.2_ed_Assessments.pdf');
  assert.ok(!listed.includes('materials/unit6/Lesson6.2_ed_Teacher_Notes.pdf'));
  const withNotes = win.IR.slideLinks(6, '6.2', listed.concat([
    'materials/unit6/Lesson6.2_ed_Teacher_Notes.pdf'
  ]));
  assert.deepEqual(Array.from(withNotes.files, (f) => f.label), ['Slideshow', 'Teacher Notes', 'Independent Practice', 'Teacher Guide', 'Assessments']);
  assert.equal(withNotes.notes, 'materials/unit6/Lesson6.2_ed_Teacher_Notes.pdf');
  const plain = win.IR.slideLinks(6, '6.2', ['materials/unit6/Lesson6.2_Teacher_Notes.pdf']);
  assert.equal(plain.notes, 'materials/unit6/Lesson6.2_Teacher_Notes.pdf');
  const otherLesson = win.IR.slideLinks(6, '6.2', ['materials/unit6/Lesson6.20_Teacher_Notes.pdf']);
  assert.equal(otherLesson.notes, '');
  assert.equal(win.IR.slideLinks(6, '6.3').files.length, 0);
  assert.equal(win.IR.slideLinks(6, '6.20').files.length, 0);
  assert.equal(win.IR.slideLinks(0, '3').files.length, 0);
  const decks = win.IR.slideDecks(6, [
    { n: '6.1', title: '-s and -es' },
    { n: '6.2', title: '-ed', pages: ['img/u62_p09.webp'] },
    { n: '6.3', title: '-ing' }
  ]);
  assert.equal(decks.length, 1);
  assert.equal(decks[0].title, '-ed');
  assert.equal(decks[0].pic, 'img/u62_p09.webp');
  assert.equal(decks[0].files.length, 4);
  const ordered = win.IR.slideDecks(6, [
    { n: '6.1', title: '-s and -es', slides: '#/teachers/slides/u61', more: [
      { label: 'Daily practice sheets', href: 'materials/unit6/Unit6_Teacher_Led_Student_Sheets.pdf' },
      { label: 'Word List', href: 'materials/unit6/Lesson6.1_WordList_s_es.pdf' }
    ] },
    { n: '6.2', title: '-ed', more: [
      { label: 'Daily practice sheets', href: 'materials/unit6/Unit6_Teacher_Led_Student_Sheets.pdf' },
      { label: 'Word List', href: 'materials/unit6/Lesson6.2_WordList_ed.pdf' }
    ] },
    { n: '6.3', title: '-ing', slides: '#/teachers/slides/u63', more: [
      { label: 'Daily practice sheets', href: 'materials/unit6/Unit6_Teacher_Led_Student_Sheets.pdf' },
      { label: 'Word List', href: 'materials/unit6/Lesson6.3_WordList_ing.pdf' }
    ] }
  ], '6.3', [
    { title: 'Teacher pack', href: 'materials/unit6/Unit6_Teacher_Led_Checks_Combined.pdf' }
  ]);
  assert.equal(ordered[0].title, '-ing');
  assert.ok(Array.from(ordered[0].files, (f) => f.href).indexOf('materials/unit6/Lesson6.3_WordList_ing.pdf') >= 0);
  assert.deepEqual(Array.from(ordered[0].files, (f) => f.label), ['Slideshow', 'Word List']);
  const edCard = win.IR.slideDecks(6, [{
    n: '6.2', title: '-ed', slides: '#/teachers/slides/u62',
    more: [
      { label: 'Teacher pack', href: 'materials/unit6/Lesson6.2_Teacher_Led_Checks.pdf' },
      { label: 'Word List', href: 'materials/unit6/Lesson6.2_WordList_ed.pdf' }
    ]
  }])[0];
  assert.deepEqual(Array.from(edCard.files, (f) => f.label), ['Slideshow', 'Independent Practice', 'Teacher Guide', 'Assessments', 'Word List', 'Teacher-led checks']);
  assert.equal(Array.from(edCard.files, (f) => f.label).indexOf('Teacher Slides'), -1);
  assert.equal(ordered[ordered.length - 1].title, 'Unit 6');
  const sharedHrefs = Array.from(ordered[ordered.length - 1].files, (f) => f.href);
  assert.ok(sharedHrefs.indexOf('materials/unit6/Unit6_Teacher_Led_Student_Sheets.pdf') >= 0);
  assert.ok(sharedHrefs.indexOf('materials/unit6/Unit6_Teacher_Led_Checks_Combined.pdf') >= 0);
  assert.ok(Array.from(ordered[ordered.length - 1].files, (f) => f.label).indexOf('All teacher-led checks') >= 0);
  assert.equal(sharedHrefs.indexOf('materials/unit6/Lesson6.3_WordList_ing.pdf'), -1);
  assert.doesNotMatch(read('js/unitlanding.js'), /slidesPill\(cfg\)|printPill\(cfg\)/);
  assert.match(read('js/gemtrail.js'), /!isMap && o\.teach/);
});
