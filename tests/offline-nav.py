"""Offline check: after privacy.html is opened, '/' still returns the Home app shell."""
import subprocess
import sys
import time
from playwright.sync_api import sync_playwright

PORT = 8766
ROOT = __file__.rsplit('/tests/', 1)[0]
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
base = f'http://127.0.0.1:{PORT}'
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        context = browser.new_context()
        page = context.new_page()
        page.goto(base + '/', wait_until='domcontentloaded')
        page.evaluate('() => navigator.serviceWorker.ready')
        page.wait_for_timeout(2500)
        page.goto(base + '/privacy.html', wait_until='domcontentloaded')
        page.wait_for_timeout(800)
        if 'Privacy policy' not in page.inner_text('body'):
            raise SystemExit('privacy page did not load online')
        context.set_offline(True)
        page.goto(base + '/', wait_until='domcontentloaded')
        page.wait_for_timeout(1500)
        text = page.inner_text('body')
        html = page.content()
        if 'Privacy policy' in text and 'Learn to read with Zip and Frill' not in text:
            raise SystemExit('offline / showed privacy.html')
        if 'Learn to read with Zip and Frill' not in text and 'Island Readers' not in html:
            raise SystemExit('offline / did not return index.html: ' + text[:180])
        if '<title>Privacy policy' in html:
            raise SystemExit('offline / returned the privacy document')
        print('offline home is index')
        browser.close()
finally:
    srv.terminate()
    try:
        srv.wait(timeout=3)
    except Exception:
        srv.kill()
