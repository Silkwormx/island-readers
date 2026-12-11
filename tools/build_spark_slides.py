#!/usr/bin/env python3
"""SPARK slide decks (Set Up, Power-Up, Adventure, Reflect, Kudos).

Dec 6, 2026: Unit 2 sample (materials/unit2/slides/u21..u24, Lesson2.x_Slides.pdf, content in tools/spark_u2_content.py).
Dec 7, 2026: rollout. Each unit has its own content file (tools/spark_u6_content.py, ...) with a UNIT config
(kicker, output folder, art folder, data file, which earlier data files count as taught words).
Slides are written as HTML/CSS, rendered to 1280x720 JPG in headless Chrome (free tools only: Python,
Playwright, Pillow), and described in manifest.json:
  slides   the JPG files in order
  days     Day 1 to 3 jump points
  extras   per slide number: notes (teacher notes, shown with the Notes button or N key),
           fx (pop | rise, a light entrance), reveal (a second JPG shown on the next tap),
           timer (seconds, a Beat the Timer countdown), link ({label, href}, e.g. the song stop)
Content lives in tools/spark_u2_content.py. Every student-facing word is checked against what has been
taught (short vowels, floss, the blends taught so far, heart words). Run from the repo root:
  python3 tools/build_spark_slides.py            (all four lessons)
  python3 tools/build_spark_slides.py u21        (one lesson)
"""
import html, json, os, random, re, shutil, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import spark_u2_content
from spark_u2_content import L_BLENDS, R_BLENDS, S_BLENDS
import spark_u6_content, spark_u1_content, spark_u3_content
U2 = dict(num=2, kicker='Island 1 Blends', out='materials/unit2', art='img/slides/u2', pdf=True, data='data_u123.js')
CONTENT = [(spark_u1_content, spark_u1_content.UNIT), (spark_u2_content, U2), (spark_u3_content, spark_u3_content.UNIT), (spark_u6_content, spark_u6_content.UNIT)]
LESSONS = []
for _mod, _U in CONTENT:
    for _L in _mod.LESSONS:
        _L['_U'] = _U
        if _L.get('kind') in ('suffix', 'grapheme'):   # same shape as the blend lessons: banks per focus sound, day blends = day focus
            _L['banks'] = {k: v['bank'] for k, v in _L['focus'].items()}
            for _D in _L['days']: _D['blends'] = _D['focus']
        LESSONS.append(_L)
SHARED_ART = 'img/slides/u2'   # game show, reflect and kudos scenes are shared by every unit

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1280, 720
SPARK = [('S', 'Set Up'), ('P', 'Power-Up'), ('A', 'Adventure'), ('R', 'Reflect'), ('K', 'Kudos')]
BASE_HEART = ['the', 'a', 'i', 'is', 'to', 'of', 'and', 'you', 'what', 'has', 'his', 'as', 'was', 'said']  # Foundations + Unit 1 heart words
LESSON_HEART = {'u21': ['we'], 'u22': ['we', 'from'], 'u23': ['we', 'from', 'do'], 'u24': ['we', 'from', 'do', 'they']}
NAMES = ['zip', 'frill', 'fran', 'fred']
# Which letters get the heart (the part you cannot sound out). "a" and "I" are not marked, to keep lines clean.
HEART_PART = {'put': 'u', 'want': 'a', 'who': 'o', 'where': 'ere', 'for': 'or', 'we': 'e', 'from': 'o', 'do': 'o', 'they': 'ey', 'the': 'e', 'to': 'o', 'of': 'of', 'you': 'ou',
              'what': 'a', 'was': 'as', 'said': 'ai'}  # is/has/his/as (s says /z/) are not marked, to keep lines calm
MOUTH = lambda c: ('foundation/img/mouths/mouth_%s.jpg' % c) if len(c) == 1 or c == 'u_short' else ('img/slides/mouths/mouth_%s.jpg' % c)

def esc(s): return html.escape(s, quote=True)

# ---------------- taught-sounds check ----------------
def scope(L, day_index):
    if L['_U']['num'] != 2:
        return ('rule' if L['_U'].get('rule', True) else 'strict'), allowed_words(L['_U'], L), set(BASE_HEART) | {L['heart'].lower()}
    onsets = set('b c d f g h j k l m n p r s t v w y z'.split()) | {'qu'}
    endings = set()
    order = [x['key'] for x in LESSONS if x['_U']['num'] == 2]
    k = order.index(L['key'])
    if k >= 0: onsets |= set(L_BLENDS) if k > 0 else set()
    if k >= 1: onsets |= set(L_BLENDS)
    if k >= 2: onsets |= set(R_BLENDS)
    if k >= 3: onsets |= set(S_BLENDS)
    taught = []
    for d in L['days'][:day_index + 1]: taught += d['blends']
    if L['pos'] == 'start': onsets |= set(taught)
    else: endings |= set(taught)
    if L['key'] == 'u24' and day_index == 2: endings |= {'nd', 'nt', 'mp', 'st', 'sk', 'lt', 'ft'}
    hearts = set(BASE_HEART) | set(LESSON_HEART[L['key']])
    return onsets, endings, hearts

# ---- later units: taught words come from the app's own lesson lists (Units 1 to this lesson) plus a rule check
SKIP_KEYS = {'meet', 'blurb', 'cap', 'fishLabel', 'whichLabel', 'sortPrompt', 'label', 'name', 'storyTitle', 'audio', 'img', 'sound', 'voice', 'who', 'say', 'id', 'type', 'routine', 'stopNames'}
_ALLOWED = {}
def allowed_words(U, L):
    key = U.get('allow_upto') or L['key']
    if key in _ALLOWED: return _ALLOWED[key]
    out = set()
    def walk(x, k=None):
        if k in SKIP_KEYS: return
        if isinstance(x, dict):
            for kk, v in x.items(): walk(v, kk)
        elif isinstance(x, list):
            for v in x: walk(v, k)
        elif isinstance(x, str) and '/' not in x and '.' not in x.rstrip('.!?,"'):
            out.update(t.lower() for t in re.findall(r"[A-Za-z]+", x))
        elif isinstance(x, str) and '/' not in x:
            out.update(t.lower() for t in re.findall(r"[A-Za-z]+", x))
    order = [l['key'] for l in LESSONS]
    for f in U.get('allow_from', []):
        s = open(os.path.join(ROOT, f), encoding='utf-8').read()
        d = json.loads(s[s.index('{'):s.rindex('}') + 1])
        ls = d.get('lessons') if isinstance(d.get('lessons'), list) else None
        if ls is not None:
            for l in ls:
                walk(l)
                if l.get('key') == key: break
        else: walk(d)
    _ALLOWED[key] = out
    return out

ON2 = set('bl cl fl gl pl sl br cr dr fr gr pr tr sc sk sm sn sp st sw tw sh ch th wh qu'.split()) | {'spl', 'spr', 'str', 'scr', 'shr', 'thr', 'squ'}
CO2 = set('ff ll ss zz ck ng nk sh ch tch th nd nt mp st sk lt ft lk lp sp pt ct xt nch lch nth'.split())
def rule_ok(w):
    onsets = set('b c d f g h j k l m n p r s t v w y z'.split()) | ON2
    codas = set('b d f g k l m n p s t x z'.split()) | CO2
    def base(x):
        m = re.fullmatch(r'([^aeiou]*)([aeiou])([^aeiou]*)', x)
        if m and (m.group(1) == '' or m.group(1) in onsets) and (m.group(3) == '' or m.group(3) in codas): return True
        m = re.fullmatch(r'([^aeiou]*)([aeiou])([^aeiou])e', x)  # silent e (Unit 5)
        return bool(m and (m.group(1) == '' or m.group(1) in onsets))
    if base(w): return True
    for suf in ('es', 'ed', 's'):
        if w.endswith(suf) and len(w) > len(suf) + 1:
            b = w[:-len(suf)]
            if base(b) or (suf == 'ed' and base(b + 'e')) or (len(b) > 2 and b[-1] == b[-2] and b[-1] not in 'lsfz' and base(b[:-1])): return True
    return False

def decodable(word, onsets, endings, hearts):
    w = word.lower()
    if w in hearts or w in NAMES: return True
    if onsets in ('rule', 'strict'): return w in endings or (onsets == 'rule' and rule_ok(w))   # later units: endings holds the taught word set
    codas = set('b d f g k l m n p s t x z'.split()) | {'ff', 'll', 'ss', 'zz'} | endings
    def ok(x):
        m = re.fullmatch(r'([^aeiou]*)([aeiou])([^aeiou]*)', x)
        if not m: return False
        on, _, co = m.groups()
        return (on == '' or on in onsets) and (co == '' or co in codas)
    if ok(w): return True
    return w.endswith('s') and not w.endswith('ss') and ok(w[:-1])

def words_in(text): return [t for t in re.findall(r"[A-Za-z]+", text)]

# ---------------- pictures ----------------
PICS = {}
for d in sorted(os.listdir(os.path.join(ROOT, 'img'))):
    p = os.path.join(ROOT, 'img', d)
    if os.path.isdir(p) and d.endswith('pics'):
        for f in os.listdir(p):
            n, e = os.path.splitext(f)
            if e in ('.webp', '.jpg', '.png') and n not in PICS: PICS[n] = 'img/%s/%s' % (d, f)
for n in list(PICS):
    if PICS[n].startswith('img/u2pics/'): continue
for f in os.listdir(os.path.join(ROOT, 'img/u2pics')):
    PICS[os.path.splitext(f)[0]] = 'img/u2pics/' + f  # Unit 2 art wins

def load_data(U):
    s = open(os.path.join(ROOT, U['data']), encoding='utf-8').read()
    return {l['key']: l for l in json.loads(s[s.index('{'):s.rindex('}') + 1])['lessons']}

def lab(L, b):
    """How a focus item is written on the slide: cl, -nd, or /t/ for a suffix sound."""
    if L.get('kind') == 'suffix': return '/%s/' % L['focus'][b]['say']
    if L.get('kind') == 'grapheme': return L['focus'][b]['g']
    return ('-' + b) if L['pos'] == 'end' else b

# ---------------- html bits ----------------
def word_html(w, L, focus=None, cls='w'):
    """Highlight the blend (start or end) in teal. Grapheme lessons: the focus letters wherever they are."""
    out = esc(w)
    if L.get('kind') == 'grapheme':
        gs = [L['focus'][focus]['g']] if focus in L.get('focus', {}) else sorted({f['g'] for f in L['focus'].values()}, key=len, reverse=True)
        low = w.lower()
        for g in gs:
            i = low.rfind(g) if L['pos'] == 'end' else low.find(g)
            if i >= 0:
                out = esc(w[:i]) + '<b class="bl">%s</b>' % esc(w[i:i + len(g)]) + esc(w[i + len(g):]); break
        return '<span class="%s">%s</span>' % (cls, out)
    blends = L['hl'] if L.get('hl') else ([focus] if focus else list(L['banks'].keys()))
    if L['pos'] == 'end':
        for b in sorted(blends, key=len, reverse=True):
            if w.lower().endswith(b):
                out = esc(w[:-len(b)]) + '<b class="bl">%s</b>' % esc(w[-len(b):]); break
    else:
        for b in sorted(blends, key=len, reverse=True):
            if w.lower().startswith(b):
                out = '<b class="bl">%s</b>' % esc(w[:len(b)]) + esc(w[len(b):]); break
    return '<span class="%s">%s</span>' % (cls, out)

FORCE_PART = {'i': 'I', 'a': 'a', 'is': 's', 'has': 's', 'his': 's', 'as': 's', 'and': 'and'}
def heart_word(w, force=False):
    low = w.lower(); part = HEART_PART.get(low) or (FORCE_PART.get(low) if force else None)
    if not part: return esc(w)
    i = low.rfind(part) if low != 'of' else 0
    return '<span class="nw">%s<span class="hp">%s<i class="ht">&#10084;</i></span>%s</span>' % (esc(w[:i]), esc(w[i:i + len(part)]), esc(w[i + len(part):]))

def sentence_html(text):
    parts = re.split(r"([A-Za-z]+)", text)
    return ''.join(heart_word(p) if re.fullmatch(r'[A-Za-z]+', p) and p.lower() in HEART_PART else esc(p) for p in parts)

ICON = {
  'all': '<svg viewBox="0 0 24 24"><circle cx="7" cy="9" r="3"/><circle cx="17" cy="9" r="3"/><path d="M1 21c0-4 3-6 6-6s6 2 6 6M11 21c0-4 3-6 6-6s6 2 6 6"/></svg>',
  'echo': '<svg viewBox="0 0 24 24"><path d="M4 12h9M10 7l5 5-5 5"/><path d="M20 4v16"/></svg>',
  'boards': '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M7 9l3 3 6-5"/></svg>',
  'thumbs': '<svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3l-1 4h6c1 0 2 1 2 2l-2 7c0 1-1 1-2 1H7"/></svg>',
  'partner': '<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M3 20c0-4 2-7 5-7s5 3 5 7M11 20c0-4 2-7 5-7s5 3 5 7"/></svg>',
  'fingers': '<svg viewBox="0 0 24 24"><path d="M9 21V6a2 2 0 0 1 4 0v8M13 10a2 2 0 0 1 4 0v4c0 4-2 7-6 7"/></svg>',
  'listen': '<svg viewBox="0 0 24 24"><path d="M6 15a6 6 0 1 1 10-4c0 3-3 4-3 7a3 3 0 0 1-6 0"/></svg>',
  'sing': '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  'eyes': '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
}
CUE = {'all': 'Everyone reads', 'echo': 'My turn, your turn', 'boards': 'Whiteboards', 'thumbs': 'Thumbs', 'partner': 'Partner read',
       'fingers': 'Show 1 or 2 fingers', 'listen': 'Listen', 'sing': 'Stand up and sing', 'eyes': 'Eyes up here'}

def frame(L, day, spark, body, cue=None, cls='', title=None):
    lit = ''.join('<span class="%s"><b>%s</b>%s</span>' % ('on' if k == spark else ('done' if [s[0] for s in SPARK].index(k) < [s[0] for s in SPARK].index(spark) else ''), k, esc(n)) for k, n in SPARK)
    cue_html = '<span class="cue">%s%s</span>' % (ICON[cue], esc(CUE[cue])) if cue else ''
    name = dict(SPARK)[spark]
    head = '<h2>%s</h2>' % esc(title) if title else ''
    return ('<section class="slide sp-%s %s"><div class="top"><span class="chip"><b>%s</b>%s</span>%s<span class="where">Lesson %s &middot; Day %d</span></div>'
            '<div class="body">%s%s</div><div class="strip">%s</div></section>') % (spark, cls, spark, esc(name), cue_html, L['n'], day, head, body, lit)

def art_slide(L, day, spark, art, inner, cue=None, side='right', cls=''):
    lit = ''.join('<span class="%s"><b>%s</b>%s</span>' % ('on' if k == spark else '', k, esc(n)) for k, n in SPARK)
    cue_html = '<span class="cue">%s%s</span>' % (ICON[cue], esc(CUE[cue])) if cue else ''
    return ('<section class="slide art sp-%s %s"><img class="bg" src="%s"><div class="top"><span class="chip"><b>%s</b>%s</span>%s<span class="where">Lesson %s &middot; Day %d</span></div>'
            '<div class="card card-%s">%s</div><div class="strip">%s</div></section>') % (spark, cls, art, spark, esc(dict(SPARK)[spark]), cue_html, L['n'], day, side, inner, lit)

