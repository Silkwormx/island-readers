import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const u11 = read('js/u11trail.js');
const gt = read('js/gemtrail.js');

test('finishing a gem returns to the lesson trail, and gongs wait for every gem', () => {
  assert.match(u11, /function allGemsIn\(gems\)/);
  assert.match(u11, /for \(let i = 0; i < STOPS\.length; i\+\+\) if \(!held\(gems \|\| \[\], i\)\) return false;/);
  const after = u11.slice(u11.indexOf('function afterStop()'), u11.indexOf('function afterStop()') + 800);
  assert.match(after, /if \(allGemsIn\(st\.gems\)\) \{ location\.hash = '#\/u1\/u11\/trail\/end'/);
  assert.match(after, /location\.hash = '#\/u1\/u11';/);
  assert.doesNotMatch(after, /st\.gems\.length >= STOPS\.length/);
  assert.doesNotMatch(after, /location\.hash = '#\/u1';/);

  assert.match(gt, /const OPEN_ALL = false;/);
  assert.match(gt, /function allGemsIn\(L, g\)/);
  const gtAfter = gt.slice(gt.indexOf('const after = xo ? xo.after'), gt.indexOf('const after = xo ? xo.after') + 800);
  assert.match(gtAfter, /allGemsIn\(L\) && fresh/);
  assert.match(gtAfter, /location\.hash = base\(L\);/);
  assert.doesNotMatch(gtAfter, /PREVIEW_NEXT\) \{ location\.hash = base\(L\) \+ '\/trail\/end'/);

  const openEnd = gt.slice(gt.indexOf("if (t === 'end')"), gt.indexOf("if (t === 'end')") + 280);
  assert.match(openEnd, /!allGemsIn\(L\) && IR\.studentLocks\(\)/);
  assert.doesNotMatch(openEnd, /PREVIEW_NEXT/);
  assert.match(gt, /onNext\(\) \{ location\.hash = base\(L\) \+ '\/trail\/' \+ \(allGemsIn\(L\) \? 'end' : here\); \}/);

  assert.match(u11, /IR\.gemTrail\.endExt/);
  assert.match(gt, /sfx_bell_jingle/);
  assert.match(gt, /is-checked/);
  assert.match(gt, /Read each word out loud/);
});

test('gems are walked in order: a list must hold every index, not just a matching length', () => {
  const src = [
    'function allGemsIn(gems, n) {',
    '  for (let i = 0; i < n; i++) if ((gems || []).indexOf(i) < 0) return false;',
    '  return true;',
    '}',
    'function hereOf(g, n) { for (let i = 0; i < n; i++) if (g.indexOf(i) < 0) return i; return n; }'
  ].join('\n');
  const fn = new Function(src + '; return { allGemsIn, hereOf };');
  const { allGemsIn, hereOf } = fn();
  const n = 9;
  const walked = [];
  for (let i = 0; i < n; i++) {
    assert.equal(allGemsIn(walked, n), false, 'gongs stay closed after ' + i + ' gems');
    assert.equal(hereOf(walked, n), i, 'Zip stands at the next open stop');
    walked.push(i);
  }
  assert.equal(allGemsIn(walked, n), true);
  assert.equal(hereOf(walked, n), n);
  assert.equal(allGemsIn([0, 1, 2, 3, 4, 5, 6, 7, 7], n), false, 'a repeated index is not nine gems');
  assert.equal(allGemsIn(new Array(9).fill(0), n), false);
  assert.equal(hereOf([0], n), 1);
});

test('Pam and Sam sentences moved off the intro and play once', () => {
  assert.match(u11, /beats: \['where', 'linechant'\]/);
  assert.match(u11, /id: 'song', name: 'Sing the song'/);
  assert.doesNotMatch(u11, /beats: \['song', 'where', 'twist'\]/);
  assert.match(u11, /beats: \['picsent', 'twist'\]/);
  assert.match(u11, /Sam sat at a mat\./);
  assert.match(u11, /Pam sat at a mat\./);
  assert.match(u11, /requestAnimationFrame\(\(\) => \{/);
  assert.match(u11, /Snd\.stop\(\);/);
});
