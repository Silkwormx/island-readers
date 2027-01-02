import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const root = new URL('..', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

function pngSize(rel) {
  const buf = fs.readFileSync(new URL(rel, root));
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', rel + ' is not a PNG');
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), bytes: buf };
}

function gitShow(path) {
  const tries = ['origin/main:' + path, 'main:' + path];
  for (const spec of tries) {
    const run = spawnSync('git', ['show', spec], { cwd: new URL('.', root), encoding: 'buffer', maxBuffer: 32 * 1024 * 1024 });
    if (run.status === 0) return run.stdout;
  }
  throw new Error('could not read ' + path + ' from main');
}

test('service worker cache is ir-20270102install and sw logic stays network-first for code', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20270102install';/);
  assert.match(sw, /Code \(HTML\/JS\/CSS\/data\) is network-first/);
  assert.match(sw, /Media \(images\/audio\/video\) is cache-first/);
  assert.ok(sw.includes('./privacy.html'));
  assert.ok(sw.includes('./js/install.js'));
  assert.ok(sw.includes('./install.css'));
  assert.ok(sw.includes('./img/icon-maskable-192.png'));
  assert.equal(sw.includes('./store/'), false);
});

test('web manifest is complete for install', () => {
  const man = JSON.parse(read('manifest.webmanifest'));
  assert.equal(man.name, 'Island Readers');
  assert.ok(man.short_name === 'Island Readers' || man.short_name.length < 'Island Readers'.length);
  assert.ok(man.description && man.description.length > 20);
  assert.equal(man.id, '/');
  assert.equal(man.start_url, '/');
  assert.equal(man.scope, '/');
  assert.equal(man.display, 'standalone');
  assert.equal(man.orientation, 'any');
  assert.equal(man.theme_color, '#FFF8E7');
  assert.equal(man.background_color, '#FFF8E7');
  assert.deepEqual(man.categories, ['education', 'kids']);
  const icons = man.icons || [];
  const has = (size, purpose) => icons.some((i) => i.sizes === size && i.purpose === purpose && i.type === 'image/png');
  assert.ok(has('192x192', 'any'));
  assert.ok(has('512x512', 'any'));
  assert.ok(has('192x192', 'maskable'));
  assert.ok(has('512x512', 'maskable'));
  const shots = man.screenshots || [];
  assert.ok(shots.some((s) => s.form_factor === 'wide'));
  assert.ok(shots.some((s) => s.form_factor === 'narrow'));
  const html = read('index.html');
  assert.ok(html.includes('href="manifest.webmanifest"'));
});

test('install icons exist at the required sizes', () => {
  const need = [
    ['img/icon-192.png', 192],
    ['img/icon-512.png', 512],
    ['img/icon-maskable-192.png', 192],
    ['img/icon-maskable-512.png', 512],
    ['img/apple-touch-icon.png', 180],
    ['img/favicon-32.png', 32],
    ['img/favicon-48.png', 48],
    ['store/play/icon-512.png', 512]
  ];
  for (const [path, size] of need) {
    assert.ok(exists(path), path);
    const dim = pngSize(path);
    assert.equal(dim.w, size, path + ' width');
    assert.equal(dim.h, size, path + ' height');
  }
  const play = pngSize('store/play/icon-512.png');
  assert.equal(play.bytes[25], 6, 'Play icon should be 32-bit RGBA');
});

test('HTML entry pages include iOS and theme tags', () => {
  for (const page of ['index.html', 'privacy.html']) {
    const html = read(page);
    assert.ok(html.includes('apple-touch-icon'), page);
    assert.ok(html.includes('apple-mobile-web-app-capable'), page);
    assert.ok(html.includes('mobile-web-app-capable'), page);
    assert.ok(html.includes('apple-mobile-web-app-title'), page);
    assert.ok(html.includes('apple-mobile-web-app-status-bar-style'), page);
    assert.ok(html.includes('theme-color'), page);
    assert.ok(html.includes('#FFF8E7'), page);
  }
});