CSS = r"""
@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#888;font-family:Andika,sans-serif;font-variant-ligatures:none;font-feature-settings:"liga" 0,"clig" 0;color:#2B2540}
.slide{position:relative;width:1280px;height:720px;overflow:hidden;background:#FFF6E8;display:flex;flex-direction:column}
.top{height:74px;display:flex;align-items:center;gap:16px;padding:0 34px;flex:none;position:relative;z-index:2}
.chip{display:inline-flex;align-items:center;gap:10px;background:#0E7C7C;color:#fff;border-radius:30px;padding:6px 20px 6px 7px;font-weight:700;font-size:23px}
.chip b{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#fff;color:#0E7C7C;font-size:22px}
.sp-P .chip{background:#E07A12}.sp-P .chip b{color:#E07A12}
.sp-A .chip{background:#C2456B}.sp-A .chip b{color:#C2456B}
.sp-R .chip{background:#3A6DB5}.sp-R .chip b{color:#3A6DB5}
.sp-K .chip{background:#B98500}.sp-K .chip b{color:#B98500}
.cue{display:inline-flex;align-items:center;gap:9px;background:#fff;border:3px solid #2B2540;border-radius:30px;padding:5px 18px 5px 12px;font-weight:700;font-size:22px}
.cue svg{width:30px;height:30px;fill:none;stroke:#2B2540;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.where{margin-left:auto;font-size:20px;font-weight:700;color:#7A6650}
.body{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 60px 10px;gap:26px;min-height:0}
.body h2{font-size:44px;font-weight:700;text-align:center;line-height:1.2}
.strip{height:44px;flex:none;display:flex;gap:6px;padding:0 34px 10px;align-items:stretch;position:relative;z-index:2}
.strip span{flex:1;border-radius:10px;background:#F1E4CC;color:#8A7660;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:7px}
.strip span b{font-size:18px}
.strip span.done{background:#E3EFE6;color:#4F7A5E}
.strip span.on{background:#2B2540;color:#fff}
.bl{color:#0E7C7C;font-weight:700}
.w{display:inline-block;background:#fff;border-radius:22px;padding:2px 34px 12px;box-shadow:0 5px 0 #E8D6B8;letter-spacing:.04em;line-height:1.25}
.row{display:flex;gap:30px;flex-wrap:wrap;justify-content:center;align-items:center}
.big .w{font-size:112px}
.mid .w{font-size:84px;padding:0 28px 8px}
.small .w{font-size:70px;padding:0 24px 6px}
.cards{display:grid;gap:18px;justify-content:center}
.card2{background:#fff;border-radius:22px;box-shadow:0 5px 0 #E8D6B8;padding:12px 16px 14px;text-align:center;width:190px}
.card2 .g{font-size:72px;font-weight:700;color:#0E7C7C;line-height:1.1}
.card2 .e{font-size:30px;color:#5A4A3A;letter-spacing:.03em}
.teach{display:flex;align-items:center;gap:46px}
.blendcard{background:#fff;border-radius:30px;box-shadow:0 6px 0 #E8D6B8;padding:6px 40px 18px;text-align:center}
.blendcard .g{white-space:nowrap;font-size:190px;line-height:1.05;font-weight:700;color:#0E7C7C;letter-spacing:.06em}
.mouths{display:flex;align-items:center;gap:14px}
.mouth{text-align:center}
.mouth img{width:170px;height:170px;object-fit:cover;border-radius:24px;border:5px solid #fff;box-shadow:0 5px 0 #E8D6B8;display:block}
.mouth span{display:block;font-size:40px;font-weight:700;margin-top:6px}
.plus{font-size:48px;font-weight:700;color:#E07A12}
.kw{text-align:center}
.kw img{width:250px;height:250px;object-fit:cover;border-radius:26px;border:6px solid #fff;box-shadow:0 6px 0 #E8D6B8;display:block;margin:0 auto 10px}
.kw .w{font-size:66px;padding:0 26px 6px}
.say{font-size:34px;font-weight:700;color:#5A4A3A;text-align:center}
.say em{font-style:normal;color:#0E7C7C}
.heart{font-size:180px;font-weight:700;letter-spacing:.06em;line-height:1.3;background:#fff;border-radius:30px;padding:30px 70px 10px;box-shadow:0 6px 0 #E8D6B8}
.nw{white-space:nowrap}
.hp{position:relative;display:inline-block}
.ht{position:absolute;left:50%;top:-.52em;transform:translateX(-50%);font-style:normal;color:#E0607A;font-size:.42em;line-height:1}
.sent{font-size:72px;line-height:1.55;text-align:center;background:#fff;border-radius:30px;padding:26px 54px 22px;box-shadow:0 6px 0 #E8D6B8;max-width:1120px;letter-spacing:.02em;word-spacing:.12em}
.sent.withpic{font-size:58px;max-width:760px;text-align:left;padding:22px 40px 18px}
.sentrow{display:flex;gap:40px;align-items:center}
.sentrow img{width:380px;height:380px;object-fit:cover;border-radius:30px;border:6px solid #fff;box-shadow:0 6px 0 #E8D6B8}
.board{position:absolute;left:400px;top:69px;width:506px;height:412px;display:grid;grid-template-columns:1fr 1fr;align-content:center;justify-items:center;gap:16px 10px;padding:16px}
.board .w{font-size:62px;padding:0 22px 6px;box-shadow:none;background:transparent}
.gametitle{position:absolute;left:0;right:0;bottom:56px;text-align:center}
.gametitle span{display:inline-block;background:#2B2540;color:#fff;font-size:34px;font-weight:700;border-radius:30px;padding:6px 30px}
.tiles{display:flex;gap:18px}
.tile{width:140px;height:170px;border-radius:24px;background:#fff;box-shadow:0 6px 0 #E8D6B8;display:grid;place-items:center;font-size:120px;font-weight:700}
.tile.cover{background:#F2A65A;color:#fff;box-shadow:0 6px 0 #C9772F}
.tile.cover::after{content:'?';font-size:96px}
.tile.bl{color:#0E7C7C}
.qcard{width:250px;height:250px;border-radius:26px;background:#2B2540;color:#F2A65A;display:grid;place-items:center;font-size:150px;font-weight:700}
.qcard img{width:250px;height:250px;object-fit:cover;border-radius:26px}
.mystery{display:flex;align-items:center;gap:60px}
.pick{display:flex;flex-direction:column;gap:30px;width:100%;align-items:center}
.opt{position:relative;display:flex;align-items:center;gap:26px;background:#fff;border-radius:26px;box-shadow:0 6px 0 #E8D6B8;padding:16px 40px 20px 22px;font-size:58px;min-width:900px;letter-spacing:.02em}
.opt .n{flex:none;width:76px;height:76px;border-radius:50%;background:#2B2540;color:#fff;display:grid;place-items:center;font-size:44px;font-weight:700}
.stamp{position:absolute;right:-30px;top:-26px;transform:rotate(8deg);background:#C2456B;color:#fff;font-size:34px;font-weight:700;border-radius:16px;padding:4px 20px;box-shadow:0 4px 0 #8E2F4E}
.stamp.ok{background:#2E8B57;box-shadow:0 4px 0 #1F6440;transform:rotate(-4deg)}
.fix{display:flex;align-items:center;gap:60px}
.fix img{width:330px;height:330px;object-fit:cover;border-radius:28px;border:6px solid #fff;box-shadow:0 6px 0 #E8D6B8}
.fixw{font-size:130px;font-weight:700;background:#fff;border-radius:28px;padding:0 50px 16px;border:6px dashed #D65248;letter-spacing:.06em}
.fixw.ok{border:6px solid #2E8B57}
.fixw ins{text-decoration:none;color:#2E8B57;background:#E3F4E9;border-radius:12px;padding:0 6px}
.gap{display:inline-block;width:.55em;border-bottom:8px solid #D65248;height:.8em;margin:0 .05em}
.chain{display:flex;flex-wrap:wrap;gap:14px 10px;justify-content:center;align-items:center;max-width:1160px}
.chain .w{font-size:62px;padding:0 20px 6px}
.chain .blank{display:inline-block;width:170px;height:84px;border-radius:20px;border:4px dashed #CDB49A;background:#FFFDF8}
.chain i{font-style:normal;font-size:40px;color:#E07A12;font-weight:700}
.art .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.art .top,.art .strip{background:transparent}
.art .strip{position:absolute;left:0;right:0;bottom:0}
.art .strip span{background:rgba(255,246,232,.85)}
.art .strip span.on{background:#2B2540}
.art .where{background:rgba(255,246,232,.9);border-radius:20px;padding:4px 14px}
.card{position:absolute;z-index:2;background:rgba(255,246,232,.95);border-radius:30px;padding:26px 34px;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.card-right{right:40px;top:110px;width:500px}
.card-center{left:50%;transform:translateX(-50%);top:92px;width:560px;text-align:center}
.card-left{left:40px;top:110px;width:520px}
.card h1{font-size:72px;line-height:1.05;margin:4px 0 12px}
.card .kick{font-size:24px;font-weight:700;color:#7A6650;letter-spacing:.02em}
.card .today{display:flex;gap:14px;flex-wrap:wrap;margin:6px 0 14px}
.card-center .today{justify-content:center}
.card .today span{font-size:52px;font-weight:700;color:#0E7C7C;background:#fff;border-radius:18px;padding:0 18px 6px;box-shadow:0 4px 0 #E8D6B8}
.card .mission{font-size:26px;color:#3C3350;line-height:1.35}
.card .mission b{color:#C2456B}
.bubble{position:absolute;z-index:3;background:#fff;border:4px solid #2B2540;border-radius:28px;padding:10px 24px 14px;font-size:38px;line-height:1.3;max-width:540px;letter-spacing:.02em}
.bubble.up::after{top:-30px;bottom:auto;border-top:13px solid transparent;border-bottom:16px solid #2B2540}
.bubble small{display:flex;align-items:center;gap:8px;font-size:22px;font-weight:700;color:#C2456B;letter-spacing:0}
.num{font-style:normal;display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#2B2540;color:#fff;font-size:18px}
.mini{display:inline-block;font-size:34px;font-weight:700;color:#0E7C7C;background:#fff;border-radius:14px;padding:0 14px 4px;margin:6px 8px 0 0;box-shadow:0 3px 0 #E8D6B8}
.bubble::after{content:'';position:absolute;left:60px;bottom:-26px;border:13px solid transparent;border-top:16px solid #2B2540}
.split{display:flex;height:100%;flex:1;min-height:0}
.split .pic{width:56%;position:relative}
.split .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:0 30px 30px 0}
.split .txt{flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px;padding:0 44px}
.split h2{font-size:48px;line-height:1.15}
.split p{font-size:30px;line-height:1.4;color:#3C3350}
.pagebox{background:#fff;border-radius:24px;box-shadow:0 5px 0 #E8D6B8;padding:16px 22px}
.pagebox b{display:block;font-size:44px;color:#3A6DB5}
.pagebox span{font-size:26px}
.songcover{width:100%;height:100%;object-fit:cover}
.playhint{display:inline-flex;align-items:center;gap:12px;background:#2B2540;color:#fff;border-radius:40px;padding:10px 28px;font-size:30px;font-weight:700;align-self:flex-start}
.chips{display:flex;flex-wrap:wrap;gap:12px}
.chips span{font-size:40px;background:#fff;border-radius:16px;padding:0 16px 6px;box-shadow:0 4px 0 #E8D6B8}
.storyrow{display:flex;gap:34px;align-items:center;width:100%;justify-content:center}
.storyrow img{width:620px;height:349px;object-fit:cover;border-radius:28px;border:6px solid #fff;box-shadow:0 6px 0 #E8D6B8}
.storytxt{font-size:46px;line-height:1.55;max-width:520px;letter-spacing:.02em;word-spacing:.1em}
.storytxt p+p{margin-top:14px}
.tag{font-size:26px;font-weight:700;color:#7A6650}
.blendcard .snd{font-size:46px;font-weight:700;color:#C2456B;text-align:center;margin-top:-6px}
.bubble.tr::after{left:auto;right:60px}
.beatw{display:inline-flex;flex-direction:column;align-items:center}
.beats{font-style:normal;color:#C2456B;font-size:34px;letter-spacing:8px;line-height:1}
.pairs{display:grid;grid-template-columns:repeat(2,auto);gap:16px 70px}
.pair{display:flex;align-items:center;gap:22px}
.pair .w{font-size:62px}
.pair i{font-style:normal;font-size:40px;color:#7A6650}
.bins{display:flex;gap:26px;width:100%;justify-content:center}
.bin{width:330px;min-height:250px;background:#fff;border-radius:24px;box-shadow:0 5px 0 #E8D6B8;display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 10px 16px}
.bin .binh{font-size:44px;font-weight:700;color:#C2456B}
.bin .w{font-size:54px}
.tight .body{gap:12px}.tight .blendcard .g{font-size:140px}.tight .kw img{width:185px;height:185px;margin-bottom:6px}.tight .mouth img{width:135px;height:135px}.tight .teach{gap:36px}.tight .kw .w{font-size:56px}
.sbase{color:#3A6DB5;font-weight:700}.sed{color:#C2456B;font-weight:700}
.acards{display:flex;gap:34px;justify-content:center}
.acard{background:#fff;border-radius:28px;box-shadow:0 6px 0 #E8D6B8;padding:16px 30px 18px;text-align:center;min-width:330px}
.acard .aw{font-size:88px;line-height:1.25;letter-spacing:.04em;white-space:nowrap}
.acard .hear{font-size:24px;color:#7A6650;font-weight:700}
.blankend{display:inline-block;width:1.3em;height:.95em;border:5px dashed #C2456B;border-radius:14px;vertical-align:-.12em;margin-left:.05em;background:#FFF1F4}
.pill{display:inline-block;font-size:38px;font-weight:700;color:#fff;background:#0E7C7C;border-radius:30px;padding:0 24px 4px;margin-bottom:6px}
.pill.sm{font-size:28px;margin:0 0 0 18px}.pill.big{font-size:50px;padding:2px 26px 8px;margin:0;min-width:150px;text-align:center}
.say.big2{font-size:46px}.say.big2 b{color:#C2456B}
.say.tip{font-size:30px;color:#0E7C7C;margin-top:-10px}.say.tip2{font-size:32px;color:#C2456B;margin-top:-14px}
.steps{display:flex;gap:22px}
.step{background:#fff;border-radius:26px;box-shadow:0 6px 0 #E8D6B8;padding:16px 18px 22px;width:262px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
.step b{font-size:32px;line-height:1.2}.step .ex{font-size:64px;letter-spacing:.04em;line-height:1.25;margin-top:6px}
.num2{font-style:normal;flex:none;display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#2B2540;color:#fff;font-size:30px;font-weight:700}
.rules{display:flex;flex-direction:column;gap:12px;width:1160px}
.rrow{display:flex;align-items:center;gap:30px;background:#fff;border-radius:26px;box-shadow:0 5px 0 #E8D6B8;padding:8px 30px 12px}
.rq{flex:1;display:flex;flex-direction:column}.rq b{font-size:33px;line-height:1.2;white-space:nowrap}.rq span{font-size:26px;color:#7A6650}
.rex{font-size:40px;font-weight:700;color:#3A6DB5;white-space:nowrap}
.dict{display:flex;flex-direction:column;gap:14px;align-items:center}
.dict.tight{gap:8px}
.drow{display:flex;align-items:center;gap:26px;background:#fff;border-radius:22px;box-shadow:0 5px 0 #E8D6B8;padding:8px 36px 12px 20px;min-width:760px}
.dict.tight .drow{padding:2px 30px 6px 16px}
.dw{font-size:62px;letter-spacing:.05em;line-height:1.2}.dict.tight .dw{font-size:52px}
.wline{display:inline-block;width:150px;border-bottom:7px solid #CDB49A;height:.75em;vertical-align:baseline;margin-left:8px}
.wline.long{width:420px;margin-left:0}
.sdict{display:flex;flex-direction:column;gap:22px;align-items:center}
.srow{display:flex;align-items:center;gap:22px}
.sent.sm{font-size:56px;padding:12px 40px 16px;min-width:820px;text-align:left}.sline{background:#fff;border-radius:26px;box-shadow:0 5px 0 #E8D6B8;padding:34px 40px 22px;min-width:900px}.sline .wline.long{width:820px}
.sw{white-space:nowrap}
.board.sfx{left:432px;width:470px}.board.sfx .w{font-size:52px;padding:0 8px 6px}
.chips span span{padding:0;background:none;box-shadow:none;font-size:inherit;border-radius:0}
.fixw.ok ins{color:#C2456B;background:#FFE9EE}
.pair .w{font-size:76px}
.sed.cov{display:inline-block;background:#F2A65A;color:transparent;border-radius:12px;box-shadow:0 4px 0 #C9772F;width:1.4em;vertical-align:baseline;margin-left:6px}
.fixw .sbase,.fixw.ok .sbase{color:#3A6DB5}
.pair .w{white-space:nowrap}
.agendastrip span b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.6);font-size:15px}
.agenda{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;width:1180px}
.ag{background:#fff;border-radius:24px;box-shadow:0 5px 0 #E8D6B8;padding:16px 12px 20px;text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center;min-height:250px}
.ag b{font-size:30px;line-height:1.15}.ag span{font-size:25px;color:#5A4A3A;line-height:1.3}
.ag-warm .num2{background:#0E7C7C}.ag-learn .num2{background:#E07A12}.ag-together .num2{background:#C2456B}.ag-yourturn .num2{background:#3A6DB5}.ag-wrap .num2{background:#B98500}
.gests{display:flex;gap:30px;justify-content:center}
.gest{background:#fff;border-radius:28px;box-shadow:0 6px 0 #E8D6B8;padding:18px 26px 22px;text-align:center;width:330px;display:flex;flex-direction:column;align-items:center;gap:10px}
.gest .emo{font-size:84px;line-height:1.1}.gest b{font-size:32px;line-height:1.2}
.gest.sm{width:280px;padding:10px 18px 14px;gap:4px;flex-direction:row;justify-content:center;flex-wrap:wrap}.gest.sm .emo{font-size:46px}.gest.sm b{font-size:24px;width:100%}
.msteps{display:flex;gap:24px;align-items:stretch}
.mstep{background:#fff;border-radius:26px;box-shadow:0 6px 0 #E8D6B8;padding:16px 22px 22px;width:350px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}
.mstep b{font-size:30px;line-height:1.2;min-height:2.4em;display:flex;align-items:center}.mstep .ex{font-size:70px;letter-spacing:.04em;line-height:1.2;white-space:nowrap}.mhint{font-size:28px;color:#C2456B;font-weight:700;min-height:1.3em;line-height:1.3}
.prows{display:flex;flex-direction:column;gap:18px}
.prow{display:flex;align-items:center;gap:24px}.prow .w{font-size:64px;min-width:270px;text-align:center;padding:0 24px 8px}
.prow .w.hit{outline:7px solid #2E8B57;background:#E3F4E9}
.brows{display:flex;flex-direction:column;gap:16px}.brow{display:flex;align-items:center;gap:18px}.brow .w{font-size:64px;padding:0 24px 8px}.brow .bq{color:#CDB49A;min-width:260px;text-align:center}
.beatgame{display:flex;align-items:center;gap:40px}.beatgame .bz{width:250px;height:320px;object-fit:cover;border-radius:28px;border:6px solid #fff;box-shadow:0 6px 0 #E8D6B8}
.bwords{display:grid;grid-template-columns:repeat(3,auto);gap:18px 18px}.bwords .w{font-size:66px;position:relative;padding:0 26px 8px}
.mk{position:absolute;right:-14px;top:-18px;font-style:normal;font-size:34px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:#fff}
.mk.ok{background:#2E8B57}.mk.no{background:#C2456B}
.score{display:flex;gap:40px;font-size:30px;font-weight:700}.score span{background:#fff;border:3px solid #2B2540;border-radius:20px;padding:4px 22px}
.ckrow{flex-wrap:nowrap;gap:24px}.ckrow .w{position:relative}.pill.ck{position:absolute;right:-16px;top:-22px;font-style:normal;font-size:34px;padding:0 16px 4px;margin:0}
.legend{display:flex;gap:18px}.legend .pill{font-size:34px}
.beatw .pill.sm{margin:4px 0 0}
.bins.wl .bin{min-height:0;width:340px}.bins.wl .w{font-size:46px;padding:0 18px 4px}
.sticker{display:flex;align-items:center;gap:14px;margin-top:14px;font-size:26px;font-weight:700;color:#7A6650}.sticker img{width:84px;height:84px;object-fit:contain;border-radius:50%;background:#fff;border:4px solid #F2C21B;padding:6px}
.fixw s{text-decoration:line-through;text-decoration-color:#C2456B;text-decoration-thickness:6px;color:#C2456B}
"""

