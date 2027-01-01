/* Capture a real screen thumbnail for every game that appears in a menu.
   Home Word Games, the unit Games row, and the lesson Games dropdown all read
   these files through unitGameList. Run from the repo root:

     node tools/game-thumbs.mjs

   The script serves the app, opens one representative screen per game, crops
   the play area, and writes img/game-thumbs/<id>.webp at 320x197.
*/
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'img/game-thumbs');
const require = createRequire(import.meta.url);

function loadPlaywright() {
  for (const id of ['playwright', '/tmp/pw/node_modules/playwright-core', '/tmp/pw/node_modules/playwright']) {
    try { return require(id); } catch (e) { /* next */ }
  }
  throw new Error('Playwright is not installed');
}

const SHOTS = [
  { id: 'meet', href: '#/u5/u51/trail/0' },
  { id: 'fmeet', href: '#/u0/u01/trail/0' },
  { id: 'case', href: '#/u0/u01/trail/1' },
  { id: 'ears', href: '#/u0/u01/trail/2' },
  { id: 'fpics', href: '#/u0/u01/trail/3' },
  { id: 'fsort', href: '#/u0/u01/trail/4' },
  { id: 'fbuild', href: '#/u0/u01/trail/5' },
  { id: 'fchain', href: '#/u0/u01/trail/6' },
  { id: 'ffill', href: '#/u0/u01/trail/7' },
  { id: 'pics', href: '#/u5/u51/trail/2' },
  { id: 'sort', href: '#/u6/u61/trail/3' },
  { id: 'build', href: '#/u5/u51/trail/4' },
  { id: 'chain', href: '#/u5/u51/trail/5' },
  { id: 'fill', href: '#/u5/u51/trail/6' },
  { id: 'ask', href: '#/u5/u51/trail/8' },
  { id: 'hear', href: '#/u5/u53/trail/2' },
  { id: 'listen', href: '#/u1/u12/trail/0' },
  { id: 'shortlong', href: '#/u5/u51/trail/3' },
  { id: 'chain-end', href: '#/u6/u61/trail/5' },
  { id: 'yesno', href: '#/u7/u71/trail/5' },
  { id: 'picmatch', href: '#/u7/u73/trail/5' },
  { id: 'satchel', href: '#/u1/u11/trail/4' },
  { id: 'spell', href: '#/u1/u11/trail/3' },
  { id: 'read', href: '#/u1/u11/trail/5' },
  { id: 'chest-flip', href: '#/chest1/flip', sel: '.stage' },
  { id: 'chest-catch', href: '#/chest1/catch', sel: '.stage' },
  { id: 'chest-find', href: '#/chest1/find', sel: '.stage' },
  { id: 'chest-pop', href: '#/chest1/pop', sel: '.stage' },
  { id: 'chest-build', href: '#/chest1/build', sel: '.stage' },
  { id: 'chest-missing', href: '#/chest1/missing', sel: '.stage' },
  { id: 'chest-spell', href: '#/chest1/spell', sel: '.stage' },
  { id: 'chest-sort', href: '#/chest1/sort', sel: '.stage' },
  { id: 'chest-sentence', href: '#/chest1/sentence', sel: '.stage' },
  { id: 'chest-trace', href: '#/chest1/trace', sel: '.stage' },
  { id: 'll-pop', href: '#/foundation/letters/g1/play/pop', sel: '.stage' },
  { id: 'll-feed', href: '#/foundation/letters/g1/play/feed', sel: '.stage' },
  { id: 'll-catch', href: '#/foundation/letters/g1/play/catch', sel: '.stage' },
  { id: 'll-hunt', href: '#/foundation/letters/g1/play/hunt', sel: '.stage' },
  { id: 'll-build', href: '#/foundation/letters/g1/play/build', sel: '.stage' },
  { id: 'll-ears', href: '#/foundation/letters/g1/play/ears', sel: '.stage' },
  { id: 'll-flash', href: '#/foundation/letters/g1/play/flash', sel: '.stage' },
  { id: 'll-match', href: '#/foundation/letters/g1/play/match', sel: '.stage' },
  { id: 'll-sound', href: '#/foundation/letters/g1/play/sound', sel: '.stage' },
  { id: 'll-sort', href: '#/foundation/letters/g1/play/sort', sel: '.stage' },
  { id: 'll-count', href: '#/foundation/letters/g1/play/count', sel: '.stage' },
  { id: 'll-find', href: '#/foundation/letters/g1/find', sel: '.stage' },
  { id: 'll-case', href: '#/foundation/letters/g1/match', sel: '.stage' },
  { id: 'll-first', href: '#/foundation/letters/g1/sound', sel: '.stage' },
  { id: 'll-zip', href: '#/foundation/letters/g1/feed', sel: '.stage' },
  { id: 'll-review', href: '#/foundation/letters/g2/review', sel: '.stage' }
];

function serve() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = url === '/' ? '/index.html' : url;
    const file = path.join(root, rel);
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end('missing'); return; }
      res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

function toWebp(pngPath, webpPath) {
  const py = `
from PIL import Image
im = Image.open(${JSON.stringify(pngPath)}).convert('RGB')
tw, th = 320, 197
scale = max(tw / im.width, th / im.height)
nw, nh = max(tw, round(im.width * scale)), max(th, round(im.height * scale))
im = im.resize((nw, nh), Image.Resampling.LANCZOS)
left = max(0, (nw - tw) // 2)
top = max(0, (nh - th) // 2)
im = im.crop((left, top, left + tw, top + th))
im.save(${JSON.stringify(webpPath)}, 'WEBP', quality=82, method=6)
`;
  const run = spawn('python3', ['-c', py], { stdio: 'inherit' });
  return new Promise((resolve, reject) => {
    run.on('exit', (code) => code === 0 ? resolve() : reject(new Error('webp failed for ' + webpPath)));
  });
}

const pw = loadPlaywright();
const server = await serve();
const port = server.address().port;
const chrome = process.env.CHROME_PATH || '/usr/local/bin/google-chrome';
const browser = await pw.chromium.launch({ executablePath: chrome, headless: true, args: ['--disable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
fs.mkdirSync(outDir, { recursive: true });
const tmp = fs.mkdtempSync('/tmp/ir-thumbs-');

for (const shot of SHOTS) {
  await page.goto('http://127.0.0.1:' + port + '/index.html' + shot.href, { waitUntil: 'domcontentloaded' });
  const sel = shot.sel || '.u11t-stage';
  await page.waitForSelector(sel, { timeout: 8000 });
  await page.waitForTimeout(400);
  const stage = page.locator(sel).first();
  const png = path.join(tmp, shot.id + '.png');
  await stage.screenshot({ path: png });
  const dest = path.join(outDir, shot.id + '.webp');
  await toWebp(png, dest);
  console.log(shot.id, shot.href, fs.statSync(dest).size);
}

await browser.close();
server.close();
fs.rmSync(tmp, { recursive: true, force: true });
