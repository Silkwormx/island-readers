import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

test('finish-bell reading has no instruction pop-up and keeps star praise only after a strict match', () => {
  const ra = read('js/readaloud.js');
  const css = read('readaloud.css');
  const gt = read('js/gemtrail.js');
  const blob = [ra, css, gt, read('index.html')].join('\n');

  assert.equal(blob.includes('Say it out loud'), false);
  assert.equal(blob.includes('Tap mic and read'), false);
  assert.equal(ra.includes('function overlay'), false);
  assert.equal(gt.includes('readAloud.overlay'), false);
  assert.match(gt, /Tap the mic and read/);
  assert.match(gt, /Listening\.\.\./);
  assert.match(gt, /I heard: /);
  assert.match(gt, /Hint/);
  assert.match(gt, /hintStep/);
  assert.match(ra, /Microphone/);
  assert.match(gt, /IR\.readAloud\.praise/);
  assert.match(ra, /function praise\(word, onDone\)/);
  assert.match(ra, /data-ra': 'matched'/);
  assert.match(ra, /Great reading!/);
  assert.match(ra, /ra-star/);
  assert.match(css, /\.ra-overlay\{/);
  assert.match(css, /\.ra-card\[data-ra="matched"\]/);

  const praiseAt = gt.indexOf('IR.readAloud.praise');
  const matchAt = gt.indexOf('onMatch()');
  const retryAt = gt.indexOf('onRetry(heard)');
  assert.ok(matchAt >= 0 && praiseAt > matchAt, 'praise is called from the match handler');
  assert.ok(retryAt > matchAt, 'a miss stays on the inline I heard path');
  assert.equal(gt.slice(retryAt, retryAt + 180).includes('praise'), false);
});

test('read-aloud matcher accepts only the word or a true homophone', () => {
  const ctx = {
    window: {},
    IR: {
      h() { return {}; },
      S: () => ({ settings: {} }),
      save() {},
      sayWord() { return Promise.resolve(false); },
      Snd: { stop() {} }
    }
  };
  ctx.window = ctx;
  ctx.window.IR = ctx.IR;
  vm.runInNewContext(read('js/readaloud.js'), ctx);
  const m = ctx.IR.readAloud.matches;
  assert.equal(m('cups', 'cups'), true);
  assert.equal(m('Cups!', 'cups'), true);
  assert.equal(m('see', 'sea'), true);
  assert.equal(m('cup', 'cups'), false);
  assert.equal(m('caps', 'cups'), false);
  assert.equal(m('the cups', 'cups'), false);
  assert.equal(typeof ctx.IR.readAloud.overlay, 'undefined');
  assert.equal(typeof ctx.IR.readAloud.praise, 'function');
});