# ---------------- teacher notes ----------------
SND = {'c': 'k'}
def snd(c): return SND.get(c, c)
def sounds(b): return ' '.join('/%s/' % snd(c) for c in b)
def blend_snd(b): return ''.join(snd(c) for c in b)

def note_teach(b, L, kw):
    first, second = b[0], b[1]
    where = 'at the end' if L['pos'] == 'end' else 'at the start'
    return ('I do. Point to %s: "%s." Point to %s: "%s." Sweep under both: "%s. Two sounds %s, said fast, no extra uh." '
            'Show the two mouth pictures as you say each sound. Then read the keyword%s: "%s." Students echo the blend 3 times, then the word. '
            'Error correction: if you hear an extra vowel (%suh-%s), say "No uh. Short and smooth," model it once, and have them repeat. '
            'If they drop a sound (for example %s), point to the missing letter: "What sound is this?" Then blend the whole word again.') % (
        first, '/%s/' % snd(first), second, '/%s/' % snd(second), '/%s/' % blend_snd(b), where, (' ' + kw) if kw else '', kw or b, snd(first), snd(second),
        (kw.replace(second, '', 1) if kw and L['pos'] == 'start' else (kw[:-1] if kw else b)))

def note_practice(b, words):
    return ('We do. Tap under each word: you read it first, they echo, then the whole group reads it on your signal. Mixed order on purpose. '
            'Words: %s. Then point at random and have everyone read. Error correction: stop at the word, touch each sound (%s first), '
            'blend it together, then the group rereads the word. Go back to it once more before moving on.') % (', '.join(words), sounds(b))

def note_mixed(words):
    return ('You do. Whiteboards: say one word at a time, not in list order (try %s). Students write it, then "Boards up." Then partners take turns '
            'reading the whole list, one word each. Error correction: if a board is missing a sound, say the word slowly and tap a finger per sound, '
            'then have the student fix the board. If a reader guesses from the first letters, cover the end and have them blend it sound by sound.') % ', '.join(words[:4][::-1])

MOUTH_TIP = {'a': 'Open wide, jaw drops, like you will bite an apple.', 'i': 'Smile a little, mouth just open, quick sound.', 'o': 'Round, open mouth, like at the doctor: say ahh.',
             'u': 'Mouth relaxed and a little open, sound from the belly, like uh.', 'e': 'Smile a bit, jaw a little lower than for i.',
             'l': 'Tongue tip up behind the top teeth.', 's': 'Teeth close, air hisses like a snake.', 'f': 'Top teeth on the bottom lip, blow.', 'z': 'Teeth close, voice on, buzz like a bee.',
             'sh': 'Lips round and push forward, teeth close, quiet air: the quiet sound.', 'ch': 'Lips forward, tongue pops off the roof of the mouth: a sneeze sound.',
             'th': 'Tongue tip peeks out between the teeth, blow air.', 'k': 'Back of the tongue goes up, mouth open, a quick cough sound.', 'w': 'Lips make a small circle, then open.'}

def note_grapheme(b, f, L):
    g, x = f['g'], f['say']
    two = len(g) > 1
    return ('I do. Point to %s: "%s%s says /%s/." Show the mouth picture: %s Read the keyword: "%s." Students echo /%s/ three times, then the word, then write %s in the air. '
            '%sError correction: if a student says the wrong sound, point to the mouth picture, model /%s/ once, have everyone echo, then go back to the keyword.%s') % (
        g, 'These two letters, ' + g + ', together ' if two else '', '' if two else g, x, MOUTH_TIP.get(f['mouths'][0], MOUTH_TIP.get(x, '')), f['kw'], x, g,
        ('Two letters, one sound: sweep one finger under both letters. ' if two else ''),
        x, (' If they say two sounds (for example /s/ /h/), cover one letter, then uncover: "Two letters, one sound."' if two and g not in ('ll', 'ss', 'ff', 'zz') else
            (' For floss words: after one short vowel at the end, f, l, s and z get doubled, and the two letters make one sound.' if two else '')))

def note_suffix(b, f):
    how = {'t': 'Your voice is off: the tongue taps up behind the top teeth, a quick puff. Check: hand on your throat, no buzz.',
           'd': 'Your voice is on: the tongue taps up behind the top teeth. Check: hand on your throat, it buzzes.',
           'ed': 'It is a whole extra beat: a quick /i/ then /d/. Clap it: land (1), ed (2).'}[b]
    return ('I do. Read the base word "%s," then add the ending: "%s." Say just the end sound: "/%s/." %s Show the mouth picture as you say it. %s '
            'Students echo the end sound 3 times, then the word. Error correction: if a student reads "%s" with the wrong ending sound, say "Listen: %s, %s," '
            'point to the last sound of the base word (%s) and ask "Voice on or off? Is it t or d?" Then reread.') % (
        f['base'], f['kw'], f['say'], how, f['rule'], f['kw'], f['base'], f['kw'], f['base'][-1])

# ---------------- slides ----------------
class Deck:
    def __init__(self, L, data):
        self.L, self.data, self.slides = L, data, []
        self.problems = []
    def add(self, html_, notes, fx=None, reveal=None, timer=None, link=None, check=None, day_index=0, title_=None):
        if check:
            on, en, he = scope(self.L, day_index)
            for t in check:
                for w in words_in(t):
                    if not decodable(w, on, en, he): self.problems.append('%s day %d: "%s" in "%s"' % (self.L['key'], day_index + 1, w, t))
        meta = {}
        if self.L.get('agenda'):
            # IR-64: the bottom strip is the lesson agenda (Warm-up, Learn, Practice Together, Your Turn, Wrap-up).
            ph = getattr(self, 'phase', None) or 'warm'
            html_ = agenda_strip(html_, ph)
            if reveal: reveal = agenda_strip(reveal, ph)
            m = re.search(r'<h2>(.*?)</h2>', html_)
            tok = getattr(self, 'tok', '')
            if tok == 'story':
                self._story = (getattr(self, '_story', 0) % 10) + 1 if getattr(self, '_story_day', None) == day_index else 1
                self._story_day = day_index
                title_ = 'Story page %d' % self._story
            meta = dict(title=title_ or (html.unescape(re.sub('<[^>]+>', '', m.group(1))) if m else TOKEN_TITLE.get(tok.partition(':')[0], tok)),
                        phase=ph, token=tok, core=tok in getattr(self, 'core', ()))
            notes = ('CORE (10-minute lesson). ' if meta['core'] else 'EXTRA (add if you have time). ') + notes
        self.slides.append(dict(html=html_, notes=notes, fx=fx, reveal=reveal, timer=timer, link=link, meta=meta))

# IR-64: agenda strip, gesture moves and slide titles for the teacher guide (generated from the same slide data).
AGENDA = [('warm', 'Warm-up'), ('learn', 'Learn'), ('together', 'Practice Together'), ('yourturn', 'Your Turn'), ('wrap', 'Wrap-up')]
PHASE = {'setup': 'warm', 'agenda': 'warm', 'warm': 'warm', 'quick': 'warm', 'cumul': 'warm',
         'meaning': 'learn', 'anchor': 'learn', 'teach': 'learn', 'model': 'learn', 'rule': 'learn', 'routine': 'learn', 'heart': 'learn',
         'ears': 'together', 'read': 'together', 'clap': 'together', 'move': 'together', 'cover': 'together', 'point': 'together', 'reveal': 'together',
         'sent': 'together', 'mixed': 'together', 'sort': 'together', 'build': 'together', 'beat': 'together', 'timer': 'together', 'joke': 'together',
         'story': 'together', 'wordlist': 'together', 'heartcheck': 'together',
         'dict': 'yourturn', 'sdict': 'yourturn', 'fix': 'yourturn', 'check': 'yourturn',
         'song': 'wrap', 'reflect': 'wrap', 'kudos': 'wrap'}
TOKEN_TITLE = {'setup': 'Set Up: mission', 'song': 'Song Stop', 'reflect': 'Reflect: thumbs check', 'kudos': 'Kudos and sticker', 'timer': 'Beat the Timer', 'joke': 'Joke time', 'story': 'Story page'}
GEST = {'ed': ('&#128079;&#128079;', 'Clap 2 times'), 'd': ('&#128029;', 'Hand on throat: buzz'), 't': ('&#129323;', 'Tap knees: quiet')}
def agenda_strip(h_, phase):
    order = [k for k, _ in AGENDA]
    i = order.index(phase)
    lit = ''.join('<span class="%s"><b>%d</b>%s</span>' % ('on' if k == phase else ('done' if order.index(k) < i else ''), n, esc(t)) for n, (k, t) in enumerate(AGENDA, 1))
    return re.sub(r'<div class="strip">.*?</div>(?=</section>)', '<div class="strip agendastrip">%s</div>' % lit, h_, flags=re.S)

def mixed_order(words, seed):
    r = random.Random(seed); out = list(words)
    for _ in range(20):
        r.shuffle(out)
        if out != list(words): break
    return out

