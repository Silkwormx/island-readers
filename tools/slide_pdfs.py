#!/usr/bin/env python3
"""Clean slideshow PDF + printable Teacher Notes PDF from a slide folder (Dec 11, 2026, Justine's format).

  python3 tools/slide_pdfs.py materials/unit6/slides/u62 materials/unit6/Lesson6.2_Slides.pdf materials/unit6/Lesson6.2_ed_Teacher_Notes.pdf

Reads manifest.json (slides, extras.notes, extras.reveal, days) and the slide JPGs the app plays.
  Slides PDF: one full-size 16:9 page per picture, nothing else on the page (a reveal picture is its own page,
              right after its slide). This is what goes on the projector.
  Teacher Notes PDF: portrait Letter, a small thumbnail of each page beside what to say and the error correction,
              about 4 per page. "Slide N" is always the page number in the Slides PDF.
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

def notes_pdf(sdir, out, title, per_page=6):
    from PIL import Image
    from playwright.sync_api import sync_playwright
    man, pg = pages_of(sdir)
    tmp = tempfile.mkdtemp(prefix='notes_')
    days = {p: d['day'] for d in day_ranges(sdir) for p in range(d['start'], d['end'] + 1)}
    rows = []
    for p, a, f, r, ex in pg:
        im = Image.open(os.path.join(ROOT, sdir, f)).convert('RGB'); im.thumbnail((520, 300))
        th = os.path.join(tmp, 't%03d.jpg' % p); im.save(th, quality=82)
        core, bl = short_notes(ex)
        name = ex.get('title') or ''
        if r:
            tx = '<div class="t">%s: answers</div><ul><li><b>Do:</b> tap from Slide %d to show answers.</li><li><b>Kids:</b> check and fix their own, then reread.</li></ul>' % (esc(name.rstrip('.!?')), p - 1)
        else:
            tag = '' if core is None else ('<span class="tag">Core</span>' if core else '<span class="tag x">Extra</span>')
            tx = '<div class="t">%s%s</div><ul>%s</ul>' % (tag, esc(name), ''.join('<li%s><b>%s:</b> %s</li>' % (' class="ec"' if lab == 'If stuck' else '', esc(lab), esc(t)) for lab, t in bl))
        rows.append((p, days.get(p), '<div class="row"><div class="th"><img src="file://%s"><div class="n">Slide %d%s</div></div><div class="tx">%s</div></div>' % (
            th, p, ' <i>(answer reveal)</i>' if r else '', tx)))
    total = len(pg)
    html_pages, i = [], 0
    while i < len(rows):
        chunk = rows[i:i + per_page]; i += per_page
        dlab = 'Day %s' % chunk[0][1] if chunk[0][1] else ''
        html_pages.append(chunk)
    def page_html(chunk, k, n):
        dset = sorted({c[1] for c in chunk if c[1]})
        return ('<section class="page"><div class="hd"><b>%s: Teacher Notes</b><span>%s &nbsp;|&nbsp; Slides %d to %d of %d</span></div>%s'
                '<div class="ft"><span>Island Readers. Slide numbers are the page numbers of the Slides PDF.</span><span>page %d of %d</span></div></section>') % (
            esc(title), esc(', '.join('Day %d' % d for d in dset)), chunk[0][0], chunk[-1][0], total, ''.join(c[2] for c in chunk), k, n)
    intro = ('<section class="page"><div class="hd"><b>%s: Teacher Notes</b><span>Print and follow along</span></div>'
             '<p style="font-size:14px;line-height:1.5;margin:6px 0 10px">Project the Slides PDF (or use the Slideshow button in the app). Each row here is one page of the Slides PDF: '
             'a small picture of the slide, and 2 or 3 quick bullets: what to say, what kids do, and a tip if a child gets stuck (red). <b>Core</b> slides are the 10-minute lesson; <b>Extra</b> slides are for when you have more time. '
             'An answer reveal is the same slide after one more tap.</p>%s</section>')
    dtab = ''.join('<tr><td style="padding:3px 10px;font-weight:700">Day %d</td><td style="padding:3px 10px">Slides %d to %d</td></tr>' % (d['day'], d['start'], d['end']) for d in day_ranges(sdir))
    first = intro % (esc(title), '<table style="font-size:14px;border-collapse:collapse">%s</table>' % dtab)
    n = len(html_pages) + 1
    body = first.replace('</section>', '<div class="ft"><span>Island Readers</span><span>page 1 of %d</span></div></section>' % n)
    body += ''.join(page_html(c, k + 2, n) for k, c in enumerate(html_pages))
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, CSS, body)
    if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', doc)): raise SystemExit('dash in ' + out)
    path = os.path.join(tmp, 'n.html'); open(path, 'w', encoding='utf-8').write(doc)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pgg = b.new_page(); pgg.goto('file://' + path); pgg.wait_for_load_state('networkidle'); pgg.evaluate('document.fonts.ready')
        over = pgg.evaluate("""[...document.querySelectorAll('.page')].map((p,i)=>{const r=p.getBoundingClientRect();const f=p.querySelector('.ft').getBoundingClientRect();
            let worst=0;p.querySelectorAll('.row').forEach(c=>{worst=Math.max(worst,c.getBoundingClientRect().bottom-f.top)});return worst>1?i+1:0}).filter(x=>x)""")
        if over: raise SystemExit('%s: notes run past the page on pages %s (lower per_page)' % (out, over))
        pgg.pdf(path=os.path.join(ROOT, out), format='Letter', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
        b.close()
    return n

def build(sdir, slides_out, notes_out, title):
    n = slides_pdf(sdir, slides_out)
    per = 6
    while True:
        try: k = notes_pdf(sdir, notes_out, title, per); break
        except SystemExit as e:
            if per <= 3 or 'run past' not in str(e): raise
            per -= 1
    print('wrote %s (%d pages), %s (%d pages, %d per page)' % (slides_out, n, notes_out, k, per))
    return n, k

if __name__ == '__main__':
    sdir, so, no = sys.argv[1:4]
    title = sys.argv[4] if len(sys.argv) > 4 else json.load(open(os.path.join(ROOT, sdir, 'manifest.json')))['title']
    build(sdir, so, no, title)
