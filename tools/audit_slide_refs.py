#!/usr/bin/env python3
"""Slide-match audit (IR-64): do the Teacher Materials files match the slides the app plays?

For every card in the Teacher Materials screen (js/screens.js) that has a Slideshow button, this finds the slides the app
plays (the manifest or slides.json behind the button) and checks:
  1. the Slideshow PDF exists and has one page per app slide,
  2. the PDF pages show the same slides (first, middle and last page compared with the app pictures),
  3. the day buttons agree (card days, the manifest days, and the IR.deckDays fallback),
  4. the Foundations team decks: letters.js pdf and the card deck are the same file.
Run: python3 tools/audit_slide_refs.py [--md report.md]   Exit code 1 if anything does not match.
"""
import json, os, re, subprocess, sys, tempfile, zipfile
from PIL import Image, ImageChops, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()

def cards():
    s = rd('js/screens.js'); out = []
    for line in s.split('\n'):
        m = re.search(r"board: '([^']+)'", line)
        if not m or 'title:' not in line and 'lesson:' not in line: continue
        g = lambda k: (re.search(k + r": '([^']+)'", line) or [None, None])[1]
        days = None
        dm = re.search(r"days: \[([\d, ]+)\]\.map", line) or re.search(r"days: (\d+)", line)
        if dm: days = len(dm.group(1).split(',')) if ',' in dm.group(1) or '[' in dm.group(0) else int(dm.group(1))
        elif "days: [{ label" in line: days = line.split('days: [')[1].split(']')[0].count('label')
        out.append(dict(name=g('lesson') or g('title'), sound=g('s'), board=m.group(1), deck=g('deck'), days=days))
    return out

def deck_days_fallback():
    s = rd('js/screens.js'); i = s.index('IR.deckDays = {'); j = s.index('\n  };', i)
    out = {}
    for m in re.finditer(r"(\w+): \[(.*?)\n    \]", s[i:j], re.S):
        out[m.group(1)] = [(int(a), int(b)) for a, b in re.findall(r"start: (\d+), end: (\d+)", m.group(2))]
    return out

def letters_slides():
    s = rd('js/foundation/letters.js'); i = s.index('const SLIDES = {'); j = s.index('\n  };', i)
    out = {}
    for m in re.finditer(r"(g\d): \{(.*?)\n    \}", s[i:j], re.S):
        img = re.search(r"images: '([^']+)'", m.group(2)); pdf = re.search(r"pdf: '([^']+)'", m.group(2))
        out[m.group(1)] = dict(images=img and img.group(1), pdf=pdf and pdf.group(1), days=len(re.findall(r"label:", m.group(2))))
    return out

def frames_of(man, base):
    """What a printed deck shows: each slide, then its tap-to-reveal picture if it has one (the PDFs print both)."""
    out = []; ex = man.get('extras') or {}
    for i, f in enumerate(man['slides'], 1):
        out.append(base + f if '/' not in f else f)
        r = (ex.get(str(i)) or {}).get('reveal')
        if isinstance(r, str): out.append(base + r if '/' not in r else r)
    return out

def app_slides(board, LS):
    m = re.match(r'#/teachers/slides/(\w+)$', board)
    man = None
    if m:
        k = m.group(1)
        if re.match(r'u\d\d$', k): base = 'materials/unit%s/slides/%s/' % (k[1], k); man = json.loads(rd(base + 'manifest.json'))
        elif re.match(r'u(1\d|2[0-2])\d$', k): base = 'materials/unit%s/slides/%s/' % (k[1:3], k); man = json.loads(rd(base + 'manifest.json'))  # js/u1012.js
        else: base = 'teachers/%s/' % k; man = json.loads(rd(base + 'slides.json'))
    m2 = re.match(r'#/foundation/slides/(g\d)$', board)
    if m2:
        k = m2.group(1); base = LS[k]['images']; man = json.loads(rd(base + 'manifest.json'))
    if man is None: return None, [], [], []
    files = [(base + f if '/' not in f else f) for f in man['slides']]
    return k, files, frames_of(man, base), man.get('days') or []

def pdf_pages(p):
    out = subprocess.run(['pdfinfo', os.path.join(ROOT, p)], capture_output=True, text=True).stdout
    m = re.search(r'Pages:\s+(\d+)', out); return int(m.group(1)) if m else 0

def thumb(im):
    return im.convert('L').resize((48, 27))