def build_day(deck, di):
    L, D, data = deck.L, deck.L['days'][di], deck.data
    day = di + 1
    blends = D['blends']
    seed = L['key'] + str(day)
    add = lambda *a, **k: deck.add(*a, day_index=di, **k)
    # ---- Set Up
    today = blends or list(L['banks'].keys())
    label = D.get('label')
    U = L['_U']; suffix = L.get('kind') == 'suffix'
    inner = ('<div class="kick">%s%s</div><h1>%s</h1><div class="today">%s</div>'
             '<div class="mission"><b>Mission:</b> %s</div>') % (esc(U['kicker']), (' &middot; ' + esc(label)) if label else '', esc(L['name']), ''.join('<span>%s</span>' % esc(lab(L, b)) for b in today),
                                                                esc(D.get('mission') or 'Mix every blend, chain words, and read the story.'))
    add(art_slide(L, day, 'S', '%s/%s.webp' % (U['art'], L['setupArt']), inner, side=L['setupSide']),
        ('Set Up. Read the mission aloud (it is a hook, students do not need to decode it). Today: %s. Have whiteboards and markers ready, and the %s for the end. '
         'Pace: about 2 minutes for Set Up, 10 for Power-Up, 10 for Adventure, 3 for Reflect and Kudos.') % (label or ', '.join(('%s %s' % (L['name'], lab(L, b))) if suffix else b for b in today), 'word list' if L.get('onyourown') else 'workbook'), fx='rise')
    cols = min(len(D['review']), 5 if len(D['review']) > 6 else len(D['review']))
    cards = ''.join('<div class="card2"><div class="g">%s</div>%s</div>' % (esc(g), ('<div class="e">%s</div>' % esc(e)) if e else '') for g, e in D['review'])
    add(frame(L, day, 'S', '<div class="cards" style="grid-template-columns:repeat(%d,190px)">%s</div>' % (cols, cards), cue='all', title='Warm-up: sounds you know'),
        ('Quick review, about 60 seconds. Point to each card: students say the sound, then read the example word. Go fast, then point to 3 cards out of order. '
         'Error correction: if a sound is wrong, say it correctly, have them echo, then come back to that card at the end.'),
        fx='pop', check=[e for _, e in D['review'] if e])
    rw = mixed_order(D['reviewWords'], seed + 'rw')
    if rw:
        add(frame(L, day, 'S', '<div class="row mid">%s</div>' % ''.join(word_html(w, L) for w in rw), cue='all', title='Quick read'),
            'Everyone reads each word on your tap, then read the row backwards. Words: %s. Error correction: touch each sound, blend, reread.' % ', '.join(rw),
            fx='pop', check=rw)
    # ---- Power-Up
    if D.get('meaning'):
        m = D['meaning']; pic = PICS.get(m['word'])
        add(frame(L, day, 'P', '<div class="teach">%s<div class="kw" style="min-width:300px"><span class="w">%s</span></div><span class="plus">+</span><div class="blendcard"><div class="g">ed</div></div><span class="plus">=</span>'
                  '<div class="kw">%s%s</div></div><div class="say">ed at the end: it already happened.</div>' % ('', esc(m['base']), ('<img src="%s">' % pic) if pic else '', word_html(m['word'], L)), cue='listen', title='A new ending'),
            ('I do. Read "%s." Act it out once. Then add the ending: "%s." Say: "When I add e d, it already happened. I %s now. Last week I %s." Students echo both words. '
             'Then quick oral check: say a word and students show thumbs up if it already happened (jumped, helped) and thumbs down if it is now (jump, help). '
             'Error correction: if a student says the ending as a separate word ("jump ed"), model the smooth word once and have them repeat it. The line under the pictures is for you to read aloud.') % (m['base'], m['word'], m['base'], m['word']),
            fx='rise', check=[m['base'], m['word']])
    for b in (blends if L.get('kind') == 'grapheme' else []):
        f = L['focus'][b]; kw = f['kw']; pic = f.get('kwpic') or PICS.get(kw)
        mouths = '<span class="plus">+</span>'.join('<div class="mouth"><img src="%s"><span>/%s/</span></div>' % (MOUTH(c), f['say']) for c in f['mouths'])
        add(frame(L, day, 'P', '<div class="teach"><div class="blendcard"><div class="g">%s</div></div><div class="mouths">%s</div>'
                  '<div class="kw">%s%s</div></div><div class="say">%s</div>' % (
                      esc(f['g']), mouths, ('<img src="%s">' % pic) if pic else '', word_html(kw, L, b),
                      ('<em>%s</em> says <em>/%s/</em>, as in %s.' % (esc(f['g']), esc(f['say']), esc(kw))) if len(f['g']) == 1 else ('Two letters, one sound: <em>/%s/</em>' % esc(f['say']))), cue='listen'),
            note_grapheme(b, f, L), fx='rise', check=[kw])
        pw = mixed_order(f['bank'][:4], seed + b)
        add(frame(L, day, 'P', '<div class="row big">%s</div>' % ''.join(word_html(w, L, b) for w in pw), cue='echo', title=('Read the short %s words' % f['g']) if f['g'] in 'aeiou' else ('Read the %s words' % f['g'])),
            note_practice(b, pw).replace('(%s first)' % sounds(b), '(/%s/ first)' % f['say']), fx='pop', check=pw)
    if D.get('build'):
        bd = mixed_order(D['build'], seed + 'build')
        add(frame(L, day, 'P', '<div class="pairs">%s</div>' % ''.join('<div class="pair"><span class="w">%s</span><i>+</i><span class="w">%s</span><i>=</i>%s</div>' % (esc(a), esc(r), word_html(a + r, L)) for a, r in bd), cue='all', title='Build it, read it'),
            ('We do. Point to the first sound, then the chunk: "/%s/ ... %s ... %s." Students say the sound, the chunk, then the whole word. Then point at random. '
             'Error correction: if a student says the sounds but not the word, slide your finger faster under the word and say "Say it fast." Then reread.') % (bd[0][0], bd[0][1], bd[0][0] + bd[0][1]),
            fx='pop', check=[a + r for a, r in bd])
    for b in (blends if suffix else []):
        f = L['focus'][b]; kw = f['kw']; pic = f.get('kwpic') or PICS.get(kw)
        mouths = '<span class="plus">+</span>'.join('<div class="mouth"><img src="%s"><span>/%s/</span></div>' % (MOUTH(c), c) for c in f['mouths'])
        add(frame(L, day, 'P', '<div class="teach"><div class="blendcard"><div class="g">-ed</div><div class="snd">/%s/</div></div><div class="mouths">%s</div>'
                  '<div class="kw">%s%s</div></div><div class="say">%s + ed = %s. Here ed says <em>/%s/</em>.</div>' % (
                      esc(f['say']), mouths, ('<img src="%s">' % pic) if pic else '', word_html(kw, L), esc(f['base']), esc(kw), esc(f['say'])), cue='listen', cls='tight', title='ed says /%s/' % f['say']),
            note_suffix(b, f), fx='rise', check=[kw, f['base']])
        pw = mixed_order(f['bank'][:4], seed + b)
        add(frame(L, day, 'P', '<div class="row big">%s</div>' % ''.join(word_html(w, L) for w in pw), cue='echo', title='Read the /%s/ words' % f['say']),
            note_practice(b, pw).replace('(%s first)' % sounds(b), '(base word first, then the ending /%s/)' % f['say']), fx='pop', check=pw)
    if D.get('beats'):
        bw = mixed_order(D['beats'], seed + 'beats')
        two = lambda w: w.endswith('ted') or w.endswith('ded')
        row = lambda rev: '<div class="row mid">%s</div>' % ''.join('<span class="w beatw">%s%s</span>' % (word_html(w, L).replace('class="w"', 'class=""'), ('<i class="beats">%s</i>' % ('&#9679;' * (2 if two(w) else 1))) if rev else '') for w in bw)
        add(frame(L, day, 'P', row(False) + '<div class="say">Read it. Clap it. One beat or two?</div>', cue='fingers', title='Clap the beats'),
            ('We do. Point to a word, everyone reads it and claps the beats, then shows 1 or 2 fingers. Tap Next to show the beat dots. '
             'Two beats only when the base word ends in t or d (landed, rested, melted). Error correction: if a student claps two beats on jumped, say "jump, jumped: still one beat," clap it with them, and recheck.'),
            reveal=frame(L, day, 'P', row(True) + '<div class="say">Two beats after t or d.</div>', cue='fingers', title='Clap the beats'), fx='pop', check=bw)
    if D.get('pairs'):
        pr = D['pairs']
        add(frame(L, day, 'P', '<div class="pairs">%s</div>' % ''.join('<div class="pair"><span class="w">%s</span><i>&#8594;</i>%s</div>' % (esc(a), word_html(b2, L)) for a, b2 in mixed_order(pr, seed + 'pairs')),
                  cue='partner', title='Base word, then add ed'),
            ('We do. Partner A reads the base word, Partner B reads it with the ending, then swap. Listen for the end sound: /t/, /d/ or the extra beat /ed/. '
             'Error correction: cover the ending, read the base, uncover and add the ending; ask "Is there a t or d at the end of the base word? Then it gets the extra beat."'),
            fx='pop', check=[w for pq in pr for w in pq])
    for b in ([] if (suffix or L.get('kind') == 'grapheme') else blends):
        bank = L['banks'][b]
        kw = next((w for w in bank if w in PICS), None)
        mouths = '<div class="mouths"><div class="mouth"><img src="%s"><span>/%s/</span></div><span class="plus">+</span><div class="mouth"><img src="%s"><span>/%s/</span></div></div>' % (MOUTH(b[0]), snd(b[0]), MOUTH(b[1]), snd(b[1]))
        kwh = ('<div class="kw"><img src="%s">%s</div>' % (PICS[kw], word_html(kw, L, b))) if kw else ('<div class="kw">%s</div>' % word_html(bank[0], L, b))
        bl_label = ('-' + b) if L['pos'] == 'end' else b
        say = ('Say each sound. Then slide them together: <em>/%s/</em>' % blend_snd(b)) if L['pos'] == 'start' else ('The blend is at the end. Say both sounds: <em>/%s/</em>' % blend_snd(b))
        add(frame(L, day, 'P', '<div class="teach"><div class="blendcard"><div class="g">%s</div></div>%s%s</div><div class="say">%s</div>' % (esc(bl_label), mouths, kwh, say), cue='listen'),
            note_teach(b, L, kw or bank[0]), fx='rise')
        pw = mixed_order(bank[:4], seed + b)
        add(frame(L, day, 'P', '<div class="row big">%s</div>' % ''.join(word_html(w, L, b) for w in pw), cue='echo', title='Read the %s words' % bl_label),
            note_practice(b, pw), fx='pop', check=pw)
    if D.get('doubles'):
        dw = D['doubles']
        add(frame(L, day, 'P', '<div class="row mid">%s</div><div class="say">Blend at the start, double letters at the end: <em>ff ll ss zz</em></div>' % ''.join(word_html(w, L) for w in dw[:3]), cue='listen', title='Blend + double letters'),
            ('I do. Read %s. Point out the blend at the start and the double letters at the end (floss rule from Unit 1: after one short vowel, f, l, s and z get doubled). '
             'The double letters make one sound. Error correction: if a student says two /f/ sounds, cover one f: "Two letters, one sound."') % ', '.join(dw[:3]), fx='rise', check=dw[:3])
        pw = mixed_order(dw, seed + 'dbl')
        add(frame(L, day, 'P', '<div class="row mid">%s</div>' % ''.join(word_html(w, L) for w in pw), cue='echo', title='Read them'),
            note_practice('bl', pw).replace('(/b/ /l/ first)', '(blend first)'), fx='pop', check=pw)
    if D.get('both'):
        bw = D['both']
        add(frame(L, day, 'P', '<div class="row mid">%s</div><div class="say">A blend at <em>both</em> ends. Read it in two chunks.</div>' % ''.join('<span class="w"><b class="bl">%s</b>%s<b class="bl">%s</b></span>' % (w[:2], w[2:-2], w[-2:]) for w in bw[:3]), cue='listen', title='Blends at both ends'),
            ('I do. Read %s. Cover the end blend and read the start ("pla"), then uncover and finish ("plant"). Students echo each one. '
             'Error correction: if a sound drops out (for example "pant"), point to the letter that went missing and blend again in two chunks.') % ', '.join(bw[:3]), fx='rise', check=bw[:3])
        pw = mixed_order(bw, seed + 'both')
        add(frame(L, day, 'P', '<div class="row mid">%s</div>' % ''.join('<span class="w"><b class="bl">%s</b>%s<b class="bl">%s</b></span>' % (w[:2], w[2:-2], w[-2:]) for w in pw), cue='echo', title='Read them'),
            note_practice('nd', pw).replace('(/n/ /d/ first)', '(start blend, then end blend)'), fx='pop', check=pw)
    if not blends and not D.get('doubles'):
        pass
    # heart word
    hw = L['heart']
    if di == 0:
        add(frame(L, day, 'P', '<div class="heart">%s</div><div class="sent" style="font-size:52px;padding:14px 40px">%s</div>' % (heart_word(hw, True), sentence_html(L['heartSentence'])), cue='all', title='Heart word'),
            ('Heart word "%s". Say it, then tap the sounds: the letters you can sound out are regular, the heart goes over the part to learn by heart (%s). '
             'Students say it, spell it aloud while writing it in the air, then say it again. Read the sentence together. '
             'Error correction: if a student sounds it out, say "This is a heart word. We know it by heart," point to the heart, say it, and have them repeat.') % (hw, HEART_PART.get(hw.lower()) or FORCE_PART.get(hw.lower(), hw)),
            fx='pop', check=[L['heartSentence']])
    else:
        add(frame(L, day, 'P', '<div class="heart" style="font-size:150px">%s</div><div class="say">Read it. Spell it. Write it.</div>' % heart_word(hw, True), cue='boards', title='Heart word check'),
            'Heart word review. Students read it, spell it aloud, then write it on whiteboards from memory. Boards up. Error correction: show the word, trace the heart part, erase, write again.', fx='pop')
    mx = D['mixed']
    add(frame(L, day, 'P', '<div class="row %s" style="max-width:1100px">%s</div>' % ('small' if L.get('kind') == 'suffix' else 'mid', ''.join(word_html(w, L) for w in mx)), cue='boards', title='Mixed practice'),
        note_mixed(mx), fx='pop', check=mx)
    # ---- Adventure
    tw = mixed_order(D['timer'], seed + 't')
    game = ('<img class="bg" src="%s/game_show.webp" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover">'
            '<div class="board">%s</div><div class="gametitle"><span>Beat the Timer!</span></div>') % (SHARED_ART, ''.join(word_html(w, L) for w in tw))
    secs = [30, 25, 20][di]
    add(frame(L, day, 'A', game, cue='all', cls='art'),
        ('Beat the Timer. Tap the timer button (%d seconds). Round 1: the whole group reads all six words before time runs out. Round 2: partners, one reads and one checks. '
         'Round 3 (optional): read it backwards. Keep it light: the class plays against the clock, not each other. '
         'Error correction: pause the clock, model the missed word sound by sound, restart the round.') % secs, timer=secs, check=tw)
    if D.get('mystery'):
        m = D['mystery']; w = m['word']; n = 2
        if L.get('kind') == 'grapheme':
            keep = set()
            for f_ in sorted(L['focus'].values(), key=lambda f_: -len(f_['g'])):
                i_ = w.find(f_['g'])
                if i_ >= 0 and not keep: keep = set(range(i_, i_ + len(f_['g'])))
            inkeep = lambda i: i in keep
        else:
            inkeep = lambda i: (L['pos'] == 'start' and i < n) or (L['pos'] == 'end' and i >= len(w) - 2)
        lead = w[:n] if L['pos'] == 'start' else ''
        tiles = ''.join('<div class="tile %s">%s</div>' % ('bl' if inkeep(i) else 'cover', esc(c) if inkeep(i) else '') for i, c in enumerate(w))
        tiles_r = ''.join('<div class="tile %s">%s</div>' % ('bl' if inkeep(i) else '', esc(c)) for i, c in enumerate(w))
        pic = PICS.get(w)
        q = '<div class="qcard">?</div>'
        qr = '<div class="qcard"><img src="%s"></div>' % pic if pic else ''
        add(frame(L, day, 'A', '<div class="mystery"><div class="tiles">%s</div>%s</div><div class="say">Listen to the clue. Write your guess.</div>' % (tiles, q), cue='boards', title='Mystery word'),
            ('Mystery word. Read the clue aloud: "%s" Students write their guess on whiteboards, then "Boards up." Tap Next to reveal. '
             'Everyone reads the word. Error correction: if the spelling is off, tap the tiles one sound at a time and let them fix the board.') % m['clue'],
            reveal=frame(L, day, 'A', '<div class="mystery"><div class="tiles">%s</div>%s</div><div class="say">Did you get it? Everyone read it.</div>' % (tiles_r, qr), cue='boards', title='Mystery word'),
            fx='pop', check=[w])
    if D.get('sort'):
        so = D['sort']; sw_ = mixed_order([x[0] if isinstance(x, list) else x for x in so['words']], seed + 'sort')
        given = {x[0]: x[1] for x in so['words'] if isinstance(x, list)}
        snd_of = lambda w: given[w] if w in given else 'ed' if (w.endswith('ted') or w.endswith('ded')) else ('t' if w[-3] in 'pkscfx' or w.endswith('shed') or w.endswith('ched') else 'd')
        def bins(rev):
            cols = ''.join('<div class="bin"><div class="binh">%s</div>%s</div>' % (esc(lbl), ''.join(word_html(w, L) for w in sw_ if snd_of(w) == bid) if rev else '') for bid, lbl in so['bins'])
            top = '' if rev else '<div class="row mid">%s</div>' % ''.join(word_html(w, L) for w in sw_)
            return top + '<div class="bins">%s</div>' % cols
        add(frame(L, day, 'A', bins(False), cue='fingers', title=so.get('title', 'Sound sort' if suffix else 'Sort it')),
            ('Sort game. Point to a word: everyone whispers it, then shows fingers for the bin (1 finger for the first bin, 2 for the second, and so on). Call one student to say which bin, then tap Next to see every word sorted. '
             'Answers: %s. Error correction: say the base word, then the word with the ending, and ask "What sound do you hear at the very end?"') % ', '.join('%s (%s)' % (w, dict(so['bins'])[snd_of(w)]) for w in sw_),
            reveal=frame(L, day, 'A', bins(True), cue='all', title=so.get('title', 'Sound sort' if suffix else 'Sort it')), fx='pop', check=sw_)
    if D.get('fix') and not D['fix'].get('missing'):
        f = D['fix']; w, wrong = f['word'], f['wrong']
        k = next((i for i in range(min(len(w), len(wrong))) if w[i] != wrong[i]), min(len(w), len(wrong)))
        pic = PICS.get(w)
        body = '<div class="fix">%s<div class="fixw">%s<s>%s</s></div></div><div class="say">Is it spelled right? Fix it.</div>' % ('<img src="%s">' % pic if pic else '', esc(wrong[:k]), esc(wrong[k:]))
        body_r = '<div class="fix">%s<div class="fixw ok">%s<ins>%s</ins></div></div><div class="say">Fixed! Now read it.</div>' % ('<img src="%s">' % pic if pic else '', esc(w[:k]), esc(w[k:]))
        add(frame(L, day, 'A', body, cue='boards', title='Fix the word'),
            ('Fix the word. Zip wrote "%s" for "%s." Students write the right spelling on whiteboards, then "Boards up." Tap Next to reveal. %s '
             'Error correction: say the base word, write it, then add the ending as one chunk.') % (wrong, w, f.get('note', '')),
            reveal=frame(L, day, 'A', body_r, cue='boards', title='Fix the word'), fx='pop', check=[w])
    if D.get('fix') and D['fix'].get('missing'):
        f = D['fix']; w, wrong, miss = f['word'], f['wrong'], f['missing']
        i = w.index(miss) if L['pos'] == 'start' else w.rindex(miss)
        shown = esc(wrong[:i]) + '<span class="gap"></span>' + esc(wrong[i:])
        fixed = esc(w[:i]) + '<ins>%s</ins>' % esc(miss) + esc(w[i + 1:])
        pic = PICS.get(w)
        body = '<div class="fix">%s<div class="fixw">%s</div></div><div class="say">Fix the word. Which sound is missing?</div>' % ('<img src="%s">' % pic if pic else '', shown)
        body_r = '<div class="fix">%s<div class="fixw ok">%s</div></div><div class="say">Fixed! Now read it.</div>' % ('<img src="%s">' % pic if pic else '', fixed)
        add(frame(L, day, 'A', body, cue='boards', title='Fix the word'),
            ('Fix the word. The picture is "%s" but the word says "%s." Students say the picture word slowly, find the missing sound, and write the fixed word on whiteboards. '
             'Tap Next to reveal. Error correction: say both words slowly ("%s" vs "%s") and ask "Which sound did you hear that is not there?"') % (w, wrong, wrong, w),
            reveal=frame(L, day, 'A', body_r, cue='boards', title='Fix the word'), fx='pop', check=[w])
    if D.get('chain'):
        ch = D['chain']
        boxes = lambda full: '<i>&#8594;</i>'.join(word_html(x, L) if (full or j == 0) else '<span class="blank"></span>' for j, x in enumerate(ch))
        steps = []
        for a, b2 in zip(ch, ch[1:]):
            if len(a) == len(b2):
                k = [j for j in range(len(a)) if a[j] != b2[j]]
                steps.append('change %s to %s: %s' % (sounds(a[k[0]]), sounds(b2[k[0]]), b2) if len(k) == 1 else 'now write %s' % b2)
            else: steps.append('now write %s' % b2)
        add(frame(L, day, 'A', '<div class="chain">%s</div>' % boxes(False), cue='boards', title='Word chain: change one sound'),
            ('Word chain on whiteboards. Say: "Write %s." Then: %s. Students change only one sound each time and read the new word. Tap Next to reveal the whole chain, then everyone reads it. '
             'Error correction: say the old and new word slowly and ask "Which sound changed?"') % (ch[0], '; '.join(steps)),
            reveal=frame(L, day, 'A', '<div class="chain">%s</div>' % boxes(True), cue='all', title='Word chain: change one sound'), fx='pop', check=ch)
    for s in D['sentences']:
        lesson_words = set(w for bank in L['banks'].values() for w in bank) | set(D.get('doubles', [])) | set(D.get('both', [])) | set(D['mixed']) | set(D['timer']) | {'sand', 'pond', 'jam', 'mud', 'cat', 'kite', 'crab', 'shells', 'stick', 'bell'}
        pic = next((PICS[w.lower()] for w in words_in(s) if w.lower() in PICS and w.lower() in lesson_words), None)
        body = ('<div class="sentrow"><img src="%s"><div class="sent withpic">%s</div></div>' % (pic, sentence_html(s))) if pic else '<div class="sent">%s</div>' % sentence_html(s)
        add(frame(L, day, 'A', body, cue='all', title='Read the sentence'),
            ('Decodable sentence. 1) Students read it in their heads. 2) Whisper read. 3) Everyone reads it together with expression. Heart words have a heart. '
             'Error correction: stop at the missed word, have the reader tap the sounds and blend, then reread the whole sentence from the start so it makes sense.'),
            fx='rise', check=[s])
    if D.get('silly'):
        sl = D['silly']
        def opts(rev):
            out = []
            for k, t in (('a', sl['a']), ('b', sl['b'])):
                stamp = ''
                if rev: stamp = '<span class="stamp">Silly!</span>' if sl['silly'] == k else '<span class="stamp ok">Makes sense</span>'
                out.append('<div class="opt"><span class="n">%s</span><span>%s</span>%s</div>' % ('1' if k == 'a' else '2', sentence_html(t), stamp))
            return '<div class="pick">%s</div>' % ''.join(out)
        add(frame(L, day, 'A', opts(False), cue='fingers', title='Which one is silly?'),
            ('Silly sentence pick. Everyone reads both sentences in a whisper. On "Show me," students hold up 1 or 2 fingers for the silly one. Tap Next to reveal. '
             'Ask one student to say why it is silly. Error correction: if picks split, reread both together slowly, word by word.'),
            reveal=frame(L, day, 'A', opts(True), cue='fingers', title='Which one is silly?'), fx='pop', check=[sl['a'], sl['b']])
    if D.get('joke'):
        bub = ''.join('<div class="bubble%s%s" style="left:%dpx;top:%dpx"><small><i class="num">%d</i>%s</small>%s</div>' % (' up' if j.get('tail') == 'up' else '', ' tr' if j.get('tr') else '', j['x'], j['y'] + 70, k + 1, esc(j['who']), sentence_html(j['text'])) for k, j in enumerate(D['joke']))
        add(art_slide(L, day, 'A', '%s/%s.webp' % (L['_U']['art'], L['jokeArt']), '', cue='partner', side='none').replace('<div class="card card-none"></div>', bub),
            'Joke time. Partners read the two speech bubbles, one each, then swap. Encourage a funny voice. Then the whole group reads it once. Quick talk: "What made it funny?" Error correction: same as sentences, tap and blend the missed word, then reread the bubble.',
            fx='rise', check=[j['text'] for j in D['joke']] + [j['who'] for j in D['joke'] if j['who'] not in ('Slug', 'Crab', 'Frog') or L['_U']['num'] != 2])
    if D.get('story'):
        st = data['story']; groups = []
        for p in st:
            if groups and groups[-1]['img'] == p.get('img'): groups[-1]['lines'].append(p['text'])
            else: groups.append({'img': p.get('img'), 'lines': [p['text']]})
        for gi, g in enumerate(groups):
            add(frame(L, day, 'A', '<div class="storyrow"><img src="%s"><div class="storytxt">%s</div></div>' % (g['img'], ''.join('<p>%s</p>' % sentence_html(t) for t in g['lines'])),
                      cue='partner' if gi % 2 else 'all', title=(data.get('storyTitle') if gi == 0 else None)),
                ('Story page %d of %d. %s Error correction: tap and blend the missed word, then reread the line. Ask one quick question after the page (who, what, or where).') % (
                    gi + 1, len(groups), 'Everyone reads the page together.' if gi % 2 == 0 else 'Partners take turns, one line each, then the group rereads.'), fx='rise')
    song = L['song']
    add(frame(L, day, 'A', '<div class="split" style="width:100%%"><div class="pic"><img src="%s"></div><div class="txt"><h2>Song Stop!</h2><p class="tag">%s</p>'
                          '<p>Stand up. Sing along and point to the %s you hear.</p><p class="tag">Tap Play the song.</p></div></div>' % (song['cover'], esc(song['title']), 'endings' if L.get('kind') == 'suffix' else 'blends'), cue='sing', cls='songslide'),
        ('Song Stop, about 1 minute. Tap "Play the song" to open the lesson song (Song stop on the trail), then use the browser Back button or the Slides link to return here. '
         'Students stand, sing, and point when they hear the focus sound or ending. Use it as a brain break before Reflect.'),
        link={'label': 'Play the song', 'href': song['href']})
    # ---- Reflect
    tb = blends or list(L['banks'].keys())
    chips_ = ''.join('<span class="mini">%s</span>' % esc(lab(L, b)) for b in tb)
    if L.get('onyourown'):
        what, how = L['onyourown'][di]
        box = '<div class="pagebox"><b>On your own</b><span>%s</span></div>' % esc(what)
        rnote = ('Reflect. Point to each ending sound: thumbs up (easy), sideways (getting there), down (tricky). Note who shows sideways or down for the teacher-led check. '
                 'On your own (Unit 6 has no student workbook): %s. %s. Students work alone; model the first item, then let them go.') % (what, how)
    else:
        pg, title = L['workbook'][di]
        box = '<div class="pagebox"><b>Workbook page %d</b><span>%s. Your turn, on your own.</span></div>' % (pg, esc(title))
        rnote = ('Reflect. Point to each blend: thumbs up (easy), sideways (getting there), down (tricky). Note who shows sideways or down for the teacher-led check. '
                 'Then hand out the Unit %d independent workbook, page %d (%s). Students work alone. Quick model of the first item, then let them go.') % (L['_U']['num'], pg, title)
    add(frame(L, day, 'R', '<div class="split" style="width:100%%"><div class="pic"><img src="%s/reflect.webp"></div><div class="txt"><h2>Thumbs check</h2>'
                          '<p>Which was tricky today?<br>%s</p>%s</div></div>' % (SHARED_ART, chips_, box), cue='thumbs'), rnote, fx='rise')
    # ---- Kudos
    kw_ = mixed_order((D['mixed'][:3] + D['timer'][:3]), seed + 'k')
    seen = []
    for w in kw_:
        if w not in seen: seen.append(w)
    inner = '<div class="kick">Kudos, readers!</div><h1 style="font-size:54px">You can read</h1><div class="chips">%s</div>' % ''.join('<span>%s</span>' % word_html(w, L).replace('class="w"', 'class=""') for w in seen[:6])
    add(art_slide(L, day, 'K', SHARED_ART + '/kudos.webp', inner, side='right'),
        'Kudos. Read the six words together one last time, fast. Name one specific thing the group did well today (for example, "You kept the blends smooth"). Silent cheer or high fives.',
        fx='rise', check=seen[:6])

