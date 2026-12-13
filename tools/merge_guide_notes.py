#!/usr/bin/env python3
"""SUPERSEDED (Dec 13, 2026): tools/build_guide_from_slides.py now builds the whole Teacher Guide (one plan page + the slideshow with its notes).
Combine the Teacher Guide (lesson plan) and the thumbnail Teacher Notes into one PDF per lesson (Dec 12, 2026, Justine).
  python3 tools/merge_guide_notes.py
For every materials/unitN/Lesson*_Teacher_Guide.pdf that has a matching *_Teacher_Notes.pdf:
the guide pages come first, then the notes pages, written to the Teacher_Guide.pdf path.
Safe to run twice: a guide that already ends with the notes pages is left alone.
"""
import glob, os, re, subprocess, sys
import pikepdf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def text(path, i):
    return subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), path, '-'], capture_output=True, text=True).stdout

def main():
    for g in sorted(glob.glob(os.path.join(ROOT, 'materials/unit*/Lesson*_Teacher_Guide.pdf'))):
        n = g.replace('_Teacher_Guide.pdf', '_Teacher_Notes.pdf')
        if not os.path.exists(n): print('no notes:', g); continue
        gp, np_ = pikepdf.open(g), pikepdf.open(n)
        # already merged? the notes first page heading appears inside the guide
        head = text(n, 1).strip().split('\n')[0]
        if any(head and head in text(g, i) for i in range(1, len(gp.pages) + 1)):
            print('already merged:', os.path.relpath(g, ROOT)); continue
        out = pikepdf.new()
        out.pages.extend(gp.pages); out.pages.extend(np_.pages)
        out.save(g + '.tmp', compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
        os.replace(g + '.tmp', g)
        print('%s: %d guide + %d notes = %d pages, %d KB' % (os.path.relpath(g, ROOT), len(gp.pages), len(np_.pages), len(gp.pages) + len(np_.pages), os.path.getsize(g) // 1024))
main()
