#!/usr/bin/env python3
"""Units 11 and 12 slideshows in the Unit 3 style (IR-81, Dec 14, 2026).

  python3 tools/build_u1112_spark_slides.py            (all five lessons)
  python3 tools/build_u1112_spark_slides.py u111       (one lesson)

Same slide content and order as tools/build_u1012.py (slides_for), now drawn with the SPARK slide parts from
tools/build_spark_slides.py: a mission slide with Zip and Frill story art at the start of each day, a bottom strip
of S P A R K that lights the current step, a "Lesson X.Y . Day N" corner label and no step or cue pills.
Writes materials/unitN/slides/<key>/ (JPGs + manifest.json) and materials/unitN/LessonN.M_Slides.pdf.
Free tools only (Python, Pillow, Playwright, reportlab).
"""
import json, os, sys, types
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_spark_slides as bss
import build_kit_decks as K   # adds the shared slide CSS (word rows, family pills)
import build_u1012 as B       # slides_for(): the existing slide content
from build_spark_slides import esc, frame, art_slide
from PIL import Image
from reportlab.pdfgen import canvas as pdfcanvas
ROOT = bss.ROOT
bss.CSS += '.wrow .w{min-width:0;font-size:52px;padding:0 20px 8px}.wrow .chpill{min-width:150px;text-align:center}.wrows{gap:22px}'
LESSONS = {L['key']: L for L in B.LESSONS if L['unit'] in (11, 12)}
KICK = {11: 'Unit 11 Long A and E Teams', 12: 'Unit 12 Long O and I Teams'}
# one short mission per day, only taught words
MISSION = {
  'u111': ['Wait on the trail in the rain. Read the ai words.', 'Play in the bay all day. Read the ay words.', 'Stay and paint the cart. Read ai and ay words.'],
  'u112': ['Help Frill see the key in the tree. Read the ee words.', 'Find the bee on a leaf at the beach. Read the ea words.', 'Get the key from the sand. Read the ey words.'],
  'u121': ['Load the boat with toast, a coat, and soap. Read the oa words.', 'Help Zip find a hoe and a shoe. Read the oe words.', 'Get the toad off the boat. Read oa and oe words.'],
  'u122': ['Row the boat low in the bay. Read the ow words.', 'Make the glow show the way. Read the ow words.', 'Row to shore. Sort long o and short o.'],
  'u123': ['Light the way at night. Read the igh words.', 'Tie up the pie tin. Read the ie words.', 'Eat the pie in the bright light. Read ie and igh words.'],
}
STEP = {'I do': 'P', 'I do \u00b7 blend': 'P', 'We do \u00b7 blend': 'A', 'We do \u00b7 spell': 'A', 'You do \u00b7 read': 'A', 'You do \u00b7 spell': 'A',
        'Word families': 'A', 'Review': 'R', 'Written practice': 'R', 'Story': 'R', 'End check': 'R'}
ART_PAGE = [1, 3, 5]

def wordrow(line):
    ws = [w.strip() for w in line.split(',') if w.strip()]
    return '<div class="row %s">%s</div>' % ('big' if len(ws) <= 3 else 'mid', ''.join('<span class="w">%s</span>' % esc(w) for w in ws))

def body_for(kind, lines):
    if kind == 'Word families':
        rows = []
        for ln in lines:
            if ':' in ln:
                a, b = ln.split(':', 1)
                rows.append('<div class="wrow"><span class="chpill">%s</span>%s</div>' % (esc(a.strip()), ''.join('<span class="w">%s</span>' % esc(w.strip()) for w in b.split(','))))
            else:
                rows.append('<div class="say">%s</div>' % esc(ln))
        return '<div class="wrows">%s</div>' % ''.join(rows)
    if kind in ('Written practice', 'End check'):
        return ''.join('<div class="say big2">%s</div>' % esc(ln) for ln in lines)
    if kind == 'Story':
        return '<div class="say big2">%s</div><div class="sent" style="font-size:52px;padding:14px 40px">%s</div>' % (esc(lines[1]), esc(lines[2]))
    out = '<div class="say big2">%s</div>' % esc(lines[0])
    for r in lines[1:]:
        out += wordrow(r[len('Model: '):] if r.startswith('Model: ') else r)
    return out

