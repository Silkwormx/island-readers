#!/usr/bin/env python3
"""Island Readers unit kit builder (IR-64, Dec 11, 2026).

  python3 tools/build_unit_kit.py u62

Reads tools/kit/<key>.py (word lists, practice sections, tests, 10-minute scripts) and the app's own slide
manifest for that lesson, and writes three print PDFs into the unit's materials folder:
  <files.practice>  Independent practice, Day 1 to Day 3 (kids work alone: one short direction, an icon, a done example)
  <files.tests>     Pretest, Midpoint Check, End-of-Unit Test, teacher script and answer key, scoring sheet
  <files.guide>     Teacher Guide: scripted 10-minute lessons, error correction, word lists, scores, and the slide
                    reference table and thumbnails, all generated from the same manifest.json the app plays,
                    so slide numbers and titles cannot drift from the slideshow.
Free tools only: Python, headless Chrome (Playwright) for HTML to PDF. Fonts: Andika (OFL).
Checks before writing: every student-facing word is decodable by this lesson (same check as the slide builder),
no em or en dashes, every picture exists, and every scripted slide token exists in the manifest and is marked core.
"""
import html, importlib, json, os, random, re, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kit'))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
esc = lambda s: html.escape(str(s), quote=True)

# ---------------- checks shared with the slide builder ----------------
import build_spark_slides as bss

def ed_sound(w):
    return bss.ed_cat(w)

class Checker:
    def __init__(self, key):
        self.L = next(l for l in bss.LESSONS if l['key'] == key)
        self.on, self.en, self.he = bss.scope(self.L, len(self.L['days']) - 1)
        self.bad = []
    def text(self, t, where):
        for w in bss.words_in(t):
            if not bss.decodable(w, self.on, self.en, self.he): self.bad.append('%s: "%s" in "%s"' % (where, w, t))
        if re.search('[\u2013\u2014]', t): self.bad.append('%s: dash in "%s"' % (where, t))
        return t
    def direction(self, t, where):
        # Directions are read aloud once by the grown-up (icons and a done example carry them), so they are not decoding text.
        if re.search('[\u2013\u2014]', t): self.bad.append('%s: dash in "%s"' % (where, t))
        return t

# ---------------- icons (original, simple line drawings) ----------------
SVG = {
 'line': '<path d="M5 18 L19 6"/><circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="6" r="2.4"/>',
 'circle': '<ellipse cx="12" cy="12" rx="9" ry="6.5"/><path d="M8 12h8"/>',
 'pencil': '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
 'crayon': '<path d="M5 19l2-6 9-9 3 3-9 9z"/><path d="M5 19l2-1"/><path d="M14 6l3 3"/>',
 'house': '<path d="M3 11l9-7 9 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
 'plus': '<rect x="3" y="7" width="7" height="10" rx="2"/><rect x="14" y="7" width="7" height="10" rx="2"/><path d="M12 10v4M10 12h4"/>',
 'check': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 12l3 3 7-7"/>',
 'book': '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>',
 'yesno': '<circle cx="7" cy="12" r="4.5"/><path d="M5 12l1.6 1.6L9.4 10.6"/><circle cx="17" cy="12" r="4.5"/><path d="M15 10l4 4M19 10l-4 4"/>',
 'ear': '<path d="M7 9a5 5 0 1 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 1 1 4 0"/>',
 'question': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><circle cx="12" cy="17" r=".6"/>',
 'claps': '<path d="M7 20c-2-2-3-6-1-9l3-5 2 1-2 5"/><path d="M12 20c-2-2-3-6-1-9l3-5 2 1-2 5"/><path d="M18 5l1-2M20 8l2-1"/>',
}
ICON_FOR = {'match': 'line', 'circle': 'circle', 'piccircle': 'circle', 'ending': 'pencil', 'draw': 'crayon', 'sort': 'house', 'build': 'plus',
            'pick': 'check', 'spell': 'pencil', 'read': 'book', 'yesno': 'yesno', 'question': 'question', 'listen': 'ear', 'sound': 'ear', 'finish': 'ear'}
def icon(name, cls='ico'):
    return '<svg class="%s" viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % (cls, SVG[ICON_FOR.get(name, name)])
GEST = {'ed': '&#128079;&#128079;', 'd': '&#128029;', 't': '&#129323;'}
SAY = {'ed': '/ed/', 'd': '/d/', 't': '/t/'}

