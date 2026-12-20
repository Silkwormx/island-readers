#!/usr/bin/env python3
"""materials/kits.json: which teacher files exist for each lesson (Dec 11, 2026).

  python3 tools/build_kits_manifest.py

The app's "Slides & Printables" button reads this and shows only files that exist. Scans materials/unit*/ for
Lesson<N.M>_Slides.pdf, Lesson<N.M>[_tag]_Teacher_Guide.pdf (the guide now includes the thumbnail Teacher Notes), _Independent_Practice.pdf, _Assessments.pdf,
plus the slide folder (materials/unitN/slides/u<NM>/manifest.json) the in-app slideshow plays. Run it after building a kit.
"""
import glob, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KINDS = [('slides', 'Slideshow', r'_Slides\.pdf$'), ('guide', 'Teacher Guide (lesson plan and slide tips)', r'_Teacher_Guide\.pdf$'),
         ('practice', 'Worksheets (3 days)', r'_Independent_Practice\.pdf$'), ('tests', 'Assessments: pretest and end of unit', r'_Assessments\.pdf$')]
KEY_FIX = {'u52': 'u53'}   # Lesson 5.2 keeps the app key u53 (its audio and saved stars use it)
def main():
    lessons = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'materials', 'unit*', 'Lesson*.pdf'))):
        rel = os.path.relpath(f, ROOT); name = os.path.basename(f)
        m = re.match(r'Lesson(\d+)\.(\d+)', name)
        if not m: continue
        for k, title, pat in KINDS:
            if re.search(pat, name):
                key = 'u%s%s' % (m.group(1), m.group(2))
                key = KEY_FIX.get(key, key)
                L = lessons.setdefault(key, {'lesson': '%s.%s' % (m.group(1), m.group(2)), 'unit': int(m.group(1)), 'files': []})
                L['files'].append({'kind': k, 'title': title, 'href': rel})
    for key, L in lessons.items():
        u = L['unit']
        up = 'materials/unit%d/Unit%d_Assessment_Pack.pdf' % (u, u)
        if os.path.exists(os.path.join(ROOT, up)) and not any(x['kind'] == 'tests' for x in L['files']):
            L['files'].append({'kind': 'tests', 'title': 'Unit %d Tests (pretest and end of unit)' % u, 'href': up})
    out = []
    for key, L in sorted(lessons.items(), key=lambda kv: (kv[1]['unit'], int(kv[1]['lesson'].split('.')[1]))):
        kinds = {x['kind'] for x in L['files']}
        if not ({'guide', 'practice', 'tests'} & kinds): continue   # only lessons with a teacher kit
        L['files'].sort(key=lambda x: [k for k, _, _ in KINDS].index(x['kind']))
        sd = 'materials/unit%d/slides/%s/manifest.json' % (L['unit'], key)
        if os.path.exists(os.path.join(ROOT, sd)): L['slideshow'] = '#/teachers/slides/' + key
        out.append(dict(key=key, **L))
    json.dump({'about': 'Teacher kit files per lesson. Built by tools/build_kits_manifest.py. Only files that exist are listed.', 'lessons': out},
              open(os.path.join(ROOT, 'materials', 'kits.json'), 'w'), indent=1)
    print('kits.json:', ', '.join('%s (%d files)' % (l['key'], len(l['files'])) for l in out))
if __name__ == '__main__': main()
