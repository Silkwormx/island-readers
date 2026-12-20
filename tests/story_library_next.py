#!/usr/bin/env python3
"""Story Books Next Story and Back to Story Books.

Serves the repo, then checks:
  a) Home > Story Books > Story 1 (Sam and a map): the end card shows Next Story: Pam and a fan,
     clicking it opens page 1 of Story 2, and Story 2 ends with Next Story: Pat and a map.
  b) The last story in Story Books (The Basement Band) has no Next Story button.
  c) A story opened from a lesson trail keeps lesson flow (no end card, ends on the gem, Back to the trail).
  d) Back (top pill, bottom Back on page 1) from a Story Books story, including after
     Next Story, returns to Story Books, never the trail map.
  e) End card layout: exactly 2 buttons (Read Again, Next Story) of equal size side by side, Read Again has a
     replay (circular arrow) icon, no bottom Back to Story Books button, and the bottom-bar Next story pill is
     hidden. The last story shows only Read Again, centered.
  f) The story bottom bar Back and Next buttons are exactly the same size (width, height, padding, font size,
     border weight) on desktop and phone.
  g) With Auto on, a Story Books story turns its pages by itself and stops on the "The end." card instead of
     jumping into the next story.

Run: IR_BASE=http://127.0.0.1:8110 python3 tests/story_library_next.py
Set IR_SHOTS to a folder to save previews.
"""
import os, sys, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.environ.get('IR_BASE', '')
SHOTS = os.environ.get('IR_SHOTS', '')
CHROME = os.environ.get('IR_CHROME', '')
FAILS = []

def check(cond, msg):
    print(('PASS: ' if cond else 'FAIL: ') + msg, flush=True)
    if not cond:
        FAILS.append(msg)

STATE = r"""() => ({h: location.hash, t: (document.querySelector('h1,h2')||{}).innerText || '',
  top: [...document.querySelectorAll('.u11t-unit')].filter(e=>e.offsetParent).map(e=>e.innerText.trim()),
  count: (document.querySelector('.qcount')||{}).innerText || '',
  end: document.body.innerText.includes('The end.'),
  q: !!document.querySelector('.u11t-askcard'),
  prompt: (document.querySelector('.u11t-prompt')||{}).innerText || '',
  libend: [...document.querySelectorAll('.ir-libend button')].map(e=>e.innerText.replace(/\s*\u2192\s*/g, ' ').replace(/\s*\n\s*/g, ': ').trim()),
  trail: !!document.querySelector('.u11t-stop, .gt-stop'),
  lib: !!document.querySelector('.gt-library'),
  text: document.body.innerText})"""

def st(pg):
    return pg.evaluate(STATE)

def answer(pg):
    ws = pg.evaluate("[...document.querySelectorAll('.u11t-choice')].map(e=>e.dataset.w)")
    before = st(pg)
    for w in ws:
        try:
            pg.locator('.u11t-choice[data-w="%s"]' % w).first.click(timeout=3000)
        except Exception:
            return
        for _ in range(15):
            pg.wait_for_timeout(400)
            a = st(pg)
            if a['end'] or a['h'] != before['h'] or not a['q'] or a['count'] != before['count'] or a['prompt'] != before['prompt']:
                return
            if pg.locator('.u11t-choice.right').count():
                break

def to_end(pg, url, lesson=False):
    for _ in range(45):
        s = st(pg)
        if s['end']:
            return s
        if s['h'] != url:
            return s
        if lesson and 'You got a gem' in s['text']:
            return s
        if s['q']:
            answer(pg)
            continue
        nxt = pg.locator('.ir-forward').first
        if nxt.count() == 0:
            return s
        nxt.click()
        pg.wait_for_timeout(700)
    return st(pg)

def go(pg, h):
    pg.goto(BASE + '/#/home')
    pg.wait_for_timeout(400)
    pg.evaluate("h => { location.hash = h; }", h)
    pg.wait_for_timeout(1500)