def notes_for(kind, lines):
    if kind == 'Written practice': return 'Do: hand out the day page. Kids read, blend, spell, and sort. Walk around and check.'
    if kind == 'Story': return 'Say: "Let us read the story." Kids point and read each line after you.'
    if kind == 'End check': return 'Do: give the check with no help. Score in groups of 10.'
    return 'Say: "%s" Kids: repeat after you. If stuck: say the sound, then blend it again.' % lines[0]

def build_deck(key):
    L = LESSONS[key]
    Lx = dict(n=L['n'], key=key)
    allslides = B.slides_for(L)
    slides, starts = [], []
    for di, day in enumerate(L['dayPlan']):
        starts.append(len(slides) + 1)
        chips = ''.join('<span>%s</span>' % esc(c.strip()) for c in day['focus'].replace(' and ', ',').split(',') if c.strip() and len(c.strip()) <= 4)
        img = 'img/slides/mission/%s_p%02d.jpg' % (key, ART_PAGE[di])  # IR-81 fix: scene shrunk to the left so the card does not hide Frill
        inner = '<div class="kick">%s &middot; Day %d</div><h1>%s</h1><div class="today">%s</div><div class="mission"><b>Mission:</b> %s</div>' % (
            esc(KICK[L['unit']]), di + 1, esc(L['name']), chips, esc(MISSION[key][di]))
        slides.append(dict(html=art_slide(Lx, di + 1, 'S', img, inner, side='right'), notes='Say: "%s" Do: boards and markers ready.' % MISSION[key][di], title='Set Up: mission'))
        for (d2, kind, lines) in allslides:
            if d2 is not day: continue
            slides.append(dict(html=frame(Lx, di + 1, STEP[kind], body_for(kind, lines), title=kind.replace(' \u00b7 ', ': ')), notes=notes_for(kind, lines), title=kind))
    return L, slides, starts

def main():
    want = sys.argv[1:] or sorted(LESSONS)
    decks = {}
    for key in want:
        L, slides, starts = build_deck(key)
        decks[key] = types.SimpleNamespace(L=L, slides=[dict(html=s['html'], reveal=None) for s in slides], raw=slides, starts=starts)
    dash = [(k, i) for k, d in decks.items() for i, s in enumerate(d.raw) if '\u2014' in s['html'] or '\u2013' in s['html'] or '\u2014' in s['notes']]
    if dash: raise SystemExit('dash found %s' % dash)
    shots, over, pages = bss.render(decks)
    for key, d in decks.items():
        L = d.L
        outdir = os.path.join(ROOT, 'materials', 'unit%d' % L['unit'], 'slides', key)
        files = []
        for key2, n, suf, f in shots:
            if key2 != key: continue
            name = 'slide-%03d.jpg' % n
            Image.open(f).convert('RGB').save(os.path.join(outdir, name), quality=80, optimize=True, progressive=True); files.append(name)
        # the old deck had 29 slides; the new one has 32, so every old file name is overwritten (nothing is deleted)
        extras = {str(i + 1): dict(notes=s['notes'], title=s['title']) for i, s in enumerate(d.raw)}
        starts = d.starts + [len(files) + 1]
        days = [{'day': k + 1, 'label': L['dayPlan'][k]['label'], 'start': starts[k], 'end': starts[k + 1] - 1, 'page': starts[k]} for k in range(3)]
        man = {'title': 'Lesson %s \u00b7 %s' % (L['n'], L['name']), 'format': 'spark', 'count': len(files), 'days': days, 'slides': files, 'extras': extras}
        json.dump(man, open(os.path.join(outdir, 'manifest.json'), 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
        pdf = os.path.join(ROOT, 'materials', 'unit%d' % L['unit'], 'Lesson%s_Slides.pdf' % L['n'])
        c = pdfcanvas.Canvas(pdf, pagesize=(720, 405))
        for name in files:
            c.drawImage(os.path.join(outdir, name), 0, 0, 720, 405, preserveAspectRatio=True, anchor='c'); c.showPage()
        c.save()
        print(key, 'slides', len(files), 'days', [(x['start'], x['end']) for x in days], 'pdf', os.path.getsize(pdf) // 1024, 'KB')
    if over: print('check overflow pages:', [(pages[i][0], pages[i][1]) for i in over])

if __name__ == '__main__':
    main()
