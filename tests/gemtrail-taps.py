#!/usr/bin/env python3
"""Real taps and clicks on Unit 1, 2, and 3 gem-trail games, phone (touch) and desktop."""
import json, os, sys, time
from playwright.sync_api import sync_playwright

BASE = os.environ.get('IR_BASE', 'http://127.0.0.1:8826/index.html')
OUT = os.environ.get('IR_TAP_OUT', '')
FAILS = []
LOG = []

def log(msg):
    print(msg, flush=True)
    LOG.append(msg)

def fail(msg):
    log('FAIL: ' + msg)
    FAILS.append(msg)

FIND_CORRECT = r"""
(opts) => {
  const game = typeof opts === 'string' ? opts : opts.game;
  const key = (typeof opts === 'string' ? 'u21' : (opts.key || 'u21'));
  const slotAnswers = [...document.querySelectorAll('.ss-sortslot:not(.is-filled)')].filter(el => el.getClientRects().length);
  const answers = (slotAnswers.length ? slotAnswers : [...document.querySelectorAll('.u11t-choice, .gt-bin, .gt-tile, .u11t-yes, .u11t-no')]).filter(el => el.getClientRects().length);
  answers.forEach((el) => { if (!el.dataset.w && el.dataset.bin) el.dataset.w = el.dataset.bin; });
  const L = (window.IR_DATA_U123 && IR_DATA_U123.lessons || []).find(l => l.key === key);
  let want = null;
  if (game === 'pics') {
    const p = document.querySelector('.u11t-pic, .u11t-bigpic');
    want = p && (p.getAttribute('alt') || p.alt);
  } else if (game === 'sort') {
    const wordEl = document.querySelector('.ss-sortword, .gt-sortword, .u11t-sortword');
    const word = (wordEl && (wordEl.dataset.word || wordEl.textContent)) || '';
    const item = (L && L.sort || []).find(s => s.word === word);
    want = item && item.bin;
  } else if (game === 'fill') {
    const words = answers.map(b => b.dataset.w);
    for (const s of (L && L.sentences || [])) {
      const hit = words.find(w => String(s.text).toLowerCase().indexOf(String(w).toLowerCase()) >= 0);
      if (hit) { want = hit; break; }
    }
  } else if (game === 'yesno') {
    const word = String((document.querySelector('.gt-sortword, .u11t-sortword') || {}).textContent || '').toLowerCase();
    const yes = (L && L.fishYes || []).map(w => String(w).toLowerCase());
    want = yes.indexOf(word) >= 0 ? 'yes' : 'no';
  } else if (game === 'hear') {
    const shown = answers.map(b => b.dataset.w);
    const item = (L && L.hear || []).find(x => shown.indexOf(x.word) >= 0 && shown.length === (x.choices||[]).length);
    // hear items may be shuffled; match by exact choices set
    const setEq = (a,b) => a && b && a.length === b.length && a.every(w => b.indexOf(w) >= 0);
    const hit = (L && L.hear || []).find(x => setEq(shown, x.choices));
    want = (hit || item || {}).word;
  } else if (game === 'chain') {
    const marked = answers.find(b => b.getAttribute('data-ok') === '1');
    const from = String((document.querySelector('.gt-changefrom, .gt-chainwas') || {}).textContent || '').replace(/[^A-Za-z]/g, '').toLowerCase();
    const prompt = (document.querySelector('.u11t-prompt') || {}).textContent || '';
    const chains = [].concat((L && L.chains) || [], (L && L.changes) || []);
    let hit = null;
    for (let i = 0; i < chains.length; i++) {
      const c = chains[i];
      const a = String((c && (c.from || c[0])) || '').toLowerCase();
      const b = String((c && (c.to || c.answer || c[1])) || '').toLowerCase();
      if (a && a === from) { hit = b; break; }
    }
    const m = /(?:Make|to)\s+([A-Za-z]+)\s*\.?\s*$/i.exec(prompt);
    want = (marked && marked.dataset.w) || hit || (m ? m[1].toLowerCase() : null);
  } else if (game === 'build') {
    const shown = answers.map(b => b.dataset.w);
    const setEq = (a, pair) => a.length === 2 && pair && a.indexOf(pair[0]) >= 0 && a.indexOf(pair[1]) >= 0;
    const item = (L && L.build || []).find(b => setEq(shown, [b.a, b.altA]) || setEq(shown, [b.b, b.altB]));
    const onStart = item && setEq(shown, [item.a, item.altA]);
    want = item ? (onStart ? item.a : item.b) : shown[0];
  } else if (game === 'story') {
    const prompt = ((document.querySelector('.u11t-ask .u11t-prompt') || document.querySelector('.u11t-prompt') || {}).textContent || '').trim();
    const ask = {
      'What is up on the cliff?': 'flag',
      'What does Zip slip on?': 'slug',
      'What did Dad sit on?': 'cot',
      'What did the cat tip?': 'pot',
      'What did Zip and Frill get on?': 'ship',
      'What flips up?': 'fish'
    };
    want = ask[prompt] || (answers[0] && answers[0].dataset.w);
  }
  const btn = answers.find(b => String(b.dataset.w).toLowerCase() === String(want || '').toLowerCase()) || null;
  const boxes = answers.map(el => {
    const r = el.getBoundingClientRect();
    return {w: el.dataset.w, text: (el.innerText||'').trim(), x: r.x, y: r.y, width: r.width, height: r.height};
  });
  return {want, boxes, found: !!(btn), idx: btn ? answers.indexOf(btn) : -1};
}
"""