# ---------------- Lesson 6.2 style suffix decks: spelling is the main focus (Dec 7, 2026) ----------------
def ed_cat(w):
    if w.endswith('ted') or w.endswith('ded'): return 'ed'
    if w[-3] in 'pkscfx' or w.endswith('shed') or w.endswith('ched'): return 't'
    return 'd'

def sp_word(w, cls='w', size=None):
    """Spelling colours: base word blue, the ending e d coral."""
    st = (' style="font-size:%dpx"' % size) if size else ''
    return '<span class="%s"%s><span class="sbase">%s</span><span class="sed">ed</span></span>' % (cls, st, esc(w[:-2]))

def sp_sentence(text):
    parts = re.split(r"([A-Za-z]+)", text)
    out = []
    for p in parts:
        if re.fullmatch(r'[A-Za-z]+', p) and p.lower().endswith('ed') and len(p) > 4: out.append(sp_word(p, 'sw'))
        elif re.fullmatch(r'[A-Za-z]+', p) and p.lower() in HEART_PART: out.append(heart_word(p))
        else: out.append(esc(p))
    return ''.join(out)

SAY_ROUTINE = 'Say the base word. Write it. Add e d. Read it back.'
ED_HOW = {'ed': 'Clap it: land-ed. Two beats.', 'd': 'Hand on your throat: buzz!', 't': 'Hand on your throat: quiet.'}
ED_SOUND_NOTE = {
  'ed': 'The base word ends in t or d, so e d is a whole extra beat: /ed/. Clap it: land (1) ed (2). Mouth: a quick /i/ then the tongue taps up behind the top teeth for /d/.',
  'd': 'Voice on: hand on your throat, it buzzes (l, n, m, g, b and every vowel sound do this). The tongue taps up behind the top teeth, and the ending is one quick beat, no clap.',
  't': 'Voice off: hand on your throat, quiet. The tongue taps up behind the top teeth with a small puff of air. Quiet end sounds: p, k, s, sh, ch, f, x. One quick beat, no clap.'}

def spell_fix_script(word, wrong):
    snd = ed_cat(word); base = word[:-2]
    heard = {'t': '/t/', 'd': '/d/', 'ed': '/ed/'}[snd]
    return ('Error correction for spelling with t or d (or i): say "You heard %s at the end, so your ear is working. But the ending is always e d." '
            'Then run the routine: "Say the base word: %s. Write %s. Add e d. Read it back: %s." Have the student erase only the wrong ending and write e d. '
            'Do not re-teach the whole word.') % (heard, base, base, word)

