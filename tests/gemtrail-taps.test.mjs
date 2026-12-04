import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = fileURLToPath(new URL('..', import.meta.url));

test('tapping an answer registers and advances on phone and desktop', () => {
  const env = Object.assign({}, process.env);
  if (!env.IR_BASE) env.IR_BASE = 'http://127.0.0.1:8826/index.html';
  const r = spawnSync('python3', [path.join(dir, 'tests/gemtrail-taps.py')], {
    encoding: 'utf8', cwd: dir, env, timeout: 900000
  });
  if (r.stdout) process.stdout.write(r.stdout);
  if (r.stderr) process.stderr.write(r.stderr);
  assert.equal(r.status, 0, 'gem-trail tap test failed');
});
