#!/usr/bin/env python3
"""Instrument Snd.play / HTMLAudioElement.play on Foundations meet and story pages.
Assert the opening tap starts each line only once."""
import json, os, sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get('IR_BASE', 'http://127.0.0.1:8848/index.html')
OUT = os.environ.get('IR_PLAY_LOG', '/tmp/ir-play-log.json')

INIT = r"""
(() => {
  window.__plays = [];
  const rec = (kind, src) => {
    try { window.__plays.push({ t: Date.now(), kind, src: String(src || '') }); } catch (e) {}
  };
  const proto = window.HTMLMediaElement && window.HTMLMediaElement.prototype;
  if (proto && proto.play && !proto.play.__hooked) {
    const raw = proto.play;
    proto.play = function () {
      rec('audio.play', this && this.currentSrc || this && this.src);
      return raw.apply(this, arguments);
    };
    proto.play.__hooked = true;
  }
  const hookSnd = () => {
    if (!window.IR || !IR.Snd || !IR.Snd.play || IR.Snd.play.__hooked) return !!IR && IR.Snd && IR.Snd.play && IR.Snd.play.__hooked;
    const raw = IR.Snd.play.bind(IR.Snd);
    IR.Snd.play = function (src, opts) {
      rec('Snd.play', src);
      return raw(src, opts);
    };
    IR.Snd.play.__hooked = true;
    IR.DEMO_UNLOCK_ALL = true;
    return true;
  };
  const id = setInterval(() => { if (hookSnd()) clearInterval(id); }, 20);
  document.addEventListener('DOMContentLoaded', hookSnd);
})();
"""

def srcs(plays, kinds=None):
    out = []
    for p in plays:
        if kinds and p.get('kind') not in kinds:
            continue
        s = p.get('src') or ''
        if not s or 'sfx_' in s or s.startswith('data:') or 'silent' in s.lower():
            continue
        out.append(s)
    return out

def main():
    results = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required','--no-sandbox'])
        context = browser.new_context(viewport={'width': 1280, 'height': 800})
        context.add_init_script(INIT)
        page = context.new_page()
        page.goto(BASE, wait_until='domcontentloaded')
        page.evaluate("""() => {
          const s = { v: 2, settings: { calm: false, openAll: true, autoplay: true }, heart: {}, reads: {}, streak: { count: 0, last: null, restWeek: null } };
          try { localStorage.setItem('ir_sample_ng_v1', JSON.stringify(s)); } catch (e) {}
          if (window.IR) IR.DEMO_UNLOCK_ALL = true;
        }""")
        page.reload(wait_until='domcontentloaded')
        page.wait_for_timeout(600)

        def visit(hash_path, label, wait_ms):
            page.evaluate("() => { if (window.IR && IR.Snd && IR.Snd.stop) IR.Snd.stop(); window.__plays = []; }")
            page.wait_for_timeout(200)
            page.evaluate("""(hash) => {
              const old = document.getElementById('ir-open');
              if (old) old.remove();
              const b = document.createElement('button');
              b.id = 'ir-open';
              b.textContent = 'Open';
              b.style.cssText = 'position:fixed;left:8px;top:8px;z-index:99999;padding:12px';
              b.onclick = () => { location.hash = hash; };
              document.body.appendChild(b);
            }""", hash_path)
            page.click('#ir-open')
            page.wait_for_timeout(wait_ms)
            plays = page.evaluate("() => (window.__plays || []).slice()")
            rec = {'label': label, 'hash': hash_path, 'title': page.title(),
                   'screen': page.evaluate("() => (document.querySelector('.u11t-title, .acttitle, h1, h2')||{}).textContent || ''"),
                   'plays': plays, 'count': len(plays),
                   'snd': srcs(plays, ['Snd.play']),
                   'audio': srcs(plays, ['audio.play'])}
            results.append(rec)
            print(label, 'Snd', rec['snd'], 'audio', rec['audio'], 'screen=', rec['screen'][:80], flush=True)
            return rec

        for hash_path, label, wait in [
            ('#/u0/u01/trail/0', 'Team 1 meet (letter a)', 4500),
            ('#/u0/u05/story', 'Team 5 The Red Wig page 1', 3000),
            ('#/u0/u07/story', 'Team 7 story page 1', 3000),
            ('#/u21/u211/story', 'Unit 21 story page 1', 3000),
        ]:
            visit(hash_path, label, wait)

        browser.close()

    fails = []
    for rec in results:
        snd = rec.get('snd') or []
        # Count starts of the same clip in this opening burst (ignore trailing repeats).
        seen = {}
        for s in snd:
            # normalize query strings
            base = s.split('?')[0]
            seen[base] = seen.get(base, 0) + 1
        dups = {s: n for s, n in seen.items() if n > 1}
        rec['dups'] = dups
        rec['unique'] = list(seen)
        if dups:
            fails.append(rec['label'] + ' doubled: ' + json.dumps(dups))
        if rec['label'].startswith('Team') and not snd:
            fails.append(rec['label'] + ' played nothing')

    open(OUT, 'w').write(json.dumps({'results': results, 'fails': fails}, indent=2))
    print('WROTE', OUT)
    if fails:
        print('FAILS:')
        for f in fails:
            print(' -', f)
        sys.exit(1)
    print('OK: one Snd.play start per line on Foundations meet and story pages')
    sys.exit(0)

if __name__ == '__main__':
    main()
