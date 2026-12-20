#!/usr/bin/env python3
"""Build print-ready Teacher Guides (Page 1 standalone skill reference + Pages 2+ slide thumbnails)
for Foundations (Teams 1-7) and Units 11-22.

Matches the exact Page 1 guidebook design of Units 1-10 (PR #208 / ir95-teacher-guide-p1):
  - Binding-safe 0.78in left margin on Page 1 AND on Pages 2+ slide thumbnail pages
  - Andika font, ink-friendly contrast (color or black-and-white), zero em/en dashes
  - Zero overflow verified in headless Chrome before PDF export

Usage:
  python3 tools/build_remaining_guides.py                  # build all 37 guides
  python3 tools/build_remaining_guides.py team1 11.1 13.1  # build specific guides
"""
import html, importlib.util, json, os, re, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import slide_pdfs

def esc(s):
    t = html.escape(str(s), quote=True)
    return re.sub(r'(?<![\w>])(-[A-Za-z]+|[A-Za-z]+-)(?![\w<])', r'<span style="white-space:nowrap">\1</span>', t)
DATA = json.load(open(os.path.join(ROOT, 'tools/kit/onepager_remaining.json'), encoding='utf-8'))

P1_CSS = r"""
@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Andika,sans-serif;font-variant-ligatures:none;color:#2B2540}
.page{width:8.5in;height:11in;padding:.5in .6in .45in .78in;background:#FFFCF5;display:flex;flex-direction:column;overflow:hidden}
h1{font-size:23px;line-height:1.15;color:#0B5252}
.sub{font-size:12.3px;color:#4A3F33;margin:2px 0 7px;padding-bottom:5px;border-bottom:2px solid #C9AE84}
.goal{background:#fff;border:2px solid #C9AE84;border-radius:10px;padding:6px 12px;font-size:13.6px;line-height:1.36}
.goal b,.hw b{color:#0B5252}
.hw{font-size:12.8px;margin-top:5px}
.cols{display:flex;gap:12px;margin-top:8px;align-items:stretch}
.card{flex:1;border:1.5px solid #C9AE84;border-radius:10px;background:#fff;padding:6px 11px 7px}
.card.warm{background:#FBF3E3}
h2{font-size:14.2px;color:#0B5252;margin:7px 0 3px;padding-left:9px;border-left:4px solid #C98A2E;line-height:1.2}
.card h2{margin:0 0 4px}
p,li{font-size:12.5px;line-height:1.33}
ul{list-style:none}
li{position:relative;padding-left:15px;margin-top:3px}
li::before{content:"";position:absolute;left:1px;top:.55em;width:7px;height:7px;border-radius:50%;border:1.6px solid #0B6B6B;background:#fff}
li b{color:#0B5252}
.mixes{border:1.5px solid #C9AE84;border-radius:10px;background:#fff;overflow:hidden}
.mix{display:flex;gap:12px;padding:4px 10px;border-bottom:1px solid #DCCBAE;font-size:12.2px;line-height:1.31}
.mix:last-child{border-bottom:0}
.mix.hd{background:#F4EAD6;font-weight:700;color:#0B5252;padding:3px 10px}
.mix .if{flex:1}.mix .fix{flex:1.3}
.mix b{color:#0B5252;margin-right:3px}
.adj{display:flex;gap:12px}
.adj .card{padding:6px 11px 7px}
.adj h3{font-size:12.8px;color:#0B5252;margin-bottom:2px}
.tips{margin-top:7px;border:1.5px dashed #A8741F;border-radius:10px;padding:6px 11px 7px;background:#fff}
.tips h2{margin:0 0 3px;border-left:0;padding-left:0;color:#7A4E0C}
.tip{font-size:12.2px;line-height:1.33;margin-top:2px}
.tip b{color:#7A4E0C}
.plan{margin-top:6px;font-size:12px;line-height:1.34;color:#2B2540}
.plan b{color:#0B5252}
.checks{margin-top:5px;border-top:1.5px solid #C9AE84;padding-top:4px;font-size:12px;line-height:1.34}
.checks b{color:#0B5252}
.s1{color:#14603A}.s2{color:#7A5400}.s3{color:#9A2E48}
.page>*{flex-shrink:0}
ol.steps{padding-left:19px}ol.steps li{padding-left:2px}ol.steps li::before{display:none}ol.steps li{font-size:12.5px;line-height:1.35;margin-top:3px}
.pn{margin-top:auto;text-align:center;font-size:11pt;color:#3E3658;padding-top:2px}
"""

