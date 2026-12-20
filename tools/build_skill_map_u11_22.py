#!/usr/bin/env python3
"""1-page Student Phonics Skill Map (Units 11 to 22). Same design as tools/build_skill_map.py.

Writes materials/Units11-22_Student_Phonics_Skill_Map.pdf (and optional extra path via argv[1]).
Free tools only: Pillow, Playwright (headless Chrome), Andika (OFL).
"""
import html, os, re, shutil, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'materials', 'Units11-22_Student_Phonics_Skill_Map.pdf')
esc = lambda s: html.escape(str(s), quote=True)

ROWS = [
  (11, 'Long a and Long e', ['ai', 'ay', 'ee', 'ea', 'ey', 'rev']),
  (12, 'Long o and Long i', ['oa', 'oe', 'ow', 'igh', 'ie', 'rev']),
  (13, 'oo, ew, ui, and ue', ['book', 'u', 'moon', 'ew', 'ui', 'ue']),
  (14, 'aw, au, augh, ea (bread)', ['aw', 'au', 'augh', 'ea', 'rev']),
  (15, 'oi, oy, ou, and ow', ['oi', 'oy', 'ou', 'ow', 'rev']),
  (16, 'eigh, ei, ew, and ough', ['eigh', 'ei', 'ew', 'ough', 'rev']),
  (17, 'Soft c and Soft g', ['ce', 'ge', 'gi', 'rev']),
  (18, 'Silent Letters', ['kn', 'wr', 'mb', 'gn', 'gh', 'rev']),
  (19, 'Suffixes -er, -est, -ly, -ful', ['-er', '-est', '-ly', '-ful']),
  (20, 'Doubling, Drop e, y to i', ['dbl', 'drop-e', 'y-i', 'rev']),
  (21, 'Prefixes un-, dis-, re-, pre-', ['un-', 'dis-', 're-', 'pre-', 'rev']),
  (22, 'Suffixes -tion, -ture, -ment', ['-tion', '-ture', '-ment', 'rev']),
]

CSS = r"""
@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Andika,sans-serif;font-variant-ligatures:none;font-feature-settings:"liga" 0,"clig" 0;color:#2B2540;background:#FFF8EC}
.page{width:8.5in;height:11in;padding:.4in .45in .32in;background:#FFF8EC;position:relative;overflow:hidden;display:flex;flex-direction:column}
.hd{display:flex;align-items:center;gap:12px;border-bottom:3px solid #E8D6B8;padding-bottom:7px;margin-bottom:8px}
.hd img{width:46px;height:46px;border-radius:50%;object-fit:cover;border:3px solid #fff;box-shadow:0 2px 0 #E8D6B8}
.hd .t{font-size:13.5px;font-weight:700;color:#7A6650;line-height:1.2}
.hd .t b{display:block;font-size:22px;color:#2B2540}
.pill{margin-left:auto;background:#0E7C7C;color:#fff;font-weight:700;font-size:12.5px;border-radius:14px;padding:3px 13px;white-space:nowrap}
.meta{display:grid;grid-template-columns:1.3fr 1.1fr .8fr;gap:18px;font-size:14px;font-weight:700;color:#5A4A3A;margin-bottom:6px}
.meta span{display:flex;align-items:flex-end}
.meta i{flex:1;border-bottom:2px solid #9A8670;margin-left:7px;height:18px}
.legend{background:#EAF6F3;border:1.8px solid #0E7C7C;border-radius:10px;padding:5px 12px;font-size:12.5px;color:#1D4F4F;margin-bottom:9px}
table{border-collapse:collapse;width:100%;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 0 #E8D6B8}
th,td{border:1.4px solid #CDB49A;padding:4px 5px;vertical-align:middle}
th{background:#F4EAD6;font-size:11.5px;font-weight:700;color:#4A3B2C;text-align:center;line-height:1.2}
.sub th{background:#FBF4E6;font-size:10.5px;padding:2px 3px;color:#6E5A45}
tbody tr{height:.585in}
tbody tr:nth-child(even){background:#FFFDF9}
td.u{text-align:left;padding:4px 8px;width:1.68in}
td.u b{display:block;font-size:13.5px;color:#2B2540;line-height:1.15}
td.u small{display:block;font-size:10.5px;color:#6E5A45;line-height:1.2}
td.sc{width:.4in;text-align:center;font-size:10px;color:#B5A18A;vertical-align:bottom;padding-bottom:5px}
td.sk{text-align:left;padding:4px 7px;width:2.35in}
.tags{display:flex;flex-wrap:wrap;gap:4px 5px}
.tag{display:inline-block;border:1.5px solid #8A7660;border-radius:12px;padding:1px 8px;font-size:11.5px;font-weight:700;color:#2B2540;background:#FFFDF8;line-height:1.35}
td.wk{width:1.25in;padding:4px 7px;vertical-align:bottom}
.wline{border-bottom:1.3px dotted #9A8670;height:18px;margin-top:4px}
.bands{display:flex;gap:6px;margin-top:9px;font-size:11px}
.bands span{flex:1;text-align:center;border-radius:8px;padding:4px 6px;font-weight:700;line-height:1.25;border:1px solid rgba(0,0,0,.08)}
.b1{background:#CDEBD3}.b2{background:#FBE9B7}.b3{background:#F6CFCF}
.ft{margin-top:auto;display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#9A8670;padding-top:6px}
"""

