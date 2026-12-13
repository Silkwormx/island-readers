#!/usr/bin/env python3
"""Clean slideshow PDF + printable Teacher Notes PDF from a slide folder (Dec 11, 2026, Justine's format).

  python3 tools/slide_pdfs.py materials/unit6/slides/u62 materials/unit6/Lesson6.2_Slides.pdf materials/unit6/Lesson6.2_ed_Teacher_Notes.pdf

Reads manifest.json (slides, extras.notes, extras.reveal, days) and the slide JPGs the app plays.
  Slides PDF: one full-size 16:9 page per picture, nothing else on the page (a reveal picture is its own page,
              right after its slide). This is what goes on the projector.
  Teacher Notes PDF: portrait Letter, a small thumbnail of each page beside what to say and the error correction,
              a grid of thumbnails grouped by Day. Under each thumbnail the notes are printed exactly as the slideshow's notes strip shows them (one source: manifest extras.notes; Dec 13, 2026, Justine). "Slide N" is always the page number in the Slides PDF.
Also returns the page map (app slide number to PDF page) so the Teacher Guide can use the same numbers.
Free tools only: reportlab (the JPGs are embedded as they are), Pillow, headless Chrome (Playwright). Font: Andika (OFL).
"""
import html, json, os, re, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
esc = lambda s: html.escape(str(s), quote=True)

def pages_of(sdir):
    """[(pdf_page, app_slide, file, is_reveal, extras)] in slideshow order."""
    man = json.load(open(os.path.join(ROOT, sdir, 'manifest.json'), encoding='utf-8'))
    out, p = [], 0
    for i, f in enumerate(man['slides'], 1):
        ex = (man.get('extras') or {}).get(str(i), {})
        p += 1; out.append((p, i, f, False, ex))
        if ex.get('reveal'):
            p += 1; out.append((p, i, ex['reveal'], True, ex))
    return man, out

def page_map(sdir):
    """app slide number -> first PDF page (the slide itself)."""
    _, pg = pages_of(sdir)
    return {a: p for p, a, f, r, ex in pg if not r}

def day_ranges(sdir):
    man, pg = pages_of(sdir)
    out = []
    for d in man.get('days', []):
        ps = [p for p, a, f, r, ex in pg if d['start'] <= a <= d['end']]
        out.append(dict(day=d['day'], start=min(ps), end=max(ps)))
    return out

def slides_pdf(sdir, out):
    from reportlab.pdfgen import canvas
    _, pg = pages_of(sdir)
    W, H = 960, 540
    c = canvas.Canvas(os.path.join(ROOT, out), pagesize=(W, H))
    c.setTitle(os.path.splitext(os.path.basename(out))[0].replace('_', ' '))
    for p, a, f, r, ex in pg:
        c.drawImage(os.path.join(ROOT, sdir, f), 0, 0, W, H); c.showPage()
    c.save()
    return len(pg)

CSS = r"""
@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Andika,sans-serif;font-variant-ligatures:none;color:#2B2540;background:#fff}
.page{width:8.5in;height:11in;padding:.4in .45in .35in;background:#FFFCF5;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
.page:last-child{page-break-after:auto}
.hd{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #E8D6B8;padding-bottom:5px;margin-bottom:8px}
.hd b{font-size:17px}.hd span{font-size:12px;color:#7A6650}
.row{display:flex;gap:14px;padding:6px 0;border-bottom:1px solid #EFE3CF;flex:none}
.row:last-of-type{border-bottom:0}
.th{flex:none;width:2.05in}
.th img{width:2.05in;height:1.153in;object-fit:cover;border:1px solid #CDB49A;border-radius:6px;display:block}
.th .n{font-size:14px;font-weight:700;margin-top:3px}.th .n i{font-style:normal;font-weight:400;color:#7A6650;font-size:12px}
.tx{flex:1;font-size:12.5px;line-height:1.4;min-width:0}
.tx ul{list-style:none;margin:0}.tx li{position:relative;padding-left:14px;margin-top:2px}.tx li::before{content:"";position:absolute;left:2px;top:.55em;width:6px;height:6px;border-radius:50%;background:#0E7C7C}.tx li.ec::before{background:#C2456B}.tx li b{color:#2B2540}
.tx .t{font-size:13.5px;font-weight:700;margin-bottom:2px}
.tx .tag{display:inline-block;font-size:10.5px;font-weight:700;border-radius:8px;padding:0 7px;margin-right:6px;background:#E3F4F1;color:#0E7C7C}
.tx .tag.x{background:#F1E4CC;color:#7A6650}
.tx p+p{margin-top:3px}
.tx .ec{color:#8E2F4E}
.ft{margin-top:auto;display:flex;justify-content:space-between;font-size:11px;color:#9A8670;padding-top:4px}
.day{font-size:15px;font-weight:700;color:#0E7C7C;margin:2px 0 2px}
"""