CSS = r"""
.ak-grid{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.ak-day{border:1.5px solid #E8D6B8;border-radius:10px;background:#fff;padding:8px 12px}
.ak-day h3{font-size:15px;color:#0E7C7C;margin-bottom:4px;border-bottom:1px solid #EFE3CF;padding-bottom:2px}
.ak-row{font-size:12.5px;line-height:1.42;margin:2px 0;color:#2B2540}
.ak-row b{color:#7A6650;margin-right:4px}

@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Andika,sans-serif;font-variant-ligatures:none;font-feature-settings:"liga" 0,"clig" 0;color:#2B2540;background:#fff}
.page{width:8.5in;height:11in;padding:.42in .5in .4in;background:#FFF8EC;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
.hd{display:flex;align-items:center;gap:12px;border-bottom:3px solid #E8D6B8;padding-bottom:8px;margin-bottom:14px}
.hd img{width:46px;height:46px;border-radius:50%;object-fit:cover;border:3px solid #fff;box-shadow:0 2px 0 #E8D6B8}
.hd .t{font-size:15px;font-weight:700;color:#7A6650;line-height:1.25}.hd .t b{display:block;font-size:22px;color:#2B2540}
.hd .name{margin-left:auto;font-size:18px;font-weight:700;color:#5A4A3A;white-space:nowrap}.hd .name span{display:inline-block;width:2.1in;border-bottom:2px solid #9A8670;margin-left:6px}
.ft{margin-top:auto;display:flex;align-items:center;justify-content:space-between;font-size:13px;color:#9A8670;padding-top:6px}
.sec{background:#fff;border-radius:20px;box-shadow:0 3px 0 #E8D6B8;padding:10px 18px 10px;margin-bottom:10px}
.dir{display:flex;align-items:center;gap:12px;font-size:23px;font-weight:700;line-height:1.25;margin-bottom:12px}
.dir .n{flex:none;display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#2B2540;color:#fff;font-size:19px}
.ico{flex:none;width:40px;height:40px;fill:none;stroke:#0E7C7C;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;background:#E3F4F1;border-radius:12px;padding:4px}
.ex{border:3px dashed #B9A88F;border-radius:16px;padding:6px 12px 8px;margin-bottom:10px;position:relative;background:#FFFDF8}
.ex .lab{position:absolute;top:-13px;left:14px;background:#B9A88F;color:#fff;font-size:13px;font-weight:700;border-radius:10px;padding:1px 10px;letter-spacing:.05em}
.w{font-size:32px;letter-spacing:.04em;line-height:1.3;white-space:nowrap}
.pic{width:84px;height:84px;object-fit:cover;border-radius:16px;border:3px solid #fff;box-shadow:0 2px 0 #E8D6B8,0 0 0 1px #EFE3CF;flex:none;background:#fff}
.row{display:flex;align-items:center;gap:22px;padding:4px 0}
.choices{display:flex;gap:16px;flex:1;justify-content:space-around}
.ch{font-size:31px;letter-spacing:.04em;padding:2px 16px 6px;border-radius:40px;border:3px solid transparent;white-space:nowrap}
.ch.on{border-color:#0E7C7C;box-shadow:inset 0 0 0 2px #0E7C7C}
.hand{color:#0E7C7C;font-weight:700}
.match{display:grid;grid-template-columns:110px 1fr 200px;row-gap:4px;align-items:center}
.match .dot{width:14px;height:14px;border-radius:50%;background:#2B2540;display:inline-block}
.match .lc{display:flex;align-items:center;gap:12px}.match .rc{display:flex;align-items:center;gap:14px}
.match .mid{position:relative;height:100%}
.match .mid svg{position:absolute;inset:0;width:100%;height:100%}
.endrow{display:flex;align-items:center;gap:14px;padding:6px 0}
.box{display:inline-block;width:92px;height:50px;border:3px dashed #C2456B;border-radius:12px;vertical-align:middle;background:#FFF5F7}
.claps{margin-left:auto;display:flex;gap:12px;align-items:center;font-size:20px;color:#7A6650}
.clap{display:inline-flex;align-items:center;gap:4px;border:3px solid #E8D6B8;border-radius:30px;padding:2px 12px;font-size:22px}.clap.on{border-color:#0E7C7C}
.drawbox{border:3px solid #CDB49A;border-radius:16px;height:150px;margin-top:8px;display:grid;place-items:center;background:#fff;overflow:hidden}
.drawbox img{height:100%;width:100%;object-fit:cover}
.sent{font-size:27px;letter-spacing:.03em;word-spacing:.12em;line-height:1.45}
.sed{color:#C2456B}.sbase{color:#3A6DB5}
.bank{display:flex;flex-wrap:wrap;gap:10px 14px;margin:2px 0 10px}
.bank span{font-size:28px;letter-spacing:.04em;background:#FFF8EC;border:2px solid #E8D6B8;border-radius:14px;padding:0 14px 4px}
.bank span.done{text-decoration:line-through;color:#9A8670}
.houses{display:flex;gap:14px}
.house{flex:1;border:3px solid #E8D6B8;border-radius:16px;padding:6px 10px 10px;background:#FFFDF8}
.house h4{text-align:center;font-size:26px;color:#C2456B;margin-bottom:4px}
.house .ln{height:44px;border-bottom:2px solid #CDB49A;font-size:26px;display:flex;align-items:flex-end;padding:0 6px 2px}
.build{display:flex;align-items:center;gap:12px;font-size:32px;padding:6px 0;letter-spacing:.04em}
.build .op{color:#E07A12;font-weight:700}
.wl{display:inline-block;min-width:200px;border-bottom:3px solid #9A8670;height:40px;vertical-align:bottom}
.wl.hand{font-size:32px;line-height:40px;border-bottom-color:#0E7C7C;color:#0E7C7C}
.pickrow{display:flex;gap:18px;align-items:center;padding:6px 0}
.opts{flex:1;display:flex;flex-direction:column;gap:8px}
.opt{display:flex;align-items:center;gap:12px;font-size:26px;letter-spacing:.03em;border:2px solid #EFE3CF;border-radius:14px;padding:3px 12px 6px}
.bub{flex:none;width:30px;height:30px;border-radius:50%;border:3px solid #2B2540}.opt.on{border:3px solid #0E7C7C}.opt.on .bub{background:#0E7C7C;border-color:#0E7C7C}
.trace{font-size:36px;letter-spacing:.06em;color:#fff;-webkit-text-stroke:1.4px #9A8670;font-weight:400}
.trace.done{color:#3A6DB5;-webkit-text-stroke:0}
.story{display:flex;gap:16px;align-items:flex-start}
.story .pics{display:flex;flex-direction:column;gap:8px}.story .pics img{width:100px;height:100px}
.story.all{flex-direction:column;gap:8px}.story.all .pics{display:flex;flex-direction:row;flex-wrap:wrap;gap:7px}.story.all .pics img{width:78px;height:78px;object-fit:cover;border-radius:10px}.story.all h3{margin-bottom:2px}
.story ol{list-style:none;flex:1}.story li{font-size:27px;letter-spacing:.03em;word-spacing:.1em;line-height:1.45}
.story h3{font-size:26px;margin-bottom:4px}
.story.long li{font-size:23px;line-height:1.36}
.yn{display:flex;align-items:center;gap:14px;padding:6px 0}.yn .sent{flex:1}
.yn .o{font-size:24px;font-weight:700;border:3px solid #E8D6B8;border-radius:30px;padding:0 16px 3px}.yn .o.on{border-color:#0E7C7C;color:#0E7C7C}
.qpics{display:flex;gap:28px;justify-content:center;margin-top:6px}.qpics div{text-align:center}.qpics img{width:120px;height:120px}.qpics span{display:block;font-size:26px;letter-spacing:.04em}
.sticker{display:flex;align-items:center;gap:14px;font-size:20px;font-weight:700;color:#7A6650}
.sticker .spot{width:74px;height:74px;border-radius:50%;border:3px dashed #F2A65A;display:grid;place-items:center;font-size:12px;color:#C9772F;text-align:center;line-height:1.1}
.tnum{flex:none;display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#2B2540;color:#fff;font-size:20px;font-weight:700}
.trow{display:flex;align-items:center;gap:16px;padding:8px 0;border-bottom:2px dotted #EFE3CF}.trow:last-child{border-bottom:0}
.snd{display:inline-flex;align-items:center;gap:6px;font-size:24px;font-weight:700;color:#C2456B;white-space:nowrap;min-width:120px}
.fin{display:flex;gap:12px}.fin .ch{min-width:72px;text-align:center}
.score{margin-left:auto;font-size:16px;color:#9A8670;white-space:nowrap}
/* teacher pages */
.tp{background:#fff}
.tp h1{font-size:30px;margin-bottom:6px}.tp h2{font-size:22px;margin:14px 0 6px;color:#0E7C7C}.tp h3{font-size:18px;margin:10px 0 4px}
.tp p,.tp li{font-size:14.5px;line-height:1.45}.tp ul,.tp ol{padding-left:20px}
table{border-collapse:collapse;width:100%;font-size:13.5px;line-height:1.35}
th,td{border:1.5px solid #E1D3BC;padding:5px 7px;text-align:left;vertical-align:top}
th{background:#F6EBD8;font-weight:700}
td.num{white-space:nowrap;font-weight:700}
.pill{display:inline-block;border-radius:12px;padding:0 8px;font-size:12px;font-weight:700;color:#fff}
.ph-warm{background:#0E7C7C}.ph-learn{background:#E07A12}.ph-together{background:#C2456B}.ph-yourturn{background:#3A6DB5}.ph-wrap{background:#B98500}
.core{font-weight:700;color:#2E8B57}.extra{color:#9A8670}
.thumbs{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}
.thumbs figure{border:1.5px solid #E1D3BC;border-radius:8px;overflow:hidden;background:#fff}
.thumbs img{width:100%;display:block}.thumbs figcaption{font-size:10.5px;padding:2px 5px 3px;line-height:1.25}
.box2{border:2px solid #E1D3BC;border-radius:12px;padding:8px 12px;margin:8px 0;background:#FFFDF8}
.cols2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.kw{letter-spacing:.03em}
"""