HIT_JS = r"""
({x, y}) => {
  const el = document.elementFromPoint(x, y);
  if (!el) return {ok:false, class:null};
  const btn = el.closest && el.closest('.ss-sortslot, .u11t-choice, .gt-bin, .gt-tile, .u11t-yes, .u11t-no, .gt-chip, .gt-bell, .ir-forward, .u11t-stop, .u11t-end');
  return {
    ok: !!btn,
    tag: el.tagName,
    class: (el.className && String(el.className).slice(0,80)) || '',
    btnClass: btn ? String(btn.className).slice(0,80) : null,
    btnW: btn && btn.dataset && (btn.dataset.w || btn.dataset.bin)
  };
}
"""

STATE_JS = r"""
() => ({
  hash: location.hash,
  view: document.querySelector('.gtrail') && document.querySelector('.gtrail').getAttribute('data-view'),
  count: (document.querySelector('.qcount') || {}).textContent || '',
  status: (document.querySelector('.u11t-status') || {}).textContent || '',
  right: !!document.querySelector('.u11t-choice.right, .gt-bin.right, .gt-tile.right, .u11t-yes.right, .u11t-no.right, .is-in, .u11t-slots.done, .gt-bell.rung, .ss-sortslot.is-filled, .ss-done'),
  nudge: !!document.querySelector('.nudge, .u11t-hint'),
  buddy: !!document.querySelector('.gt-buddy'),
  nextReady: !!(document.querySelector('.ir-forward.u11t-ready')),
  leave: !!document.querySelector('.u11t-leave')
})
"""

def state(pg):
    return pg.evaluate(STATE_JS)

def tap_xy(pg, touch, x, y):
    if touch:
        pg.touchscreen.tap(x, y)
    else:
        pg.mouse.click(x, y)

def box_center(b):
    return b['x'] + b['width']/2, b['y'] + b['height']/2

def wait_advance(pg, before, timeout=4500):
    t0 = time.time()
    while (time.time() - t0) * 1000 < timeout:
        st = state(pg)
        if st['count'] != before['count'] or st['hash'] != before['hash'] or st['view'] != before['view']:
            return st, 'auto'
        pg.wait_for_timeout(120)
    st = state(pg)
    if st['nextReady']:
        nav = pg.evaluate("""() => {
          const n = document.querySelector('.ir-forward');
          if (!n) return null;
          const r = n.getBoundingClientRect();
          const el = document.elementFromPoint(r.x+r.width/2, r.y+r.height/2);
          return {x:r.x+r.width/2, y:r.y+r.height/2, hit: el && (el===n || n.contains(el))};
        }""")
        if nav and nav['hit']:
            # click next
            if pg.context._options_touch if False else True:
                pass
        return st, 'ready'
    return st, 'stuck'

