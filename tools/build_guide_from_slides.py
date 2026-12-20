#!/usr/bin/env python3
"""Teacher Guide = ONE plain page + the printed slideshow with its notes (Dec 13, 2026, Justine).

  python3 tools/build_guide_from_slides.py            (all 29 kit lessons in materials/kits.json)
  python3 tools/build_guide_from_slides.py 7.1 4.2    (some lessons)

Page 1: a one-page plan for a parent or teacher (goal, what you need, the 3 days, a few plain tips, when to give the checks).
Pages 2 on: every slide of the Slides PDF as a thumbnail with its notes printed exactly as the slideshow's notes strip shows them.
There is no separate "tips" text: the notes come straight from materials/unitN/slides/<key>/manifest.json (extras.notes), the same
file the app plays, so the printout and the screen cannot drift apart. Kids never see the notes; they only live in the app's
notes strip and in this PDF. Per-lesson facts for the plan page are in tools/kit/onepager_data.json.
Also refreshes LessonN.M_Teacher_Notes.pdf when that old file exists, so it matches too.
Free tools only: Python, pikepdf, Pillow, headless Chrome (Playwright). Font: Andika (OFL).
"""
import html, json, os, re, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import slide_pdfs
ROOT = slide_pdfs.ROOT
esc = lambda s: html.escape(str(s), quote=True)
DATA = json.load(open(os.path.join(ROOT, 'tools/kit/onepager_data.json'), encoding='utf-8'))

CSS = r"""
@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Andika,sans-serif;font-variant-ligatures:none;color:#2B2540}
/* Print and binding safe: 0.8in on the binding (left) side, 0.62in elsewhere. Light fills and dark text print well in color or black and white. */
.page{width:8.5in;height:11in;padding:.5in .6in .45in .78in;background:#FFFCF5;display:flex;flex-direction:column;overflow:hidden}
h1{font-size:24px;line-height:1.15;color:#0B5252}
.sub{font-size:12.5px;color:#4A3F33;margin:2px 0 7px;padding-bottom:5px;border-bottom:2px solid #C9AE84}
.goal{background:#fff;border:2px solid #C9AE84;border-radius:10px;padding:6px 12px;font-size:14px;line-height:1.38}
.goal b,.hw b{color:#0B5252}
.hw{font-size:13px;margin-top:6px}
.cols{display:flex;gap:12px;margin-top:8px;align-items:stretch}
.card{flex:1;border:1.5px solid #C9AE84;border-radius:10px;background:#fff;padding:6px 11px 7px}
.card.warm{background:#FBF3E3}
h2{font-size:14.5px;color:#0B5252;margin:8px 0 3px;padding-left:9px;border-left:4px solid #C98A2E;line-height:1.2}
.card h2{margin:0 0 4px}
p,li{font-size:12.8px;line-height:1.34}
ul{list-style:none}
li{position:relative;padding-left:15px;margin-top:3px}
li::before{content:"";position:absolute;left:1px;top:.55em;width:7px;height:7px;border-radius:50%;border:1.6px solid #0B6B6B;background:#fff}
li b{color:#0B5252}
.mixes{border:1.5px solid #C9AE84;border-radius:10px;background:#fff;overflow:hidden}
.mix{display:flex;gap:12px;padding:4px 10px;border-bottom:1px solid #DCCBAE;font-size:12.5px;line-height:1.32}
.mix:last-child{border-bottom:0}
.mix.hd{background:#F4EAD6;font-weight:700;color:#0B5252;padding:3px 10px}
.mix .if{flex:1}.mix .fix{flex:1.3}
.mix b{color:#0B5252;margin-right:3px}
.adj{display:flex;gap:12px}
.adj .card{padding:6px 11px 7px}
.adj h3{font-size:13px;color:#0B5252;margin-bottom:2px}
.tips{margin-top:8px;border:1.5px dashed #A8741F;border-radius:10px;padding:6px 11px 7px;background:#fff}
.tips h2{margin:0 0 3px;border-left:0;padding-left:0;color:#7A4E0C}
.tip{font-size:12.5px;line-height:1.34;margin-top:2px}
.tip b{color:#7A4E0C}
.plan{margin-top:7px;font-size:12.2px;line-height:1.36;color:#2B2540}
.plan b{color:#0B5252}
.checks{margin-top:6px;border-top:1.5px solid #C9AE84;padding-top:4px;font-size:12.2px;line-height:1.35}
.checks b{color:#0B5252}
.score{display:flex;gap:8px;margin-top:3px}
.score span{flex:1;text-align:center;border-radius:8px;padding:2px 4px;font-size:12.2px;font-weight:700;background:#fff;border:1.5px solid #8C8C8C}
.s1{color:#14603A;border-color:#14603A!important}.s2{color:#7A5400;border-color:#7A5400!important}.s3{color:#9A2E48;border-color:#9A2E48!important}
.page>*{flex-shrink:0}
ol.steps{padding-left:20px}ol.steps li{padding-left:2px}ol.steps li::before{display:none}ol.steps li{font-size:12.8px;line-height:1.38;margin-top:3px}
.pn{margin-top:auto;text-align:center;font-size:11pt;color:#3E3658;padding-top:2px}
"""

