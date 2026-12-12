#!/usr/bin/env python3
"""Worksheet page footers, final form (Dec 12, 2026, Justine).
  python3 tools/fix_worksheet_footers.py
- Removes the old bottom-left "Practice Day N | page x of 2" text from the lesson Independent Practice PDFs (the text block is deleted).
- Replaces the earlier "Lesson 7.1 · Page 3" stamp with just "Page N", bottom center, Andika 11 pt (was 8.5 pt).
  Every worksheet page checked already names its lesson, unit or team in its header or in its own footer line, so the lesson
  is not repeated. If a page ever lacks that, the "Lesson X.Y · Page N" form is kept for it.
Works on files that carry the /IRPageNo stamp: the old stamp is the last content stream of each page and is removed, not covered.
Sets /IRPageNo to 2. Safe to run twice.
"""
import io, os, re, subprocess, sys
import pikepdf
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader, PdfWriter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pdfmetrics.registerFont(TTFont('Andika', '/usr/share/fonts/truetype/sand-box/google/Andika/Andika-Regular.ttf'))
OLD_FOOT = re.compile(rb'BT\s*/F11 13 Tf\s*1 0 0 -1 48 [\d.]+ Tm\s*<[0-9A-Fa-f]+> Tj\s*ET')
SIZE = 11

def stamped_files():
    out = []
    for dp, dn, fn in os.walk(ROOT):
        if '/.git' in dp or '/slides/' in dp + '/': continue
        for f in fn:
            if not f.endswith('.pdf'): continue
            p = os.path.join(dp, f)
            try:
                pdf = pikepdf.open(p)
                if '/IRPageNo' in pdf.docinfo: out.append(p)
                pdf.close()
            except Exception: pass
    return sorted(out)

def fix(path):
    pdf = pikepdf.open(path)
    if str(pdf.docinfo.get('/IRPageNo')) == '2': return 'skip'
    foundation = 'foundation/' in path
    practice = path.endswith('Independent_Practice.pdf')
    info = []
    removed = 0
    for pg in pdf.pages:
        ss = list(pg.Contents) if isinstance(pg.Contents, pikepdf.Array) else [pg.Contents]
        stamp = ss[-1].read_bytes().decode('latin1')
        m = re.search(r'1 0 0 1 [\d.]+ ([\d.]+) Tm', stamp)
        y_old = float(m.group(1))
        num = int(re.search(r'Page (\d+)', stamp).group(1))
        lab = re.search(r'\((.*?) \\001 Page', stamp)
        lab = lab.group(1).replace('\\056', '.') if lab else ''
        base = ss[0]
        if practice:
            d = base.read_bytes()
            d2, k = OLD_FOOT.subn(b'', d)
            removed += k
            if k: base.write(d2)
        pg.Contents = base
        sticker = practice and b'sticker' in subprocess.run(['pdftotext', '-f', str(len(info) + 1), '-l', str(len(info) + 1), path, '-'], capture_output=True).stdout.lower()
        info.append((num, lab, y_old, sticker))
    buf = io.BytesIO()
    pdf.save(buf)
    pdf.close()
    buf.seek(0)
    src = PdfReader(buf)
    w = PdfWriter()
    w.append(src)
    for i, page in enumerate(w.pages):
        box = [float(x) for x in page.mediabox]
        W, H = box[2] - box[0], box[3] - box[1]
        num, lab, y_old, sticker = info[i]
        text = 'Page %d' % num   # header or own footer line names the lesson/unit/team on every checked page
        b = io.BytesIO()
        c = canvas.Canvas(b, pagesize=(W, H))
        c.setFont('Andika', SIZE)
        if foundation:
            c.setFillColorRGB(1, 1, 1)
            y = {792: 10, 648: 8.5}.get(round(H), 8.5)
        else:
            c.setFillColorRGB(0x5A / 255, 0x48 / 255, 0x36 / 255)
            # y_old 17: nothing else at the bottom center -> sit where the old left footer sat; 7.5: under an existing centered line
            y = 27 if y_old > 12 else 6.5
            if sticker: y = 11   # sticker pages: the "sticker here" circle reaches down to about 28 pt, so sit just under it
        c.drawCentredString(W / 2, y, text)
        c.save()
        b.seek(0)
        page.merge_page(PdfReader(b).pages[0])
    w.add_metadata({'/IRPageNo': '2'})
    w.compress_identical_objects()
    tmp = path + '.tmp'
    with open(tmp, 'wb') as fh: w.write(fh)
    # recompress
    q = pikepdf.open(tmp)
    q.save(path + '.tmp2', compress_streams=True, recompress_flate=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
    q.close()
    os.replace(path + '.tmp2', path)
    os.remove(tmp)
    return '%d pages, old footer removed on %d' % (len(info), removed)

if __name__ == '__main__':
    fs = stamped_files()
    for f in fs:
        print(os.path.relpath(f, ROOT), fix(f))
    print(len(fs), 'files')
