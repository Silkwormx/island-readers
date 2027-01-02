"""Install fallback on phones and desktop, using the real app."""
import functools
import http.server
import json
import os
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SHOTS = os.environ.get('IR_INSTALL_SHOTS')
IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
CHROME_IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/136.0.7103.56 Mobile/15E148 Safari/604.1'
WEBVIEW_IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'
IPAD = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Mobile Safari/537.36'
WEBVIEW_ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/136.0.0.0 Mobile Safari/537.36'

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def check_panel(page):
    panel = page.locator('.ir-install-panel')
    panel.wait_for(state='visible')
    page.evaluate('() => document.fonts.ready')
    result = page.evaluate("""() => {
      const p = document.querySelector('.ir-install-panel');
      const r = p.getBoundingClientRect();
      const problems = [];
      if (r.left < 0 || r.top < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1)
        problems.push('panel outside viewport');
      if (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1)
        problems.push('panel content overflow');
      const children = [...p.children];
      children.forEach((el, i) => {
        const a = el.getBoundingClientRect();
        if (a.left < r.left || a.right > r.right || a.top < r.top || a.bottom > r.bottom || el.scrollWidth > el.clientWidth + 1)
          problems.push('cut off: ' + el.textContent);
        for (const next of children.slice(i + 1)) {
          const b = next.getBoundingClientRect();
          if (Math.min(a.right,b.right) - Math.max(a.left,b.left) > 1 && Math.min(a.bottom,b.bottom) - Math.max(a.top,b.top) > 1)
            problems.push('overlap: ' + el.textContent);
        }
      });
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (!top || !p.contains(top)) problems.push('panel covered');
      const style = getComputedStyle(p);
      if (!style.fontFamily.includes('Andika')) problems.push('font: ' + style.fontFamily);
      if (style.backgroundColor !== 'rgb(255, 248, 231)') problems.push('background: ' + style.backgroundColor);
      if (p.innerText.includes('\u2013') || p.innerText.includes('\u2014')) problems.push('dash');
      return {problems, text:p.innerText};
    }""")
    assert not result['problems'], result
    assert page.locator('.ir-install-panel').count() == 1
    return result['text']

