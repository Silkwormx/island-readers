#!/usr/bin/env python3
"""Assert no button or image is covered by the Repeat/Next footer at four sizes."""
import asyncio, json, sys
from pathlib import Path
from playwright.async_api import async_playwright

BASE = 'http://127.0.0.1:8877/index.html'
OUT = Path('/workspace/ir-27-notes/song12/footer-overlap.json')
SIZES = [(360, 640), (390, 844), (1024, 640), (1280, 800)]

U123 = [
    ('u1', 'u11'), ('u1', 'u12'), ('u1', 'u13'), ('u1', 'u14'),
    ('u2', 'u21'), ('u2', 'u22'), ('u2', 'u23'), ('u2', 'u24'),
    ('u3', 'u31'), ('u3', 'u32'),
]
ROUTES = ['#/u1', '#/u2', '#/u3', '#/u5', '#/u6', '#/island3', '#/nk', '#/practice']
for u, k in U123:
    ROUTES.append(f'#/{u}/{k}')
    ROUTES.append(f'#/{u}/{k}/practice')
    for i in range(9):
        ROUTES.append(f'#/{u}/{k}/trail/{i}')
    ROUTES.append(f'#/{u}/{k}/trail/end')
# A sample of later-unit lesson pages
ROUTES += [
    '#/u5/u51', '#/u6/u61', '#/u7/u71', '#/u8/u81', '#/u9/u91',
    '#/u10/u101', '#/island3', '#/nk',
]

CHECK = r'''() => {
  const footer = document.querySelector('.u11t-nav, .lesson-nav.ir-controls, .lesson-nav.teacher-controls, .lesson-nav');
  if (!footer || !footer.getClientRects().length) {
    return { footer: null, hits: [] };
  }
  const fr = footer.getBoundingClientRect();
  const top = fr.top + 0.5;
  const sel = 'button, a, input, img, [role="button"], .u11t-choice, .u11t-slot, .u11t-pic, .u11t-cover, .u11t-mouth';
  const hits = [];
  document.querySelectorAll(sel).forEach((el) => {
    if (footer === el || footer.contains(el)) return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    if (r.bottom <= top + 0.5) return;
    // overlapping or crossing the footer
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) return;
    hits.push({
      tag: el.tagName.toLowerCase(),
      cls: (el.className && String(el.className).slice ? String(el.className).slice(0, 80) : ''),
      alt: (el.getAttribute('alt') || el.getAttribute('aria-label') || (el.textContent||'')).trim().slice(0, 40),
      top: Math.round(r.top), bottom: Math.round(r.bottom),
      foot: Math.round(top),
      cut: Math.round(r.bottom - top)
    });
  });
  return {
    footer: { top: Math.round(fr.top), h: Math.round(fr.height), label: footer.className },
    hash: location.hash,
    view: (document.querySelector('.screen') || {}).getAttribute && document.querySelector('.screen').getAttribute('data-view'),
    hits
  };
}'''

async def open_hash(page, hash_):
    await page.evaluate("""(h) => {
      window.IR = window.IR || {};
      window.IR.DEMO_UNLOCK_ALL = true;
      window.IR.teacherControls = true;
      document.documentElement.classList.add('teacher-controls');
      location.hash = h;
    }""", hash_)
    await page.wait_for_timeout(450)
    try:
        await page.wait_for_selector('.screen', timeout=6000)
    except Exception:
        pass
    await page.wait_for_timeout(200)

async def main():
    failures = []
    results = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path='/usr/bin/google-chrome', headless=True,
            args=['--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage'])
        for w, h in SIZES:
            ctx = await browser.new_context(
                viewport={'width': w, 'height': h},
                device_scale_factor=1,
                service_workers='block')
            page = await ctx.new_page()
            await page.add_init_script("try{localStorage.clear();sessionStorage.clear()}catch(e){}")
            await page.goto(BASE, wait_until='domcontentloaded', timeout=30000)
            await page.evaluate("""() => {
              window.IR = window.IR || {};
              window.IR.DEMO_UNLOCK_ALL = true;
              document.documentElement.classList.add('teacher-controls');
            }""")
            for route in ROUTES:
                try:
                    await open_hash(page, route)
                    info = await page.evaluate(CHECK)
                except Exception as e:
                    failures.append({'size': f'{w}x{h}', 'hash': route, 'error': str(e)})
                    continue
                rec = {'size': f'{w}x{h}', 'hash': route, 'view': info.get('view'),
                       'footer': info.get('footer'), 'hits': info.get('hits') or []}
                results.append(rec)
                if rec['hits']:
                    failures.append(rec)
            await ctx.close()
        await browser.close()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({'fail': len(failures), 'pages': len(results), 'failures': failures}, indent=2))
    print(f'checked {len(results)} pages, {len(failures)} with overlap or error')
    for f in failures[:40]:
        if 'error' in f:
            print('ERR', f['size'], f['hash'], f['error'][:120])
        else:
            print('HIT', f['size'], f['hash'], f.get('view'), 'footer', f.get('footer'), 'n=', len(f['hits']))
            for h in f['hits'][:6]:
                print('   ', h)
    if len(failures) > 40:
        print(f'... {len(failures)-40} more')
    return 0 if not failures else 1

if __name__ == '__main__':
    sys.exit(asyncio.run(main()))