def build_day_ed(deck, di):
    L, D, data = deck.L, deck.L['days'][di], deck.data
    day = di + 1; seed = L['key'] + str(day)
    add = lambda *a, **k: deck.add(*a, day_index=di, **k)
    U = L['_U']
    all_words = set(w for f in L['focus'].values() for w in f['bank'])
    for key in ('clap', 'mixed', 'timer', 'reviewWords'): all_words |= set(D.get(key, []))
    all_words |= set(x[0] for x in D.get('fixes', []))
    for g in D.get('dict', []):
        all_words |= set(w + 'ed' if g['level'] == 'add' else w for w in g['words'])
    if D.get('sort'): all_words |= set(D['sort']['words'])
    for w in all_words:
        if w.endswith('ed') and w.endswith(('ted', 'ded', 'ed')):
            exp = spark_u6_content.CAT[w] if w in spark_u6_content.CAT else None
            if exp is None: raise SystemExit('word not in CAT table: %s' % w)
            if ed_cat(w) != exp: raise SystemExit('wrong sound category for %s: %s vs %s' % (w, ed_cat(w), exp))
    chips = D.get('chips') or D['focus']
    def pills(keys): return ''.join('<span>/%s/</span>' % L['focus'][k]['say'] for k in keys)
    deck.core = set(D.get('core', []))
    for tok in D['seq']:
        name, _, arg = tok.partition(':'); arg_i = int(arg) if arg.isdigit() else None
        deck.tok = tok; deck.phase = 'together' if (name == 'heart' and di > 0) else PHASE.get(name, 'together')
        if name == 'setup':
            inner = ('<div class="kick">%s%s</div><h1>%s</h1><div class="today">%s</div><div class="mission"><b>Mission:</b> %s</div>') % (
                esc(U['kicker']), (' &middot; ' + esc(D['label'])) if D.get('label') else '', esc(L['name']), pills(chips), esc(D['mission']))
            add(art_slide(L, day, 'S', '%s/%s.webp' % (U['art'], L['setupArt']), inner, side=L['setupSide']),
                'Set Up. Say: "%s" (read the mission aloud as a hook; students do not need to decode it). Kids: listen, then say "Let\'s go!" Have whiteboards, markers and today\'s practice page ready. '
                'Pace: the slides marked CORE in these notes are a 10-minute lesson (the Teacher Guide has the script). All slides take about 20 minutes. '
                'If you run short, skip EXTRA slides, never the dictation or the quick check. Error correction: none on this slide. '
                'Teacher background: this lesson is about SPELLING as much as reading. Kids hear /ed/, /d/ or /t/ but must always write e d. Words that double a letter (hugged, hopped) or drop an e (hoped) are not in this lesson; '
                'they come later (Unit 20), so none of them appear in the spelling work.' % D['mission'], fx='rise')
        elif name == 'warm':
            cols = min(len(D['review']), 5 if len(D['review']) > 6 else len(D['review']))
            cards = ''.join('<div class="card2"><div class="g">%s</div>%s</div>' % (esc(g), ('<div class="e">%s</div>' % esc(e)) if e else '') for g, e in D['review'])
            add(frame(L, day, 'S', '<div class="cards" style="grid-template-columns:repeat(%d,190px)">%s</div>' % (cols, cards), cue='all', title='Warm-up: sounds you know'),
                'Quick review of Unit 5 and the endings, about 60 seconds. Point to each card: students say the sound, then read the example word. Go fast, then point to 3 cards out of order. '
                + ('On Day 1 this is the previous unit (silent e, ng, nk) and Lesson 6.1 (-s, -es). ' if di == 0 else 'Cards with a slash are the ending sounds from the last day: say the sound, then read the word. ')
                + 'Error correction: if a sound is wrong, say it correctly, have them echo, then come back to that card at the end.', fx='pop', check=[e for _, e in D['review'] if e])
        elif name == 'quick':
            rw = mixed_order(D['reviewWords'], seed + 'rw')
            add(frame(L, day, 'S', '<div class="row mid">%s</div>' % ''.join(word_html(w, L) for w in rw), cue='all', title='Quick read'),
                'Everyone reads each word on your tap, then read the row backwards. Words: %s. Error correction: cover the ending, read the base word, uncover and add the ending.' % ', '.join(rw),
                fx='pop', check=rw)
        elif name == 'meaning':
            m = D['meaning']; pic = PICS.get(m['word']) or L['focus']['ed'].get('kwpic')
            add(frame(L, day, 'P', '<div class="teach"><div class="kw" style="min-width:300px"><span class="w">%s</span></div><span class="plus">+</span><div class="blendcard"><div class="g">ed</div></div><span class="plus">=</span>'
                      '<div class="kw">%s%s</div></div><div class="say">ed at the end: it already happened.</div>' % (esc(m['base']), ('<img src="%s">' % pic) if pic else '', sp_word(m['word'], 'w')), cue='listen', title='A new ending'),
                ('Read "%s." Act it out once. Then add the ending: "%s." Say: "When I add e d, it already happened. I %s now. Yesterday I %s." Students echo both words. '
                 'Quick oral check: say a word and students show thumbs up if it already happened (landed, rested) and thumbs down if it is now (land, rest). '
                 'Error correction: if a student says the ending as a separate word ("land ed"), model the smooth word once and have them repeat it.') % (m['base'], m['word'], m['base'], m['word']),
                fx='rise', check=[m['base'], m['word']])
        elif name == 'anchor':
            ex = [('ed', 'landed'), ('d', 'filled'), ('t', 'jumped')]
            def anc(rev):
                cards = ''
                for k, w in ex:
                    wd = ('<span class="sbase">%s</span>%s' % (esc(w[:-2]), '<span class="sed">ed</span>' if rev else '<span class="blankend"></span>'))
                    cards += '<div class="acard"><div class="pill">/%s/</div><div class="aw">%s</div><div class="hear">you hear</div></div>' % (L['focus'][k]['say'], wd)
                line = 'You write <b>e d</b>. Every time.' if rev else 'What do you write at the end?'
                return '<div class="acards">%s</div><div class="say big2">%s</div>' % (cards, line)
            first = di == 0
            add(frame(L, day, 'P', anc(False), cue='all', title='Hear it three ways. Write it one way.' if first else 'Remember: you always write e d'),
                ('ANCHOR slide, shown every day. %s Say the three words and have students say just the ending: landed /ed/, filled /d/, jumped /t/. Ask: "What do we write at the end of all three?" Tap Next: e d, every time. '
                 'Chant together: "Hear it three ways. Write it one way: e d." Students air-write e, d. '
                 'Error correction when a student writes t or d for the ending (jumpt, filld): "You heard /t/ (or /d/), so your ears are working. But the ending is always e d. Say the base word, write it, add e d, read it back."'
                 % ('First time: take a full minute; it is the big idea of the lesson. Today you teach %s.' % ' and '.join('/%s/' % L['focus'][k]['say'] for k in D['focus']) if first else 'Quick reminder, 20 seconds. Blue is the base word, coral is e d.')),
                reveal=frame(L, day, 'P', anc(True), cue='all', title='Hear it three ways. Write it one way.' if first else 'Remember: you always write e d'), fx='pop', check=[w for _, w in ex])
        elif name == 'teach':
            f = L['focus'][arg]; kw = f['kw']; pic = f.get('kwpic') or PICS.get(kw)
            mouths = '<span class="plus">+</span>'.join('<div class="mouth"><img src="%s"><span>/%s/</span></div>' % (MOUTH(c), c) for c in f['mouths'])
            add(frame(L, day, 'P', '<div class="teach"><div class="blendcard"><div class="g">-ed</div><div class="snd">/%s/</div></div><div class="mouths">%s</div>'
                      '<div class="kw">%s%s</div></div><div class="say">%s + ed = %s. Here ed says <em>/%s/</em>.</div><div class="say tip">%s</div><div class="say tip2">You hear /%s/. You write e d.</div>' % (
                          esc(f['say']), mouths, ('<img src="%s">' % pic) if pic else '', sp_word(kw, 'w'), esc(f['base']), esc(kw), esc(f['say']), esc(ED_HOW[arg]), esc(f['say'])), cue='listen', cls='tight', title='ed says /%s/' % f['say']),
                ('Read the base word "%s," then add the ending: "%s." Say just the end sound: "/%s/." %s Show the mouth picture as you say it. Students echo the end sound 3 times, then the word. '
                 'Then say: "I hear /%s/, but I write e d." Students air-write e d. Error correction: if a student reads "%s" with the wrong ending sound, say "Listen: %s, %s," touch the last sound of the base word (%s) and ask "Clap or no clap? Buzz or quiet?" Then reread.') % (
                    f['base'], kw, f['say'], ED_SOUND_NOTE[arg], f['say'], kw, f['base'], kw, f['base'][-1]), fx='rise', check=[kw, f['base']])
        elif name == 'read':
            f = L['focus'][arg]; pw = mixed_order(f['bank'][:4], seed + arg)
            add(frame(L, day, 'P', '<div class="row big">%s</div>' % ''.join(word_html(w, L) for w in pw), cue='echo', title='Read the /%s/ words' % f['say']),
                ('Tap under each word: you read it first, they echo, then the whole group reads it on your signal. Mixed order on purpose. Words: %s. Then point at random and have everyone read. '
                 'Error correction: stop at the word, cover the ending, read the base word, uncover and add the ending /%s/, then reread the whole word. Go back to it once more before moving on. '
                 'If a student says "%s-ed" as two words, model it smooth.') % (', '.join(pw), f['say'], pw[0][:-2]), fx='pop', check=pw)
        elif name == 'clap':
            bw = mixed_order(D['clap'], seed + 'clap'); two = lambda w: ed_cat(w) == 'ed'
            row = lambda rev: '<div class="row mid">%s</div>' % ''.join('<span class="w beatw">%s%s</span>' % (word_html(w, L).replace('class="w"', 'class=""'), ('<i class="beats">%s</i>' % ('&#9679;' * (2 if two(w) else 1))) if rev else '') for w in bw)
            add(frame(L, day, 'P', row(False) + '<div class="say">Read it. Does it add a clap? One beat or two?</div>', cue='fingers', title='Clap the beats'),
                ('Point to a word, everyone reads it and claps the beats, then shows 1 or 2 fingers. Tap Next to show the beat dots. '
                 'Two beats only when the base word ends in t or d (landed, rested, melted). Error correction: if a student claps two beats on filled, say "fill, filled: still one beat," clap it with them, and recheck.'),
                reveal=frame(L, day, 'P', row(True) + '<div class="say">Two beats after t or d.</div>', cue='fingers', title='Clap the beats'), fx='pop', check=bw)
        elif name == 'cover':
            cw = mixed_order(D['cover'], seed + 'cover')
            def cv(rev):
                return '<div class="pairs">%s</div>' % ''.join('<div class="pair"><span class="w"><span class="sbase">%s</span>%s</span></div>' % (esc(b), '<span class="sed">ed</span>' if rev else '<span class="sed cov">ed</span>') for b in cw)
            add(frame(L, day, 'P', cv(False) + '<div class="say">Cover the ending. Read the base word. Then add the ending.</div>', cue='echo', title='Cover it, read it'),
                ('Base word first. Point to each base word: students read it. Then tap Next to uncover e d and everyone reads the whole word. Bases: %s. '
                 'Ask for each one: "Clap or no clap? Buzz or quiet?" to decide the ending sound. Error correction: if a student guesses from the first letters, cover the ending again, read the base word, then add e d and blend.') % ', '.join(cw),
                reveal=frame(L, day, 'P', cv(True) + '<div class="say">Base word (blue) + e d (coral).</div>', cue='all', title='Cover it, read it'), fx='pop', check=cw + [b + 'ed' for b in cw])
        elif name == 'routine':
            steps = [('1', 'Say the base word', 'pack'), ('2', 'Write the base word', '<span class="sbase">pack</span>'), ('3', 'Add e d', '<span class="sbase">pack</span><span class="sed">ed</span>'), ('4', 'Read it back', 'packed')]
            body = '<div class="steps">%s</div><div class="say big2">You may hear /t/. You still write e d.</div>' % ''.join(
                '<div class="step"><i class="num2">%s</i><b>%s</b><div class="ex">%s</div></div>' % (n, t, e) for n, t, e in steps)
            add(frame(L, day, 'P', body, cue='all', title='How to spell an -ed word'),
                ('Teach the 4-step spelling routine with "packed." (1) Say the base word: pack. (2) Write the base word. (3) Add e d. (4) Read it back: packed. Students tap a finger for each step as they say it, then do it on whiteboards with "landed." '
                 'This routine is on every dictation slide. Error correction (spelling the ending with t or d): "You heard /t/ at the end of packed, so your ears are working. The ending is always e d. Say pack, write pack, add e d." '
                 'If the ending is left off (jump for jumped): "Read it back. Does it say jumped? It already happened, so add e d." '
                 'Doubling: do not teach it here. Only spell the words on these slides. If a student asks about hugged or hopped say: "Good eye. That has a special rule we learn later in Unit 20." Words that drop an e (hoped) are also later.'), fx='rise', check=['pack', 'packed'])
        elif name == 'rule':
            rows = [('ed', 'Base word ends in t or d?', 'Clap it: it adds a beat.', 'land &#8594; landed'),
                    ('d', 'Buzz at the end of the base word?', 'Hand on your throat.', 'fill &#8594; filled'),
                    ('t', 'Quiet at the end of the base word?', 'Hand on your throat.', 'jump &#8594; jumped')]
            body = '<div class="rules">%s</div><div class="say big2">Then you write <b>e d</b>. Always.</div>' % ''.join(
                '<div class="rrow"><div class="pill big">/%s/</div><div class="rq"><b>%s</b><span>%s</span></div><div class="rex">%s</div></div>' % (k, q, h, ex) for k, q, h, ex in rows)
            add(frame(L, day, 'P', body, cue='all', title='Which sound does ed say?'),
                ('The rule, in order. 1) Does the base word end in t or d? Then e d adds a beat, /ed/ (landed, rested). 2) If not, hand on your throat and say the last sound of the base word. Buzz: /d/ (filled, yelled, banged). '
                 '3) Quiet: /t/ (jumped, helped, packed, missed, wished, fixed). Quiet sounds are p, k, s, sh, ch, f and x. Do a few oral examples with base words: rest (clap), hum, pack (quiet), fill (buzz). '
                 'Then remind: all three are written e d. Error correction: if a student calls a /t/ word /d/ (jumped), ask "Hand on your throat for the p in jump. Buzz or quiet?" Then reread.'), fx='rise')
        elif name == 'sort':
            so = D['sort']; sw_ = mixed_order(so['words'], seed + 'sort')
            def bins(rev):
                cols = ''.join('<div class="bin"><div class="binh">%s</div>%s</div>' % (esc(lbl), ''.join(word_html(w, L) for w in sw_ if ed_cat(w) == bid) if rev else '') for bid, lbl in so['bins'])
                top = '' if rev else '<div class="row mid">%s</div>' % ''.join(word_html(w, L) for w in sw_)
                return top + '<div class="bins">%s</div>' % cols
            add(frame(L, day, 'A', bins(False), cue='fingers', title='Sound sort'),
                ('Point to a word: everyone whispers it, then shows fingers for the bin (1 finger /ed/, 2 fingers /d/, 3 fingers /t/). Ask one student how they know: clap, buzz or quiet. Tap Next to see every word sorted. '
                 'Answers: %s. Remind: every one of these is written e d. Error correction: say the base word, then the word, and ask "What sound do you hear at the very end?"') % ', '.join('%s (%s)' % (w, dict(so['bins'])[ed_cat(w)]) for w in sw_),
                reveal=frame(L, day, 'A', bins(True), cue='all', title='Sound sort'), fx='pop', check=sw_)
        elif name == 'dict':
            g = D['dict'][arg_i]; lvl = g['level']; ws = g['words']
            order = mixed_order(ws, seed + 'dict%d' % arg_i)
            finals = [w if lvl != 'add' else w + 'ed' for w in order]
            def rows(rev):
                out = ''
                for n, (w, full) in enumerate(zip(order, finals), 1):
                    if rev: cell = '%s<span class="pill sm">/%s/</span>' % (sp_word(full, 'dw'), ed_cat(full) if ed_cat(full) != 'ed' else 'ed')
                    elif lvl == 'add': cell = '<span class="dw"><span class="sbase">%s</span><span class="wline"></span></span>' % esc(w)
                    else: cell = '<span class="dw"><span class="wline long"></span></span>'
                    out += '<div class="drow"><i class="num2">%d</i>%s</div>' % (n, cell)
                return '<div class="dict%s">%s</div>' % (' tight' if len(ws) > 4 else '', out)
            sayline = {'add': 'The base word is written. Add the ending.', 'say': SAY_ROUTINE, 'alone': SAY_ROUTINE}[lvl]
            help_ = {'add': 'Most help: the base word is already written.', 'say': 'Some help: follow the 4 steps.', 'alone': 'On your own: use the 4 steps in your head.'}[lvl]
            script = ' '.join('%d. %s.' % (n, w) for n, w in enumerate(finals, 1))
            rel = {'add': 'Most help: the base word is already written, so students only add the ending. Say the steps out loud together for every word.',
                   'say': 'Some help: students write the whole word. Say the 4 steps together for the first word, then let them whisper the steps alone.',
                   'alone': 'On their own: no steps out loud, students use them in their heads. Walk the room and watch the endings.'}[lvl]
            add(frame(L, day, 'A', rows(False) + '<div class="say">%s</div>' % sayline, cue='boards', title=g['title']),
                ('GUIDED DICTATION. %s Students use whiteboards. Say each word, use it in a short sentence, then say it again. Words in order: %s '
                 'Boards up, then tap Next. The reveal shows the base word in blue and e d in coral. Students check each letter, then touch-and-read the word. Mark just the ending, not the whole word. '
                 'Error correction when the ending is spelled with t or d (jumpt, filld) or i (landid): "You heard /t/ (or /d/ or /ed/) at the end, so your ears are working. But the ending is always e d." '
                 'Then run the routine with the word: "Say the base word: %s. Write %s. Add e d. Read it back: %s." The student erases only the wrong ending and writes e d. Do not re-teach the whole word.') % (rel, script, finals[0][:-2], finals[0][:-2], finals[0]),
                reveal=frame(L, day, 'A', rows(True) + '<div class="say">Base word (blue) + e d (coral). Check every letter.</div>', cue='boards', title=g['title']), fx='pop', check=finals)
        elif name == 'sdict':
            ss = D['sdict'][arg_i]
            def srows(rev):
                out = ''
                for n, s in enumerate(ss, 1):
                    out += '<div class="srow"><i class="num2">%d</i>%s</div>' % (n, ('<div class="sent sm">%s</div>' % sp_sentence(s)) if rev else '<div class="sline"><span class="wline long"></span></div>')
                return '<div class="sdict">%s</div>' % out
            add(frame(L, day, 'A', srows(False) + '<div class="say">Listen. Say it. Write it. Start with a capital. End with a dot.</div>', cue='boards', title='Spell the sentence'),
                ('SENTENCE DICTATION. Say each sentence twice, then once slowly in chunks. Students write it on whiteboards, say each -ed word as they write (base word first, then e d), and reread the sentence. Sentences: %s '
                 'Tap Next: -ed words show the base in blue and e d in coral. Students check capital, spaces, end mark and every e d. Heart words keep their heart. %s') % (' '.join('%d. "%s"' % (n, s) for n, s in enumerate(ss, 1)), spell_fix_script('jumped', 'jumpt')),
                reveal=frame(L, day, 'A', srows(True) + '<div class="say">Blue is the base word. Coral is e d.</div>', cue='boards', title='Spell the sentence'), fx='pop', check=ss)
        elif name == 'fix':
            w, wrong = D['fixes'][arg_i]
            k = next((i for i in range(min(len(w), len(wrong))) if w[i] != wrong[i]), min(len(w), len(wrong)))
            pic = PICS.get(w)
            body = '<div class="fix">%s<div class="fixw">%s<s>%s</s></div></div><div class="say">Zip hears the sound but spelled the ending wrong. Fix it.</div>' % ('<img src="%s">' % pic if pic else '', esc(wrong[:k]), esc(wrong[k:]))
            body_r = '<div class="fix">%s<div class="fixw ok"><span class="sbase">%s</span><ins>%s</ins></div></div><div class="say">The ending is always e d. Read it back.</div>' % ('<img src="%s">' % pic if pic else '', esc(w[:k]), esc(w[k:]))
            add(frame(L, day, 'A', body, cue='boards', title='Fix the spelling'),
                ('Fix the spelling. Zip wrote "%s" for "%s." Students write the right spelling on whiteboards (base word first, then e d), then "Boards up." Tap Next to reveal. %s Ask: "What did Zip hear? What do we always write?" ' % (wrong, w, spell_fix_script(w, wrong))),
                reveal=frame(L, day, 'A', body_r, cue='boards', title='Fix the spelling'), fx='pop', check=[w])
        elif name == 'heart':
            hw = L['heart']
            if di == 0:
                add(frame(L, day, 'P', '<div class="heart">%s</div><div class="sent" style="font-size:52px;padding:14px 40px">%s</div>' % (heart_word(hw, True), sentence_html(L['heartSentence'])), cue='all', title='Heart word'),
                    ('Heart word "%s". Say it, then tap the sounds: the letters you can sound out are regular, the heart goes over the part to learn by heart (%s). Students say it, spell it aloud while writing it in the air, then say it again. Read the sentence together. '
                     'Error correction: if a student sounds it out, say "This is a heart word. We know it by heart," point to the heart, say it, and have them repeat.') % (hw, HEART_PART.get(hw.lower())), fx='pop', check=[L['heartSentence']])
            else:
                add(frame(L, day, 'P', '<div class="heart" style="font-size:150px">%s</div><div class="say">Read it. Spell it. Write it.</div>' % heart_word(hw, True), cue='boards', title='Heart word check'),
                    'Heart word review. Students read it, spell it aloud, then write it on whiteboards from memory. Boards up. Error correction: show the word, trace the heart part, erase, write again.', fx='pop')
        elif name == 'mixed':
            mx = mixed_order(D['mixed'], seed + 'mx')
            add(frame(L, day, 'P', '<div class="row small" style="max-width:1100px">%s</div>' % ''.join(word_html(w, L) for w in mx), cue='boards', title='Mixed practice'),
                ('Whiteboards: say one word at a time, not in list order (try %s). Students say the base word, write the whole word (base word, then e d), then "Boards up." Then partners take turns reading the whole list, one word each. '
                 'Error correction: if a board ends in t or d, say "Listen: you hear /%s/, and we write e d," and have the student fix just the ending. If the ending is missing, ask "Did it already happen?"') % (', '.join(mx[:4][::-1]), ed_cat(mx[0])),
                fx='pop', check=mx)
        elif name == 'timer':
            tw = mixed_order(D['timer'], seed + 't'); secs = [30, 25, 20][di]
            game = ('<img class="bg" src="%s/game_show.webp" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover">'
                    '<div class="board sfx">%s</div><div class="gametitle"><span>Beat the Timer!</span></div>') % (SHARED_ART, ''.join(word_html(w, L) for w in tw))
            add(frame(L, day, 'A', game, cue='all', cls='art'),
                ('Beat the Timer. Tap the timer button (%d seconds). Round 1: the whole group reads all six words before time runs out. Round 2: partners, one reads and one checks. Keep it light: the class plays against the clock, not each other. '
                 'Error correction: pause the clock, cover the ending, read the base word, add the ending, restart the round.') % secs, timer=secs, check=tw)
        elif name == 'sent':
            s = D['sentences'][arg_i]
            cand = all_words | {'sand', 'kite', 'crab', 'shells', 'bed', 'box', 'stick', 'bell'}
            pic = next((PICS[w.lower()] for w in words_in(s) if w.lower() in PICS and w.lower() in cand), None)
            body = ('<div class="sentrow"><img src="%s"><div class="sent withpic">%s</div></div>' % (pic, sentence_html(s))) if pic else '<div class="sent">%s</div>' % sentence_html(s)
            add(frame(L, day, 'A', body, cue='all', title='Read the sentence'),
                'Decodable sentence. 1) Students read it in their heads. 2) Whisper read. 3) Everyone reads it together with expression. Heart words have a heart. Error correction: stop at the missed word, cover the ending, read the base word, add the ending, then reread the whole sentence from the start so it makes sense.',
                fx='rise', check=[s])
        elif name == 'joke':
            bub = ''.join('<div class="bubble%s%s" style="left:%dpx;top:%dpx"><small><i class="num">%d</i>%s</small>%s</div>' % (' up' if j.get('tail') == 'up' else '', ' tr' if j.get('tr') else '', j['x'], j['y'] + 70, k + 1, esc(j['who']), sentence_html(j['text'])) for k, j in enumerate(D['joke']))
            add(art_slide(L, day, 'A', '%s/%s.webp' % (U['art'], L['jokeArt']), '', cue='partner', side='none').replace('<div class="card card-none"></div>', bub),
                'Joke time. Partners read the two speech bubbles, one each, then swap. Encourage a funny voice. Then the whole group reads it once. Quick talk: "What made it funny?" Note: pinched ends in /t/ (a quiet ch). Error correction: tap and blend the missed word, then reread the bubble.',
                fx='rise', check=[j['text'] for j in D['joke']])
        elif name == 'story':
            st = data['story']; groups = []
            for p in st:
                if groups and groups[-1]['img'] == p.get('img'): groups[-1]['lines'].append(p['text'])
                else: groups.append({'img': p.get('img'), 'lines': [p['text']]})
            for gi, g in enumerate(groups):
                add(frame(L, day, 'A', '<div class="storyrow"><img src="%s"><div class="storytxt">%s</div></div>' % (g['img'], ''.join('<p>%s</p>' % sentence_html(t) for t in g['lines'])),
                          cue='partner' if gi % 2 else 'all', title=(data.get('storyTitle') if gi == 0 else None)),
                    ('Story page %d of %d. %s Error correction: cover the ending, read the base word, add the ending, then reread the line. Ask one quick question after the page (who, what, or where). '
                     'The story has a few words that double a letter (grabbed, tugged, popped, zipped, flipped, swapped): read them as whole words. We do not spell them in this lesson.') % (
                        gi + 1, len(groups), 'Everyone reads the page together.' if gi % 2 == 0 else 'Partners take turns, one line each, then the group rereads.'), fx='rise')
        elif name == 'song':
            song = L['song']
            add(frame(L, day, 'A', '<div class="split" style="width:100%%"><div class="pic"><img src="%s"></div><div class="txt"><h2>Song Stop!</h2><p class="tag">%s</p>'
                      '<p>Stand up. Sing along and point to the endings you hear.</p><p class="tag">Tap Play the song.</p></div></div>' % (song['cover'], esc(song['title'])), cue='sing', cls='songslide'),
                ('Song Stop, about 1 minute. Say: "Stand up! Sing with me and do the move when you hear an -ed word." Tap "Play the song" to open the lesson song (Song stop on the trail), then use the browser Back button or the Slides link to return here. '
                 'Kids: stand, sing, and clap, buzz, or tap knees when they hear an ending. Use it as a brain break before Reflect. '
                 'Error correction: if kids miss the endings, replay one line and say "Listen for the end of jumped. Quiet or buzz?"'), link={'label': 'Play the song', 'href': song['href']})
        elif name == 'reflect':
            what, how = L['onyourown'][di]
            chips_ = ''.join('<span class="mini">%s</span>' % esc(lab(L, b)) for b in chips)
            box = '<div class="pagebox"><b>On your own</b><span>%s</span></div>' % esc(what)
            rnote = ('Reflect. Say: "Show me with your thumb. Up: easy. Sideways: getting there. Down: tricky." Point to each ending sound. Then ask: "What do we always write at the end?" Kids: "e d!" Note who shows sideways or down for the teacher-led check. '
                     'On your own: %s. %s. Students work alone; read the direction and show the done example, then let them go. '
                     'Error correction: if a child says the ending is spelled t or d, point to the anchor: "We hear it three ways. We write it one way: e d."') % (what, how)
            add(frame(L, day, 'R', '<div class="split" style="width:100%%"><div class="pic"><img src="%s/reflect.webp"></div><div class="txt"><h2>Thumbs check</h2>'
                      '<p>Which was tricky today?<br>%s</p>%s</div></div>' % (SHARED_ART, chips_, box), cue='thumbs'), rnote, fx='rise')
        elif name == 'kudos':
            kw_ = mixed_order((D['mixed'][:3] + D['timer'][:3]), seed + 'k'); seen = []
            for w in kw_:
                if w not in seen: seen.append(w)
            stk = D.get('sticker')
            inner = '<div class="kick">Kudos, readers and spellers!</div><h1 style="font-size:54px">You can read and spell</h1><div class="chips">%s</div>' % ''.join('<span><em style="font-style:normal;color:#3A6DB5">%s</em><em style="font-style:normal;color:#C2456B">ed</em></span>' % esc(w[:-2]) for w in seen[:6])
            if stk: inner += '<div class="sticker"><img src="%s"><span>%s</span></div>' % (stk[0], esc(stk[1]))
            add(art_slide(L, day, 'K', SHARED_ART + '/kudos.webp', inner, side='right'),
                ('Kudos. Say: "Read these words with me one last time, fast." Point out the coral e d on each: "You hear it three ways, you write it one way." Name one specific thing the group did well today '
                 '("You clapped the extra beat in landed every time"). %sKids: read the words, then a silent cheer or high fives. '
                 'Error correction: if a word is missed here, read it together once and add it to tomorrow\'s warm-up.') % (('Say: "%s" Everyone adds the sticker to the practice page or the class map. ' % D['sticker'][1]) if D.get('sticker') else ''),
                fx='rise', check=seen[:6])
        # ---------- IR-64 (Dec 11, 2026): teacher-led additions for the -ed kit ----------
        elif name == 'agenda':
            ag = D['agenda']
            cells = ''.join('<div class="ag ag-%s"><i class="num2">%d</i><b>%s</b><span>%s</span></div>' % (k, n, esc(t), esc(ag[k])) for n, (k, t) in enumerate(AGENDA, 1))
            add(frame(L, day, 'S', '<div class="agenda">%s</div><div class="say">Watch the strip at the bottom. It shows where we are.</div>' % cells, cue='eyes', title="Today's map"),
                ('Agenda. Say: "Here is our map for today. First we warm up with sounds we know. Then I teach you something new. Then we practice together. Then it is your turn. We finish with a song and a sticker." '
                 'Point to each box as you say it. Kids: eyes on the map, then say the five steps with you while you point. '
                 'Say: "The strip at the bottom of every slide lights up so you always know where we are." '
                 'Error correction: none needed here; if kids are restless, have them point to the step you name ("Point to Your Turn").'), fx='rise', title_='Agenda')
        elif name == 'cumul':
            cw = mixed_order(D['cumul'], seed + 'cumul')
            add(frame(L, day, 'S', '<div class="row mid">%s</div><div class="say">Sounds from before. Read them fast.</div>' % ''.join('<span class="w">%s</span>' % esc(w) for w in cw), cue='all', title='Review: sounds from before'),
                ('Cumulative review, about 40 seconds. Say: "These are words from earlier islands. Read each one when I tap." Tap under each word: %s. Then point out of order. '
                 'Kids: read each word together on your tap. '
                 'Error correction: stop on the missed word, name the tricky part ("This is the magic e: the vowel says its name" or "s h says /sh/"), have kids tap the sounds, blend, and reread. Come back to it at the end.') % ', '.join(cw),
                fx='pop', check=cw)
        elif name == 'ears':
            E = D['ears']; keys = E['cards']
            cards = ''.join('<div class="gest"><div class="pill big">/%s/</div><div class="emo">%s</div><b>%s</b></div>' % (L['focus'][k]['say'], GEST[k][0], esc(GEST[k][1])) for k in keys)
            words = E['words']
            ans = '; '.join('%s (%s)' % (w, '/%s/' % ed_cat(w)) for w in words)
            add(frame(L, day, 'A', '<div class="gests">%s</div><div class="say">Ears only. Listen to the end of the word.</div>' % cards, cue='listen', title='Ears only: which ending?'),
                ('Ears only, no letters. Say: "Close your eyes. I will say a word. Listen to the very end. Show me the move for the ending sound." '
                 'Show each move once: %s. Then say each word twice, clearly and at a normal pace: %s. '
                 'Kids: eyes closed, do the move, then open eyes and say the ending sound with you. '
                 'Error correction: say the base word, then the whole word ("land ... landed"), and ask "Did the word get a new beat at the end?" or "Hand on your throat for the last sound: buzz or quiet?" Then say the word again and have everyone do the right move.') % (
                    '; '.join('/%s/: %s' % (L['focus'][k]['say'], GEST[k][1].lower()) for k in keys), ans),
                fx='pop', check=words)
        elif name == 'model':
            w = arg; base = w[:-2]; c = ed_cat(w); last = base[-1]
            q2 = {'ed': ('Ends in t or d?', 'Yes, %s. So e d adds a beat.' % last),
                  'd': ('Ends in t or d? No. Buzz or quiet?', 'Buzz. So e d says /d/.'),
                  't': ('Ends in t or d? No. Buzz or quiet?', 'Quiet. So e d says /t/.')}[c]
            cue_t = {'ed': '2 beats', 'd': '1 beat', 't': '1 beat'}[c]
            def mdl(rev):
                s1 = '<div class="mstep"><i class="num2">1</i><b>Cover the end. Read the base word.</b><div class="ex"><span class="sbase">%s</span><span class="sed cov">ed</span></div></div>' % esc(base)
                s2 = '<div class="mstep"><i class="num2">2</i><b>%s</b><div class="mhint">%s</div></div>' % (esc(q2[0]), esc(q2[1]) if rev else '&nbsp;')
                s3 = '<div class="mstep"><i class="num2">3</i><b>Read the whole word</b><div class="ex">%s</div><div class="mhint">%s</div></div>' % (sp_word(w, 'mw') if rev else '?', ('<span class="pill">/%s/</span> %s' % (L['focus'][c]['say'], esc(cue_t))) if rev else '&nbsp;')
                return '<div class="msteps">%s%s%s</div>' % (s1, s2, s3)
            say_end = {'ed': 'It ends in %s. After t or d, e d is a whole extra beat: /ed/. %s (clap, clap).' % (last, w),
                       'd': 'It does not end in t or d. Hand on my throat: %s ... buzz. So e d says /d/: %s. One beat.' % (base, w),
                       't': 'It does not end in t or d. Hand on my throat: %s ... quiet, no buzz. So e d says /t/: %s. One beat.' % (base, w)}[c]
            add(frame(L, day, 'P', mdl(False) + '<div class="say">Watch me. I think out loud.</div>', cue='eyes', title='Watch me read it'),
                ('I do: think-aloud. Kids watch and listen only. Say: "Watch me. First I cover the ending and read the base word: %s. Now I ask: does it end in t or d? %s" Tap Next to show the answer. '
                 'Then say: "Now I read the whole word smoothly: %s." Kids: watch, then echo the whole word twice on your signal and do the move (%s). '
                 'Error correction: if kids echo it as two words ("%s ... ed"), say "Smooth, one word: %s," model once, and have them repeat.') % (base, say_end, w, GEST[c][1].lower(), base, w),
                reveal=frame(L, day, 'P', mdl(True) + '<div class="say">%s</div>' % ('Base word + e d = %s.' % esc(w)), cue='echo', title='Watch me read it'), fx='rise', check=[w, base], title_='Watch me: %s' % w)
        elif name == 'move':
            mv = D['move']; keys = mv['cards']; ws = mixed_order(mv['words'], seed + 'move')
            cards = ''.join('<div class="gest sm"><div class="pill">/%s/</div><div class="emo">%s</div><b>%s</b></div>' % (L['focus'][k]['say'], GEST[k][0], esc(GEST[k][1])) for k in keys)
            add(frame(L, day, 'A', '<div class="gests">%s</div><div class="row small">%s</div>' % (cards, ''.join(word_html(w, L) for w in ws)), cue='all', title='Stand up: read and move'),
                ('Movement round, about 1 minute. Say: "Stand up! I point, you read the word, then do the move for the ending." Point to each word: %s. '
                 'Kids: read the word together, then do the move (%s). Go faster on the second pass, then sit down nice and calm. '
                 'Error correction: if the moves split, stop, read the base word together, then the whole word, and ask "Clap, buzz, or quiet?" Do the move together and reread.') % (
                    ', '.join('%s (/%s/)' % (w, L['focus'][ed_cat(w)]['say']) for w in ws), '; '.join('/%s/ %s' % (L['focus'][k]['say'], GEST[k][1].lower()) for k in keys)),
                fx='pop', check=ws)
        elif name == 'point':
            rows_ = D['point'][arg_i]
            def prow(rev):
                out = ''
                for n, (say, ch) in enumerate(rows_, 1):
                    cells = ''.join('<span class="w%s">%s</span>' % (' hit' if (rev and c_ == say) else '', esc(c_)) for c_ in ch)
                    out += '<div class="prow"><i class="num2">%d</i>%s</div>' % (n, cells)
                return '<div class="prows">%s</div>' % out
            add(frame(L, day, 'A', prow(False) + '<div class="say">Listen. Point to the word I say.</div>', cue='listen', title='Point to the word I say'),
                ('Listen and point (the same job as Zip\'s Check and the end-of-unit test). Say: "Row %s. Point to the word I say." Then say each word once, clearly: %s. '
                 'Kids: point with one finger, hold it still until you say "Show me." Then tap Next to reveal. '
                 'Error correction: say the word again and the base word ("jump ... jumped"), and ask "Did it already happen? Does it have the ending?" Have them find the ending letters e d.') % (
                    ', then row '.join(str(n) for n in range(1, len(rows_) + 1)), '; '.join('row %d "%s"' % (n, s) for n, (s, _) in enumerate(rows_, 1))),
                reveal=frame(L, day, 'A', prow(True) + '<div class="say">Did you point to it?</div>', cue='all', title='Point to the word I say'), fx='pop',
                check=[c_ for _, ch in rows_ for c_ in ch])
        elif name == 'reveal':
            s, pic = D['reveal'][arg_i]
            body = lambda rev: '<div class="sentrow">%s<div class="sent withpic">%s</div></div>' % (('<img src="%s">' % pic) if rev else '<div class="qcard">?</div>', sentence_html(s))
            add(frame(L, day, 'A', body(False) + '<div class="say">Read it. Make a picture in your head. Then we peek!</div>', cue='all', title='Read it, then peek'),
                ('Picture reveal. Say: "Read the sentence in your head. Make a picture in your mind. Then we read it together and peek at the picture." Kids: read silently, then chorally on your signal. '
                 'Ask: "What do you think the picture shows?" Take 2 ideas, then tap Next to peek. Ask: "Does the picture match the sentence?" '
                 'Error correction: stop at the missed word, cover the ending, read the base word, add the ending, then reread the whole sentence.'),
                reveal=frame(L, day, 'A', body(True) + '<div class="say">Does the picture match?</div>', cue='all', title='Read it, then peek'), fx='rise', check=[s])
        elif name == 'build':
            bw = D['build'][arg_i]
            def brows(rev):
                out = ''
                for b in bw:
                    full = b + 'ed'
                    out += '<div class="brow"><span class="w"><span class="sbase">%s</span></span><span class="plus">+</span><span class="w"><span class="sed">ed</span></span><span class="plus">=</span>%s</div>' % (
                        esc(b), (sp_word(full, 'w') + '<span class="pill sm">/%s/</span>' % L['focus'][ed_cat(full)]['say']) if rev else '<span class="w bq">?</span>')
                return '<div class="brows">%s</div>' % out
            add(frame(L, day, 'A', brows(False) + '<div class="say">Base word + e d. Read the new word.</div>', cue='echo', title='Build the word'),
                ('Build it. Say: "Base word plus e d makes a new word. Read the base word with me." Kids read each base word, then on your signal read the new word and do the move for the ending sound. Tap Next to check. '
                 'Words: %s. Error correction: if a reader says the ending as its own word, sweep under the whole word and model it smooth once ("%s"), then everyone rereads.') % (
                    ', '.join('%s + ed = %s (/%s/)' % (b, b + 'ed', L['focus'][ed_cat(b + 'ed')]['say']) for b in bw), bw[0] + 'ed'),
                reveal=frame(L, day, 'A', brows(True) + '<div class="say">Read them again, fast.</div>', cue='all', title='Build the word'), fx='pop', check=[b for b in bw] + [b + 'ed' for b in bw])
        elif name == 'beat':
            bt = D['beat'][arg_i]
            def brd(rev):
                cells = ''
                for w, zip_says, ok in bt:
                    mark = ('<i class="mk ok">&#10003;</i>' if ok else '<i class="mk no">&#10007;</i>') if rev else ''
                    cells += '<span class="w">%s%s</span>' % (esc(w), mark)
                return ('<div class="beatgame"><img class="bz" src="img/zip-show/point.webp"><div class="bwords">%s</div></div>'
                        '<div class="score"><span>Class: ___</span><span>Zip: ___</span></div>') % cells
            add(frame(L, day, 'A', brd(False) + '<div class="say">Zip reads. Catch the mistakes!</div>', cue='thumbs', title='Beat Zip!'),
                ('Game: Beat Zip. You read as Zip in a silly voice. Say: "Zip is reading these words. Thumbs up if Zip reads it right, thumbs down if Zip makes a mistake. Catch a mistake and the class gets a point." '
                 'Read each word as Zip: %s. Kids: listen, then thumbs up or down on "Show me." For each mistake, ask one child to read it the right way, and everyone echoes. Keep a tally: class point for each catch, Zip point if the class misses one. Tap Next to reveal. '
                 'Error correction: if kids miss a mistake, read Zip\'s version and the right version side by side ("jump ed ... jumped") and ask "Which one is smooth? Which has the right ending sound?"') % (
                    '; '.join('"%s" (%s)' % (zs, 'right' if ok else 'mistake, it is %s' % w) for w, zs, ok in bt)),
                reveal=frame(L, day, 'A', brd(True) + '<div class="say">A mark shows each Zip mistake. Read them all the right way.</div>', cue='all', title='Beat Zip!'), fx='pop', check=[w for w, _, _ in bt], title_='Game: Beat Zip')
        elif name == 'check':
            cw = D['check'][arg_i]; keys = sorted({ed_cat(w) for w in cw} | set(D.get('chips') or D['focus']), key=['ed', 'd', 't'].index)
            nums = {k: i + 1 for i, k in enumerate(['ed', 'd', 't'])}
            legend = ''.join('<span class="pill">%d = /%s/</span>' % (nums[k], L['focus'][k]['say']) for k in ['ed', 'd', 't'] if k in keys)
            def ck(rev):
                return '<div class="row mid ckrow">%s</div><div class="legend">%s</div>' % (''.join('<span class="w">%s%s</span>' % (esc(w), ('<i class="pill ck">%d</i>' % nums[ed_cat(w)]) if rev else '') for w in cw), legend)
            add(frame(L, day, 'A', ck(False) + '<div class="say">Read it on your own. Show the number on your chest.</div>', cue='fingers', title='Quick check: your turn'),
                ('You do: private check. Say: "Your turn, on your own. Read the word in your head. Then hold your fingers on your chest, so only I can see: 1 for /ed/, 2 for /d/, 3 for /t/." Point to each word: %s. '
                 'Kids: read silently, show fingers on their chest. You: scan and note who is unsure (that is your small group for tomorrow). Tap Next to show the answers, then everyone reads all three together. '
                 'Error correction: for a child who missed one, quietly run the rule: "Ends in t or d? Buzz or quiet?" and have them reread the word.') % ', '.join('%s (%d)' % (w, nums[ed_cat(w)]) for w in cw),
                reveal=frame(L, day, 'A', ck(True) + '<div class="say">Check: did you show the right number?</div>', cue='all', title='Quick check: your turn'), fx='pop', check=cw)
        elif name == 'wordlist':
            cols = ''.join('<div class="bin"><div class="binh">/%s/ %s</div>%s</div>' % (L['focus'][k]['say'], GEST[k][0], ''.join(word_html(w, L) for w in L['focus'][k]['bank'][:5])) for k in ['ed', 'd', 't'])
            add(frame(L, day, 'A', '<div class="bins wl">%s</div><div class="say">Three sounds. One spelling: e d.</div>' % cols, cue='all', title='Our -ed word wall'),
                ('Word wall. Say: "Here are our -ed words in three houses. Read down each house with me." Read each column together, then point to words out of order. '
                 'Kids: read each word and do the move for its house. Ask: "What is the same about every word?" (They all end in e d.) '
                 'Error correction: if a child reads a /t/ word with /d/, keep the word in its house and ask "Hand on your throat for the last sound of the base word: buzz or quiet?"'), fx='pop',
                check=[w for k in ['ed', 'd', 't'] for w in L['focus'][k]['bank'][:5]])
        else: raise SystemExit('unknown slide token ' + tok)