def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}'
    cases = [
        ('iphone-390x844', IPHONE, 390, 844, ["Tap the Share button (the square with an arrow pointing up) in the bar at the bottom. If you don't see it, tap the bottom of the screen to show the bar. On newer iPhones, it may be inside the ••• button.", 'Scroll down and tap Add to Home Screen.', 'Tap Add.'], None),
        ('desktop-1366x768', None, 1366, 768, ['Chrome or Edge', 'install icon'], None),
        ('android-390x844', ANDROID, 390, 844, ['three-dot menu (⋮)', 'Add to Home screen or Install app'], None),
        ('chrome-ios', CHROME_IOS, 390, 844, ['Share icon in the address bar', 'Add to Home Screen'], None),
        ('inapp-ios', WEBVIEW_IOS, 390, 844, ['Open islandreadersapp.com in Safari first.'], None),
        ('inapp-android', WEBVIEW_ANDROID, 390, 844, ['Open islandreadersapp.com in Safari first.'], None),
        ('ipad', IPAD, 1024, 768, ['Share', 'Add to Home Screen'], None),
        ('standalone-ios', IPHONE, 390, 844, ['already installed'], 'ios'),
        ('standalone-android', ANDROID, 390, 844, ['already installed'], 'display'),
        ('smartboard-1920x1080', None, 1920, 1080, ['Chrome or Edge'], None),
    ]
    errors = []
    chrome = os.environ.get('CHROME_PATH') or '/usr/bin/google-chrome'
    try:
      with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=chrome if os.path.exists(chrome) else None, args=['--no-sandbox'])
        try:
          for name, ua, w, h, expected, standalone in cases:
            mobile = bool(ua and ('iPhone' in ua or 'Android' in ua))
            opts = dict(viewport={'width':w,'height':h}, service_workers='block', is_mobile=mobile, has_touch=mobile)
            if ua:
                opts['user_agent'] = ua
            ctx = browser.new_context(**opts)
            if standalone == 'ios':
                ctx.add_init_script("Object.defineProperty(navigator, 'standalone', {get: () => true});")
            elif standalone == 'display':
                ctx.add_init_script("""(() => {
                  const original = window.matchMedia.bind(window);
                  window.matchMedia = q => q === '(display-mode: standalone)'
                    ? {matches:true, media:q, addListener(){}, removeListener(){}, addEventListener(){}, removeEventListener(){}}
                    : original(q);
                })();""")
            page = ctx.new_page()
            page.on('pageerror', lambda e, name=name: errors.append(f'{name}: {e}'))
            page.on('console', lambda m, name=name: errors.append(f'{name}: {m.text} {m.location}') if m.type == 'error' else None)
            page.goto(base + '/#/home', wait_until='domcontentloaded')
            page.wait_for_selector('.homedrop-settings')

            home_text = None
            if page.locator('.ir-install-chip .ir-install-go').count():
                page.locator('.ir-install-chip .ir-install-go').click()
                home_text = check_panel(page)
                for text in expected:
                    assert text in home_text, (name, text, home_text)
                page.locator('.ir-install-close').click()
                assert page.locator('.ir-install-panel').count() == 0
            else:
                assert standalone or name.startswith('inapp'), (name, 'missing Home install button')

            page.locator('.homedrop-settings').click()
            trigger = page.locator('.homedrop-settings-panel .ir-install-settings')
            trigger.click()
            text = check_panel(page)
            for part in expected:
                assert part in text, (name, part, text)
            if home_text is not None:
                assert home_text == text, (name, home_text, text)
            icons = page.locator('.ir-install-steps svg')
            if name in ('iphone-390x844', 'chrome-ios', 'ipad'):
                assert icons.count() == 2, name
                details = icons.evaluate_all("""els => els.map(e => {
                  const r = e.getBoundingClientRect();
                  const li = e.closest('li');
                  const l = li.getBoundingClientRect();
                  return {hidden:e.getAttribute('aria-hidden'),
                    ratio:r.height/parseFloat(getComputedStyle(li).fontSize),
                    color:getComputedStyle(e).stroke, textColor:getComputedStyle(li).color,
                    inside:r.left >= l.left && r.right <= l.right && r.top >= l.top && r.bottom <= l.bottom,
                    preceding:e.previousSibling.textContent};
                })""")
                for d in details:
                    assert d['hidden'] == 'true' and d['inside'], (name, d)
                    assert 1 <= d['ratio'] <= 1.5, (name, d)
                    assert d['color'] == d['textColor'], (name, d)
                assert details[0]['preceding'] in ('button', 'icon'), (name, details)
                assert details[1]['preceding'] == 'Screen', (name, details)
                if name == 'chrome-ios':
                    assert page.locator('.ir-install-steps li').first.text_content() == 'Tap the Share icon in the address bar.'
            else:
                assert icons.count() == 0, name
            if SHOTS and name in ('iphone-390x844','desktop-1366x768','android-390x844','smartboard-1920x1080'):
                Path(SHOTS).mkdir(parents=True, exist_ok=True)
                page.wait_for_timeout(1000)
                page.screenshot(path=str(Path(SHOTS) / f'settings-install-{name}.png'), full_page=False)

            page.keyboard.press('Escape')
            assert page.locator('.ir-install-panel').count() == 0
            assert page.locator('.homedrop-settings-panel').is_visible(), 'Settings should remain open'
            assert trigger.evaluate('(el) => el === document.activeElement')

            if name == 'android-390x844':
                for entry in ('settings','home'):
                    page.evaluate("""() => {
                      window.promptCalls = 0;
                      const e = new Event('beforeinstallprompt', {cancelable:true});
                      e.prompt = () => { window.promptCalls++; };
                      e.userChoice = Promise.resolve({outcome:'dismissed'});
                      window.dispatchEvent(e);
                    }""")
                    if entry == 'settings':
                        trigger.click()
                    else:
                        # The existing native prompt replaces its button, which can close Settings.
                        if page.locator('.homedrop-settings-panel').is_visible():
                            page.locator('.homedrop-settings-panel .homedrop-x').click()
                        page.locator('.ir-install-chip .ir-install-go').click()
                    assert page.evaluate('window.promptCalls') == 1, entry
                    assert page.locator('.ir-install-panel').count() == 0
                # After the native prompt is consumed, the next click shows manual steps.
                page.locator('.ir-install-chip .ir-install-go').click()
                assert 'Add to Home screen or Install app' in check_panel(page)
                page.mouse.click(2, 2)
                assert page.locator('.ir-install-panel').count() == 0
            print('PASS', name, json.dumps(text, ensure_ascii=False))
            ctx.close()
        finally:
          browser.close()
    finally:
        server.shutdown()
    assert not errors, errors
    print('install fallback checks passed; no console errors')

if __name__ == '__main__':
    main()
