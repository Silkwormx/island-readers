import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

function onDisk() {
  const out = [];
  function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      const abs = path.join(dir, name);
      if (fs.statSync(abs).isDirectory()) walk(abs);
      else if (name.endsWith('_Slides.pdf')) out.push(path.relative(root, abs).split(path.sep).join('/'));
    }
  }
  walk(path.join(root, 'materials'));
  return out.sort();
}

test('the slideshow list is every Lesson slides PDF on disk and nothing missing', () => {
  const src = read('js/slidepdfs.js');
  const listed = [...src.matchAll(/'(materials\/unit\d+\/Lesson[^']+_Slides\.pdf)'/g)].map((m) => m[1]).sort();
  assert.deepEqual(listed, onDisk());
  assert.match(src, /IR\.slidePdf = function/);
  assert.match(src, /materials\/unit' \+ unit \+ '\/Lesson' \+ n \+ '_Slides\.pdf'/);
  assert.match(read('index.html'), /js\/slidepdfs\.js/);
  assert.match(read('sw.js'), /\.\/js\/slidepdfs\.js/);
  assert.match(read('js/unitlanding.js'), /ul-slideshow/);
  assert.match(read('js/gemtrail.js'), /gt-slideshow/);
  assert.match(read('js/unitlanding.js'), /IR\.slideDecks/);
  assert.doesNotMatch(read('js/gemtrail.js'), /lessonLayout/);
});