def open_from_home(pg, unit, title):
    pg.goto(BASE + '/#/home')
    pg.wait_for_timeout(1500)
    pg.get_by_text('Story Books', exact=True).first.click()
    pg.wait_for_timeout(700)
    pg.locator('button.sbunit', has_text=unit).first.click()
    pg.wait_for_timeout(700)
    pg.locator('a.sbstory', has_text=title).first.click()
    pg.wait_for_timeout(1500)

def shot(pg, name):
    if SHOTS:
        os.makedirs(SHOTS, exist_ok=True)
        pg.wait_for_timeout(700)
        pg.screenshot(path=os.path.join(SHOTS, name))

LAYOUT = r"""() => {
  const bs = [...document.querySelectorAll('.ir-libend button')].filter(e=>e.offsetParent);
  const r = bs.map(e=>{const b=e.getBoundingClientRect(); return {cls:e.className, l:b.left, t:b.top, w:b.width, h:b.height, right:b.right};});
  const ag = document.querySelector('.ir-libagain');
  const fwd = document.querySelector('.u11t-nav .ir-forward');
  const nav = document.querySelector('.u11t-nav');
  return {n: bs.length, labels: bs.map(e=>e.innerText.replace(/\s+/g,' ').trim()), r,
    replay: !!(ag && ag.querySelector('.ir-libreplay svg path')),
    stories: [...document.querySelectorAll('.ir-libend .ir-libstories, .ir-libend button')].filter(e=>/Back to Story Books/i.test(e.innerText)).length,
    fwdVisible: !!(fwd && fwd.offsetParent && getComputedStyle(fwd).display !== 'none' && getComputedStyle(fwd).visibility !== 'hidden'),
    navTop: nav ? nav.getBoundingClientRect().top : null, w: innerWidth};
}"""

def check_layout(pg, where, last=False):
    pg.wait_for_timeout(700)
    L = pg.evaluate(LAYOUT)
    check(L['stories'] == 0, where + ': no bottom Back to Story Books button on the end card (got %s)' % L['labels'])
    check(L['replay'], where + ': Read Again has the circular replay arrow icon')
    check(not L['fwdVisible'], where + ': greyed-out bottom-bar Next story pill is hidden on the end card')
    r = L['r']
    if last:
        check(L['n'] == 1 and L['labels'] == ['Read Again'], where + ': last story end card shows only Read Again (got %s)' % L['labels'])
        if r:
            mid = (r[0]['l'] + r[0]['right']) / 2
            check(abs(mid - L['w'] / 2) < 6, where + ': Read Again is centered (mid %.1f, screen %.1f)' % (mid, L['w'] / 2))
    else:
        check(L['n'] == 2 and L['labels'][0] == 'Read Again' and L['labels'][1].startswith('Next Story'), where + ': end card has exactly Read Again and Next Story (got %s)' % L['labels'])
        if len(r) == 2:
            a, b = r
            check(abs(a['w'] - b['w']) < 1.5 and abs(a['h'] - b['h']) < 1.5, where + ': Read Again and Next Story are equal size (%.1fx%.1f vs %.1fx%.1f)' % (a['w'], a['h'], b['w'], b['h']))
            check(b['l'] >= a['right'] and abs(a['t'] - b['t']) < 1.5, where + ': the two buttons sit side by side (%s)' % r)
    if r and L['navTop'] is not None:
        check(max(x['t'] + x['h'] for x in r) <= L['navTop'] and min(x['l'] for x in r) >= 0 and max(x['right'] for x in r) <= L['w'], where + ': end card buttons fit above the bottom bar (%s)' % L)