def page_img(pdf, n, tmp):
    pre = os.path.join(tmp, 'p%d' % n)
    subprocess.run(['pdftoppm', '-r', '30', '-png', '-f', str(n), '-l', str(n), '-singlefile', os.path.join(ROOT, pdf), pre], check=True)
    im = Image.open(pre + '.png'); w, h = im.size
    if h > w * 9 / 16 * 1.05: im = im.crop((0, 0, w, int(w * 9 / 16)))   # slide on top, speaker notes below
    return im

def diff(a, b):
    return ImageStat.Stat(ImageChops.difference(thumb(a), thumb(b))).mean[0]

def main():
    md = sys.argv[sys.argv.index('--md') + 1] if '--md' in sys.argv else None
    LS = letters_slides(); DD = deck_days_fallback(); rows = []; bad = 0
    tmp = tempfile.mkdtemp(prefix='audit_')
    for c in cards():
        key, files, frames, mdays = app_slides(c['board'], LS)
        if key is None: continue
        issues = []
        n = len(files)
        missing = [f for f in files if not os.path.exists(os.path.join(ROOT, f))]
        if missing: issues.append('%d app slide pictures missing' % len(missing))
        pages = None
        if not c['deck']:
            issues.append('no Slideshow PDF on the card')
        elif not os.path.exists(os.path.join(ROOT, c['deck'])):
            issues.append('Slideshow PDF file is missing: ' + c['deck'])
        else:
            pages = pdf_pages(c['deck']); nf = len(frames)
            if pages != nf: issues.append('PDF has %d pages, the app shows %d (%d slides + %d reveals)' % (pages, nf, n, nf - n))
            # every page, compared with the app picture at the same place
            pre = os.path.join(tmp, re.sub(r'\W', '_', c['deck']))
            subprocess.run(['pdftoppm', '-r', '20', '-png', os.path.join(ROOT, c['deck']), pre], check=True)
            imgs = sorted((f for f in os.listdir(tmp) if f.startswith(os.path.basename(pre) + '-')), key=lambda f: int(f.rsplit('-', 1)[1][:-4]))
            far = []
            for k, f in enumerate(imgs[:nf], 1):
                im = Image.open(os.path.join(tmp, f)); w, h = im.size
                if h > w * 9 / 16 * 1.05: im = im.crop((0, 0, w, int(w * 9 / 16)))   # slide on top, speaker notes below
                d = diff(im, Image.open(os.path.join(ROOT, frames[k - 1])))
                if d > 30: far.append('%d (diff %.0f)' % (k, d))
            if far: issues.append('%d PDF pages do not show the app slide in the same place: pages %s' % (len(far), ', '.join(far[:8]) + (' ...' if len(far) > 8 else '')))
        lesson_days = [d for d in mdays if not re.search('bonus', d.get('label', ''), re.I)]
        if c['days'] and mdays and c['days'] != len(lesson_days): issues.append('card shows %d day buttons, the slides have %d days' % (c['days'], len(lesson_days)))
        if key in DD and mdays and 'start' in mdays[0]:
            md_ = [(d['start'], d['end']) for d in mdays]
            if DD[key] != md_: issues.append('IR.deckDays fallback %s differs from the slide days %s' % (DD[key], md_))
        if key in LS and LS[key]['pdf'] and c['deck'] and LS[key]['pdf'] != c['deck']: issues.append('letters.js PDF %s differs from the card PDF' % LS[key]['pdf'])
        bad += bool([x for x in issues if not x.startswith('no Slideshow PDF')])
        rows.append((c['name'], key, n, len(frames), pages, c['deck'] or '', issues))
    lines = ['| Lesson | Slides key | App slides (+reveals) | PDF pages | Slideshow PDF | Result |', '|---|---|---|---|---|---|']
    for name, key, n, nf, pages, deck, issues in rows:
        lines.append('| %s | %s | %d (+%d) | %s | %s | %s |' % (name, key, n, nf - n, pages if pages is not None else '', deck, 'match' if not issues else ('note: ' if all(x.startswith('no Slideshow PDF') for x in issues) else 'MISMATCH: ') + '; '.join(issues)))
    text = '\n'.join(lines)
    print(text); print('\n%d of %d cards do not match the app slides' % (bad, len(rows)))
    if md: open(md, 'w', encoding='utf-8').write('# Slide-match audit\n\nGenerated by tools/audit_slide_refs.py.\n\n' + text + '\n\n%d of %d cards do not match the app slides. Cards marked note have no Slideshow PDF to compare.\n' % (bad, len(rows)))
    return 1 if bad else 0

if __name__ == '__main__':
    sys.exit(main())