# Binding-safe thumbnail pages CSS (0.78in left margin for printed guidebook binding)
THUMB_CSS = slide_pdfs.CSS + slide_pdfs.NCSS + r"""
.page{padding:.38in .45in .32in .78in;background:#fff}
.hd{border-bottom:2px solid #C9AE84}
.hd.day b{color:#0B5252}
.dayline span.on{background:#0B5252;color:#fff}
.daycue{font-size:11.8px;line-height:1.32;color:#2B2540;background:#FBF3E3;border:1px solid #DCCBAE;border-radius:7px;padding:4px 9px;margin:-2px 0 6px}
.daycue b{color:#0B5252}
.pn{color:#3E3658}
.grid.compact{grid-template-columns:repeat(3,1fr);gap:.08in .14in}
.grid.compact .cell .n{font-size:11.5px;margin-top:2px}
"""

def _lc(s):
    return s[:1].lower() + s[1:] if s and not s[:2].isupper() else s

def steps_html(D):
    st = D.get('read_steps') or ''
    parts = [x.strip().rstrip('.') for x in re.split(r'[;.]\s+', st) if x.strip()]
    return '<ol class="steps">%s</ol>' % ''.join('<li>%s.</li>' % esc(x) for x in parts)

def onepager_html(gid):
    D = DATA[gid]; SP = D['specific']; GEN = DATA['_general_tips']
    is_team = gid.startswith('team')
    days = D['days']
    goal = D['goal'].rstrip('.') + '.'
    fits = re.sub(r'^Where this fits:\s*', '', D['fits']); fits = fits[:1].upper() + fits[1:]
    hearts = D.get('hearts') or []
    if hearts:
        hl = ', '.join(hearts)
        kind = 'review' if D.get('heart_kind') == 'review' else 'new'
        hw = '<div class="hw"><b>Heart word%s (%s):</b> %s. Heart words have a tricky part, so we learn them by heart.</div>' % (
            's' if len(hearts) > 1 else '', kind, esc(hl))
    else:
        hw = ''
    hand = 'Your child %s, or %s.' % (_lc(SP['mix'][0][0]), _lc(SP['mix'][1][0]))
    mix = '<div class="mix hd"><div class="if">If your child...</div><div class="fix">Try this</div></div>' + ''.join(
        '<div class="mix"><div class="if">%s</div><div class="fix">%s</div></div>' % (esc(a_), esc(b_)) for a_, b_ in SP['mix'])
    gen = ''.join('<div class="tip"><b>%s.</b> %s</div>' % (esc(GEN[g][0]), esc(GEN[g][1])) for g in D['general'])
    story = ' Read the story "%s".' % esc(D['story']) if D.get('story') else ''
    if is_team:
        plan = ('<div class="plan"><b>The 3-day routine (about 10 minutes each):</b> Day 1: %s. Day 2: %s. Day 3: %s. '
                'Bonus Practice slides are at the end of the deck if your child wants extra reps.</div>') % tuple(esc(x) for x in days[:3])
        heading = 'Teacher Guide: %s (%s)' % (D['lesson'], D['name'])
        sub_extra = 'Slide thumbnails by day start on the next page.'
    else:
        plan = ('<div class="plan"><b>The 3 days (about 10 minutes each):</b> Day 1: %s. Day 2: %s. Day 3: %s.%s '
                'Each day: the slideshow, then that day\'s worksheet.</div>') % (tuple(esc(x) for x in days[:3]) + (story,))
        heading = 'Teacher Guide: Lesson %s %s' % (D['lesson'], D['name'])
        sub_extra = 'Slide-by-slide tips start on the next page.'
    h = ('<section class="page"><h1>%s</h1>'
         '<div class="sub">Island Readers, %s. A one-page reference for teaching this skill, at home or in class. %s</div>'
         '<div class="goal"><b>Goal:</b> %s%s</div>'
         '<h2>Where this fits and why we teach it this way</h2><p>%s</p>'
         '<div class="cols"><div class="card"><h2>What to watch for</h2><ul>'
         '<li><b>Getting it:</b> %s</li><li><b>Needs a hand:</b> %s</li><li><b>Listen closely:</b> %s</li></ul></div>'
         '<div class="card warm"><h2>How we read these words</h2>%s</div></div>'
         '<h2>Common mix-ups and quick fixes</h2><div class="mixes">%s</div>'
         '<h2>How to adjust</h2><div class="adj"><div class="card"><h3>Need more support?</h3><p>%s</p></div>'
         '<div class="card"><h3>Ready for a stretch?</h3><p>%s</p></div></div>'
         '<div class="tips"><h2>Teaching tips to try (these change each lesson)</h2>%s</div>'
         '%s'
         '<div class="checks"><b>The 10-item check:</b> Give the quick 10-word check after Day 3 (no hints during the check). '
         'Scored out of 10: <b class="s1">9 to 10: move on</b> &nbsp;&middot;&nbsp; <b class="s2">7 to 8: review</b> &nbsp;&middot;&nbsp; <b class="s3">6 or below: re-teach</b></div>'
         '<div class="pn">Page 1</div></section>') % (
        esc(heading), esc(D['unit']), esc(sub_extra), esc(goal), hw, esc(fits),
        esc(SP['got']), esc(hand), esc(SP['why']), steps_html(D),
        mix, esc(SP['adj'][0]), esc(SP['adj'][1]), gen, plan)
    if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', h)):
        raise SystemExit('em/en dash in plan page: ' + gid)
    return h