def _sentences(t):
    out, cur, q = [], '', False
    for i, ch in enumerate(t):
        cur += ch
        if ch == '"': q = not q
        end = (i + 1 == len(t) or t[i + 1] == ' ')
        if end and len(cur.strip()) > 3 and ((not q and ch in '.!?') or (ch == '"' and not q and i > 0 and t[i - 1] in '.!?')):
            out.append(cur.strip()); cur = ''
    if cur.strip(): out.append(cur.strip())
    return out

def _sentence(t, limit=120):
    """Whole sentences while they fit in limit. If the first one is too long, cut it at a comma or 'then' outside quotes."""
    ss = _sentences(t); out = ''
    for x in ss:
        if not out: out = x
        elif len(out) + 1 + len(x) <= limit: out += ' ' + x
        else: break
    if len(out) <= limit + 25: return out
    cuts, q = [], False
    for i, ch in enumerate(out):
        if ch == '"': q = not q
        if not q and i < limit and (out.startswith(', ', i) or out.startswith('; ', i) or out.startswith(' then ', i) or out.startswith(' and ', i)): cuts.append(i)
    if not cuts: return out
    cut = out[:cuts[-1]].rstrip(',;: ')
    return cut + ('' if cut.endswith(('.', '"', '!', '?')) else '.')

def short_notes(ex):
    """(core, bullets): 2 or 3 glanceable bullets for the printout (Say / Kids / If stuck).
    Uses extras.short = [[label, text], ...] when the builder wrote it; otherwise trims the long app notes."""
    n = ex.get('notes') or ''
    core = None
    m = re.match(r'(CORE \(10-minute lesson\)\. |EXTRA \(add if you have time\)\. )', n)
    if m: core = n.startswith('CORE'); n = n[m.end():]
    elif isinstance(ex.get('core'), bool): core = ex['core']   # Units 1 to 3: labels added by tools/kit_u123_meta.py
    if ex.get('short'): return core, [tuple(x) for x in ex['short']]
    i = n.find('Error correction')
    main, ec = (n[:i], n[i:]) if i >= 0 else (n, '')
    out = []
    says = re.findall(r'Say:\s*"([^"]+)"', main)
    if says: out.append(('Say', '"%s"' % _sentence(says[0], 110).strip('"')))
    else:
        body = re.sub(r'^[A-Z][A-Za-z -]{0,30}[.:] ', '', main.strip())
        out.append(('Do', _sentence(body, 110)))
    kids = re.search(r'Kids: ([^.]+\.)', main)
    if kids: out.append(('Kids', _sentence(kids.group(1), 95)))
    if ec and 'none on this slide' not in ec[:60] and 'none needed' not in ec[:60]:
        e = re.sub(r'^Error correction[^:]*:\s*', '', ec.strip())
        first = _sentences(e)[0] if _sentences(e) else e
        if len(first) > 135 and first.lower().startswith(('if ', 'when ', 'for ')):
            q, k = False, -1
            for i, ch in enumerate(first):
                if ch == '"': q = not q
                if not q and first.startswith(', ', i): k = i; break
            if k > 0:
                act = first[k + 2:]; e = act[0].upper() + act[1:]
        out.append(('If stuck', _sentence(e, 120)))
    return core, out[:3]

# ---------------- thumbnail pages: the on-screen notes, printed as they are (Dec 13, 2026) ----------------
# ONE source: manifest.json extras[n].notes is what the slideshow shows in its notes strip, and it is what is printed here,
# word for word. Nothing is shortened or rewritten for the printout, so the two can never drift apart.
LABELS = re.compile(r'(?<![A-Za-z])(Say|Do|Kids|If stuck|Error correction[^:]{0,70}):')
LEAD = re.compile(r'^(CORE \(10-minute lesson\)\.|EXTRA \(add if you have time\)\.)')

def note_html(n):
    """The note with the same words in the same order. Only the look changes: the CORE/EXTRA lead-in and the labels
    (Say, Do, Kids, If stuck, Error correction) are bold, and each label starts a new line."""
    s = esc(n)
    s = LEAD.sub(lambda m: '<b class="lead">%s</b>' % m.group(1), s)
    s = LABELS.sub(lambda m: '<br><b>%s:</b>' % m.group(1), s)
    s = re.sub(r'(?<![\w>])(-[A-Za-z]+[.,;:]?)', r'<span class="nb">\1</span>', s)   # keep -ing, -olt and friends on one line
    return s.replace('<br>', '', 1) if s.startswith('<br>') else s

