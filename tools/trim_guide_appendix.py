#!/usr/bin/env python3
"""Drop the "Slide reference: Day N" and "Slide thumbnails: Day N" appendix pages from a Teacher Guide PDF (Dec 11, 2026).
The thumbnail Teacher Notes now cover every slide, so the guide no longer repeats them.
  python3 tools/trim_guide_appendix.py materials/unit7/Lesson7.1_Teacher_Guide.pdf ...
Only pages from the first "Slide reference" page to the end are removed, and only if every one of them is a reference, thumbnail or table-continuation page.
"""
import subprocess, sys
import pikepdf

def first_line(path, i):
    t = subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), path, '-'], capture_output=True, text=True).stdout.strip()
    return t.split('\n')[0] if t else ''

def trim(path):
    pdf = pikepdf.open(path, allow_overwriting_input=True)
    n = len(pdf.pages)
    lines = [first_line(path, i) for i in range(1, n + 1)]
    st = next((i for i, t in enumerate(lines) if t.startswith('Slide reference')), None)
    if st is None: print('no appendix:', path); return n, n
    if not all(t.startswith(('Slide reference', 'Slide thumbnails', '#')) for t in lines[st:]): raise SystemExit('unexpected page in appendix: ' + path)
    for i in range(n - 1, st - 1, -1): del pdf.pages[i]
    pdf.remove_unreferenced_resources()
    pdf.save(path, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
    return n, st

if __name__ == '__main__':
    for p in sys.argv[1:]:
        a, b = trim(p); print('%s: %d -> %d pages' % (p, a, b))
