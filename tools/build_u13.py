#!/usr/bin/env python3
"""Build Unit 13 (The oo Sounds) old-style lesson data (data_u13.js), Teacher Slides and printables.
Reuses the Units 10-12 builders in tools/build_u1012.py with the lessons in tools/u13_lessons.py.
Story pages and word pictures are painted separately (img/u131_p01.webp ..., img/u13pics/*.webp), so this
script does not draw them. Run from the repo root:  python3 tools/build_u13.py"""
import importlib.util, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(name):
    s = importlib.util.spec_from_file_location(name, os.path.join(ROOT, 'tools', name + '.py'))
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
B = load('build_u1012')
LESSONS = load('u13_lessons').LESSONS
UNITS = {13: {'name': 'The oo Sounds', 'sounds': 'oo \u00b7 u \u00b7 ew \u00b7 ui \u00b7 ue'}}

def main():
    B.reg_pdf_fonts()
    rows = [B.runtime(L) for L in LESSONS]
    payload = {'units': {str(k): v for k, v in UNITS.items()}, 'lessons': rows}
    head = ('/* Unit 13 lesson data (The oo Sounds: oo and u as in book, oo as in moon, ew ui ue).\n'
            '   Original Island Readers lessons, UFLI Foundations lessons 89-91 order. Built by tools/build_u13.py.\n'
            '   js/u1012.js adds these lessons to its older games (More games, Practice); data_gt_u13.js is the gem trail. */\n')
    open(os.path.join(ROOT, 'data_u13.js'), 'w', encoding='utf-8').write(head + 'window.IR_DATA_U13 = ' + json.dumps(payload, indent=1, ensure_ascii=False) + ';\n')
    unit_dir = os.path.join(ROOT, 'materials', 'unit13'); os.makedirs(unit_dir, exist_ok=True)
    for L in LESSONS:
        n = B.write_slides(L)
        for i, d in enumerate(L['dayPlan'], start=1):
            doc = B.Doc(os.path.join(unit_dir, 'Lesson%s_Day%d_Practice.pdf' % (L['n'], i)), 'Island Readers  \u00b7  Unit %d  \u00b7  Lesson %s  \u00b7  %s' % (L['unit'], L['n'], d['label']))
            B.day_page(doc, L, d, i); doc.save()
        B.check_pack(os.path.join(unit_dir, 'Lesson%s_Teacher_Led_Checks.pdf' % L['n']), L)
        B.wordlist(os.path.join(unit_dir, 'Lesson%s_WordList.pdf' % L['n']), L)
        print(L['key'], 'slides', n)
    name = UNITS[13]['name']
    doc = B.Doc(os.path.join(unit_dir, 'Unit13_Teacher_Led_Student_Sheets.pdf'), 'Island Readers  \u00b7  Unit 13  \u00b7  %s  \u00b7  day practice' % name)
    for L in LESSONS:
        for d in L['dayPlan']:
            B.day_page(doc, L, d, 0)
    doc.save()
    doc = B.Doc(os.path.join(unit_dir, 'Unit13_Teacher_Led_Checks_Combined.pdf'), 'Island Readers  \u00b7  Unit 13  \u00b7  %s  \u00b7  checks' % name)
    for L in LESSONS:
        c = doc.page(); B.pdf_rgb(c, B.INK); c.setFont('Andika-Bold', 18)
        c.drawString(48, 730, 'Lesson %s  \u00b7  %s' % (L['n'], L['name'])); c.setFont('Andika', 12); y = 690
        for i, it in enumerate(L['check'], start=1):
            c.drawString(56, y, '%d.  %s' % (i, it['word'])); y -= 22
        doc.c.showPage()
    doc.save()
    doc = B.Doc(os.path.join(unit_dir, 'Unit13_Independent_Worksheets.pdf'), 'Island Readers  \u00b7  Unit 13  \u00b7  %s  \u00b7  independent' % name)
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
    print('unit 13 data, slides and printables written')

if __name__ == '__main__':
    main()