def load_u13_22_notes():
    """Build exact per-slide teacher notes for Units 13-22 from tools/u13_lessons.py..u22_lessons.py."""
    b_spec = importlib.util.spec_from_file_location('build_u1012', os.path.join(ROOT, 'tools/build_u1012.py'))
    B = importlib.util.module_from_spec(b_spec); b_spec.loader.exec_module(B)
    notes_by_lesson = {}
    for u in range(13, 23):
        p = os.path.join(ROOT, f'tools/u{u}_lessons.py')
        sp = importlib.util.spec_from_file_location(f'u{u}_lessons', p)
        mod = importlib.util.module_from_spec(sp); sp.loader.exec_module(mod)
        for L in mod.LESSONS:
            slides = B.slides_for(L)
            ex = {}
            for i, (day, kind, lines) in enumerate(slides, start=1):
                if kind == 'I do':
                    n = 'Say: "%s" Do: model %s slowly, pointing to the target pattern.' % (day['teach'].rstrip('.') + '.', ', '.join(day['ido'][:4]))
                elif kind == 'I do · blend':
                    n = 'Say: "Watch me blend each word, then echo." Kids: echo %s. If stuck: point to the pattern and blend again.' % ', '.join(day['ido'][:4])
                elif kind == 'We do · blend':
                    n = 'Say: "Let\'s blend these together." Kids: read %s with you. If stuck: tap the pattern, then slide.' % ', '.join(day['wedo'][:4])
                elif kind == 'We do · spell':
                    n = 'Say: "Tap the sounds and spell together on your board." Kids: write %s. Check each word right away.' % ', '.join(day['spell'][:4])
                elif kind == 'You do · read':
                    n = 'Say: "Your turn to read each word." Kids: read %s aloud. If stuck: wait 5 seconds, then cue the pattern.' % ', '.join(day['youdo'][:4])
                elif kind == 'You do · spell':
                    n = 'Do: say each word in a short sentence. Kids: write %s on paper or whiteboard. Fix any mix-up kindly.' % ', '.join(day['spell'][:4])
                elif kind == 'Word families':
                    n = 'Say: "Notice what stays the same in each family." Kids: read down each column smoothly.'
                elif kind == 'Review':
                    n = 'Say: "Warm up with words you already know." Kids: read %s cleanly.' % ', '.join(day['review'][:4])
                elif kind == 'Written practice':
                    n = 'Do: hand out the %s practice sheet (read, blend, spell, and sort). Walk around and praise effort.' % day['label']
                elif kind == 'Story':
                    n = 'Say: "Read %s aloud." Kids: read once for accuracy, then reread a favorite page smoothly.' % L['storyTitle']
                elif kind == 'End check':
                    n = 'Do: give the 10-word check with no hints. Score: 9-10 move on, 7-8 review, 6 or below re-teach.'
                else:
                    n = 'Do: guide students through this slide.'
                # Ensure no em/en dashes
                n = n.replace('\u2014', ', ').replace('\u2013', '-')
                ex[str(i)] = {'notes': n}
            notes_by_lesson[L['n']] = ex
    return notes_by_lesson