def header(U, title, sub, name=True, img='img/zf/zip-cheer.webp'):
    return ('<div class="hd"><img src="%s" alt=""><div class="t">%s<b>%s</b></div>%s</div>' % (
        img, esc(sub), esc(title), '<div class="name">Name<span></span></div>' if name else ''))
def footer(U, left, right=''):
    return '<div class="ft"><span>%s</span><span>%s</span></div>' % (esc(left), right)

def pic(P, k, cls='pic'):
    src, pos = P[k]
    return '<img class="%s" src="%s" style="object-position:%s" alt="">' % (cls, src, pos)

def word_ed(w):
    return '<span class="sbase">%s</span><span class="sed">ed</span>' % esc(w[:-2])

# ---------------- practice sections ----------------
def sec_match(S, K, P, ck, rnd):
    ex_pic, ex_word = S['example']
    rows = [(ex_pic, ex_word, True)] + [(p, w, False) for p, w in S['items']]
    words = [w for _, w, _ in rows[1:]]
    order = words[:]
    for _ in range(20):
        rnd.shuffle(order)
        if all(a != b for a, b in zip(order, words)): break
    right = [ex_word] + order
    cells = ''
    for i, ((p, w, isex), rw) in enumerate(zip(rows, right)):
        ck.text(rw, 'match')
        line = '<svg viewBox="0 0 100 10" preserveAspectRatio="none"><line x1="0" y1="5" x2="100" y2="5" stroke="#0E7C7C" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg>' if isex else ''
        cells += '<div class="lc">%s<span class="dot"></span></div><div class="mid">%s</div><div class="rc"><span class="dot"></span><span class="w">%s</span></div>' % (pic(P, p), line, esc(rw))
    return '<div class="match">%s</div><div class="ex-note" style="font-size:15px;color:#9A8670;margin-top:4px">The first one is done for you.</div>' % cells

def sec_circle(S, K, P, ck, rnd):
    def row(p, ch, done):
        target = p
        for c in ch: ck.text(c, 'circle')
        return '<div class="row">%s<div class="choices">%s</div></div>' % (pic(P, p), ''.join('<span class="ch%s">%s</span>' % (' on' if (done and c == target) else '', esc(c)) for c in ch))
    out = '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>' % row(*S['example'], True)
    out += ''.join(row(p, ch, False) for p, ch in S['items'])
    return out

def sec_ending(S, K, P, ck, rnd):
    def row(b, done):
        ck.text(b + 'ed', 'ending')
        n = 2 if ed_sound(b + 'ed') == 'ed' else 1
        mid = '<span class="w hand">ed</span>' if done else '<span class="box"></span>'
        cl = ''.join('<span class="clap%s">%d %s</span>' % (' on' if (done and k == n) else '', k, '&#128079;' * k) for k in (1, 2))
        return '<div class="endrow"><span class="w sbase">%s</span>%s<div class="claps">%s</div></div>' % (esc(b), mid, cl)
    return '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>%s' % (row(S['example'], True), ''.join(row(b, False) for b in S['items']))

def sec_draw(S, K, P, ck, rnd):
    s, p = S['example']; ck.text(s, 'draw')
    src = P[p][0]; pos = S.get('examplePos', P[p][1])
    out = '<div class="ex"><span class="lab">EXAMPLE</span><div class="sent">%s</div><div class="drawbox" style="height:118px;display:block"><img src="%s" style="width:100%%;height:100%%;object-fit:cover;object-position:%s" alt=""></div></div>' % (esc(s), src, pos)
    for t in S['items']:
        ck.text(t, 'draw'); out += '<div class="sent">%s</div><div class="drawbox"></div>' % esc(t)
    return out

def sec_sort(S, K, P, ck, rnd):
    ws = S['items'][:]; ex = S['example']
    for w in ws + [ex]: ck.text(w, 'sort')
    bank = '<div class="bank"><span class="done">%s</span>%s</div>' % (esc(ex), ''.join('<span>%s</span>' % esc(w) for w in ws))
    per = {k: [w for w in ws if ed_sound(w) == k] for k in ('ed', 'd', 't')}
    nlines = max(len(v) for v in per.values()) + 1
    houses = ''
    for k in ('ed', 'd', 't'):
        lines = (['<div class="ln hand">%s</div>' % esc(ex)] if k == ed_sound(ex) else [])
        lines += ['<div class="ln"></div>'] * (nlines - len(lines))
        houses += '<div class="house"><h4>%s %s</h4>%s</div>' % (SAY[k], GEST[k], ''.join(lines))
    return bank + '<div class="houses">%s</div>' % houses

def sec_build(S, K, P, ck, rnd):
    def row(b, done):
        ck.text(b + 'ed', 'build')
        return '<div class="build"><span class="sbase">%s</span><span class="op">+</span><span class="sed">ed</span><span class="op">=</span>%s</div>' % (
            esc(b), '<span class="wl hand">%s</span>' % esc(b + 'ed') if done else '<span class="wl"></span>')
    return '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>%s' % (row(S['example'], True), ''.join(row(b, False) for b in S['items']))

def sec_pick(S, K, P, ck, rnd):
    def row(p, a, b, done, right):
        ck.text(a, 'pick'); ck.text(b, 'pick')
        o = lambda t, k: '<div class="opt%s"><span class="bub"></span><span>%s</span></div>' % (' on' if (done and k == right) else '', esc(t))
        return '<div class="pickrow">%s<div class="opts">%s%s</div></div>' % (pic(P, p), o(a, 'a'), o(b, 'b'))
    p, a, b = S['example']
    out = '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>' % row(p, a, b, True, 'a')
    for p, a, b in S['items']: out += row(p, a, b, False, None)
    return out

def sec_spell(S, K, P, ck, rnd):
    def row(w, done):
        ck.text(w, 'spell'); base = w[:-2]
        return '<div class="row">%s<span class="trace%s">%s</span>%s</div>' % (pic(P, w), ' done' if done else '', esc(base),
               '<span class="w hand sed">ed</span>' if done else '<span class="box"></span>')
    return '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>%s' % (row(S['example'], True), ''.join(row(w, False) for w in S['items']))