def main():
    tmp = tempfile.mkdtemp(prefix='skillmap_')
    try:
        im = Image.open(os.path.join(ROOT, 'img/zf/frill-talk.webp')).convert('RGB')
        w, h = im.size; m = min(w, h)
        im = im.crop(((w - m)//2, (h - m)//2, (w + m)//2, (h + m)//2)).resize((120, 120), Image.Resampling.LANCZOS)
        ico = os.path.join(tmp, 'frill.jpg')
        im.save(ico, 'JPEG', quality=85)

        body_rows = ''
        for u, name, tags in ROWS:
            pills = ''.join('<span class="tag">%s</span>' % esc(t) for t in tags)
            body_rows += (
                '<tr>'
                '<td class="u"><b>Unit %d</b><small>%s</small></td>'
                '<td class="sc">/10</td><td class="sc">/10</td><td class="sc">/10</td>'
                '<td class="sc">/10</td><td class="sc">/10</td><td class="sc">/10</td>'
                '<td class="sk"><div class="tags">%s</div></td>'
                '<td class="wk"><div class="wline"></div><div class="wline"></div></td>'
                '</tr>'
            ) % (u, esc(name), pills)

        doc = (
            '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>'
            '<section class="page">'
            '<div class="hd"><img src="file://%s" alt=""><div class="t">Island Readers, Units 11 to 22<b>Student Phonics Skill Map</b></div><span class="pill">Teacher / Parent</span></div>'
            '<div class="meta"><span>Student<i></i></span><span>Teacher / Parent<i></i></span><span>Year<i></i></span></div>'
            '<div class="legend"><b>How to use:</b> After each unit test, write the /10 scores for Part 1 (Circle), Part 2 (Spell), and Part 3 (Read aloud), then circle any skill tags that need more practice.</div>'
            '<table><thead>'
            '<tr><th rowspan="2">Unit</th><th colspan="3">Pretest (/10)</th><th colspan="3">End Test (/10)</th><th rowspan="2">Circle Skills to Work On</th><th rowspan="2">Work On Next</th></tr>'
            '<tr class="sub"><th>P1</th><th>P2</th><th>P3</th><th>P1</th><th>P2</th><th>P3</th></tr>'
            '</thead><tbody>%s</tbody></table>'
            '<div class="bands">'
            '<span class="b1">9 to 10 per section (27 to 30 total): Move on</span>'
            '<span class="b2">7 to 8 per section (21 to 26 total): Review circled skills</span>'
            '<span class="b3">6 or below per section (20 or below): Re-teach &amp; retest</span>'
            '</div>'
            '<div class="ft"><span>Island Readers. Units 11 to 22 Student Phonics Skill Map.</span><span>1-Page Tracker</span></div>'
            '</section></body></html>'
        ) % (ROOT, CSS, ico, body_rows)

        if re.search('[\u2013\u2014]', doc):
            raise SystemExit('dash found!')

        html_path = os.path.join(tmp, 'map.html')
        open(html_path, 'w', encoding='utf-8').write(doc)
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
            pg = b.new_page()
            pg.goto('file://' + html_path)
            pg.wait_for_load_state('networkidle')
            pg.evaluate('document.fonts.ready')
            over = pg.evaluate("[...document.querySelectorAll('.page')].map((el,i)=>el.scrollHeight>el.clientHeight+1?i+1:0).filter(Boolean)")
            pg.pdf(path=OUT, prefer_css_page_size=True, print_background=True)
            b.close()
        kb = os.path.getsize(OUT) / 1024.0
        print(f'Skill Map: {OUT} ({kb:.1f} KB) overflow={over}')
        if over:
            raise SystemExit(f'Skill Map overflowed: {over}')
        if len(sys.argv) > 1:
            os.makedirs(os.path.dirname(sys.argv[1]), exist_ok=True)
            shutil.copy2(OUT, sys.argv[1])
            print('Copied sample to', sys.argv[1])
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

if __name__ == '__main__':
    main()
