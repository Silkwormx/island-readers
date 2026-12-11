#!/usr/bin/env python3
"""Add a small bottom-center page footer "Lesson 7.1 · Page 3" to every worksheet PDF (Dec 12, 2026, Justine).
  python3 tools/add_worksheet_page_numbers.py
Covers the lesson Independent Practice PDFs, the Day practice PDFs, the older unit worksheet sets, the student sheets,
the Unit 4 ng/nk daily practice sheets and the Foundations Quick Sounds printables.
The page number counts within the lesson, so a page still makes sense when the worksheets are bound into one book.
On pages whose bottom center already holds a footer line, the new line goes just under it; on the Foundations pages it sits
in the colored bottom bar in white. Safe to run twice: pages that already carry the new footer are skipped.
"""
import glob, io, os, re, subprocess
import pikepdf
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pdfmetrics.registerFont(TTFont('Andika', '/usr/share/fonts/truetype/sand-box/google/Andika/Andika-Regular.ttf'))
MARK = 'IRPageNo'

def files():
    out = []
    for f in glob.glob(os.path.join(ROOT, 'materials/**/*.pdf'), recursive=True) + glob.glob(os.path.join(ROOT, 'teachers/**/*.pdf'), recursive=True) + glob.glob(os.path.join(ROOT, 'foundation/printables/*.pdf')):
        if '/slides/' in f: continue
        if re.search(r'practice|worksheet|sheets|quick', f, re.I): out.append(f)
    return sorted(out)

def page_texts(path):
    n = len(PdfReader(path).pages)
    return [subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), path, '-'], capture_output=True, text=True).stdout for i in range(1, n + 1)]

def labels(path, texts):
    """[(label, page number within that lesson)]"""
    base = os.path.basename(path)
    m = re.match(r'Lesson(\d+\.\d+)', base)
    fixed = 'Lesson ' + m.group(1) if m else None
    tm = re.search(r'Team(\d)_Quick_Sounds', base)
    um = re.search(r'Unit(\d+)_', base)
    unit = 'Unit ' + um.group(1) if um else None
    if 'teachers/ng/' in path: fixed = 'Lesson 4.1'
    if 'teachers/nk/' in path: fixed = 'Lesson 4.2'
    out, cur, cnt = [], None, {}
    for t in texts:
        if fixed: lab = fixed
        elif tm: lab = 'Team ' + tm.group(1)
        else:
            lm = re.search(r'Lesson (\d+\.\d+)', t)
            lab = 'Lesson ' + lm.group(1) if lm else (cur or unit or 'Island Readers')
        cur = lab
        cnt[lab] = cnt.get(lab, 0) + 1
        out.append((lab, cnt[lab]))
    return out

def stamp(path):
    from pypdf import PdfWriter
    src = PdfReader(path)
    if (src.metadata or {}).get('/' + MARK): return 'skip'
    writer = PdfWriter()
    writer.append(src)
    texts = page_texts(path)
    labs = labels(path, texts)
    foundation = 'foundation/' in path
    for i, page in enumerate(writer.pages):
        box = [float(x) for x in page.mediabox]
        W, H = box[2] - box[0], box[3] - box[1]
        lab, num = labs[i]
        text = '%s \u00b7 Page %d' % (lab, num)
        buf = io.BytesIO()
        c = canvas.Canvas(buf, pagesize=(W, H))
        size = 8.5
        c.setFont('Andika', size)
        if foundation:
            c.setFillColorRGB(1, 1, 1)
            y = 9 if H > 700 else 7
            if H < 600: y = 8
        else:
            c.setFillColorRGB(0x6E / 255, 0x5C / 255, 0x48 / 255)
            # centered footer line already present? then sit just below it
            y = 17
            xs = subprocess.run(['pdftotext', '-bbox', '-f', str(i + 1), '-l', str(i + 1), path, '-'], capture_output=True, text=True).stdout
            low = []
            for a, b, cc, d in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)"', xs):
                a, b, cc, d = map(float, (a, b, cc, d))
                if H - d < 40 and cc > W * 0.33 and a < W * 0.67: low.append(H - d)
            if low: y = 7.5
        c.drawCentredString(W / 2, y, text)
        c.save()
        buf.seek(0)
        page.merge_page(PdfReader(buf).pages[0])
    writer.add_metadata({MARK and '/' + MARK: '1'})
    writer.compress_identical_objects()
    with open(path + '.tmp', 'wb') as fh: writer.write(fh)
    os.replace(path + '.tmp', path)
    return len(writer.pages)

if __name__ == '__main__':
    fs = files()
    for f in fs:
        r = stamp(f)
        print(os.path.relpath(f, ROOT), r)
    print(len(fs), 'files')
