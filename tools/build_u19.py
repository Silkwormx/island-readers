#!/usr/bin/env python3
"""Build Unit 19 (Suffixes) old-style lesson data (data_u19.js), Teacher Slides and printables.
Reuses tools/build_u1012.py with tools/u19_lessons.py. Story pages and word pictures are painted
separately. Run from the repo root:  python3 tools/build_u19.py

Slides and day sheets use Model / Together / Your turn, never I do / We do / You do, and never
start an instruction with Listen.
"""
import importlib.util, json, os
from reportlab.pdfbase import pdfmetrics
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(name):
    s = importlib.util.spec_from_file_location(name, os.path.join(ROOT, 'tools', name + '.py'))
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
B = load('build_u1012')
LESSONS = load('u19_lessons').LESSONS
UNITS = {19: {'name': 'Suffixes', 'sounds': '-er \u00b7 -est \u00b7 -ly \u00b7 -ful'}}

def slides_for(L):
    slides = []
    for day in L['dayPlan']:
        fam = []
        for name, words in day['families']:
            fam.append(name + ': ' + ', '.join(words))
        slides.append((day, 'Model', [day['teach'], 'The words: ' + ', '.join(day['ido'])]))
        slides.append((day, 'Model · blend', ['Blend each word. Touch the team, then say it fast.', ', '.join(day['ido'])]))
        slides.append((day, 'Together · blend', ['Say it with the class.', ', '.join(day['wedo'])]))
        slides.append((day, 'Together · spell', ['Spell it together. Say each sound, then write.', ', '.join(day['spell'])]))
        slides.append((day, 'Your turn · read', ['Read the words on your own.', ', '.join(day['youdo'])]))
        slides.append((day, 'Your turn · spell', ['The teacher says the word. Students write it.', ', '.join(day['spell'])]))
        slides.append((day, 'Word families', fam or ['Read the family.']))
        slides.append((day, 'Review', ['Mix in words you already know.', ', '.join(day['review'])]))
        slides.append((day, 'Written practice', ['Day page: read, blend, spell, and sort.', 'Lesson %s  ·  %s' % (L['n'], day['label'])]))
    slides.append((L['dayPlan'][-1], 'Story', ['Read the story.', L['storyTitle'], L['story'][0]['text']]))
    slides.append((L['dayPlan'][-1], 'End check', ["Zip's Check. The student taps the word they hear.", '10 words. No help during the check.']))
    return slides

def day_page(doc, L, day, index):
    c = doc.page()
    B.pdf_rgb(c, B.ORANGE)
    c.roundRect(48, 724, 220, 28, 10, fill=1, stroke=0)
    c.setFillColorRGB(1, 1, 1); c.setFont('Andika-Bold', 12)
    c.drawCentredString(158, 733, 'Lesson %s  ·  %s' % (L['n'], day['label']))
    B.pdf_rgb(c, B.INK); c.setFont('Andika-Bold', 22)
    c.drawString(48, 688, day['focus'])
    c.setFont('Andika', 12)
    y = 664
    import textwrap
    for line in textwrap.wrap(day['teach'], 95):
        c.drawString(48, y, line); y -= 16
    c.setFont('Andika', 12); c.drawString(48, y, 'Name:')
    c.line(96, y - 2, 340, y - 2)
    c.drawString(360, y, 'Date:'); c.line(400, y - 2, 560, y - 2)
    y -= 36
    sections = [
        ('Model  ·  read with the teacher', day['ido']),
        ('Together  ·  blend, then write', day['wedo']),
        ('Your turn  ·  read on your own', day['youdo']),
    ]
    focus = day['focus'].split(' ')[0].lower().lstrip('-')
    if focus not in ('air', 'are', 'ear', 'ai', 'ay', 'ee', 'ea', 'ey', 'oa', 'oe', 'ow', 'ie', 'igh', 'ei', 'eigh', 'ew', 'ough', 'ce', 'ci', 'cy', 'ge', 'gi', 'gy', 'kn', 'wr', 'mb', 'gn', 'gh', 'er', 'est', 'ly', 'ful'):
        focus = L['focus'][0]
    for title, words in sections:
        B.pdf_rgb(c, B.TEAL); c.setFont('Andika-Bold', 14); c.drawString(48, y, title); y -= 28
        x = 56
        for w in words:
            if x > 460:
                x = 56; y -= 32
            B.draw_bits(c, x, y, w, 20, focus_part=focus)
            x += pdfmetrics.stringWidth(w, 'Andika-Bold', 20) + 28
        y -= 40
    B.pdf_rgb(c, B.TEAL); c.setFont('Andika-Bold', 14); c.drawString(48, y, 'Your turn  ·  spell. Your teacher says the word.'); y -= 28
    for i, w in enumerate(day['spell']):
        B.pdf_rgb(c, B.INK); c.setFont('Andika', 12); c.drawString(56, y, '%d.' % (i + 1))
        c.setStrokeColorRGB(0.9, 0.84, 0.7); c.line(80, y - 2, 280, y - 2)
        y -= 28
    y -= 6
    B.pdf_rgb(c, B.TEAL); c.setFont('Andika-Bold', 14); c.drawString(48, y, 'Review'); y -= 24
    B.pdf_rgb(c, B.INK); c.setFont('Andika', 13)
    c.drawString(56, y, 'Read: ' + ', '.join(day['review'])); y -= 22
    fam = ';  '.join(name + ' ' + ' '.join(ws) for name, ws in day['families'])
    for line in [fam[i:i + 80] for i in range(0, len(fam), 80)][:3]:
        c.drawString(56, y, line); y -= 16
    doc.c.showPage()