def _lc(s):
    return s[:1].lower() + s[1:] if s and not s[:2].isupper() else s

STEPS_FIX = {'6.1': 'Read the base word; Look at the end: add s, or e s after s, x, sh, ch or z; Read the whole word.', '6.3': 'Read the base word; Add ing and keep the /ing/ sound; Read the whole word.', '8.3': 'Find the vowel and the letters after it; Try the long vowel sound in old, ind, olt and ost; Read the whole word.'}

def steps_html(D):
    st = STEPS_FIX.get(D['lesson'], D.get('read_steps') or '')
    parts = [x.strip().rstrip('.') for x in re.split(r'[;.]\s+', st) if x.strip()]
    return '<ol class="steps">%s</ol>' % ''.join('<li>%s.</li>' % esc(x) for x in parts)

def onepager(lesson, sdir):
    """Page 1: a standalone, print-ready reference for teaching this skill (not the slide-by-slide script, which is on the thumbnail pages)."""
    D = DATA[lesson]; SP = D['specific']; GEN = DATA['_general_tips']
    days = D['days']
    goal = D['goal'].rstrip('.') + '.'
    fits = re.sub(r'^Where this fits:\s*', '', D['fits']); fits = fits[:1].upper() + fits[1:]
    hearts = D.get('hearts') or []
    if hearts:
        hl = ', '.join(hearts)
        kind = 'review' if D.get('heart_kind') == 'review' else 'new'
        hw = '<div class="hw"><b>Heart word%s (%s):</b> %s. Heart words have a tricky part, so we learn them by heart.</div>' % ('s' if len(hearts) > 1 else '', kind, esc(hl))
    else:
        hw = ''
    hand = 'Your child %s, or %s.' % (_lc(SP['mix'][0][0]), _lc(SP['mix'][1][0]))
    mix = '<div class="mix hd"><div class="if">If your child...</div><div class="fix">Try this</div></div>' + ''.join(
        '<div class="mix"><div class="if">%s</div><div class="fix">%s</div></div>' % (esc(a_), esc(b_)) for a_, b_ in SP['mix'])
    gen = ''.join('<div class="tip"><b>%s.</b> %s</div>' % (esc(GEN[g][0]), esc(GEN[g][1])) for g in D['general'])
    story = ' Read the story "%s".' % esc(D['story']) if D['story'] else ''
    plan = ('<div class="plan"><b>The 3 days (about 10 minutes each):</b> Day 1: %s. Day 2: %s. Day 3: %s.%s '
            'Each day: the slideshow, then that day\'s worksheet (CORE slides only if time is short).</div>') % (tuple(esc(x) for x in days)[:3] + (story,))
    h = ('<section class="page"><h1>Teacher Guide: Lesson %s %s</h1>'
         '<div class="sub">Island Readers, %s. A one-page reference for teaching this skill, at home or in class. Slide-by-slide tips start on the next page.</div>'
         '<div class="goal"><b>Goal:</b> %s%s</div>'
         '<h2>Where this fits and why we teach it this way</h2><p>%s</p>'
         '<div class="cols"><div class="card"><h2>What to watch for</h2><ul>'
         '<li><b>Getting it:</b> %s</li><li><b>Needs a hand:</b> %s</li><li><b>Listen closely:</b> %s</li></ul></div>'
         '<div class="card warm"><h2>How we read these words</h2><p>%s</p></div></div>'
         '<h2>Common mix-ups and quick fixes</h2><div class="mixes">%s</div>'
         '<h2>How to adjust</h2><div class="adj"><div class="card"><h3>Need more support?</h3><p>%s</p></div>'
         '<div class="card"><h3>Ready for a stretch?</h3><p>%s</p></div></div>'
         '<div class="tips"><h2>Teaching tips to try (these change each lesson)</h2>%s</div>'
         '%s'
         '<div class="checks"><b>The checks:</b> Pretest before Day 1 (to plan, not to grade). Midpoint check after the Day 2 worksheet. End test the day after Day 3. Each has 10 reading words and 10 spelling words, scored out of 10: <b class="s1">9 to 10: move on</b> &nbsp;&middot;&nbsp; <b class="s2">7 to 8: review</b> &nbsp;&middot;&nbsp; <b class="s3">6 or below: re-teach</b></div>'
         '<div class="pn">Page 1</div></section>') % (
        esc(lesson), esc(D['name']), esc(D['unit']), esc(goal), hw, esc(fits),
        esc(SP['got']), esc(hand), esc(SP['why']), steps_html(D),
        mix, esc(SP['adj'][0]), esc(SP['adj'][1]), gen, plan)
    if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', h)): raise SystemExit('dash in plan page ' + lesson)
    return h