def sec_read(S, K, P, ck, rnd):
    for t in S['text'] + [S['title']]: ck.text(t, 'read')
    long_ = sum(len(t) for t in S['text']) > 560   # long stories (Lesson 4.2): slightly smaller lines so the story fits one page
    allp = ' all' if len(S['pics']) > 2 else ''   # Practice Day 3: all story thumbnails, in a strip under the story
    pics_html = '<div class="pics">%s</div>' % ''.join(pic(P, k) for k in S['pics'])
    text_html = '<div style="flex:1"><h3>%s</h3><ol>%s</ol></div>' % (esc(S['title']), ''.join('<li>%s</li>' % esc(t) for t in S['text']))
    return '<div class="story%s">%s</div><div class="sticker" style="margin-top:6px"><span>Read it 2 times:</span><span style="font-size:30px;color:#F2A65A">&#9734; &#9734;</span><span style="font-weight:400">(color a star each time)</span></div>' % (
        (' long' if long_ else '') + allp, (text_html + pics_html) if allp else (pics_html + text_html))

def sec_yesno(S, K, P, ck, rnd):
    def row(t, a, done):
        ck.text(t, 'yesno')
        return '<div class="yn"><div class="sent">%s</div><span class="o%s">yes</span><span class="o%s">no</span></div>' % (esc(t), ' on' if (done and a == 'yes') else '', ' on' if (done and a == 'no') else '')
    t, a = S['example']
    return ('<div style="font-size:16px;color:#7A6650;margin:-4px 0 6px">About the story: %s</div>' % esc(S['about'])) + '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>%s' % (row(t, a, True), ''.join(row(t, a, False) for t, a in S['items']))

def sec_question(S, K, P, ck, rnd):
    ck.text(S['q'], 'question')
    for c in S['choices']: ck.text(c, 'question')
    return '<div class="sent" style="font-weight:700">%s</div><div class="qpics">%s</div>' % (esc(S['q']), ''.join('<div>%s<span>%s</span></div>' % (pic(P, c), esc(c)) for c in S['choices']))

SECTIONS = dict(match=sec_match, circle=sec_circle, ending=sec_ending, draw=sec_draw, sort=sec_sort, build=sec_build, pick=sec_pick,
                spell=sec_spell, read=sec_read, yesno=sec_yesno, question=sec_question)

STICKER = {'kite': 'img/u5_c_kite.webp', 'crab': 'img/u6pics/crab.webp', 'badge': 'img/zf/frill-cheer.webp'}


def _answer_summary(S):
    t = S['type']
    if t == 'match':
        return 'Match each picture to its word: ' + ', '.join(w for w, _ in S['items'])
    if t == 'circle':
        return 'Circle: ' + ', '.join(w for w, _ in S['items'])
    if t == 'sort2':
        bins = S['bins']
        parts = []
        for b, lab in bins:
            ws = [w for w, x in S['items'] if x == b]
            parts.append('%s: %s' % (lab, ', '.join(ws) if ws else '(none)'))
        return ' | '.join(parts)
    if t == 'sort':
        parts = []
        for k in ('ed', 'd', 't'):
            ws = [w for w in S['items'] if ed_sound(w) == k]
            parts.append('%s: %s' % (SAY[k], ', '.join(ws) if ws else '(none)'))
        return ' | '.join(parts)
    if t == 'build2':
        return ', '.join('%s + %s = %s' % (b['a'], b['b'], b['word']) for b in S['items'])
    if t == 'build':
        return ', '.join('%s + ed = %sed' % (b, b) for b in S['items'])
    if t == 'ending':
        return ', '.join('%sed (%d %s)' % (b, 2 if ed_sound(b + 'ed') == 'ed' else 1, 'claps' if ed_sound(b + 'ed') == 'ed' else 'clap') for b in S['items'])
    if t == 'which':
        return ', '.join('%s: %s' % (w, a) for w, _, a in S['items'])
    if t == 'pick':
        return ' | '.join('"%s"' % a for _, a, _ in S['items'])
    if t == 'yesno':
        return ' | '.join('%s (%s)' % (a.upper(), tx) for tx, a in S['items'])
    if t in ('spell', 'spell2'):
        return ', '.join(S['items'])
    if t == 'draw':
        return 'Child draws a picture matching each sentence.'
    if t == 'read':
        return 'Child reads "%s" aloud 2 times and colors both stars.' % S.get('title', 'the story')
    if t == 'question':
        return 'Circle: %s' % S.get('answer', '')
    return ''

def build_answer_key(K):
    U = K.UNIT
    blocks = []
    for D in K.PRACTICE:
        rows = []
        n = 0
        for sections in D['pages']:
            for S in sections:
                n += 1
                ans = _answer_summary(S)
                if ans:
                    rows.append('<div class="ak-row"><b>%d.</b> %s</div>' % (n, esc(ans)))
        blocks.append('<div class="ak-day"><h3>Practice Day %d</h3>%s</div>' % (D['day'], ''.join(rows)))
    note = '<div style="font-size:12px;color:#7A6650;margin-bottom:4px">Tear off or keep this last page to check your child\'s practice pages quickly.</div>'
    return '<section class="page">%s%s<div class="ak-grid">%s</div>%s</section>' % (
        header(U, 'Answer Key', 'For Parents and Teachers  |  Island Readers %s %s' % (U['lesson'], U['name']), name=False),
        note, ''.join(blocks),
        footer(U, 'Answer Key  |  keep separate from student pages', ''))

def build_practice(K, ck):
    U, P = K.UNIT, K.P
    rnd = random.Random(U['key'] + 'practice')
    pages = []
    for D in K.PRACTICE:
        n = 0
        for pi, sections in enumerate(D['pages']):
            body = ''
            for S in sections:
                n += 1
                ck.direction(S['dir'], 'direction')
                body += '<div class="sec"><div class="dir"><span class="n">%d</span>%s<span>%s</span></div>%s</div>' % (n, icon(S['type']), esc(S['dir']), SECTIONS[S['type']](S, K, P, ck, rnd))
            last = pi == len(D['pages']) - 1
            st = ('<div class="sticker"><div class="spot">sticker<br>here</div><img src="%s" style="width:54px;height:54px;object-fit:contain"><span>All done! Add your sticker.</span></div>' % STICKER[D['sticker']]) if last else ''
            pages.append('<section class="page">%s%s%s</section>' % (
                header(U, 'Practice Day %d' % D['day'], 'Island Readers %s %s' % (U['lesson'], U['name'])), body,
                footer(U, '', st)))
    pages.append(build_answer_key(K))
    return pages