NAV = r"""() => { const g = sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); const c = getComputedStyle(e);
  return {w: r.width, h: r.height, pad: c.paddingTop + ' ' + c.paddingRight + ' ' + c.paddingBottom + ' ' + c.paddingLeft, font: c.fontSize, border: c.borderTopWidth + ' ' + c.borderRightWidth, bg: c.backgroundColor, bc: c.borderTopColor, color: c.color, text: e.innerText.trim(), shown: !!e.offsetParent}; };
  return {back: g('.u11t-nav .ir-back'), next: g('.u11t-nav .ir-forward')}; }"""

def check_nav_same(pg, where):
    pg.wait_for_timeout(500)
    n = pg.evaluate(NAV)
    b, f = n['back'], n['next']
    ok = bool(b and f and b['shown'] and f['shown'] and abs(b['w'] - f['w']) < 1 and abs(b['h'] - f['h']) < 1
              and b['pad'] == f['pad'] and b['font'] == f['font'] and b['border'] == f['border'])
    check(ok, where + ': bottom bar Back and Next are the same size (%s vs %s)' % (b, f))
    orange = bool(b and f and b['bg'] == 'rgb(242, 140, 0)' and f['bg'] == 'rgb(242, 140, 0)'
                  and b['bc'] == 'rgb(201, 90, 16)' and f['bc'] == 'rgb(201, 90, 16)'
                  and b['color'] == 'rgb(255, 255, 255)' and f['color'] == 'rgb(255, 255, 255)')
    check(orange, where + ': bottom bar Back and Next use the big orange pill style (%s vs %s)' % (b, f))

def auto_to_end(pg, url, where):
    """Turn Auto on, open the story, and let it turn pages by itself (questions are answered when they appear)."""
    pg.goto(BASE + '/#/home')
    pg.wait_for_timeout(500)
    pg.evaluate("() => IR.storyAutoSet(true)")
    pg.evaluate("h => { location.hash = h; }", url)
    pg.wait_for_timeout(1500)
    seen = set()
    for _ in range(80):
        s = st(pg)
        seen.add(s['count'])
        if s['end'] or s['h'] != url:
            break
        if s['q']:
            answer(pg)
            continue
        pg.wait_for_timeout(1000)
    pg.wait_for_timeout(8000)
    s = st(pg)
    check(len([c for c in seen if c]) >= 3, where + ': Auto turned the pages by itself (saw %s)' % sorted(seen))
    check(s['h'] == url and s['end'] and pg.locator('.ir-libend').count() == 1,
          where + ': Auto stops on the "The end." card and does not jump to the next story (got %s, end=%s)' % (s['h'], s['end']))
    pg.evaluate("() => IR.storyAutoSet(false)")
    return s