def render_plan(pages_html, out):
    from playwright.sync_api import sync_playwright
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, CSS, pages_html)
    tmp = tempfile.mkdtemp(prefix='plan_'); path = os.path.join(tmp, 'p.html'); open(path, 'w', encoding='utf-8').write(doc)
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pg = b.new_page(); pg.goto('file://' + path); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready')
        if pg.evaluate("document.querySelector('.page').scrollHeight>document.querySelector('.page').clientHeight+1"): raise SystemExit('plan page too long: ' + out)
        pg.pdf(path=out, format='Letter', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'}); b.close()

def main():
    import pikepdf
    want = sys.argv[1:]
    for L in json.load(open(os.path.join(ROOT, 'materials/kits.json')))['lessons']:
        if want and L['lesson'] not in want: continue
        sdir = 'materials/unit%d/slides/%s' % (L['unit'], L['key'])
        guide = os.path.join(ROOT, next(f['href'] for f in L['files'] if f['kind'] == 'guide'))
        tmp = tempfile.mkdtemp(prefix='guide_')
        plan = os.path.join(tmp, 'plan.pdf'); notes = os.path.join(tmp, 'notes.pdf')
        render_plan(onepager(L['lesson'], sdir), plan)
        n = slide_pdfs.notes_pdf(sdir, notes, 'Lesson %s: %s' % (L['lesson'], DATA[L['lesson']]['name']), first_page=2)
        out = pikepdf.new(); a, b = pikepdf.open(plan), pikepdf.open(notes)
        out.pages.extend(a.pages); out.pages.extend(b.pages)
        out.save(guide + '.tmp', compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate); os.replace(guide + '.tmp', guide)
        old = guide.replace('_Teacher_Guide.pdf', '_Teacher_Notes.pdf')
        if os.path.exists(old):   # keep the old stand-alone notes file identical in content (page numbers start at 1)
            slide_pdfs.notes_pdf(sdir, old, 'Lesson %s: %s' % (L['lesson'], DATA[L['lesson']]['name']), first_page=1)
        print('%s: 1 plan page + %d slide pages, %d KB' % (L['lesson'], n, os.path.getsize(guide) // 1024), flush=True)

if __name__ == '__main__':
    main()
