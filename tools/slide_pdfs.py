#!/usr/bin/env python3
"""Clean slideshow PDF + printable Teacher Notes PDF from a slide folder (Dec 11, 2026, Justine's format).

  python3 tools/slide_pdfs.py materials/unit6/slides/u62 materials/unit6/Lesson6.2_Slides.pdf materials/unit6/Lesson6.2_ed_Teacher_Notes.pdf

Reads manifest.json (slides, extras.notes, extras.reveal, days) and the slide JPGs the app plays.
  Slides PDF: one full-size 16:9 page per picture, nothing else on the page (a reveal picture is its own page,
              right after its slide). This is what goes on the projector.
  Teacher Notes PDF: portrait Letter, a small thumbnail of each page beside what to say and the error correction,
              a grid of thumbnails, 9 per page, grouped by Day, one short cue under each and a red If stuck on a few (Dec 11, 2026, thumbnail style). "Slide N" is always the page number in the Slides PDF.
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

GENERIC_CUE = {
    'setup': 'Boards and markers ready. Read the mission.', 'agenda': 'Point to each step of the map.',
    'warm': 'Point, everyone reads. Mix the order.', 'anchor': 'Say the big idea. Kids echo.',
    'model': 'Think aloud. Kids watch, then echo.', 'echo': 'My turn, your turn, row by row.',
    'heart': 'Say, spell in the air, say again.', 'heartcheck': 'Say, spell in the air, say again.',
    'ears': 'Say each word twice. Kids show fingers.', 'point': 'Say a word. Kids point and hold.',
    'build': 'Read the parts, then the whole word.', 'sort': 'Read the word. Kids show the house.',
    'read': 'Point and read together, then partners.', 'sent': 'Whisper read, then read together.',
    'timer': 'Start the timer. Read all six.', 'check': 'Kids answer on boards. Show.',
    'dict': 'Say the word. Kids tap, write, boards up.', 'sdict': 'Read the sentence once. Kids write it.',
    'story': 'Partners read a line each. Ask one question.', 'chant': 'Chant it together with the beat.',
    'reflect': 'Thumbs check: how did it go?', 'kudos': 'Name one thing they did well.',
    'which': 'Read the choices. Kids point to one.', 'beat': 'Beat the timer. Read it fast.',
    'chain': 'Change one part. Read each new word.', 'wedo': 'You read, kids echo, then together.',
    'fix': 'Find the mistake. Fix it together.', 'yesno': 'Real word? Kids show thumbs.',
    'scramble': 'Unscramble the parts. Read the word.', 'quick': 'Read each word. Mark right or not yet.',
    'mystery': 'Read the clue. Kids write the word.', 'song': 'Sing along and do the moves.',
    'silly': 'Read it, then laugh together.', 'joke': 'Read the joke together.', 'question': 'Ask one quick story question.',
    'list': 'Read the word list, row by row.',
}
STUCK_CLASSES = (('model',), ('sort', 'build', 'wedo', 'point'), ('dict', 'read', 'chain', 'which'))

def _words(t): return len(re.findall(r"[A-Za-z0-9'\-/]+", t))

def _clean(t):
    t = t.replace('"', '').replace('\u201c', '').replace('\u201d', '').strip()
    return re.sub(r'\s+', ' ', t)

def _fit(t, n=10):
    """First sentence, or first clause, if it fits in n words; otherwise ''."""
    ss = _sentences(t) or [t]
    for cand in (ss[0], re.split(r'[;:]| then | and ', ss[0])[0], re.split(r', ', ss[0])[0]):
        c = _clean(cand).rstrip(',;:')
        if c and _words(c) <= n and _words(c) >= 3: return c if c.endswith(('.', '!', '?')) else c + '.'
    return ''

def cue_for(ex):
    """One short line (at most 10 words): what to say or do. Falls back to a plain line for the slide type."""
    core, bl = short_notes(ex)
    d = dict(bl)
    for lab in ('Do', 'Say', 'Kids'):
        if lab in d:
            c = _fit(d[lab])
            if c: return c
    tok = (ex.get('token') or ex.get('phase') or '').split(':')[0]
    return GENERIC_CUE.get(tok, 'Read it together. Kids echo.')

def stuck_for(ex):
    core, bl = short_notes(ex)
    d = dict(bl)
    if 'If stuck' not in d: return ''
    t = _clean(d['If stuck'])
    ss = _sentences(t)
    out = ss[0] if ss else t
    if _words(out) > 16: out = re.split(r', ', out)[-1] if _words(re.split(r', ', out)[-1]) >= 4 else ' '.join(out.split()[:14])
    return out if out.endswith(('.', '!', '?')) else out + '.'

NCSS = r"""
.page{padding:.35in .4in .3in}
.grid{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:.12in .16in;flex:1;min-height:0}
.cell{display:flex;flex-direction:column;min-width:0;overflow:hidden}
.cell img{width:100%;aspect-ratio:16/9;object-fit:cover;border:1px solid #CDB49A;border-radius:6px;display:block}
.cell .n{font-size:13px;font-weight:700;margin-top:3px;display:flex;gap:6px;align-items:baseline}
.cell .n i{font-style:normal;font-weight:400;color:#7A6650;font-size:11px}
.cell .tag{font-size:9.5px;font-weight:700;border-radius:7px;padding:0 6px;background:#E3F4F1;color:#0E7C7C}
.cell .tag.x{background:#F1E4CC;color:#7A6650}
.cell .cue{font-size:12.5px;line-height:1.3;margin-top:2px}
.cell .stuck{font-size:11.5px;line-height:1.28;margin-top:3px;color:#8E2F4E;padding-left:7px;border-left:3px solid #C2456B}
.cell .stuck b{font-weight:700}
.dayline{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:#5C4A36;margin:-2px 0 8px}
.dayline span{background:#F4EAD6;border-radius:9px;padding:1px 9px}
.dayline span.on{background:#0E7C7C;color:#fff}
.hd.day b{color:#0E7C7C}
"""

def notes_pdf(sdir, out, title, per_page=9):
    from PIL import Image
    from playwright.sync_api import sync_playwright
    man, pg = pages_of(sdir)
    tmp = tempfile.mkdtemp(prefix='notes_')
    dr = day_ranges(sdir)
    dayof = {p: d['day'] for d in dr for p in range(d['start'], d['end'] + 1)}
    # which slides get a red If stuck tip: first of each class per day (model; sort/build/wedo/point; dict/read/chain/which)
    keep, seen = set(), set()
    for p, a, f, r, ex in pg:
        if r: continue
        base = (ex.get('token') or '').split(':')[0]
        for ci, cl in enumerate(STUCK_CLASSES):
            if base in cl and (dayof.get(p), ci) not in seen and stuck_for(ex):
                seen.add((dayof.get(p), ci)); keep.add(p)
    cells = []
    for p, a, f, r, ex in pg:
        im = Image.open(os.path.join(ROOT, sdir, f)).convert('RGB'); im.thumbnail((330, 186))
        th = os.path.join(tmp, 't%03d.jpg' % p); im.save(th, quality=62, optimize=True)
        if r:
            cue, tag, stuck = 'Tap again to show the answers.', '', ''
        else:
            core, _ = short_notes(ex)
            tag = '' if core is None else ('<span class="tag">Core</span>' if core else '<span class="tag x">Extra</span>')
            cue = cue_for(ex); stuck = stuck_for(ex) if p in keep else ''
        cells.append((dayof.get(p), '<div class="cell"><img src="file://%s"><div class="n">%d%s %s</div><div class="cue">%s</div>%s</div>' % (
            th, p, ' <i>answers</i>' if r else '', tag, esc(cue), '<div class="stuck"><b>If stuck:</b> %s</div>' % esc(stuck) if stuck else '')))
    total = len(pg)
    chunks = []
    for d in dr:
        mine = [c for c in cells if c[0] == d['day']]
        for i in range(0, len(mine), per_page): chunks.append((d, mine[i:i + per_page], i == 0))
    n = len(chunks)
    days_line = lambda cur: '<div class="dayline">%s</div>' % ''.join('<span%s>Day %d: slides %d to %d</span>' % (' class="on"' if d['day'] == cur else '', d['day'], d['start'], d['end']) for d in dr)
    pages = []
    for k, (d, ch, first) in enumerate(chunks, 1):
        head = '<div class="hd day"><b>%s: Teacher Notes</b><span>Day %d%s</span></div>' % (esc(title), d['day'], '' if first else ' (continued)')
        intro = (days_line(d['day']) + '<div class="dayline" style="margin-top:-4px">Slide numbers are the pages of the Slides PDF. Red notes are what to do if a child is stuck. Core is the 10-minute lesson; Extra is for more time.</div>') if k == 1 else ''
        pages.append('<section class="page">%s%s<div class="grid">%s</div><div class="ft"><span>Island Readers. Slide numbers match the Slides PDF (%d pages).</span><span>page %d of %d</span></div></section>' % (
            head, intro if k == 1 else days_line(d['day']), ''.join(c[1] for c in ch), total, k, n))
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s%s</style></head><body>%s</body></html>' % (ROOT, CSS, NCSS, ''.join(pages))
    if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', doc)): raise SystemExit('dash in ' + out)
    path = os.path.join(tmp, 'n.html'); open(path, 'w', encoding='utf-8').write(doc)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pgg = b.new_page(); pgg.goto('file://' + path); pgg.wait_for_load_state('networkidle'); pgg.evaluate('document.fonts.ready')
        over = pgg.evaluate("""[...document.querySelectorAll('.cell')].filter(c=>c.scrollHeight>c.clientHeight+1).length""")
        if over: raise SystemExit('%s: %d notes cells are cut off' % (out, over))
        pgg.pdf(path=os.path.join(ROOT, out), format='Letter', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
        b.close()
    return n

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
