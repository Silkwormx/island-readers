#!/usr/bin/env python3
"""Unit 3 style mission slide for each Foundations team deck (IR-81, Dec 14, 2026).

  python3 tools/build_foundation_missions.py

Writes materials/team1/mission.jpg ... materials/team7/mission.jpg. The app (js/foundation/letters.js, SLIDES[...].mission)
shows it as the first slide of the team deck. Art is existing story-scene art from Units 1 and 2 (no new images).
Uses the slide parts of tools/build_spark_slides.py. Free tools only.
"""
import os, sys, types
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_spark_slides as bss
import build_kit_decks as K   # shared slide CSS
from build_spark_slides import esc, art_slide
from PIL import Image
ROOT = bss.ROOT
TEAMS = {
  1: ('m s a t', ['m', 's', 'a', 't'], 'img/slides/u1/u11_setup.webp', 'Help Zip read the map. Say m, s, a, t.'),
  2: ('p f i n', ['p', 'f', 'i', 'n'], 'img/slides/u1/u12_setup.webp', 'Dig in the sand with Zip and Frill. Find p, f, i, n.'),
  3: ('o d c u', ['o', 'd', 'c', 'u'], 'img/slides/u1/u13_setup.webp', 'Run with the dog. Find o, d, c, u.'),
  4: ('g b e k', ['g', 'b', 'e', 'k'], 'img/slides/u1/u14_setup.webp', 'Ring the bell on the hill. Find g, b, e, k.'),
  5: ('h r l w', ['h', 'r', 'l', 'w'], 'img/slides/u2/u21_setup.webp', 'Get the flag on the hill. Find h, r, l, w.'),
  6: ('j y x q', ['j', 'y', 'x', 'q'], 'img/slides/u2/u22_setup.webp', 'Tap the drum with Zip and Frill. Find j, y, x, q.'),
  7: ('v z', ['v', 'z'], 'img/slides/u2/u23_setup.webp', 'Run up the steps. Find v and z.'),
}
slides = []
for n, (name, chips, art, mission) in TEAMS.items():
    inner = '<div class="kick">Foundations Letters</div><h1>Team %d</h1><div class="today">%s</div><div class="mission"><b>Mission:</b> %s</div>' % (
        n, ''.join('<span>%s</span>' % esc(c) for c in chips), esc(mission))
    h = art_slide(dict(n='X'), 1, 'S', art, inner, side='right').replace('Lesson X &middot; Day 1', 'Foundations &middot; Team %d' % n)
    slides.append(dict(html=h, reveal=None))
deck = types.SimpleNamespace(slides=slides)
shots, over, pages = bss.render({'fnd': deck})
for key, n, suf, f in shots:
    out = os.path.join(ROOT, 'materials', 'team%d' % n, 'mission.jpg')
    Image.open(f).convert('RGB').save(out, quality=82, optimize=True, progressive=True)
    print('wrote', out, os.path.getsize(out) // 1024, 'KB')