def render(decks):
    from playwright.sync_api import sync_playwright
    tmp = tempfile.mkdtemp(prefix='spark_')
    pages = []
    for key, deck in decks.items():
        for i, s in enumerate(deck.slides):
            pages.append((key, i + 1, '', s['html']))
            if s['reveal']: pages.append((key, i + 1, 'r', s['reveal']))
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, CSS, ''.join(p[3] for p in pages))
    path = os.path.join(tmp, 'deck.html'); open(path, 'w', encoding='utf-8').write(doc)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pg = b.new_page(viewport={'width': W, 'height': H})
        pg.goto('file://' + path); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready')
        broken = pg.evaluate("[...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src'))")
        if broken: raise SystemExit('missing images: %s' % sorted(set(broken)))
        over = pg.evaluate("""[...document.querySelectorAll('.slide')].map((s,i)=>{const r=s.getBoundingClientRect();let bad=0;
          s.querySelectorAll('.w,.sent,.opt,.bubble,.card,.heart,.tile,.blendcard,.storytxt,.chain,.cards,.pagebox').forEach(e=>{const q=e.getBoundingClientRect();
          if(q.right>r.right+1||q.bottom>r.bottom-40||q.left<r.left-1||q.top<r.top) bad++;});return bad?i:-1}).filter(i=>i>=0)""")
        if over: print('WARNING: content near/over the edge on render pages', over)
        els = pg.query_selector_all('section.slide')
        out = []
        for (key, n, suf, _), el in zip(pages, els):
            f = os.path.join(tmp, '%s-%03d%s.png' % (key, n, suf)); el.screenshot(path=f); out.append((key, n, suf, f))
        b.close()
    return out, over, pages