TEAM_DAY_CUES = {
    1: 'Introduce each letter sound (mouth shape, keyword, silly sentence, writing stroke) and blend first words together.',
    2: 'Quick sound review, introduce this team\'s heart words, blend short words, and read sentences with pictures.',
    3: 'Match big and little letter partners, practice mixed word lists, read sentences, and finish with the team check.',
    4: 'Bonus Practice: extra blending, word reading, and fluency reps whenever your child wants a quick review.',
    5: 'Final review, mixed reading, and the 10-item team check.'
}

def render_pdf_html(browser, html_body, css, out_path, check_page_overflow=False, check_body_overflow=False):
    tmp = tempfile.mkdtemp(prefix='tg_')
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, css, html_body)
    if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', doc)):
        raise SystemExit('em/en dash in rendered HTML: ' + out_path)
    p = os.path.join(tmp, 'doc.html')
    open(p, 'w', encoding='utf-8').write(doc)
    pg = browser.new_page()
    pg.goto('file://' + p)
    pg.wait_for_load_state('networkidle')
    pg.evaluate('document.fonts.ready')
    over = 0
    if check_page_overflow:
        over = pg.evaluate("[...document.querySelectorAll('.page')].filter(c=>c.scrollHeight>c.clientHeight+1).length")
    elif check_body_overflow:
        over = pg.evaluate("[...document.querySelectorAll('.page')].filter(c=>c.querySelector('.body').scrollHeight>c.querySelector('.body').clientHeight+1).length")
    if over:
        pg.close()
        return False
    pg.pdf(path=out_path, format='Letter', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
    pg.close()
    return True

def build_thumbs_pdf(browser, sdir, out_path, title, first_page=2, extras_override=None, is_team=False):
    from PIL import Image
    man = json.load(open(os.path.join(ROOT, sdir, 'manifest.json'), encoding='utf-8'))
    tmp = tempfile.mkdtemp(prefix='thumbs_')
    # Build slide list
    pg_list = []
    p = 0
    for i, fn in enumerate(man['slides'], 1):
        ex = (extras_override.get(str(i), {}) if extras_override is not None else (man.get('extras') or {}).get(str(i), {}))
        p += 1; pg_list.append((p, i, fn, False, ex))
        if ex.get('reveal'):
            p += 1; pg_list.append((p, i, ex['reveal'], True, ex))
    # Day ranges (handle Teams 2-5 where Day 1 starts at slide 3 or 5 by assigning earlier slides to Day 1)
    days = man.get('days', [])
    dr = []
    for idx, d in enumerate(days):
        s_start = 1 if idx == 0 else d['start']
        ps = [pp for pp, a, fn, r, ex in pg_list if s_start <= a <= d['end']]
        if ps:
            dr.append(dict(day=d['day'], label=d.get('label') or ('Day %d' % d['day']), start=min(ps), end=max(ps), a_start=s_start, a_end=d['end']))
    dayof = {pp: d['day'] for d in dr for pp in range(d['start'], d['end'] + 1)}

    # Prepare thumbnail cells
    items = []
    thumb_sz = (280, 158) if is_team else (330, 186)
    qual = 52 if is_team else 58
    for pp, a, fn, r, ex in pg_list:
        im = Image.open(os.path.join(ROOT, sdir, fn)).convert('RGB')
        im.thumbnail(thumb_sz)
        th = os.path.join(tmp, 't%03d.jpg' % pp)
        im.save(th, quality=qual, optimize=True)
        n = ex.get('notes') or ''
        if is_team:
            cell = '<div class="cell"><div class="th"><img src="file://%s"><div class="n">Slide %d</div></div></div>' % (th, a)
        elif r:
            cell = '<div class="cell"><div class="th"><img src="file://%s"><div class="n">%d <i>answers</i></div></div><div class="nt ans">Same slide after Next: the answers show.</div></div>' % (th, a)
        else:
            cell = '<div class="cell"><div class="th"><img src="file://%s"><div class="n">%d</div></div><div class="nt">%s</div></div>' % (th, a, slide_pdfs.note_html(n))
        items.append([dayof.get(pp, dr[0]['day']), cell, 0.0])

    # Measure cell heights in Chrome
    grid_cls = 'grid compact' if is_team else 'grid'
    meas = '<div class="page" style="height:auto"><div class="%s" style="width:100%%">%s</div></div>' % (grid_cls, ''.join(it[1] for it in items))
    mpath = os.path.join(tmp, 'm.html')
    open(mpath, 'w', encoding='utf-8').write('<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, THUMB_CSS, meas))
    pm = browser.new_page(); pm.goto('file://' + mpath); pm.wait_for_load_state('networkidle'); pm.evaluate('document.fonts.ready')
    hs = pm.evaluate("[...document.querySelectorAll('.cell')].map(c=>c.getBoundingClientRect().height/96)")
    pm.close()
    for it, hval in zip(items, hs):
        it[2] = hval

    days_line = lambda cur: '<div class="dayline">%s</div>' % ''.join(
        '<span%s>%s: slides %d to %d</span>' % (' class="on"' if d['day'] == cur else '', esc(d['label']), d['a_start'], d['a_end']) for d in dr)

    budget = 9.05
    while budget >= 4.0:
        pages = []
        for d in dr:
            mine = [it for it in items if it[0] == d['day']]
            units = [mine[i:i + 3] for i in range(0, len(mine), 3)]
            cur, used = [], 0.0
            for u in units:
                hrow = max(x[2] for x in u) + (0.08 if is_team else 0.10)
                extra_top = 0.45 if (not cur and is_team) else (0.35 if not pages else 0.0)
                if cur and used + hrow > budget - extra_top:
                    pages.append((d, cur)); cur, used = [], 0.0
                cur.append(u); used += hrow
            if cur:
                pages.append((d, cur))
        out_pages = []
        for k, (d, rows) in enumerate(pages):
            first = not any(pp[0]['day'] == d['day'] for pp in pages[:k])
            head = '<div class="hd day"><b>%s: slides%s</b><span>%s%s</span></div>' % (
                esc(title), '' if is_team else ' and notes', esc(d['label']), '' if first else ' (continued)')
            cue = ''
            if is_team and first:
                cue_txt = TEAM_DAY_CUES.get(d['day'], 'Guide students through these slides together.')
                cue = '<div class="daycue"><b>%s focus:</b> %s</div>' % (esc(d['label']), esc(cue_txt))
            elif not is_team and k == 0:
                cue = '<div class="daycue">Slide numbers match the in-app slideshow. Kids never see these teacher notes.</div>'
            bodyh = ''.join('<div class="%s">%s</div>' % (grid_cls, ''.join(c[1] for c in u)) for u in rows)
            out_pages.append('<section class="page">%s%s%s<div class="body">%s</div><div class="pn">Page %d</div></section>' % (
                head, cue, days_line(d['day']), bodyh, first_page + k))
        if render_pdf_html(browser, ''.join(out_pages), THUMB_CSS, out_path, check_body_overflow=True):
            return len(pages)
        budget -= 0.25
    raise SystemExit('Could not fit thumbnail pages for ' + title)

def build_targets():
    targets = []
    # Foundations Teams 1-7
    for i in range(1, 8):
        gid = f'team{i}'
        D = DATA[gid]
        targets.append({
            'id': gid,
            'sdir': f'materials/team{i}/slides',
            'out': f'materials/team{i}/Team{i}_Teacher_Guide.pdf',
            'title': f'Team {i} ({D["name"]})',
            'is_team': True,
            'unit': 0,
        })
    # Units 11-22
    for u in range(11, 23):
        sbase = os.path.join(ROOT, f'materials/unit{u}/slides')
        for sd in sorted(os.listdir(sbase)):
            mp = os.path.join(sbase, sd, 'manifest.json')
            if not os.path.exists(mp): continue
            m = re.match(r'u(\d+)(\d)$', sd)
            if not m: continue
            lid = f'{m.group(1)}.{m.group(2)}'
            D = DATA[lid]
            targets.append({
                'id': lid,
                'sdir': f'materials/unit{u}/slides/{sd}',
                'out': f'materials/unit{u}/Lesson{lid}_Teacher_Guide.pdf',
                'title': f'Lesson {lid}: {D["name"]}',
                'is_team': False,
                'unit': u,
            })
    return targets

def main():
    import pikepdf
    from playwright.sync_api import sync_playwright
    want = set(sys.argv[1:])
    targets = [t for t in build_targets() if not want or t['id'] in want]
    u13_22_notes = load_u13_22_notes()

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        try:
            for t in targets:
                tmp = tempfile.mkdtemp(prefix='build_tg_')
                p1_pdf = os.path.join(tmp, 'p1.pdf')
                th_pdf = os.path.join(tmp, 'th.pdf')
                p1_html = onepager_html(t['id'])
                if not render_pdf_html(browser, p1_html, P1_CSS, p1_pdf, check_page_overflow=True):
                    raise SystemExit(f'Page 1 overflowed Letter height for {t["id"]}!')
                ex_override = u13_22_notes.get(t['id']) if t['unit'] >= 13 else None
                n_th = build_thumbs_pdf(browser, t['sdir'], th_pdf, t['title'], first_page=2, extras_override=ex_override, is_team=t['is_team'])
                out_abs = os.path.join(ROOT, t['out'])
                pdf_out = pikepdf.new()
                with pikepdf.open(p1_pdf) as a, pikepdf.open(th_pdf) as b:
                    pdf_out.pages.extend(a.pages)
                    pdf_out.pages.extend(b.pages)
                    pdf_out.save(out_abs + '.tmp', compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
                os.replace(out_abs + '.tmp', out_abs)
                kb = os.path.getsize(out_abs) // 1024
                print(f'{t["id"]:>6}: 1 plan page + {n_th:2d} slide pages = {1+n_th:2d} pages ({kb:4d} KB) -> {t["out"]}', flush=True)
        finally:
            browser.close()

if __name__ == '__main__':
    main()