def _lines(n, per):
    segs = LABELS.sub(lambda m: '\n' + m.group(0), n).split('\n')
    return sum(max(1, -(-len(x) // per)) for x in segs)

NCSS = r"""
.page{padding:.35in .4in .3in}
.body{flex:1;min-height:0;display:flex;flex-direction:column;gap:.1in}
.grid{flex:none;display:grid;grid-template-columns:repeat(3,1fr);gap:.1in .16in;align-items:start}
.cell{display:flex;flex-direction:column;min-width:0}
.cell img{width:100%;aspect-ratio:16/9;object-fit:cover;border:1px solid #CDB49A;border-radius:6px;display:block}
.cell .n{font-size:13px;font-weight:700;margin-top:3px;display:flex;gap:6px;align-items:baseline}
.cell .n i{font-style:normal;font-weight:400;color:#7A6650;font-size:11px}
.cell .tag{font-size:9.5px;font-weight:700;border-radius:7px;padding:0 6px;background:#E3F4F1;color:#0E7C7C}
.cell .tag.x{background:#F1E4CC;color:#7A6650}
.cell .nt{font-size:11.5px;line-height:1.3;margin-top:2px;color:#2B2540}
.cell .nt b{font-weight:700;color:#0E5F5F}
.cell .nt b.lead{color:#0E7C7C}
.cell .nt.ans{color:#7A6650}
.list{flex:none;display:flex;flex-direction:column;gap:.08in}
.list .cell{flex-direction:row;gap:14px;border-bottom:1px solid #EFE3CF;padding-bottom:.07in}
.list .cell .th{flex:none;width:1.9in}
.list .cell .nt{font-size:12px;line-height:1.35;margin-top:0;flex:1}
.dayline{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:#5C4A36;margin:-2px 0 6px}
.dayline span{background:#F4EAD6;border-radius:9px;padding:1px 9px}
.dayline span.on{background:#0E7C7C;color:#fff}
.hd.day b{color:#0E7C7C}
.nb{white-space:nowrap}
.pn{margin-top:auto;text-align:center;font-size:11pt;color:#7A6650;padding-top:4px}
"""

def _cell(p, a, f, r, ex, tmp, dayof):
    from PIL import Image
    im = Image.open(os.path.join(ROOT, f[0], f[1])).convert('RGB'); im.thumbnail((330, 186))
    th = os.path.join(tmp, 't%03d.jpg' % p); im.save(th, quality=58, optimize=True)
    n = ex.get('notes') or ''
    if r:
        core = None; tag = ''; body = '<div class="nt ans">Same slide after Next: the answers show.</div>'
    else:
        core = ex.get('core') if isinstance(ex.get('core'), bool) else None
        tag = '' if (core is None or LEAD.match(n)) else ('<span class="tag">Core</span>' if core else '<span class="tag x">Extra</span>')
        body = '<div class="nt">%s</div>' % note_html(n)
    return '<div class="cell"><div class="th"><img src="file://%s"><div class="n">%d%s %s</div></div>%s</div>' % (
        th, a, ' <i>answers</i>' if r else '', tag, body)

def notes_pdf(sdir, out, title, first_page=1, budget=9.25):
    """Printable notes pages: every slide (and answer slide) of the Slides PDF with its on-screen notes.
    Short notes: 3 thumbnails across. Long notes (Units 1 to 3 and Lesson 6.2): one row each, thumbnail left, notes right.
    Page numbers are written as 'Page N' bottom center, counted from first_page (the Teacher Guide puts its plan page first)."""
    from playwright.sync_api import sync_playwright
    man, pg = pages_of(sdir)
    tmp = tempfile.mkdtemp(prefix='notes_')
    dr = day_ranges(sdir)
    dayof = {p: d['day'] for d in dr for p in range(d['start'], d['end'] + 1)}
    longest = max(len(ex.get('notes') or '') for p, a, f, r, ex in pg)
    wide = longest > 290          # long notes need the full page width
    items = []
    for p, a, f, r, ex in pg:
        items.append([dayof.get(p), _cell(p, a, (sdir, f), r, ex, tmp, dayof), 0.0])
    # measure each cell at its real width in Chrome, so pages are packed by true height (no guessing)
    meas = '<div class="page" style="height:auto"><div class="%s" style="width:100%%">%s</div></div>' % ('list' if wide else 'grid', ''.join(it[1] for it in items))
    mpath = os.path.join(tmp, 'm.html')
    open(mpath, 'w', encoding='utf-8').write('<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s%s</style></head><body>%s</body></html>' % (ROOT, CSS, NCSS, meas))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pm = b.new_page(); pm.goto('file://' + mpath); pm.wait_for_load_state('networkidle'); pm.evaluate('document.fonts.ready')
        hs = pm.evaluate("[...document.querySelectorAll('.cell')].map(c=>c.getBoundingClientRect().height/96)"); b.close()
    for it, h in zip(items, hs): it[2] = h
    total = len(pg)
    days_line = lambda cur: '<div class="dayline">%s</div>' % ''.join('<span%s>Day %d: slides %d to %d</span>' % (' class="on"' if d['day'] == cur else '', d['day'], d['start'], d['end']) for d in man['days'])
    while True:
        # pack: grid mode fills rows of 3, list mode stacks rows; a new Day starts a new page
        pages = []
        for d in dr:
            mine = [it for it in items if it[0] == d['day']]
            units = [mine[i:i + 1] for i in range(len(mine))] if wide else [mine[i:i + 3] for i in range(0, len(mine), 3)]
            cur, used = [], 0.0
            for u in units:
                h = max(x[2] for x in u) + .1
                if cur and used + h > budget - (0.4 if not pages else 0): pages.append((d, cur)); cur, used = [], 0.0
                cur.append(u); used += h
            if cur: pages.append((d, cur))
        out_pages = []
        for k, (d, rows) in enumerate(pages):
            first = not any(pp[0]['day'] == d['day'] for pp in pages[:k])
            head = '<div class="hd day"><b>%s: slides and notes</b><span>Day %d%s</span></div>' % (esc(title), d['day'], '' if first else ' (continued)')
            intro = '<div class="dayline" style="margin-top:-4px">Slide numbers match the slideshow (for example 8 of 66). These are the same notes the slideshow shows when you press Notes (or N). Kids never see them. The Slides PDF has one extra page for each answers slide.</div>' if k == 0 else ''
            if wide: bodyh = '<div class="list">%s</div>' % ''.join(c[1] for u in rows for c in u)
            else: bodyh = ''.join('<div class="grid">%s</div>' % ''.join(c[1] for c in u) for u in rows)
            out_pages.append('<section class="page">%s%s%s<div class="body">%s</div><div class="pn">Page %d</div></section>' % (head, intro, days_line(d['day']), bodyh, first_page + k))
        doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s%s</style></head><body>%s</body></html>' % (ROOT, CSS, NCSS, ''.join(out_pages))
        if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', doc)): raise SystemExit('dash in ' + out)
        path = os.path.join(tmp, 'n.html'); open(path, 'w', encoding='utf-8').write(doc)
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
            pgg = b.new_page(); pgg.goto('file://' + path); pgg.wait_for_load_state('networkidle'); pgg.evaluate('document.fonts.ready')
            over = pgg.evaluate("""[...document.querySelectorAll('.page')].filter(c=>c.querySelector('.body').scrollHeight>c.querySelector('.body').clientHeight+1).length""")
            if not over:
                pgg.pdf(path=os.path.join(ROOT, out) if not os.path.isabs(out) else out, format='Letter', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
                b.close(); return len(pages)
            if os.environ.get('IR_DEBUG'): print('overflow at budget', budget, pgg.evaluate("[...document.querySelectorAll('.page')].map(c=>{const bd=c.querySelector('.body');return [bd.scrollHeight,bd.clientHeight,[...c.querySelectorAll('.cell')].filter(x=>x.scrollHeight>x.clientHeight+1).map(x=>[x.scrollHeight,x.clientHeight])]}).slice(0,4)"))
            b.close()
        budget -= .25
        if budget < 4: raise SystemExit('%s: notes pages will not fit' % out)

def build(sdir, slides_out, notes_out, title, notes_only=False):
    n = None if notes_only else slides_pdf(sdir, slides_out)
    k = notes_pdf(sdir, notes_out, title)
    print('wrote %s, %s (%d pages)' % (slides_out if not notes_only else '(slides unchanged)', notes_out, k))
    return n, k

if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--notes-only']
    sdir, so, no = args[:3]
    title = args[3] if len(args) > 3 else json.load(open(os.path.join(ROOT, sdir, 'manifest.json')))['title']
    build(sdir, so, no, title, notes_only='--notes-only' in sys.argv)