# ---------------- assessments ----------------
def test_rows(items, K, ck, kind, seen=None):
    P = K.P
    out = ''; last = None; n = 0
    DIRS = {'listen': 'Listen. Circle the word you hear.', 'sound': 'Read the words. Circle the one that ends with the sound.',
            'finish': 'Listen. Circle the ending you hear.', 'piccircle': 'Circle the word that matches the picture.',
            'build': 'Put the parts together. Write the new word.', 'pick': 'Circle the sentence that matches the picture.'}
    EX = {'listen': dict(type='listen', say='lands', choices=['land', 'lands', 'landed']),
          'sound': dict(type='sound', sound='ed', choices=['ended', 'jumped', 'filled'], answer='ended'),
          'finish': dict(type='finish', base='fill', say='filled', choices=['s', 'es', 'ed'], answer='ed')}
    def one(it, num, done):
        t = it['type']
        if t == 'listen':
            for c in it['choices']: ck.text(c, kind)
            body = '<div class="choices">%s</div>' % ''.join('<span class="ch%s">%s</span>' % (' on' if done and c == it['say'] else '', esc(c)) for c in it['choices'])
        elif t == 'sound':
            for c in it['choices']: ck.text(c, kind)
            body = '<span class="snd">%s %s</span><div class="choices">%s</div>' % (SAY[it['sound']], GEST[it['sound']], ''.join('<span class="ch%s">%s</span>' % (' on' if done and c == it['answer'] else '', esc(c)) for c in it['choices']))
        elif t == 'finish':
            ck.text(it['base'], kind)
            body = '<span class="w sbase">%s</span><div class="fin">%s</div>' % (esc(it['base']), ''.join('<span class="ch%s">%s</span>' % (' on' if done and c == it['answer'] else '', esc(c)) for c in it['choices']))
        elif t == 'piccircle':
            for c in it['choices']: ck.text(c, kind)
            body = '%s<div class="choices">%s</div>' % (pic(P, it['pic']), ''.join('<span class="ch">%s</span>' % esc(c) for c in it['choices']))
        elif t == 'build':
            ck.text(it['answer'], kind)
            body = '<div class="build"><span class="sbase">%s</span><span class="op">+</span><span class="sed">ed</span><span class="op">=</span><span class="wl"></span></div>' % esc(it['base'])
        elif t == 'pick':
            ck.text(it['a'], kind); ck.text(it['b'], kind)
            body = '%s<div class="opts"><div class="opt"><span class="bub"></span><span>%s</span></div><div class="opt"><span class="bub"></span><span>%s</span></div></div>' % (pic(P, it['pic']), esc(it['a']), esc(it['b']))
        lab = '<span class="tnum" style="background:#B9A88F">Ex</span>' if num is None else '<span class="tnum">%d</span>' % num
        return '<div class="trow">%s%s</div>' % (lab, body)
    groups = []
    for it in items:
        n += 1
        if it['type'] != last:
            groups.append([it['type'], []]); last = it['type']
        groups[-1][1].append((n, it))
    seen = set() if seen is None else seen
    for t, rows in groups:
        ck.direction(DIRS[t], kind)
        ex = ''
        if t in EX and t not in seen:
            ex = '<div class="ex"><span class="lab">EXAMPLE, WE DO IT TOGETHER</span>%s</div>' % one(EX[t], None, True)
        seen.add(t)
        out += '<div class="sec"><div class="dir">%s<span>%s</span></div>%s%s</div>' % (icon(t), esc(DIRS[t]), ex, ''.join(one(it, k, False) for k, it in rows))
    return out

def split_rows(items, first):
    return items[:first], items[first:]

def build_tests(K, ck):
    U = K.UNIT; pages = []
    tests = [('Pretest', 'Before Day 1', K.PRETEST, 5), ('Midpoint Check', 'After Day 2', K.MIDPOINT, 3), ('End-of-Unit Test', 'After Day 3', K.END_TEST, 5)]
    for title, when, items, cut in tests:
        a, b = items[:cut], items[cut:]
        total = len(items)
        seen = set()
        for part, chunk, offset in ((1, a, 0), (2, b, cut)):
            body = test_rows_offset(chunk, offset, K, ck, title, seen)
            pages.append('<section class="page">%s%s%s</section>' % (header(U, title, 'Island Readers %s %s  |  %s' % (U['lesson'], U['name'], when)), body,
                         footer(U, '%s  |  page %d of 2' % (title, part), '<span class="sticker" style="font-size:16px">Score: ______ of %d</span>' % total if part == 2 else '')))
    return pages

def test_rows_offset(items, offset, K, ck, kind, seen=None):
    html_ = test_rows(items, K, ck, kind, seen)
    # renumber: test_rows numbers from 1 inside the chunk
    def ren(m): return '<span class="tnum">%d</span>' % (int(m.group(1)) + offset)
    return re.sub(r'<span class="tnum">(\d+)</span>', ren, html_)

def tp_page(inner):
    return '<section class="page tp">%s</section>' % inner

def script_for(items):
    out = []
    for n, it in enumerate(items, 1):
        t = it['type']
        if t == 'listen': out.append((n, 'Say: "Number %d. Circle %s. %s."' % (n, it['say'], it['say']), it['say']))
        elif t == 'sound': out.append((n, 'Say: "Number %d. Read the three words. Circle the word that ends with %s." (Do not read the words.)' % (n, SAY[it['sound']]), it['answer']))
        elif t == 'finish': out.append((n, 'Say: "Number %d. The word is %s. Circle the ending you hear in %s."' % (n, it['say'], it['say']), it['answer'] + ' (' + it['base'] + it['answer'] + ')'))
        elif t == 'piccircle': out.append((n, 'Say: "Number %d. Read the words. Circle the one that matches the picture."' % n, it['answer']))
        elif t == 'build': out.append((n, 'Say: "Number %d. Put the parts together and write the new word."' % n, it['answer']))
        elif t == 'pick': out.append((n, 'Say: "Number %d. Read both sentences. Circle the one that matches the picture."' % n, it['a'] if it['answer'] == 'a' else it['b']))
    return out