def main():
    want = sys.argv[1:] or [l['key'] for l in LESSONS]
    datas = {}
    decks = {}
    for L in LESSONS:
        if L['key'] not in want: continue
        U = L['_U']
        if U['data'] not in datas: datas[U['data']] = load_data(U)
        d = Deck(L, datas[U['data']][L['key']])
        starts = []
        for di in range(len(L['days'])):
            starts.append(len(d.slides) + 1); (build_day_ed if L.get('spell') else build_day)(d, di)
        d.starts = starts
        decks[L['key']] = d
    probs = [p for d in decks.values() for p in d.problems]
    dash = [(k, i) for k, d in decks.items() for i, s in enumerate(d.slides) for t in (s['html'], s['notes'], s['reveal'] or '') if '\u2014' in t or '\u2013' in t]
    if probs: raise SystemExit('Not decodable yet:\n  ' + '\n  '.join(probs))
    if dash: raise SystemExit('dash found %s' % dash)
    shots, over, pages = render(decks)
    from PIL import Image, ImageDraw, ImageFont
    fnt = ImageFont.truetype('/usr/share/fonts/truetype/sand-box/google/Andika/Andika-Regular.ttf', 22)
    fntb = ImageFont.truetype('/usr/share/fonts/truetype/sand-box/google/Andika/Andika-Bold.ttf', 24)
    for key, d in decks.items():
        L = d.L
        outdir = os.path.join(ROOT, L['_U']['out'], 'slides', key)
        for f in os.listdir(outdir):
            if f.startswith('slide-') and f.endswith('.jpg'): os.remove(os.path.join(outdir, f))
        files, extras = [], {}
        for key2, n, suf, f in shots:
            if key2 != key: continue
            name = 'slide-%03d%s.jpg' % (n, suf)
            Image.open(f).convert('RGB').save(os.path.join(outdir, name), quality=80, optimize=True, progressive=True)
            if not suf: files.append(name)
        for i, s in enumerate(d.slides):
            e = {'notes': s['notes']}
            if s['fx']: e['fx'] = s['fx']
            if s['reveal']: e['reveal'] = 'slide-%03dr.jpg' % (i + 1)
            if s['timer']: e['timer'] = s['timer']
            if s['link']: e['link'] = s['link']
            for mk, mv in (s.get('meta') or {}).items(): e[mk] = mv
            extras[str(i + 1)] = e
        starts = d.starts + [len(d.slides) + 1]
        days = [{'day': k + 1, 'label': 'Day %d' % (k + 1), 'start': starts[k], 'end': starts[k + 1] - 1, 'page': starts[k]} for k in range(len(d.starts))]
        man = {'title': 'Lesson %s \u00b7 %s' % (L['n'], L['name']), 'format': 'spark', 'count': len(files), 'days': days, 'slides': files, 'extras': extras}
        json.dump(man, open(os.path.join(outdir, 'manifest.json'), 'w'), indent=1, ensure_ascii=False)
        # PDF: each slide with its teacher notes underneath (reveal slides follow their slide)
        pages_img = []
        def nlines(t):
            dr0 = ImageDraw.Draw(Image.new('RGB', (10, 10))); n, line = 1, ''
            for w in t.split():
                if dr0.textlength(line + ' ' + w, font=fnt) > W - 60: n += 1; line = ''
                line += ' ' + w
            return n
        NH = max(230, max(70 + 29 * nlines(s['notes']) for s in d.slides) + 20)
        for i, s in enumerate(d.slides):
            for suf in ([''] + (['r'] if s['reveal'] else [])):
                im = Image.open(os.path.join(outdir, 'slide-%03d%s.jpg' % (i + 1, suf))).convert('RGB')
                pg = Image.new('RGB', (W, H + NH), 'white'); pg.paste(im, (0, 0)); dr = ImageDraw.Draw(pg)
                dr.text((30, H + 14), 'Slide %d%s  \u00b7  Teacher notes' % (i + 1, ' (after reveal)' if suf else ''), font=fntb, fill=(43, 37, 64))
                words, line, y = s['notes'].split(), '', H + 50
                for w in words:
                    if dr.textlength(line + ' ' + w, font=fnt) > W - 60: dr.text((30, y), line.strip(), font=fnt, fill=(60, 50, 70)); y += 29; line = ''
                    line += ' ' + w
                dr.text((30, y), line.strip(), font=fnt, fill=(60, 50, 70))
                pages_img.append(pg.resize((960, int((H + NH) * 0.75))))
        pdf = os.path.join(ROOT, L['_U']['out'], 'Lesson%s_Slides.pdf' % L['n'])
        pages_img[0].save(pdf, save_all=True, append_images=pages_img[1:], quality=72, resolution=96)
        print(key, 'slides', len(files), 'reveals', sum(1 for s in d.slides if s['reveal']), 'days', [(x['start'], x['end']) for x in days], 'pdf', os.path.getsize(pdf) // 1024, 'KB')
    if over: print('check overflow pages:', [(pages[i][0], pages[i][1], pages[i][2]) for i in over])

if __name__ == '__main__':
    main()
