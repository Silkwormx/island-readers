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
.page{width:8.5in;height:11in;padding:.45in .55in .3in;background:#FFFCF5;display:flex;flex-direction:column;overflow:hidden}
h1{font-size:25px;line-height:1.15;color:#0E5F5F}
.sub{font-size:13px;color:#7A6650;margin:3px 0 12px;padding-bottom:8px;border-bottom:2px solid #E8D6B8}
h2{font-size:14.5px;color:#0E7C7C;margin:12px 0 5px}
p,li{font-size:13.2px;line-height:1.42}
.goal{background:#fff;border:2px solid #E8D6B8;border-radius:12px;padding:9px 13px;font-size:14.5px;line-height:1.4}
.goal small{display:block;font-size:12.5px;color:#7A6650;margin-top:3px}
.days{display:flex;flex-direction:column;gap:3px}
.days p{padding-left:58px;text-indent:-58px}
.days b{display:inline-block;width:52px;text-indent:0;color:#0E5F5F}
ul{list-style:none}
li{position:relative;padding-left:16px;margin-top:4px}
li::before{content:"";position:absolute;left:2px;top:.58em;width:7px;height:7px;border-radius:50%;background:#0E7C7C}
li.me::before{background:#C2456B}
li b{color:#0E5F5F}
.checks{background:#E3F4F1;border-radius:12px;padding:9px 13px;margin-top:12px}
.checks h2{margin:0 0 3px}
.score{display:flex;gap:8px;margin-top:6px}
.score span{flex:1;text-align:center;border-radius:9px;padding:4px 4px;font-size:12.5px;font-weight:700;background:#fff}
.s1{color:#1B7A45}.s2{color:#9A6A00}.s3{color:#B03A55}
.mixes{margin:3px 0 2px 16px;border:1.5px solid #E8D6B8;border-radius:10px;background:#fff;overflow:hidden}
.mix{display:flex;gap:10px;padding:4px 10px;border-bottom:1px solid #F1E6D2;font-size:12.6px;line-height:1.32}
.mix:last-child{border-bottom:0}
.mix .if{flex:1}.mix .fix{flex:1.25}
.mix b{color:#0E5F5F;margin-right:3px}
li.sp.head{margin-top:6px}
li.gen{background:#F4EAD6;border-radius:9px;padding:3px 10px 3px 26px;margin-top:6px}
li.gen::before{left:11px;background:#C98A2E}
li.gen b{color:#8A5A12}
.fits{margin-top:7px;font-size:12.6px;line-height:1.38;color:#3E3658}
.pn{margin-top:auto;text-align:center;font-size:11pt;color:#7A6650;padding-top:4px}
"""

def onepager(lesson, sdir):
    """Page 1: the big picture and teaching know-how (not the slide-by-slide script, which is on the thumbnail pages)."""
    D = DATA[lesson]; SP = D['specific']; GEN = DATA['_general_tips']
    days = D['days']
    story = 'the story "%s"' % esc(D['story']) if D['story'] else 'the story'
    goal = D['goal'].rstrip('.') + '.'
    d_lines = [
        '<p><b>Day 1</b> %s</p>' % esc(days[0]),
        '<p><b>Day 2</b> %s. Midpoint check after the worksheet.</p>' % esc(days[1]),
        '<p><b>Day 3</b> %s. Read %s. End test the next day.</p>' % (esc(days[2]), story),
    ]
    mix = ''.join('<div class="mix"><div class="if"><b>If your child</b> %s</div><div class="fix"><b>Try this</b> %s</div></div>' % (esc(a_), esc(b_)) for a_, b_ in SP['mix'])
    gen = ''.join('<li class="gen"><b>Teacher move: %s.</b> %s</li>' % (esc(GEN[g][0]), esc(GEN[g][1])) for g in D['general'])
    spec = ('<li class="sp"><b>What is tricky:</b> %s</li>' % esc(SP['why'])
            + '<li class="sp head"><b>Common mix-ups and quick fixes</b></li>'
            + '<div class="mixes">%s</div>' % mix
            + '<li class="sp"><b>Signs your child has it:</b> %s</li>' % esc(SP['got'])
            + '<li class="sp"><b>If it is hard:</b> %s <b>If it is easy:</b> %s</li>' % (esc(SP['adj'][0]), esc(SP['adj'][1])))
    h = ('<section class="page"><h1>Teacher Guide: Lesson %s %s</h1><div class="sub">Island Readers, %s. Three days, about 10 minutes each. The slide-by-slide script is on the pages that follow.</div>'
         '<div class="goal"><b>Goal:</b> %s</div><p class="fits">%s</p>'
         '<h2>You need</h2><p>The slideshow on a screen and the day&rsquo;s worksheet. A whiteboard is nice, but paper works too.</p>'
         '<h2>Your 3 days</h2><p style="color:#7A6650">Each day: the slideshow, then that day&rsquo;s worksheet. Short on time? Do only the CORE slides.</p><div class="days">%s</div>'
         '<h2>Tips that make it work</h2><ul>%s%s</ul>'
         '<div class="checks"><h2>The checks</h2><p>Pretest before Day 1 (use it to plan, not to grade). Midpoint check after the Day 2 worksheet. End test the day after Day 3. Each has 10 reading words and 10 spelling words. Score each part out of 10:</p>'
         '<div class="score"><span class="s1">9 to 10: move on</span><span class="s2">7 to 8: review</span><span class="s3">6 or below: re-teach</span></div></div>'
         '<div class="pn">Page 1</div></section>') % (
        esc(lesson), esc(D['name']), esc(D['unit']), esc(goal), esc(D['fits']), ''.join(d_lines), spec, gen)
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