def build_test_teacher(K):
    U = K.UNIT; pages = []
    tests = [('Pretest', 'Give before Day 1. Do not teach during the test.', K.PRETEST, K.SCORING['pre']),
             ('Midpoint Check', 'Give after the Day 2 practice page.', K.MIDPOINT, K.SCORING['mid']),
             ('End-of-Unit Test', 'Give the day after Day 3. It is the printed twin of Zip\'s Check in the app (same 10 items, same order).', K.END_TEST, K.SCORING['end'])]
    inner = '<h1>Assessments: teacher script and answer key</h1><p>%s, %s. Read each line exactly. Say each word once more if a child asks. Do the example rows together first; they are not scored. Kids work alone after the example.</p>' % (esc(U['title']), esc(U['unitName']))
    for title, when, items, sc in tests:
        rows = ''.join('<tr><td class="num">%d</td><td>%s</td><td class="kw"><b>%s</b></td></tr>' % (n, esc(s), esc(a)) for n, s, a in script_for(items))
        inner += '<h2>%s</h2><p>%s</p><table><tr><th style="width:34px">#</th><th>What to say</th><th style="width:170px">Answer</th></tr>%s</table>' % (esc(title), esc(when), rows)
    pages.append(tp_page(inner + footer(U, 'Assessments  |  teacher script')))
    # scoring sheet
    sc = K.SCORING
    rule = lambda lst: ''.join('<tr><td class="num">%s</td><td><b>%s</b></td><td>%s</td></tr>' % (esc(a), esc(b), esc(c)) for a, b, c in lst)
    rows = ''.join('<tr><td style="height:30px"></td><td></td><td></td><td></td><td>&#9744; Move on &nbsp; &#9744; Review &nbsp; &#9744; Re-teach</td></tr>' for _ in range(9))
    inner = ('<h1>Scoring sheet: %s</h1><p>Record all three scores. The pretest and the end test have the same item types in the same order, so you can compare them item by item.</p>'
             '<table><tr><th style="width:30%%">Student</th><th>Pretest (of 10)</th><th>Midpoint (of 6)</th><th>End test (of 10)</th><th style="width:34%%">Next step</th></tr>%s</table>'
             '<div class="cols2"><div><h2>End-of-Unit Test: what to do next</h2><table>%s</table></div><div><h2>Pretest: how to plan</h2><table>%s</table>'
             '<h2>Midpoint Check</h2><table>%s</table></div></div>'
             '<h2>Item types (same on the pretest and the end test)</h2><p>Items 1, 2, 3, 7, 8, 10: hear the word, circle it (-ed vs base vs -s). Items 4 to 6: read three words, circle the one with the named ending sound (/t/, /d/, /ed/). '
             'Item 9: hear the word, circle the ending (s, es, ed). If a child misses most of items 4 to 6, re-teach the rule (Day 2 rule slide). If a child misses items 1 to 3, 7, 8 and 10, re-teach hearing the ending (Ears only and Point to the word I say).</p>') % (
        esc(U['title']), rows, rule(sc['end']), rule(sc['pre']), rule(sc['mid']))
    pages.append(tp_page(inner + footer(U, 'Assessments  |  scoring sheet')))
    return pages

# ---------------- teacher guide ----------------
PH = {'warm': 'Warm-up', 'learn': 'Learn', 'together': 'Practice Together', 'yourturn': 'Your Turn', 'wrap': 'Wrap-up'}
def load_manifest(U):
    man = json.load(open(os.path.join(ROOT, U['slides']), encoding='utf-8'))
    slides = []
    for i, f in enumerate(man['slides'], 1):
        ex = man['extras'][str(i)]
        day = next(d['day'] for d in man['days'] if d['start'] <= i <= d['end'])
        slides.append(dict(n=i, file=f, day=day, **{k: ex.get(k) for k in ('title', 'phase', 'token', 'core', 'notes', 'reveal')}))
    # Dec 11, 2026: number slides by their page in the clean Slides PDF (a reveal is its own page), the same numbers as the Teacher Notes.
    import slide_pdfs
    sd = os.path.dirname(U['slides']); pm = slide_pdfs.page_map(sd)
    for s in slides: s['n'] = pm[s['n']]
    man = dict(man, days=[dict(d, start=r['start'], end=r['end']) for d, r in zip(man['days'], slide_pdfs.day_ranges(sd))])
    return man, slides

def nums(ns):
    ns = sorted(ns); out = []; i = 0
    while i < len(ns):
        j = i
        while j + 1 < len(ns) and ns[j + 1] == ns[j] + 1: j += 1
        out.append(str(ns[i]) if i == j else '%d to %d' % (ns[i], ns[j])); i = j + 1
    return ', '.join(out)

