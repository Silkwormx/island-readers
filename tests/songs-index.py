"""Browser check for the home square tiles and the Songs index.
Run: python3 tests/songs-index.py   (serves the repo itself; needs playwright and google-chrome)"""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PORT = 8837
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
B = f'http://localhost:{PORT}/index.html'
bad = []
def check(ok, msg):
    print(('ok   ' if ok else 'FAIL ') + msg)
    if not ok: bad.append(msg)
try:
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for w, h in [(1280, 800), (1366, 768), (1024, 768), (390, 844)]:
            ctx = br.new_context(viewport={'width': w, 'height': h}, service_workers='block')
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(B + '#/home'); pg.wait_for_timeout(2500)
            r = pg.evaluate("""() => {
              const t = [...document.querySelectorAll('.hometabs .hometab')].map(e => { const b = e.getBoundingClientRect(); return {w: b.width, h: b.height, l: b.left, r: b.right, t: b.top, b: b.bottom, name: e.getAttribute('aria-label') || e.textContent.trim()}; });
              return {t, vh: innerHeight, vw: innerWidth, docH: document.documentElement.scrollHeight, side: (() => { const s = document.querySelector('.homeside'); return [s.scrollHeight, s.clientHeight]; })()};
            }""")
            t = r['t']
            check(len(t) == 7, f'{w}x{h}: 7 tiles ({[x["name"] for x in t]})')
            check(all(abs(x['w'] - x['h']) < 1.5 for x in t), f'{w}x{h}: every tile is square')
            check(all(x['w'] >= 44 for x in t), f'{w}x{h}: tiles are at least 44px')
            ov = any(a is not b and not (a['r'] <= b['l'] + .5 or b['r'] <= a['l'] + .5 or a['b'] <= b['t'] + .5 or b['b'] <= a['t'] + .5) for a in t for b in t)
            check(not ov, f'{w}x{h}: no tiles overlap')
            if w >= 1000:
                check(max(x['b'] for x in t) <= r['vh'] - 4 and r['side'][0] <= r['side'][1] + 2, f'{w}x{h}: all tiles fit with no sidebar scroll')
            check(all(x['l'] >= 0 and x['r'] <= r['vw'] for x in t), f'{w}x{h}: tiles stay on screen')
            check(not errs, f'{w}x{h}: no page errors {errs[:2]}')
            ctx.close()
        ctx = br.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
        pg = ctx.new_page(); pg.goto(B + '#/songs'); pg.wait_for_timeout(2000)
        rows = pg.evaluate("document.querySelectorAll('.songrow').length")
        plays = pg.evaluate("document.querySelectorAll('.songplay').length")
        soon = pg.evaluate("document.querySelectorAll('.songrow-soon').length")
        mp3 = len([f for f in os.listdir(os.path.join(ROOT, 'audio', 'songs')) if f.endswith('.mp3')])
        check(rows == 66, f'66 song rows ({rows})')
        check(plays == mp3 and plays + soon == rows, f'{plays} play buttons match {mp3} MP3 files, {soon} say Coming soon')
        order = pg.evaluate("[...document.querySelectorAll('.songunit')].map(e => e.textContent.trim().split(' \\u00b7 ')[0])")
        check(order[0] == 'Foundations' and order[1:] == ['Unit %d' % n for n in range(1, 23)], 'Foundations first, then Units 1 to 22 in order')
        wide = pg.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        check(wide, 'Songs page has no sideways scroll at 390')
        ctx.close(); br.close()
finally:
    srv.terminate()
print('FAILED' if bad else 'ALL OK')
sys.exit(1 if bad else 0)