def run_viewport(p, label, w, h, touch):
    log(f'\n======== {label} {w}x{h} touch={touch} ========')
    browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    kw = dict(viewport={'width': w, 'height': h}, service_workers='block', reduced_motion='reduce')
    if touch:
        kw.update(has_touch=True, is_mobile=True)
    ctx = browser.new_context(**kw)
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE, wait_until='networkidle', timeout=60000)
    pg.evaluate("() => { if (window.IR) { window.IR.DEMO_UNLOCK_ALL = true; if (IR.readAloud) IR.readAloud.setEnabled(false); } }")

    def go(hash_, ms=2200):
        pg.evaluate("h => { location.hash = h }", hash_)
        pg.wait_for_timeout(ms)

    def shot(name):
        if not OUT:
            return
        os.makedirs(OUT, exist_ok=True)
        path = f'{OUT}/{label}-{name}.png'
        pg.screenshot(path=path)
        log('shot ' + path)

    def tap_correct(game, key="u21", allow_wrong_first=False):
        info = pg.evaluate(FIND_CORRECT, {'game': game, 'key': key})
        if not info['found']:
            fail(f'{label} {game}: could not find correct answer want={info.get("want")} boxes={info.get("boxes")}')
            return False
        btn = info['boxes'][info['idx']]
        cx, cy = box_center(btn)
        hit = pg.evaluate(HIT_JS, {'x': cx, 'y': cy})
        if not hit['ok'] or (hit.get('btnW') and info['want'] and str(hit['btnW']).lower() != str(info['want']).lower()):
            fail(f'{label} {game}: elementFromPoint at ({cx:.0f},{cy:.0f}) hit {hit} want {info["want"]}')
            return False
        before = state(pg)
        tap_xy(pg, touch, cx, cy)
        pg.wait_for_timeout(500)
        after = state(pg)
        registered = after['right'] or after['buddy'] or (after['status'].strip() and after['status'] != before['status']) or after['nudge'] or after['count'] != before['count']
        if not registered:
            fail(f'{label} {game}: tap did not register. before={before} after={after}')
            shot(game + '-noreg')
            return False
        if game == 'build' and 'done' not in (pg.evaluate("() => (document.querySelector('.u11t-slots')||{}).className || ''")):
            # first part only; tap second correct
            info2 = pg.evaluate(FIND_CORRECT, {'game': game, 'key': key})
            if info2['found']:
                b2 = info2['boxes'][info2['idx']]
                x2, y2 = box_center(b2)
                tap_xy(pg, touch, x2, y2)
                pg.wait_for_timeout(500)
                after = state(pg)
        if after['right'] or after['buddy']:
            shot(key + '-' + game + '-lit')
        # Story questions wait until the answer sentence finishes (capped at 20s) before the next slide.
        later, how = wait_advance(pg, before, 23000 if game == 'story' else 9000)
        if how == 'auto':
            log(f'  {game}: registered and auto-advanced ({before["count"]} -> {later["count"]})')
            return True
        fail(f'{label} {game}: correct answer did not auto-advance. after={after} later={later} how={how}')
        shot(game + '-stuck')
        return False

    def play_spell_stop(game, key):
        view = pg.evaluate("() => (document.querySelector('.gtrail')||{}).getAttribute('data-view')")
        prompt = pg.evaluate("() => ((document.querySelector('.u11t-prompt')||{}).textContent||'').trim()")
        if not prompt:
            fail(f'{label} {key} {game}: spelling game has no on-screen direction')
        before = state(pg)
        if view == 'spellup':
            pg.wait_for_selector('.sg-tile', timeout=8000)
            for _ in range(8):
                tiles = pg.evaluate("""() => [...document.querySelectorAll('.sg-tile')].map(b => {
                  const r = b.getBoundingClientRect();
                  return {w:b.dataset.w, x:r.x+r.width/2, y:r.y+r.height/2};
                })""")
                if not tiles:
                    break
                filled = pg.evaluate("() => document.querySelectorAll('.sg-pool.is-full').length")
                moved = False
                for t in tiles:
                    tap_xy(pg, touch, t['x'], t['y'])
                    pg.wait_for_timeout(400)
                    now_filled = pg.evaluate("() => document.querySelectorAll('.sg-pool.is-full').length")
                    now_tiles = pg.evaluate("() => document.querySelectorAll('.sg-tile').length")
                    if now_filled > filled or now_tiles == 0:
                        moved = True
                        break
                if not moved:
                    pg.wait_for_timeout(500)
                    tiles = pg.evaluate("""() => [...document.querySelectorAll('.sg-tile')].map(b => {
                      const r = b.getBoundingClientRect();
                      return {w:b.dataset.w, x:r.x+r.width/2, y:r.y+r.height/2};
                    })""")
                    for t in tiles:
                        tap_xy(pg, touch, t['x'], t['y'])
                        pg.wait_for_timeout(400)
                        now_filled = pg.evaluate("() => document.querySelectorAll('.sg-pool.is-full').length")
                        now_tiles = pg.evaluate("() => document.querySelectorAll('.sg-tile').length")
                        if now_filled > filled or now_tiles == 0:
                            moved = True
                            break
                if not moved:
                    fail(f'{label} {key} {game}: spell-up tile tap did not fill a pool')
                    return False
            later, how = wait_advance(pg, before, 9000)
            if how == 'auto' or later['view'] == 'reefpath':
                log(f'  {game}: spell-up registered and auto-advanced ({before["count"]} -> {later["count"] or later["view"]})')
                return True
            fail(f'{label} {game}: spell-up did not auto-advance. later={later} how={how}')
            return False
        if view == 'lanterns':
            info = pg.evaluate("""() => {
              const blank = document.querySelector('.sg-lantern.is-next .sg-lword');
              const tiles = [...document.querySelectorAll('.sg-tile')].map(b => {
                const r = b.getBoundingClientRect();
                return {w:b.dataset.w, x:r.x+r.width/2, y:r.y+r.height/2};
              });
              return {blank: blank ? blank.textContent : '', tiles};
            }""")
            # The next lantern shows the target with one blank. Tap each tile until the lantern lights.
            lit0 = pg.evaluate("() => document.querySelectorAll('.sg-lantern.is-lit').length")
            hit_ok = False
            for t in info['tiles']:
                tap_xy(pg, touch, t['x'], t['y'])
                pg.wait_for_timeout(250)
                lit = pg.evaluate("() => document.querySelectorAll('.sg-lantern.is-lit').length")
                if lit > lit0:
                    hit_ok = True
                    break
            if not hit_ok:
                fail(f'{label} {key} chain: lantern tap did not light the next word {info}')
                return False
            later, how = wait_advance(pg, before, 9000)
            if how == 'auto':
                log(f'  chain: registered and auto-advanced ({before["count"]} -> {later["count"]})')
                return True
            fail(f'{label} chain: correct answer did not auto-advance. later={later} how={how}')
            return False
        return tap_correct(game, key)

    def play_lesson(key):
        unit = key[1]
        baseh = '#/u{0}/{1}'.format(unit, key)
        log('  -- lesson {0} --'.format(key))
        # Wrong then right on picture match: second tap must work
        pics_at = 3 if key == 'u12' else 2
        sort_at = 4 if key == 'u12' else 3
        fill_at = 7 if key == 'u12' else 6
        hear_at = 2 if key == 'u12' else 1
        build_at = 5 if key == 'u12' else 4
        chain_at = 6 if key == 'u12' else 5
        story_at = 8 if key == 'u12' else 7
        ask_at = 8
        go(baseh + '/trail/' + str(pics_at))  # picture match
        info = pg.evaluate(FIND_CORRECT, {'game': 'pics', 'key': key})
        if info['found'] and len(info['boxes']) > 1:
            wrong = next(b for i,b in enumerate(info['boxes']) if i != info['idx'])
            cx, cy = box_center(wrong)
            hit = pg.evaluate(HIT_JS, {'x': cx, 'y': cy})
            if not hit['ok']:
                fail(f'{label} {key} pics wrong: overlay at wrong choice {hit}')
            else:
                tap_xy(pg, touch, cx, cy)
                pg.wait_for_timeout(400)
                st = state(pg)
                if not (st['nudge'] or st['status'].strip() or st['right']):
                    fail(f'{label} {key} pics: wrong tap did not show feedback {st}')
                pg.wait_for_timeout(1600)
                later = state(pg)
                if later['count'] != st['count'] or later['hash'] != st['hash']:
                    fail(f'{label} {key} pics: wrong answer auto-advanced {st} -> {later}')
                ok = tap_correct('pics', key)
                shot(key + '-pics-yes')
                if ok:
                    log(f'  {key} pics: wrong-then-right worked')
        else:
            tap_correct('pics', key)
            shot(key + '-pics-yes')

        go(baseh + '/trail/' + str(sort_at))
        tap_correct('sort', key)
        shot(key + '-sort-yes')

        go(baseh + '/trail/' + str(fill_at))
        tap_correct('fill', key)
        shot(key + '-fill-yes')

        go(baseh + '/trail/' + str(hear_at))
        # Units 2 and 3 open this stop on the song. Next reaches Hear and tap.
        for _ in range(3):
            view = pg.evaluate("() => (document.querySelector('.gtrail')||{}).getAttribute('data-view')")
            if view != 'song':
                break
            pg.evaluate("() => { const n = document.querySelector('.ir-forward'); if (n) n.click(); }")
            pg.wait_for_timeout(700)
        tap_correct('hear', key)
        shot(key + '-hear-yes')

        go(baseh + '/trail/' + str(build_at))
        play_spell_stop('build', key)
        shot(key + '-build-yes')

        go(baseh + '/trail/' + str(chain_at))
        play_spell_stop('chain', key)
        shot(key + '-chain-yes')

        go(baseh + '/trail/' + str(story_at), 1800)
        page0 = state(pg)
        pg.wait_for_timeout(2000)
        still = state(pg)
        if still['count'] != page0['count'] or still['hash'] != page0['hash']:
            fail(f'{label} {key} story: page turned on its own {page0} -> {still}')
        else:
            log(f'  {key} story: page stayed until Next')
        # u12 keeps story questions on the story stop. Other lessons use the next stop.
        if key != 'u12':
            go(baseh + '/trail/' + str(ask_at), 1800)
        for _ in range(10):
            if pg.evaluate("() => document.querySelectorAll('.u11t-choice').length"):
                break
            pg.evaluate("() => { const n = document.querySelector('.ir-forward'); if (n) n.click(); }")
            pg.wait_for_timeout(500)
        if pg.evaluate("() => document.querySelectorAll('.u11t-choice').length"):
            ok = tap_correct('story', key)
            if ok:
                log(f'  {key} story: question auto-advanced after a correct tap')
            shot(key + '-story-ask')
        else:
            fail(f'{label} {key} story: never reached a question')
            shot(key + '-story-pages')

        go(baseh, 2000)
        stop = pg.evaluate("""() => {
          const b = document.querySelector('.u11t-stop:not(.is-locked), .gt-stop:not(.is-locked)');
          if (!b) return null;
          const r = b.getBoundingClientRect();
          const el = document.elementFromPoint(r.x+r.width/2, r.y+r.height/2);
          return {x:r.x+r.width/2, y:r.y+r.height/2, ok: !!(el && (el===b || b.contains(el))), hit: el && String(el.className).slice(0,80)};
        }""")
        shot(key + '-map')
        if not stop or not stop['ok']:
            fail(f'{label} {key} map: stop covered {stop}')
        else:
            log('  {0} map: stop is tappable'.format(key))

        go(baseh + '/trail/end', 2000)
        bells = pg.evaluate("""() => [...document.querySelectorAll('.gt-bell')].map(el => {
          const r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(r.x+r.width/2, r.y+r.height/2);
          return {ok: !!(hit && (hit===el || el.contains(hit))), x:r.x+r.width/2, y:r.y+r.height/2};
        })""")
        if not bells:
            fail(f'{label} {key} end: no bells')
        else:
            covered = [i for i,b in enumerate(bells) if not b['ok']]
            if covered:
                fail(f'{label} {key} end: bells covered {covered} {bells}')
            else:
                for b in bells:
                    tap_xy(pg, touch, b['x'], b['y'])
                    pg.wait_for_timeout(200)
                pg.wait_for_timeout(2500)
                rung = pg.evaluate("() => document.querySelectorAll('.gt-bell.rung').length")
                if rung < len(bells):
                    fail(f'{label} {key} end: tapped {len(bells)} bells, {rung} rung')
                else:
                    log(f'  {key} end: all {rung} bells rang')
        shot(key + '-end-after')

    for lesson_key in ('u12', 'u21', 'u31'):
        play_lesson(lesson_key)

    def check_u11_item(name, hs):
        pg.evaluate("() => { try { localStorage.removeItem('ir_u11_seen'); } catch (e) {} }")
        go(hs, 1800)
        info = pg.evaluate("""() => {
          const watch = ((document.querySelector('.qcount')||{}).textContent || '').trim() === 'Watch';
          const pic = document.querySelector('.u11t-bigpic, .u11t-picsent img, img.u11t-pic');
          const blank = document.querySelector('.u11t-blank');
          const choices = document.querySelectorAll('.u11t-choice');
          const next = document.querySelector('.ir-forward');
          const nr = next && next.getBoundingClientRect();
          const ns = next && getComputedStyle(next);
          return {
            watch,
            title: (document.querySelector('.acttitle')||{}).textContent,
            hasPic: !!(pic && pic.getBoundingClientRect().height > 40),
            hasBlank: !!(blank && blank.getBoundingClientRect().width > 8),
            choices: choices.length,
            nextH: nr ? nr.height : 0,
            nextVisible: !!(nr && nr.height > 0 && ns.display !== 'none' && ns.visibility !== 'hidden')
          };
        }""")
        shot('u11-' + name)
        if info['watch'] or not info['hasPic'] or not info['hasBlank'] or info['choices'] < 2:
            fail(f'{label} u11 {name}: not the real item {info}')
        else:
            log('  u11 {0}: picture, blank, {1} choices'.format(name, info['choices']))
        if not info['nextVisible'] or info['nextH'] > 70:
            fail(f'{label} u11 {name}: Next pill missing or too tall {info}')
        box = pg.evaluate("""() => {
          const el = document.querySelector('.u11t-choice');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {x:r.x+r.width/2,y:r.y+r.height/2};
        }""")
        if box:
            before = pg.evaluate("() => (document.querySelector('.qcount')||{}).textContent")
            tap_xy(pg, touch, box['x'], box['y'])
            pg.wait_for_timeout(800)
            after = pg.evaluate("""() => ({
              count: (document.querySelector('.qcount')||{}).textContent,
              right: !!document.querySelector('.u11t-choice.right, .u11t-status'),
              status: (document.querySelector('.u11t-status')||{}).textContent
            })""")
            if after['count'] == before and not (after['right'] or (after['status'] or '').strip()):
                fail(f'{label} u11 {name}: tap did not register {after}')
            else:
                log('  u11 {0}: tap registered'.format(name))

    check_u11_item('pics', '#/u1/u11/trail/2')
    check_u11_item('fill', '#/u1/u11/trail/6')


    if errs:
        for e in errs:
            if '404' not in e:
                fail(f'{label} pageerror: {e}')
    ctx.close()
    browser.close()

def main():
    with sync_playwright() as p:
        run_viewport(p, 'phone', 390, 844, True)
        run_viewport(p, 'desk', 1280, 800, False)
    if FAILS:
        log('\n{0} failure(s)'.format(len(FAILS)))
        for f in FAILS:
            log(' - ' + f)
        sys.exit(1)
    log('\nAll gem-trail taps registered on phone and desktop.')
    sys.exit(0)

if __name__ == '__main__':
    main()