test('install prompt is limited to Home and menu screens and hidden when standalone', () => {
  const src = read('js/install.js');
  assert.ok(src.includes("DISMISS_KEY = 'ir_install_dismissed'"));
  assert.ok(src.includes('beforeinstallprompt'));
  assert.ok(src.includes('display-mode: standalone'));
  assert.ok(src.includes('navigator.standalone'));
  assert.ok(src.includes('Add to Home Screen'));
  assert.ok(src.includes("hsh.indexOf('#/about')"));
  const menuFn = src.slice(src.indexOf('function isMenuHash'), src.indexOf('function audioBusy'));
  assert.equal(menuFn.includes('#/u1'), false);
  assert.equal(menuFn.includes('trail'), false);
  const screens = read('js/screens.js');
  assert.ok(screens.includes("IR.install.settingsButton"));
  assert.ok(screens.includes('privacy.html'));
  assert.ok(screens.includes("hash.startsWith('#/privacy')"));
  assert.ok(src.includes(".screen.home"));
  assert.ok(src.includes('.homeside'));
  assert.ok(src.includes('panel.after(node)'));
  const css = read('install.css');
  assert.equal(/\.ir-install-chip\{[^}]*position:\s*fixed/.test(css), false);
  assert.ok(css.includes('position:static'));
  const isMenuHash = (hsh) => hsh === '' || hsh === '#' || hsh === '#/' || hsh === '#/home'
    || hsh.indexOf('#/about') === 0
    || hsh.indexOf('#/privacy') === 0
    || hsh.indexOf('#/teachers') === 0
    || hsh.indexOf('#/songs') === 0
    || hsh.indexOf('#/library') === 0
    || hsh.indexOf('#/find') === 0
    || hsh.indexOf('#/tracker') === 0;
  assert.equal(isMenuHash('#/home'), true);
  assert.equal(isMenuHash('#/about'), true);
  assert.equal(isMenuHash('#/u11/u11/meet'), false);
  assert.equal(isMenuHash('#/u1/u11/story'), false);
  assert.equal(isMenuHash('#/practice/build'), false);
  assert.equal(isMenuHash('#/chest1'), false);
});

test('Install app shows an accessible fallback panel when no browser prompt exists', () => {
  const run = spawnSync('python3', ['tests/install-fallback.py'], {
    cwd: new URL('.', root),
    encoding: 'utf8',
    timeout: 120000
  });
  if (run.status !== 0) throw new Error((run.stdout || '') + (run.stderr || '') + (run.error || ''));
  assert.match(run.stdout, /PASS iphone-390x844/);
  assert.match(run.stdout, /install fallback checks passed; no console errors/);
});

test('privacy page is a public file linked from About and Settings', () => {
  assert.ok(exists('privacy.html'));
  const html = read('privacy.html');
  assert.ok(html.includes('Privacy policy'));
  assert.ok(html.includes('CONTACT EMAIL PLACEHOLDER'));
  assert.ok(html.includes('does not sell data') || html.includes('It does not sell data'));
  assert.equal(html.includes('\u2014'), false);
  assert.equal(html.includes('\u2013'), false);
  const screens = read('js/screens.js');
  assert.ok(screens.includes("href: 'privacy.html'"));
});

test('protected recordings, Zip clips, phonemes, and snd files are byte-identical to main', () => {
  const fixture = JSON.parse(read('tests/fixtures/protected-audio.json'));
  assert.equal(fixture.protectedRecordings.length, 143);
  assert.equal(fixture.zipClips.length, 343);
  const paths = [...new Set([
    ...fixture.protectedRecordings,
    ...fixture.zipClips,
    ...fixture.phonemes,
    ...fixture.snd
  ])];
  const changed = [];
  for (const path of paths) {
    assert.ok(exists(path), 'missing ' + path);
    const now = fs.readFileSync(new URL(path, root));
    const main = gitShow(path);
    if (!now.equals(main)) changed.push(path);
  }
  assert.deepEqual(changed, []);
});

test('Play listing kit stays out of the service worker precache', () => {
  const sw = read('sw.js');
  assert.equal(sw.includes('store/play'), false);
  assert.ok(exists('store/play/listing.md'));
  assert.ok(exists('store/play/play-console-checklist.md'));
  assert.ok(exists('.nojekyll'));
});

test('assetlinks.json is valid and names the TWA package and upload fingerprint', () => {
  const raw = read('.well-known/assetlinks.json');
  const data = JSON.parse(raw);
  assert.equal(Array.isArray(data), true);
  assert.equal(data.length, 1);
  assert.deepEqual(data[0].relation, ['delegate_permission/common.handle_all_urls']);
  assert.equal(data[0].target.namespace, 'android_app');
  assert.equal(data[0].target.package_name, 'com.islandreadersapp.twa');
  assert.deepEqual(data[0].target.sha256_cert_fingerprints, [
    'F2:8A:40:BA:40:02:5C:3C:09:9F:C2:56:BA:08:3D:67:1C:21:CF:01:FD:35:16:67:A4:50:E3:A2:CB:AD:7D:FB'
  ]);
  const sw = read('sw.js');
  assert.equal(sw.includes('assetlinks'), false);
  assert.equal(sw.includes('.well-known'), false);
});

test('service worker caches each navigation by its own URL', () => {
  const sw = read('sw.js');
  assert.equal(sw.includes("c.put(req.mode === 'navigate' ? './index.html' : req"), false);
  assert.ok(sw.includes('isAppRoute'));
  assert.ok(sw.includes("c.put(req, net.clone())"));
});

test('offline / returns index.html after visiting privacy.html', () => {
  const run = spawnSync('python3', ['tests/offline-nav.py'], {
    cwd: new URL('.', root),
    encoding: 'utf8',
    timeout: 90000
  });
  if (run.status !== 0) throw new Error((run.stdout || '') + (run.stderr || ''));
  assert.match(run.stdout, /offline home is index/);
});