def run(browser):
    # a) Story 1 from Home > Story Books, Next Story to Story 2, then Story 3
    pg = browser.new_page(viewport={'width': 1280, 'height': 800})
    errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    open_from_home(pg, 'Unit 1', 'Sam and a map')
    s = st(pg)
    check(s['h'] == '#/library/map-pan' and s['count'].startswith('1 of'), 'Story 1 opens from Home > Story Books on page 1')
    check(s['top'] == ['Back to Story Books'], 'Story Books story top pill says Back to Story Books (got %s)' % s['top'])
    url = s['h']
    s = to_end(pg, url)
    check(s['end'] and any(x.startswith('Next Story') and 'Pam and a fan' in x for x in s['libend']), 'Story 1 end card shows Next Story: Pam and a fan (got %s)' % s['libend'])
    check('Read Again' in s['libend'], 'End card keeps Read Again')
    check_layout(pg, 'Desktop')
    shot(pg, 'end-story-desktop.png')
    pg.locator('.ir-libnext').click()
    pg.wait_for_timeout(1500)
    s = st(pg)
    check(s['h'] == '#/library/fat-fan' and s['t'] == 'Pam and a fan' and s['count'].startswith('1 of'), 'Next Story opens Story 2 (Pam and a fan) on page 1 (got %s %s)' % (s['h'], s['count']))
    shot(pg, 'next-story-loaded-desktop.png')
    check_nav_same(pg, 'Desktop Story 2 page 1')
    # d) Back after Next Story returns to Story Books
    pg.locator('.u11t-unit').click()
    pg.wait_for_timeout(1200)
    s = st(pg)
    check(s['h'] == '#/library/u1' and s['lib'] and not s['trail'], 'Top Back after Next Story returns to Story Books (got %s)' % s['h'])
    pg.locator('.ir-libnext')  # no-op
    # bottom Back on page 1 after Next Story
    open_from_home(pg, 'Unit 1', 'Sam and a map')
    to_end(pg, '#/library/map-pan')
    pg.locator('.ir-libnext').click()
    pg.wait_for_timeout(1500)
    pg.locator('.ir-back').click()
    pg.wait_for_timeout(1200)
    s = st(pg)
    check(s['h'] == '#/library/u1' and s['lib'] and not s['trail'], 'Bottom Back on page 1 after Next Story returns to Story Books (got %s)' % s['h'])
    # chain Story 2 -> Story 3
    go(pg, '#/library/fat-fan')
    s = to_end(pg, '#/library/fat-fan')
    check(s['end'] and any(x.startswith('Next Story') and 'Pat and a map' in x for x in s['libend']), 'Story 2 end card shows Next Story: Pat and a map (got %s)' % s['libend'])
    pg.locator('.ir-libnext').click()
    pg.wait_for_timeout(1500)
    s = st(pg)
    check(s['h'] == '#/library/tap-map' and s['count'].startswith('1 of'), 'Next Story from Story 2 opens Story 3 on page 1 (got %s)' % s['h'])
    # Read Again resets to page 1 with the same count
    go(pg, '#/library/map-pan')
    first = st(pg)['count']
    to_end(pg, '#/library/map-pan')
    pg.locator('.ir-libagain').click()
    pg.wait_for_timeout(1000)
    s = st(pg)
    check(s['count'] == first and not s['end'], 'Read Again starts the story over on page 1 (%s vs %s)' % (s['count'], first))
    to_end(pg, '#/library/map-pan')
    pg.locator('.u11t-unit').click()
    pg.wait_for_timeout(1000)
    s = st(pg)
    check(s['h'] == '#/library/u1' and s['lib'] and not s['trail'], 'Top-left Back to Story Books from the end card returns to Story Books (got %s)' % s['h'])
    # top Back from the first story opened from Home
    open_from_home(pg, 'Unit 2', 'The Flag on the Cliff')
    pg.locator('.u11t-unit').click()
    pg.wait_for_timeout(1200)
    s = st(pg)
    check(s['h'] == '#/library/u2' and s['lib'] and not s['trail'], 'Top Back from a Unit 2 Story Books story returns to Story Books (got %s)' % s['h'])
    # unit boundary: last Unit 1 story -> first Unit 2 story; Foundations -> Unit 1
    go(pg, '#/u1/u14/story')
    s = to_end(pg, '#/u1/u14/story')
    check(s['end'] and any('The Flag on the Cliff' in x for x in s['libend']), 'Last Unit 1 story offers Next Story: The Flag on the Cliff (got %s)' % s['libend'])
    go(pg, '#/u0/u01/story')
    s = st(pg)
    pg.locator('.ir-back').click()
    pg.wait_for_timeout(1200)
    s = st(pg)
    check(s['h'] == '#/library/u0' and s['lib'], 'Foundations Story Books story: bottom Back returns to Foundations Story Books (got %s)' % s['h'])
    check(not errors, 'No page errors (%s)' % errors)
    pg.close()

    # phone preview of the end card
    pg = browser.new_page(viewport={'width': 390, 'height': 844})
    go(pg, '#/library/map-pan')
    to_end(pg, '#/library/map-pan')
    pg.wait_for_timeout(700)
    box = pg.evaluate("""() => { const b=[...document.querySelectorAll('.ir-libend button')].map(e=>e.getBoundingClientRect()); const nav=document.querySelector('.u11t-nav').getBoundingClientRect(); return {bottom: Math.max(...b.map(r=>r.bottom)), navTop: nav.top, left: Math.min(...b.map(r=>r.left)), right: Math.max(...b.map(r=>r.right)), w: innerWidth}; }""")
    check(box['bottom'] <= box['navTop'] and box['left'] >= 0 and box['right'] <= box['w'], 'Phone end card buttons fit above the bottom bar without overlap (%s)' % box)
    check_layout(pg, 'Phone')
    shot(pg, 'end-story-phone.png')
    pg.locator('.ir-libnext').click()
    pg.wait_for_timeout(1500)
    s = st(pg)
    check(s['h'] == '#/library/fat-fan' and s['count'].startswith('1 of'), 'Phone: Next Story opens Story 2 on page 1 (got %s)' % s['h'])
    check_nav_same(pg, 'Phone Story 2 page 1')
    shot(pg, 'next-story-loaded-phone.png')
    pg.close()

    # g) Auto on: Story Books story stops on The end. card
    pg = browser.new_page(viewport={'width': 1280, 'height': 800})
    auto_to_end(pg, '#/library/map-pan', 'Desktop Auto')
    pg.close()
    pg = browser.new_page(viewport={'width': 390, 'height': 844})
    auto_to_end(pg, '#/u1/u11/story', 'Phone Auto (Lesson 1.1 book)')
    pg.close()

    # b) last story in Story Books
    pg = browser.new_page(viewport={'width': 1280, 'height': 800})
    go(pg, '#/u22/u223/story')
    s = to_end(pg, '#/u22/u223/story')
    check(s['end'] and not any(x.startswith('Next Story') for x in s['libend']), 'Last Story Books story has no Next Story button (got %s)' % s['libend'])
    check('Read Again' in s['libend'], 'Last story still offers Read Again')
    check(pg.locator('.ir-forward:visible').count() == 0, 'Last story hides the bottom Next story button')
    check_layout(pg, 'Last story desktop', last=True)
    shot(pg, 'last-story-end-desktop.png')
    pg.set_viewport_size({'width': 390, 'height': 844})
    pg.wait_for_timeout(900)
    check_layout(pg, 'Last story phone', last=True)
    shot(pg, 'last-story-end-phone.png')
    pg.close()

    # c) lesson trail story keeps lesson flow
    pg = browser.new_page(viewport={'width': 1280, 'height': 800})
    go(pg, '#/u2/u21/trail/7')
    s = st(pg)
    check(s['top'] == ['Back to Unit 2'], 'Lesson story top pill still says Back to Unit 2 (got %s)' % s['top'])
    pg.locator('.u11t-unit').click()
    pg.wait_for_timeout(1200)
    s = st(pg)
    check(s['h'] == '#/u2/u21' and s['trail'], 'Lesson story top Back still returns to the lesson trail map (got %s)' % s['h'])
    go(pg, '#/u2/u21/trail/7')
    s = to_end(pg, '#/u2/u21/trail/7', lesson=True)
    check(not s['libend'] and pg.locator('.ir-libend').count() == 0, 'Lesson story shows no Story Books end card')
    check('You got a gem' in s['text'] or s['h'] != '#/u2/u21/trail/7', 'Lesson story ends with the gem / next stop as before')
    pg.close()

def main():
    global BASE
    server = None
    if not BASE:
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
        socketserver.TCPServer.allow_reuse_address = True
        server = socketserver.TCPServer(('127.0.0.1', 0), handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = 'http://127.0.0.1:%d' % server.server_address[1]
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME) if CHROME else p.chromium.launch()
        try:
            run(browser)
        finally:
            browser.close()
    if server:
        server.shutdown()
    print('\n%d failure(s)' % len(FAILS))
    sys.exit(1 if FAILS else 0)

if __name__ == '__main__':
    main()