def main():
    B.slides_for = slides_for
    B.day_page = day_page
    B.reg_pdf_fonts()
    rows = [B.runtime(L) for L in LESSONS]
    payload = {'units': {str(k): v for k, v in UNITS.items()}, 'lessons': rows}
    head = ('/* Unit 19 lesson data (Suffixes).\n'
            '   Original Island Readers lessons, UFLI Foundations order after Silent Letters. Built by tools/build_u19.py.\n'
            '   js/u1012.js adds these lessons to its older games (More games, Practice); data_gt_u19.js is the gem trail. */\n')
    open(os.path.join(ROOT, 'data_u19.js'), 'w', encoding='utf-8').write(head + 'window.IR_DATA_U19 = ' + json.dumps(payload, indent=1, ensure_ascii=False) + ';\n')
    unit_dir = os.path.join(ROOT, 'materials', 'unit19'); os.makedirs(unit_dir, exist_ok=True)
    for L in LESSONS:
        n = B.write_slides(L)
        for i, d in enumerate(L['dayPlan'], start=1):
            doc = B.Doc(os.path.join(unit_dir, 'Lesson%s_Day%d_Practice.pdf' % (L['n'], i)), 'Island Readers  \u00b7  Unit %d  \u00b7  Lesson %s  \u00b7  %s' % (L['unit'], L['n'], d['label']))
            B.day_page(doc, L, d, i); doc.save()
        B.check_pack(os.path.join(unit_dir, 'Lesson%s_Teacher_Led_Checks.pdf' % L['n']), L)
        B.wordlist(os.path.join(unit_dir, 'Lesson%s_WordList.pdf' % L['n']), L)
        print(L['key'], 'slides', n)
    name = UNITS[19]['name']
    doc = B.Doc(os.path.join(unit_dir, 'Unit19_Teacher_Led_Student_Sheets.pdf'), 'Island Readers  \u00b7  Unit 19  \u00b7  %s  \u00b7  day practice' % name)
    for L in LESSONS:
        for d in L['dayPlan']:
            B.day_page(doc, L, d, 0)
    doc.save()
    doc = B.Doc(os.path.join(unit_dir, 'Unit19_Teacher_Led_Checks_Combined.pdf'), 'Island Readers  \u00b7  Unit 19  \u00b7  %s  \u00b7  checks' % name)
    for L in LESSONS:
        c = doc.page(); B.pdf_rgb(c, B.INK); c.setFont('Andika-Bold', 18)
        c.drawString(48, 730, 'Lesson %s  \u00b7  %s' % (L['n'], L['name'])); c.setFont('Andika', 12); y = 690
        for i, it in enumerate(L['check'], start=1):
            c.drawString(56, y, '%d.  %s' % (i, it['word'])); y -= 22
        doc.c.showPage()
    doc.save()
    doc = B.Doc(os.path.join(unit_dir, 'Unit19_Independent_Worksheets.pdf'), 'Island Readers  \u00b7  Unit 19  \u00b7  %s  \u00b7  independent' % name)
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
    print('unit 19 data, slides and printables written')

if __name__ == '__main__':
    main()