def build_guide(K, ck, problems):
    U = K.UNIT
    man, slides = load_manifest(U)
    sdir = os.path.dirname(U['slides'])
    # drift guards: scripted tokens exist and are core; core slides are scripted
    for day, rows in K.SCRIPT.items():
        dtoks = {s['token'] for s in slides if s['day'] == day}
        ctoks = {s['token'] for s in slides if s['day'] == day and s['core']}
        stoks = [r[0] for r in rows]
        for t in stoks:
            if t not in dtoks: problems.append('script day %d: token %s not in the slide manifest' % (day, t))
        if set(stoks) != ctoks: problems.append('script day %d does not match the core slides: %s vs %s' % (day, sorted(set(stoks) ^ ctoks), ''))
    def ref(day, tok):
        return [s['n'] for s in slides if s['day'] == day and s['token'] == tok]
    pages = []
    # overview
    sounds = ''.join('<tr><td class="kw"><b>%s</b> %s</td><td>%s</td><td>%s</td><td class="kw">%s</td></tr>' % (esc(s), GEST[k], esc(g), esc(r), esc(', '.join(U['words'][k]))) for k, s, g, r in U['sounds'])
    flow = ''
    for d in man['days']:
        core = [s['n'] for s in slides if s['day'] == d['day'] and s['core']]
        flow += '<tr><td class="num">Day %d</td><td>Slides %d to %d (%d slides)</td><td>Core 10-minute path: slides %s</td><td>Practice Day %d%s</td></tr>' % (
            d['day'], d['start'], d['end'], d['end'] - d['start'] + 1, nums(core), d['day'],
            {1: '. Pretest before this lesson.', 2: '. Midpoint Check after the practice page.', 3: '. End-of-Unit Test the next day.'}[d['day']])
    inner = ('<h1>Teacher Guide: %s</h1><p>Island Readers, Unit %d %s, the %s ending. Three days, about 10 minutes of teacher-led lesson each day (the CORE slides), plus independent practice. '
             'The full slideshow (all slides) runs about 20 minutes if you have the time. Slide numbers in this guide are the page numbers of the Slides PDF and the Teacher Notes (an answer reveal is its own page), generated from the same slide file the app plays, matching the Slideshow button in Teacher Materials.</p>'
             '<h2>The lesson at a glance</h2><table><tr><th>Day</th><th>Slideshow</th><th>10-minute lesson</th><th>Practice and checks</th></tr>%s</table>'
             '<h2>The rule: one spelling, three sounds</h2><p>We always <b>write e d</b>. We hear it three ways. Ask in this order: <b>1)</b> Does the base word end in t or d? Then e d adds a whole extra beat: /ed/ (sounds like a quick /id/: landed, rested). '
             '<b>2)</b> If not, hand on your throat for the last sound of the base word. Buzz (voice on): /d/ (filled). <b>3)</b> Quiet (voice off: p, k, s, sh, ch, f, x): /t/ (jumped). '
             'Teach the sounds in this order: /ed/ and /d/ on Day 1, /t/ and the rule on Day 2, all three on Day 3.</p>'
             '<table><tr><th>Sound and move</th><th>Move</th><th>When</th><th>Lesson words</th></tr>%s</table>'
             '<h2>Heart words</h2><p>New: <b class="kw">%s</b> (the o r part is learned by heart; "Frill swapped a snack for the kite"). Review: <span class="kw">%s</span>.</p>'
             '<p>Read-only story words (a letter doubles, spelling them is Unit 20): <span class="kw">%s</span>. Read them as whole words; do not spell them in this lesson.</p>'
             '<h2>Materials</h2><ul><li>Slideshow: Teacher Materials, Lesson 6.2, Slideshow (Day 1, Day 2, Day 3 buttons). Notes button (or N key) shows the script on every slide.</li>'
             '<li>Whiteboards and markers; the Practice page for the day (Independent Practice PDF); stickers.</li><li>Assessments PDF: Pretest, Midpoint Check, End-of-Unit Test, script, scoring sheet.</li></ul>') % (
        esc(U['title']), U['unit'], esc(U['unitName']), esc(U['name']), flow, sounds, esc(', '.join(U['heart_new'])), esc(', '.join(U['heart_review'])), esc(', '.join(U['readonly'])))
    pages.append(tp_page(inner + footer(U, 'Teacher Guide  |  overview')))
    # day scripts
    for day, rows in K.SCRIPT.items():
        t = 0.0; body = ''
        for tok, mins, say, kids in rows:
            r = ref(day, tok); s0 = next(s for s in slides if s['n'] == r[0]) if r else None
            ph = s0['phase'] if s0 else 'warm'
            body += '<tr><td class="num">%s</td><td class="num">%s</td><td><span class="pill ph-%s">%s</span><br>%s</td><td>%s</td><td>%s</td></tr>' % (
                '%d:%02d' % (int(t), round((t - int(t)) * 60)), nums(r), ph, PH[ph], esc(s0['title'] if s0 else tok), esc(say), esc(kids))
            t += mins
        extras = [s for s in slides if s['day'] == day and not s['core']]
        ex_html = ', '.join('%d %s' % (s['n'], esc(s['title'])) for s in extras)
        pd = next(D for D in K.PRACTICE if D['day'] == day)
        inner = ('<h1>Day %d: 10-minute lesson</h1><p>Focus: %s. I do (Learn), We do (Practice Together), You do (Your Turn). Slide numbers are the page numbers of the Slides PDF and the Teacher Notes. Total about %d minutes.</p>'
                 '<table><tr><th style="width:44px">Time</th><th style="width:62px">Slide</th><th style="width:150px">Step</th><th>You say and do</th><th style="width:180px">Kids do</th></tr>%s</table>'
                 '<h2>Have more time? Extra slides for Day %d</h2><p style="font-size:13px">%s</p>'
                 '<h2>Practice Day %d (kids work alone, 10 to 15 minutes)</h2><p>Read each direction aloud once and point to the done example. Then kids work alone. Sections go from easier to harder. '
                 'Walk the room: for a stuck child, use the slide moves (clap, buzz, quiet) and the 4 spelling steps. Sticker when the page is done.</p>') % (
            day, esc(pd['focus']), round(t), body, day, ex_html, day)
        if day == 2: inner += '<div class="box2"><b>Midpoint Check today.</b> After Day 2 practice: Part A read 10, Part B spell 10. Each part out of 10: 9 to 10 move on, 7 to 8 review, 6 or below re-teach.</div>'
        if day == 3: inner += '<div class="box2"><b>End-of-Unit Test next.</b> Give it the day after Day 3 (10 items, about 8 minutes). 9 to 10 move on, 7 to 8 review first, 6 or below re-teach.</div>'
        pages.append(tp_page(inner + footer(U, 'Teacher Guide  |  Day %d' % day)))
    # errors, practice, tests, scores
    err = ''.join('<tr><td>%s</td><td>%s</td></tr>' % (esc(a), esc(b)) for a, b in K.ERRORS)
    sc = K.SCORING; rule = lambda lst: ''.join('<tr><td class="num">%s</td><td><b>%s</b></td><td>%s</td></tr>' % (esc(a), esc(b), esc(c)) for a, b, c in lst)
    prac = ''.join('<tr><td class="num">Day %d</td><td>%s</td><td>%s</td></tr>' % (D['day'], esc(D['focus']), ' '.join('<b>%d.</b> %s' % (i, esc(d)) for i, d in enumerate([S['dir'] for p in D['pages'] for S in p], 1))) for D in K.PRACTICE)
    inner = ('<h1>Error correction, practice, and checks</h1><h2>Quick fixes (say it, then have the child try again)</h2><table><tr><th style="width:38%%">If a child...</th><th>Say and do</th></tr>%s</table>'
             '<p>Keep corrections short and kind: model, the child repeats, then come back to the word once more before moving on. Do not re-teach the whole word.</p>'
             '<h2>How to use the practice pages</h2><table><tr><th>Day</th><th>Focus</th><th>Sections (easier to harder)</th></tr>%s</table>'
             '<h2>When to give each check</h2><ul><li><b>Pretest:</b> before Day 1 (about 8 minutes). Use it to plan, not to grade.</li><li><b>Midpoint Check:</b> after the Day 2 practice page (about 5 minutes).</li>'
             '<li><b>End-of-Unit Test:</b> the day after Day 3 (about 8 minutes). Same 10 items as Zip\'s Check in the app, so you can use either one.</li></ul>'
             '<div class="cols2"><div><h3>End-of-Unit Test</h3><table>%s</table></div><div><h3>Pretest</h3><table>%s</table><h3>Midpoint Check</h3><table>%s</table></div></div>') % (
        err, prac, rule(sc['end']), rule(sc['pre']), rule(sc['mid']))
    pages.append(tp_page(inner + footer(U, 'Teacher Guide  |  errors and checks')))
    # slide reference table (generated) + thumbnails
    for d in man['days']:
        rows = ''.join('<tr><td class="num">%d</td><td>%s%s</td><td><span class="pill ph-%s">%s</span></td><td class="%s">%s</td></tr>' % (
            s['n'], esc(s['title']), ' <span style="color:#9A8670">(tap to reveal)</span>' if s['reveal'] else '', s['phase'], PH[s['phase']], 'core' if s['core'] else 'extra', 'Core' if s['core'] else 'Extra')
            for s in slides if s['day'] == d['day'])
        thumbs = ''.join('<figure><img src="%s/%s"><figcaption><b>%d</b> %s</figcaption></figure>' % (sdir, s['file'], s['n'], esc(s['title'])) for s in slides if s['day'] == d['day'])
        pages.append(tp_page('<h1>Slide reference: Day %d (slides %d to %d)</h1><p style="font-size:13px">Generated from %s, the file the app slideshow plays. Numbers are Slides PDF pages; order, titles and pictures match the app.</p>'
                             '<table><tr><th style="width:40px">#</th><th>Slide</th><th style="width:130px">Step</th><th style="width:60px">10 min</th></tr>%s</table>%s' % (
                                 d['day'], d['start'], d['end'], esc(U['slides']), rows, footer(U, 'Teacher Guide  |  slide list, Day %d' % d['day']))))
        pages.append(tp_page('<h1>Slide thumbnails: Day %d</h1><div class="thumbs">%s</div>%s' % (d['day'], thumbs, footer(U, 'Teacher Guide  |  thumbnails, Day %d' % d['day']))))
    return pages, man, slides


