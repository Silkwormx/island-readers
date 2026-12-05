#!/usr/bin/env python3
"""Build Unit 15 (Sliding Vowels) old-style lesson data (data_u15.js), Teacher Slides and printables.
Reuses the Units 10-12 builders in tools/build_u1012.py with the lessons in tools/u15_lessons.py.
Story pages and word pictures are painted separately (img/u151_p01.webp ..., img/u15pics/*.webp), so this
script does not draw them. Run from the repo root:  python3 tools/build_u15.py"""
import importlib.util, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(name):
    s = importlib.util.spec_from_file_location(name, os.path.join(ROOT, 'tools', name + '.py'))
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
B = load('build_u1012')
LESSONS = load('u15_lessons').LESSONS
UNITS = {15: {'name': 'Sliding Vowels', 'sounds': 'oi \u00b7 oy \u00b7 ou \u00b7 ow'}}

def main():
    B.reg_pdf_fonts()
    rows = [B.runtime(L) for L in LESSONS]
    payload = {'units': {str(k): v for k, v in UNITS.items()}, 'lessons': rows}
    head = ('/* Unit 15 lesson data (Sliding Vowels: oi oy, ou as in out, ow as in cow).\n'
            '   Original Island Readers lessons, UFLI Foundations order after lessons 92-93. Built by tools/build_u15.py.\n'
            '   js/u1012.js adds these lessons to its older games (More games, Practice); data_gt_u15.js is the gem trail. */\n')
    open(os.path.join(ROOT, 'data_u15.js'), 'w', encoding='utf-8').write(head + 'window.IR_DATA_U15 = ' + json.dumps(payload, indent=1, ensure_ascii=False) + ';\n')
    unit_dir = os.path.join(ROOT, 'materials', 'unit15'); os.makedirs(unit_dir, exist_ok=True)
    for L in LESSONS:
        n = B.write_slides(L)
        for i, d in enumerate(L['dayPlan'], start=1):
            doc = B.Doc(os.path.join(unit_dir, 'Lesson%s_Day%d_Practice.pdf' % (L['n'], i)), 'Island Readers  \u00b7  Unit %d  \u00b7  Lesson %s  \u00b7  %s' % (L['unit'], L['n'], d['label']))
            B.day_page(doc, L, d, i); doc.save()
        B.check_pack(os.path.join(unit_dir, 'Lesson%s_Teacher_Led_Checks.pdf' % L['n']), L)
        B.wordlist(os.path.join(unit_dir, 'Lesson%s_WordList.pdf' % L['n']), L)
        print(L['key'], 'slides', n)
    name = UNITS[15]['name']
    doc = B.Doc(os.path.join(unit_dir, 'Unit15_Teacher_Led_Student_Sheets.pdf'), 'Island Readers  \u00b7  Unit 15  \u00b7  %s  \u00b7  day practice' % name)
    for L in LESSONS:
        for d in L['dayPlan']:
            B.day_page(doc, L, d, 0)
    doc.save()
    doc = B.Doc(os.path.join(unit_dir, 'Unit15_Teacher_Led_Checks_Combined.pdf'), 'Island Readers  \u00b7  Unit 15  \u00b7  %s  \u00b7  checks' % name)
    for L in LESSONS:
        c = doc.page(); B.pdf_rgb(c, B.INK); c.setFont('Andika-Bold', 18)
        c.drawString(48, 730, 'Lesson %s  \u00b7  %s' % (L['n'], L['name'])); c.setFont('Andika', 12); y = 690
        for i, it in enumerate(L['check'], start=1):
            c.drawString(56, y, '%d.  %s' % (i, it['word'])); y -= 22
        doc.c.showPage()
    doc.save()
    doc = B.Doc(os.path.join(unit_dir, 'Unit15_Independent_Worksheets.pdf'), 'Island Readers  \u00b7  Unit 15  \u00b7  %s  \u00b7  independent' % name)
    for L in LESSONS:
        c = doc.page(); B.pdf_rgb(c, B.INK); c.setFont('Andika-Bold', 18)
        c.drawString(48, 730, 'Lesson %s  \u00b7  sort and write' % L['n']); c.setFont('Andika', 12)
        c.drawString(48, 700, 'Read the word. Write it under the family it belongs to.'); y, x = 660, 56
        for it in L['sort']:
            if x > 480: x = 56; y -= 28
            B.draw_bits(c, x, y, it['word'], 16, focus_part=L['focus'][0]); x += 90
        y -= 40; bw = 500 / max(1, len(L['bins']))
        for j, b in enumerate(L['bins']):
            B.pdf_rgb(c, B.TEAL); c.setFont('Andika-Bold', 14); c.drawString(48 + j * bw, y, b['label'][:18])
        doc.c.showPage()
    doc.save()
    print('unit 15 data, slides and printables written')

if __name__ == '__main__':
    main()