PAGINATE = r"""
(() => {
  const lim = p => { const cs = getComputedStyle(p); const ft = p.querySelector(':scope>.ft');
    return p.getBoundingClientRect().bottom - parseFloat(cs.paddingBottom) - (ft ? ft.offsetHeight + 8 : 0); };
  const blocks = p => [...p.children].filter(c => !c.classList.contains('ft'));
  const newAfter = p => { const np = document.createElement('section'); np.className = p.className;
    const ft = p.querySelector(':scope>.ft'); if (ft) { const f = ft.cloneNode(true); f.firstChild.textContent += ' (continued)'; np.appendChild(f); }
    p.after(np); return np; };
  const parts = el => el.tagName === 'TABLE' ? [...el.rows] : [...el.children];
  const canSplit = el => el.tagName === 'TABLE' || el.tagName === 'UL' || el.tagName === 'OL' || el.classList.contains('thumbs');
  function split(el, np, L) {
    const rows = parts(el); const head = (el.tagName === 'TABLE' && rows[0] && rows[0].querySelector('th')) ? 1 : 0;
    const moved = [];
    while (el.getBoundingClientRect().bottom > L + 1 && parts(el).length > head + 1) { const r = parts(el).pop(); moved.unshift(r); r.remove(); }
    if (!moved.length) return false;
    const c = el.cloneNode(false); let tgt = c;
    if (el.tagName === 'TABLE') { tgt = document.createElement('tbody'); c.appendChild(tgt); if (head) tgt.appendChild(rows[0].cloneNode(true)); }
    moved.forEach(r => tgt.appendChild(r)); np.insertBefore(c, np.firstChild); return true;
  }
  let i = 0;
  while (true) {
    const ps = [...document.querySelectorAll('.page.tp')]; if (i >= ps.length) break; const p = ps[i++]; const L = lim(p); let np = null;
    for (let guard = 0; guard < 200; guard++) {
      const bs = blocks(p); if (bs.length < 2 && !(bs.length === 1 && canSplit(bs[0]))) break; const last = bs[bs.length - 1];
      if (last.getBoundingClientRect().bottom <= L + 1) break;
      np = np || newAfter(p);
      if (canSplit(last) && last.getBoundingClientRect().top < L - 70) { if (split(last, np, L)) break; }
      np.insertBefore(last, np.firstChild);
    }
    if (np) { let bs = blocks(p); while (bs.length > 1 && /^H[1-3]$/.test(bs[bs.length - 1].tagName)) { np.insertBefore(bs[bs.length - 1], np.firstChild); bs = blocks(p); } }
  }
})()
"""

# ---------------- render ----------------
def shrink_images(doc, tmp):
    """Embed smaller copies of the art so the PDFs stay light (the repo art is full size). Opaque art becomes JPEG; art with
    transparency stays PNG. The originals are not touched."""
    from PIL import Image
    cache = {}
    def one(m):
        src = m.group(2)
        if src in cache: return m.group(1) + cache[src] + m.group(3)
        path = os.path.join(ROOT, src)
        if not os.path.exists(path): return m.group(0)
        im = Image.open(path); im.load()
        big = 480 if '/slides/' in src else 760  # slide pictures only appear as small thumbnails
        im.thumbnail((big, big))
        alpha = im.mode in ('RGBA', 'LA', 'P') and (im.convert('RGBA').getextrema()[3][0] < 250)
        out = os.path.join(tmp, 'img%d.%s' % (len(cache), 'png' if alpha else 'jpg'))
        if alpha: im.convert('RGBA').save(out, optimize=True)
        else: im.convert('RGB').save(out, quality=84, optimize=True)
        cache[src] = 'file://' + out
        return m.group(1) + cache[src] + m.group(3)
    return re.sub(r'(src=")((?:img|materials)/[^"]+)(")', one, doc)

def render_pdf(pages, out):
    from playwright.sync_api import sync_playwright
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, CSS, ''.join(pages))
    if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', doc)): raise SystemExit('dash in ' + out)
    tmp = tempfile.mkdtemp(prefix='kit_'); doc = shrink_images(doc, tmp); path = os.path.join(tmp, 'k.html'); open(path, 'w', encoding='utf-8').write(doc)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pg = b.new_page(viewport={'width': 816, 'height': 1056})
        pg.goto('file://' + path); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready')
        broken = pg.evaluate("[...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src'))")
        if broken: raise SystemExit('missing images: %s' % sorted(set(broken)))
        pg.evaluate(PAGINATE); npages = pg.evaluate("document.querySelectorAll('.page').length")
        over = pg.evaluate("""[...document.querySelectorAll('.page')].map((p,i)=>{const r=p.getBoundingClientRect();const ft=p.querySelector('.ft');
            const lim=(ft?ft.getBoundingClientRect().top:r.bottom);let worst=0;
            [...p.children].forEach(c=>{if(c===ft)return;const q=c.getBoundingClientRect();worst=Math.max(worst,q.bottom-lim,q.right-r.right);});
            if(ft){const f=ft.getBoundingClientRect();worst=Math.max(worst,f.bottom-(r.bottom-20));}
            return worst>1?[i+1,Math.round(worst)]:0}).filter(x=>x)""")
        if over and not os.environ.get('KIT_DRAFT'): raise SystemExit('%s: content runs past the page on pages %s' % (os.path.basename(out), over))
        if over: print('WARNING overflow pages', over)
        pg.pdf(path=out, format='Letter', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
        b.close()
    print('wrote', os.path.relpath(out, ROOT), npages, 'pages')

def main():
    key = sys.argv[1] if len(sys.argv) > 1 else 'u62'
    K = importlib.import_module(key)
    U = K.UNIT
    ck = Checker(key); problems = []
    practice = build_practice(K, ck)
    tests = build_tests(K, ck) + build_test_teacher(K)
    guide, man, slides = build_guide(K, ck, problems)
    for t, sents in [(r[2], 0) for d in K.SCRIPT.values() for r in d]: pass
    if ck.bad: raise SystemExit('Not decodable yet or dashes:\n  ' + '\n  '.join(sorted(set(ck.bad))))
    if problems: raise SystemExit('Teacher guide and slides do not match:\n  ' + '\n  '.join(problems))
    out = os.path.join(ROOT, U['out'])
    render_pdf(practice, os.path.join(out, U['files']['practice']))
    render_pdf(tests, os.path.join(out, U['files']['tests']))
    render_pdf(guide, os.path.join(out, U['files']['guide']))

if __name__ == '__main__':
    main()
