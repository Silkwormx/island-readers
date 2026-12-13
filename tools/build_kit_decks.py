#!/usr/bin/env python3
"""Teacher-led slideshows for Units 7 to 10, in the format of the approved Lesson 6.2 (-ed) deck (Dec 11, 2026).

  python3 tools/build_kit_decks.py u71 u72 u73      (one or more lessons)
  python3 tools/build_kit_decks.py 7                (a whole unit)

Same look and parts as tools/build_spark_slides.py (it is imported: CSS, slide frame, agenda strip, Deck, renderer):
3 days, each with Warm-up, Learn (I do), Practice Together (we do, game rounds), Your Turn (you do: private check,
dictation, fix the spelling), Wrap-up. Content comes from the app's lesson data (words, sentences, story, pictures,
check items) plus tools/spark_kit_content.py (teacher side). Every word on a slide is checked against what has been
taught by that lesson. Teacher notes are short bullets (Say / Kids / If stuck) and also go into the printable
Teacher Notes PDF. Writes materials/unitN/slides/<key>/ (JPG + manifest.json the app plays),
materials/unitN/LessonN.M_Slides.pdf (clean, slides only) and LessonN.M_Teacher_Notes.pdf.
"""
import html, json, os, random, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_spark_slides as bss
import spark_kit_content as C
from build_spark_slides import esc, frame, art_slide, mixed_order, Deck, SHARED_ART, PICS, words_in, AGENDA
ROOT = bss.ROOT

# heart marks for the heart words taught in Units 7 to 10 (the part to learn by heart)
bss.HEART_PART.update({'one': 'one', 'two': 'wo', 'come': 'o', 'some': 'o', 'many': 'a', 'any': 'a', 'could': 'oul', 'would': 'oul',
                       'should': 'oul', 'were': 'ere', 'there': 'ere', 'their': 'eir', 'four': 'our', 'your': 'our', 'does': 'oe', 'done': 'o',
                       'other': 'o', 'mother': 'o', 'heard': 'ear', 'learn': 'ear', 'wear': 'ea', 'bear': 'ea', 'pear': 'ea'})
bss.CSS += r"""
.syl1{color:#3A6DB5}.syl2{color:#C2456B}
.bins4 .bin{width:262px}.bins4 .bin .binh{font-size:36px}.bins4 .bin .w{font-size:46px;padding:0 16px 4px}
.bins3 .bin{width:340px}
.bank2{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;max-width:1160px}.bank2 .w{font-size:52px;padding:0 20px 6px}
.wrows{display:flex;flex-direction:column;gap:16px;align-items:center}
.wrow{display:flex;align-items:center;gap:22px}.wrow .w{font-size:62px;min-width:300px;text-align:center;padding:0 24px 8px}
.chpill{font-size:40px;font-weight:700;background:#fff;border:4px solid #E8D6B8;border-radius:30px;padding:0 22px 6px}
.chpill.hit{border-color:#2E8B57;background:#E3F4E9}
.earbig{font-size:110px;line-height:1}
.opts2{display:flex;gap:30px;justify-content:center}
.opt2{background:#fff;border-radius:28px;box-shadow:0 6px 0 #E8D6B8;padding:16px 30px 20px;text-align:center;min-width:300px;max-width:420px}
.opt2 .num2{margin:0 auto 8px}.opt2 b{display:block;font-size:38px;line-height:1.2}
.ansrow{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;max-width:1160px}
.ansrow .w{font-size:50px;padding:0 20px 6px;position:relative}
.qtext{font-size:52px;font-weight:700;text-align:center;max-width:1050px;line-height:1.3}
.blankpat{display:inline-block;min-width:1.6em;border-bottom:7px solid #C2456B;height:.8em;vertical-align:baseline;margin-left:4px}
.anchorrow{display:flex;gap:30px;align-items:center}
.kw.sm img{width:200px;height:200px}
.steps3{display:flex;gap:20px;justify-content:center}
.chipsrow{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.chipsrow .w{font-size:66px;padding:0 26px 8px}
.board.sfx[data-long] .w{font-size:42px;padding:0 4px 6px}
.bwords[data-long]{gap:14px 12px}.bwords[data-long] .w{font-size:44px;padding:0 12px 8px}
.labw{display:flex;flex-direction:column;align-items:center;gap:6px}.labw small{font-size:24px;font-weight:700;color:#7A6650}
"""

def load(f):
    s = open(os.path.join(ROOT, f), encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])
_D789 = load('data_u789.js'); _D1012 = load('data_u1012.js'); _D6 = load('data_u6.js')
_D123 = load('data_u123.js'); _D4 = load('data_u4.js'); _D5 = load('data_u5.js')
SYL = dict(_D789.get('syl', {}))
APP = {l['key']: l for l in _D123['lessons'] + _D4['lessons'] + _D789['lessons'] + _D1012['lessons'] + _D6['lessons']}
for _k in ('u51', 'u53'):   # Unit 5 app data has its own shape; _adapt() below maps it to the shared one
    _l = dict(_D5[_k]); _l['unit'] = 5
    _l['story'] = [dict(text=p_['text'], img=p_['img']) for p_ in _l['story']]
    _l['build'] = [dict(word=b['word'], a=b['onset'], b=b['chunk']) for b in _l['build']]
    _l['bellWords'] = list(_l.get('bells', []))
    APP[_k] = _l
KEYS = [k for k in C.LESSONS if C.LESSONS[k].get('deck', True)]      # lessons that get a new slideshow
PRINT_KEYS = [k for k in C.LESSONS]                                    # lessons that get the printable kit

def _adapt_u6():
    """Unit 6 app data has no sort/which/day lists; the kit content file fills them in (C.LESSONS[key]['app']).
    Units 1 to 5 (Dec 2026) go through the same step: Units 1 to 3 take their day words and sentences from their SPARK deck
    content (tools/spark_u1_content.py ...), Units 4 and 5 from the kit content file."""
    early = {}
    try:
        for L_ in bss.LESSONS:
            if L_['_U']['num'] in (1, 2, 3): early[L_['key']] = L_
    except Exception: pass
    for k, CF in C.LESSONS.items():
        unit = APP[k]['unit'] if isinstance(APP[k].get('unit'), int) else int(str(APP[k]['n']).split('.')[0])
        if 'app' not in CF and unit > 5: continue
        LD = dict(APP[k]); LD.update(CF.get('app', {})); LD['unit'] = unit
        if k in early:
            ds = early[k]['days']
            LD['dayWords'] = [list(d['mixed']) for d in ds]
            LD['daySent'] = [list(d['sentences']) for d in ds]
            LD['sillyNo'] = [d['silly'][d['silly']['silly']] for d in ds if d.get('silly')]
        src = APP[k]['check'] if 'check' not in CF.get('app', {}) else CF['app']['check']
        chk = []
        for c in src:
            if c.get('type') == 'pick': chk.append(dict(type='pick', word=c['word'], choices=list(c['choices'])))
            elif c.get('type') == 'sound': chk.append(dict(type='pick', word=c['answer'], choices=list(c['choices'])))
            elif c.get('type') == 'which': chk.append(dict(type='pick', word=c['answer'], choices=list(c['choices'])))
            elif c.get('type') == 'end':   # "e or no e?" in the app: the printed twin asks for the word with or without its ending
                chk.append(dict(type='pick', word=c['word'], choices=[c['word'], c['onset']] + ([c['onset'] + 's'] if not c['onset'].endswith('s') else [])))
        for h in APP[k]['hear']:
            if len(chk) >= 10: break
            if h['word'] not in {c['word'] for c in chk}: chk.append(dict(type='pick', word=h['word'], choices=list(h['choices'])))
        LD['check'] = chk[:10]
        LD['build'] = [dict(b, a=b['base'], b=b['end']) if 'base' in b else dict(b) for b in APP[k]['build']]
        meet = [m for m in LD.get('meet', []) if m.get('word')] or [dict(word=w, chips=[w], text='') for w in LD.get('ido', [])]
        while len(meet) < 3: meet.append(meet[-1])
        LD['meet'] = meet
        ws = []
        for lst in (sum(LD.get('dayWords') or [], []), [b['word'] for b in LD['build']], LD.get('fishYes', []), [h['word'] for h in LD['hear']],
                    [s_['word'] for s_ in LD['sort']], [c['word'] for c in chk], list(LD['pics']) if unit >= 6 else []):
            for w in lst:
                if w not in ws: ws.append(w)
        LD['words'] = ws
        APP[k] = LD
_adapt_u6()

def lesson_words(LD):
    hearts = {h['w'].lower() for h in LD.get('heart', [])}
    return [w for w in LD['words'] if w.lower() not in hearts]

def day_words(LD, d):
    if LD.get('dayWords'): return LD['dayWords'][d]
    ws = lesson_words(LD); n = (len(ws) + 2) // 3
    return ws[d * n:(d + 1) * n]

def day_sents(LD, d):
    if LD.get('daySent'): return LD['daySent'][d]
    ss = [s['text'] for s in LD['sentences']]; return ss[d * 2:d * 2 + 2]

def day_dict(LD, d):
    if LD.get('dayDict'): return LD['dayDict'][d]
    return [day_words(LD, d)[:3], day_sents(LD, d)[0]]

def pic_for(LD, w):
    w = w.lower().strip('.,!?')
    p = LD.get('pics', {}).get(w) or PICS.get(w)
    if isinstance(p, (list, tuple)): p = p[0]
    return p if p and os.path.exists(os.path.join(ROOT, p)) else None

# Sentence slides: a picture only when it shows what the sentence is about (checked by eye).
# None means the sentence slide has no picture.
SENT_PIC = {
    'Do not budge the wedge.': None,                       # wedge picture is cheese
    'Hold the gold cup.': None,                            # gold picture is gold bars
    'The other hen can perch on the fern.': 'img/u9pics/fern.webp',
    'Zip has a fear of the bell this year.': 'img/u15pics/bell.webp',   # not the calendar
}

def sent_pic(LD, s):
    if s in SENT_PIC: return SENT_PIC[s]
    """Picture for a sentence: a lesson word that is not a quantity word (skip 'pair' in 'pair of'), plurals use the singular picture."""
    ws = words_in(s); low = s.lower(); lw = set(LD['words'])
    for x in ws:
        xl = x.lower()
        if xl + ' of' in low: continue
        for c in (xl, xl[:-1] if xl.endswith('s') else None):
            if c and (c in lw or xl in lw) and pic_for(LD, c): return pic_for(LD, c)
    return None

def lesson_obj(key):
    LD = APP[key]; CF = C.LESSONS[key]; U = dict(C.UNITS[LD['unit']])
    U.update(rule=C.UNITS[LD['unit']].get('rule', True), allow_upto=key)
    hearts = CF.get('hearts') or [h['w'] for h in LD.get('heart', [])]
    return dict(key=key, n=LD['n'], unit=LD['unit'], name=LD['name'], pos='mid', kind='kit', agenda=True,
                heart=(hearts[0] if hearts else 'the'), hearts=hearts, _U=U, CF=CF, LD=LD, focus=LD.get('focus') or [])

# ---------- word display ----------
def parts(L, w):
    """Syllable split for syllable lessons (the app's own split), else None."""
    if L['CF']['kind'] == 'suf': return suf_split(L, w)
    if L['CF']['kind'] != 'syl': return None
    sp = SYL.get(w.lower())
    if sp: return sp
    b = next((b for b in L['LD']['build'] if b['word'] == w.lower()), None)
    return [b['a'], b['b']] if b else None

def suf_split(L, w):
    low = w.lower()
    for e in sorted(set(L['CF']['chips']) | set(L['CF'].get('endings', [])), key=len, reverse=True):
        if low.endswith(e) and len(low) - len(e) >= 2: return [low[:-len(e)], e]
    return None

def vce_span(w):
    """Silent e words (cake, these): the vowel that says its name."""
    m = re.search(r'([aeiou])([^aeiou]{1,2})e$', w.lower())
    return (m.start(1), m.start(1) + 1) if m else None

def team_span(L, w):
    if L['CF']['kind'] == 'vce': return vce_span(w)
    if L['CF']['kind'] == 'suf':
        sp = suf_split(L, w)
        return (len(sp[0]), len(w)) if sp else None
    fs = sorted(L['focus'] or [c for c in L['CF']['chips']], key=len, reverse=True)
    low = w.lower()
    for f in fs:
        i = low.find(f)
        if i >= 0: return i, i + len(f)
    return None

def wh(L, w, cls='w', split=False):
    """A word on a slide: syllable parts in blue and coral, or the focus team in teal."""
    ps = parts(L, w)
    if ps and ''.join(ps) == w.lower():
        sep = '<span style="color:#CDB49A;margin:0 .08em">|</span>' if split else ''
        inner = sep.join('<span class="syl%d">%s</span>' % (k % 2 + 1, esc(p)) for k, p in enumerate(ps))
        return '<span class="%s">%s</span>' % (cls, inner)
    if L['CF']['kind'] == 'vce':
        sp = vce_span(w)
        if sp:
            a, b = sp
            return '<span class="%s">%s<span class="bl" style="font-weight:700">%s</span>%s<span class="bl" style="font-weight:700">e</span></span>' % (cls, esc(w[:a]), esc(w[a:b]), esc(w[b:-1]))
    if L['CF']['kind'] == 'pat':
        sp = team_span(L, w)
        if sp:
            a, b = sp
            return '<span class="%s">%s<span class="bl" style="font-weight:700">%s</span>%s</span>' % (cls, esc(w[:a]), esc(w[a:b]), esc(w[b:]))
    return '<span class="%s">%s</span>' % (cls, esc(w))

def vowels_html(w):
    return ''.join('<span class="bl">%s</span>' % esc(c) if c in 'aeiou' else esc(c) for c in w)

# ---------- add with short notes ----------
def nw(t):
    return ' '.join('<span style="white-space:nowrap">%s</span>' % esc(w) for w in t.split(' '))

def addn(deck, di, html_, bullets, core_title=None, **kw):
    notes = ' '.join('%s: %s' % (a, b) for a, b in bullets)
    deck.add(html_, notes, day_index=di, title_=core_title, **kw)
    deck.slides[-1]['meta']['short'] = [list(b) for b in bullets]

TOKEN_TITLE = {'setup': 'Set Up: mission', 'agenda': 'Agenda', 'reflect': 'Reflect: thumbs check', 'kudos': 'Kudos and sticker', 'timer': 'Beat the Timer', 'story': 'Story page', 'chant': 'Chant'}
bss.TOKEN_TITLE.update(TOKEN_TITLE)
PHASE = dict(bss.PHASE, echo='learn', which='together', chain='together', yesno='together', scramble='together', missing='together',
             question='together', chant='wrap', heartcheck='together', ears='together', model='learn', anchor='learn')

SEQ = [
  ['setup', 'agenda', 'warm', 'anchor', 'model:0', 'echo:0', 'heart', 'ears', 'point:0', 'build:0', 'sort:0', 'read:0', 'sent:0', 'timer', 'check:0', 'dict:0', 'sdict:0', 'chant', 'reflect', 'kudos'],
  ['setup', 'agenda', 'warm', 'anchor', 'model:1', 'echo:1', 'heartcheck', 'which', 'beat:0', 'chain:0', 'sort:1', 'read:1', 'story:0', 'sent:1', 'check:1', 'dict:1', 'fix:0', 'reflect', 'kudos'],
  ['setup', 'agenda', 'warm', 'anchor', 'model:2', 'echo:2', 'point:1', 'yesno', 'scramble', 'beat:1', 'read:2', 'story:1', 'question', 'check:2', 'dict:2', 'sdict:2', 'fix:1', 'chant', 'reflect', 'kudos'],
]
CORE = [
  {'setup', 'warm', 'anchor', 'model:0', 'echo:0', 'point:0', 'sort:0', 'check:0', 'dict:0', 'reflect', 'kudos'},
  {'setup', 'warm', 'anchor', 'model:1', 'which', 'beat:0', 'story:0', 'check:1', 'dict:1', 'reflect', 'kudos'},
  {'setup', 'warm', 'model:2', 'yesno', 'story:1', 'check:2', 'dict:2', 'reflect', 'kudos'},
]

def bins_of(L):
    return [(b['id'], b['label']) for b in L['LD']['bins']]

def check_items(L, k):
    """3 private-check words per day from the sort list (no repeats with the day's sort slide when possible)."""
    srt = L['LD']['sort']
    pool = srt[6:] + srt[:6] if k == 0 else (srt[::-1] if k == 1 else srt[1::2] + srt[::2])
    out, seen = [], set()
    for it in pool:
        if it['word'] not in seen: out.append(it); seen.add(it['word'])
        if len(out) == 3: break
    return out

def build_day(deck, di):
    L, LD, CF = deck.L, deck.L['LD'], deck.L['CF']
    U = L['_U']; day = di + 1; seed = L['key'] + str(day)
    add = lambda html_, bullets, **kw: addn(deck, di, html_, bullets, **kw)
    deck.core = CORE[di]
    W = day_words(LD, di); S = day_sents(LD, di)
    syl = CF['kind'] == 'syl'
    for tok in SEQ[di]:
        name, _, arg = tok.partition(':'); k = int(arg) if arg.isdigit() else 0
        deck.tok = tok; deck.phase = PHASE.get(name, 'together')
        if name == 'setup':
            img = LD['story'][[0, 2, 4][di]]['img']
            chips = ''.join('<span>%s</span>' % esc(c) for c in CF['chips'])
            inner = '<div class="kick">%s &middot; Day %d: %s</div><h1>%s</h1><div class="today">%s</div><div class="mission"><b>Mission:</b> %s</div>' % (
                esc(U['kicker']), day, nw(CF['learn'][di]), nw(LD['name']), chips, esc(CF['mission'][di]))
            if len(LD['name']) > 18: inner = inner.replace('<h1>', '<h1 style="font-size:60px">', 1)
            add(art_slide(L, day, 'S', img, inner, side='right'),
                [('Say', '"%s"' % CF['mission'][di]), ('Do', 'Boards, markers and Practice Day %d ready.%s' % (day, ' Give the Pretest before today.' if di == 0 else ''))], fx='rise')
        elif name == 'agenda':
            ag = dict(warm='Words you know', learn=CF['learn'][di], together='Games and %s' % ('the story' if di else 'reading'), yourturn='Quick check, then spell', wrap='Thumbs and a sticker')
            cells = ''.join('<div class="ag ag-%s"><i class="num2">%d</i><b>%s</b><span>%s</span></div>' % (kk, n, esc(bss.SPARKN[kk]), esc(ag[kk])) for n, (kk, t) in enumerate(AGENDA, 1))
            add(frame(L, day, 'S', '<div class="agenda">%s</div><div class="say">Watch the strip at the bottom. It shows where we are.</div>' % cells, cue='eyes', title="Today's map"),
                [('Say', '"Here is our map: set up, power up, adventure, reflect, kudos."'), ('Kids', 'Say the five steps as you point.')], fx='rise', core_title='Agenda')
        elif name == 'warm':
            if di == 0 and CF.get('warm'): rv = CF['warm']
            elif di == 0:
                P = APP.get(CF['prev'], {})
                rv = (P.get('dayWords') or [[]])[-1] if P.get('dayWords') else [w for w in P.get('words', []) if len(w) > 2][:8]
                if not rv: rv = [h['word'] for h in P.get('hear', [])][:8]
                if not rv: rv = [w for w in P.get('bellWords', [])][:8]
            else: rv = day_words(LD, di - 1)
            rv = mixed_order([w for w in rv if w][:8], seed + 'w')
            add(frame(L, day, 'S', '<div class="row small" style="max-width:1150px">%s</div>' % ''.join('<span class="w">%s</span>' % esc(w) for w in rv), cue='all', title='Warm-up: words you know'),
                [('Do', 'Point, everyone reads. Then 3 words out of order.'), ('If stuck', 'Read it, kids echo, come back to it at the end.')], fx='pop', check=rv)
        elif name == 'anchor':
            kw = LD['keyword'].split(',')[0].strip(); pic = pic_for(LD, kw)
            if syl and LD['key'] == 'u73':
                body = ('<div class="anchorrow"><div class="opt2"><span class="pill">Open</span><b style="font-size:96px">%s</b><b style="font-size:30px;color:#7A6650">ends with a vowel</b><span class="pill sm" style="margin:6px 0 0">long o</span></div>'
                        '<div class="kw sm">%s</div><div class="opt2"><span class="pill" style="background:#C2456B">Closed</span><b style="font-size:96px">%s</b><b style="font-size:30px;color:#7A6650">ends with a consonant</b><span class="pill sm" style="margin:6px 0 0;background:#C2456B">short o</span></div></div>'
                        '<div class="say">Long o, like <em>open</em>. Short o, like <em>octopus</em>.</div>') % (wh(L, 'go', 'w'), '<img src="%s">' % pic if pic else '', wh(L, 'got', 'w'))
            elif syl:
                body = '<div class="anchorrow"><div class="kw sm">%s%s</div><div class="kw"><span class="w" style="font-size:96px">%s</span></div></div><div class="say" style="max-width:1100px">%s</div>' % (
                    '<img src="%s">' % pic if pic else '', wh(L, kw, 'w', split=True), wh(L, kw, 'w'), esc(CF['rule']))
            else:
                teams = ''.join('<div class="blendcard"><div class="g" style="font-size:%dpx">%s</div><div class="snd">%s</div></div>' % (150 if len(CF['chips']) < 3 else 100, esc(t), esc(CF['say'].get(t, ''))) for t in CF['chips'][:3])
                body = '<div class="teach">%s<div class="kw">%s%s</div></div><div class="say" style="max-width:1100px;font-size:30px">%s</div>' % (teams, '<img src="%s">' % pic if pic else '', wh(L, kw, 'w'), esc(CF['rule']))
            first = di == 0
            add(frame(L, day, 'P', body, cue='listen', cls='tight', title=('The big idea' if first else 'Remember the big idea')),
                [('Say', '"%s"' % CF['rule']), ('Kids', 'Echo the key word %s and the rule.' % kw) if first else ('Do', '20-second reminder, then go.')], fx='pop', check=[kw])
        elif name == 'model':
            M = (CF.get('models') or [None, None, None])[k] if k < len(CF.get('models') or []) else None
            M = dict(LD['meet'][min(k, len(LD['meet']) - 1)], **(M or {}))
            w = M['word']; pic = M.get('pic') or pic_for(LD, w)
            ps = parts(L, w)
            if LD['key'] == 'u73':
                first = (ps or [w])[0]; v = next((c for c in first if c in 'aeiou'), 'o')
                op = first[-1] in 'aeiou'
                ex = [('<span class="syl1">%s</span>' % esc(first[:-1]) + '<span class="bl">%s</span>' % esc(first[-1]) + ('<span style="color:#CDB49A">%s</span>' % esc(w[len(first):]) if len(w) > len(first) else '')),
                      ('open: long %s' if op else 'closed: short %s') % v, wh(L, w, 'x')]
                labels = ['Look at the end of the first part', 'Vowel? Open. Consonant? Closed.', 'Read it']
            elif syl:
                ex = [vowels_html(w), wh(L, w, 'x', split=True) if ps else esc(w), wh(L, w, 'x')]
                labels = [s for s, _ in C.SYL_STEPS]
            elif CF['kind'] == 'suf':
                b_, e_ = ps or [w, '']
                ex = ['<span class="syl1">%s</span><span style="color:#CDB49A">%s</span>' % (esc(b_), esc(e_)), '<span style="color:#CDB49A">+</span> <span class="syl2">%s</span>' % esc(e_), wh(L, w, 'x')]
                labels = [s for s, _ in C.SUF_STEPS]
            else:
                sp = team_span(L, w); team = w[sp[0]:sp[1]] if sp else ''
                ex = [wh(L, w, 'x'), esc(M.get('say') or CF['say'].get(team, team)), esc(w)]
                labels = CF.get('modelSteps') or [s for s, _ in C.PAT_STEPS]
            def ms(rev):
                cells = ''
                for i3, (lab, e) in enumerate(zip(labels, ex)):
                    shown = e if (rev or i3 < 2) else '?'
                    nch = len(re.sub('<[^>]+>', '', shown)); fs = max(40, min(70, int(330 / (0.68 * max(nch, 1)))))
                    cells += '<div class="mstep" style="width:380px"><i class="num2">%d</i><b>%s</b><div class="ex" style="font-size:%dpx">%s</div></div>' % (i3 + 1, esc(lab), fs, shown)
                return '<div class="msteps">%s</div>' % cells
            chips = ''.join(wh(L, c) for c in M['chips'] if c != w)[:0]
            head = '<div class="say">%s</div>' % esc(M['text'])
            add(frame(L, day, 'P', ms(False) + head, cue='eyes', title='Watch me read %s' % w),
                [('Say', '"Watch me. %s"' % ('Look at the end of the part. Vowel: open, long. Consonant: closed, short.' if LD['key'] == 'u73' else ('Find the vowels. Split. Read each part. Say it fast.' if syl else ('Find the base word. Add the ending. Read the whole word.' if CF['kind'] == 'suf' else ('%s.' % '. '.join(CF['modelSteps']) if CF.get('modelSteps') else 'Find the team. Say its sound. Read the word.'))))),
                 ('Kids', 'Watch only, then echo %s twice.' % w), ('If stuck', 'Model it smooth once more, kids repeat.')],
                reveal=frame(L, day, 'P', ms(True) + head, cue='echo', title='Watch me read %s' % w), fx='rise', check=[w])
        elif name == 'echo':
            M = (CF.get('models') or [None, None, None])[k] if k < len(CF.get('models') or []) else None
            M = dict(LD['meet'][min(k, len(LD['meet']) - 1)], **(M or {}))
            ws = M['chips'][:4]
            items = ''.join('<div class="labw">%s%s</div>' % (wh(L, c), '<small>%s</small>' % ('like go: open' if c == 'go' else 'like got: closed') if LD['key'] == 'u73' and c in ('go', 'got') else '') for c in ws)
            add(frame(L, day, 'P', '<div class="chipsrow">%s</div>' % items, cue='echo', title='My turn, your turn'),
                [('Say', '"My turn: %s. Your turn."' % ws[0]), ('Kids', 'Echo each word, then read the row alone.'), ('If stuck', 'Cover part of the word, read the part, then the whole word.')], fx='pop', check=ws)
        elif name == 'heart':
            hs = L['hearts']
            cards = ''.join('<div class="heart" style="font-size:120px;padding:24px 50px 6px">%s</div>' % bss.heart_word(h, True) for h in hs)
            add(frame(L, day, 'P', '<div class="row">%s</div><div class="sent" style="font-size:52px;padding:14px 40px">%s</div>' % (cards, bss.sentence_html(CF['heartSent'])), cue='all', title='Heart words'),
                [('Say', '"Heart words. The heart shows the part we learn by heart."'), ('Kids', 'Say it, spell it in the air, say it again. Read the sentence.'),
                 ('If stuck', '"This is a heart word. We know it by heart." Point to the heart.')], fx='pop', check=hs + [CF['heartSent']])
        elif name == 'heartcheck':
            hs = L['hearts']
            add(frame(L, day, 'P', '<div class="row">%s</div><div class="say">Read it. Spell it. Write it.</div>' % ''.join('<div class="heart" style="font-size:130px">%s</div>' % bss.heart_word(h, True) for h in hs), cue='boards', title='Heart word check'),
                [('Do', 'Read, spell aloud, write from memory. Boards up.'), ('If stuck', 'Show it, trace the heart part, erase, write again.')], fx='pop', check=hs)
        elif name == 'ears':
            E = CF['ears']
            opts = ''.join('<div class="opt2"><i class="num2">%d</i><b>%s</b></div>' % (i + 1, esc(o)) for i, o in enumerate(E['opts']))
            ans = ''.join('<span class="w">%s<i class="pill ck">%d</i></span>' % (esc(w), a + 1) for w, a in E['items'])
            add(frame(L, day, 'A', '<div class="earbig">&#128066;</div><div class="opts2">%s</div><div class="say">Eyes closed. Listen. Show 1 or %d fingers.</div>' % (opts, len(E['opts'])), cue='fingers', title=E['title']),
                [('Say', 'Each word twice: %s.' % ', '.join(w for w, _ in E['items'])), ('Kids', 'Eyes closed, show fingers, then open and say it with you.'),
                 ('If stuck', 'Say it slowly, then fast. Ask the question again.')],
                reveal=frame(L, day, 'A', '<div class="ansrow">%s</div><div class="opts2">%s</div>' % (ans, opts), cue='all', title=E['title']), fx='pop', check=[w for w, _ in E['items']], core_title='Ears only')
        elif name == 'point':
            hs = LD['hear'][k * 3:k * 3 + 3] if k == 0 else LD['hear'][-3:]
            def prow(rev):
                return '<div class="prows">%s</div>' % ''.join('<div class="prow"><i class="num2">%d</i>%s</div>' % (n, ''.join(
                    '<span class="w%s">%s</span>' % (' hit' if rev and c == it['word'] else '', esc(c)) for c in it['choices'])) for n, it in enumerate(hs, 1))
            add(frame(L, day, 'A', prow(False) + '<div class="say">Listen. Point to the word I say.</div>', cue='listen', title='Point to the word I say'),
                [('Say', '"Row 1: %s. Row 2: %s. Row 3: %s." Hold, then "Show me."' % tuple(it['word'] for it in hs)), ('Kids', 'Point, hold still, check.'),
                 ('If stuck', 'Say it again in parts; find the part that is different.')],
                reveal=frame(L, day, 'A', prow(True) + '<div class="say">Did you point to it?</div>', cue='all', title='Point to the word I say'), fx='pop',
                check=[c for it in hs for c in it['choices']])
        elif name == 'build':
            bl = LD['build'][:3]
            def brows(rev):
                return '<div class="brows">%s</div>' % ''.join('<div class="brow"><span class="w"><span class="syl1">%s</span></span><span class="plus">+</span><span class="w"><span class="syl2">%s</span></span><span class="plus">=</span>%s</div>' % (
                    esc(b['a']), esc(b['b']), wh(L, b['word']) if rev else '<span class="w bq">?</span>') for b in bl)
            add(frame(L, day, 'A', brows(False) + '<div class="say">Read each part. Then say it fast.</div>', cue='echo', title='Build the word'),
                [('Say', '"Read the parts with me. Now say it fast."'), ('Kids', 'Read parts, then the whole word on your signal.'), ('If stuck', 'Slide a finger under the parts, faster each time.')],
                reveal=frame(L, day, 'A', brows(True) + '<div class="say">Read them again, fast.</div>', cue='all', title='Build the word'), fx='pop',
                check=[b['word'] for b in bl])
        elif name == 'sort':
            srt = LD['sort'][:6] if k == 0 else LD['sort'][4:10]
            bins = bins_of(L); cls = 'bins4' if len(bins) >= 4 else ('bins3' if len(bins) == 3 else '')
            ws = mixed_order([s['word'] for s in srt], seed + 'sort')
            def bn(rev):
                cells = ''.join('<div class="bin"><div class="binh">%s</div>%s</div>' % (nw(lab), ''.join(wh(L, s['word']) for s in srt if s['bin'] == bid) if rev else '') for bid, lab in bins)
                return ('<div class="bank2">%s</div>' % ''.join(wh(L, w) for w in ws) if not rev else '') + '<div class="bins %s">%s</div>' % (cls, cells)
            add(frame(L, day, 'A', bn(False), cue='fingers', title='Sort it'),
                [('Say', '"Read the word. Which house? Show fingers: %s."' % ', '.join('%d %s' % (i + 1, lab) for i, (_, lab) in enumerate(bins))),
                 ('Kids', 'Whisper-read, show fingers, tell how they know.'), ('If stuck', 'Ask the big-idea question again and point to the part that decides.')],
                reveal=frame(L, day, 'A', bn(True), cue='all', title='Sort it'), fx='pop', check=ws)
        elif name == 'read':
            ws = mixed_order(W, seed + 'read')
            add(frame(L, day, 'A', '<div class="row small" style="max-width:1180px;gap:20px">%s</div>' % ''.join(wh(L, w) for w in ws), cue='all', title='Read the words'),
                [('Do', 'Point and read together, then partners take turns.'), ('If stuck', 'Use the 3 steps from the Watch me slide.')], fx='pop', check=ws)
        elif name == 'sent':
            s = S[min(k, len(S) - 1)]
            pic = sent_pic(LD, s)
            body = ('<div class="sentrow"><img src="%s"><div class="sent withpic">%s</div></div>' % (pic, bss.sentence_html(s))) if pic else '<div class="sent">%s</div>' % bss.sentence_html(s)
            add(frame(L, day, 'A', body, cue='all', title='Read the sentence'),
                [('Do', 'Read in your head, whisper read, then read it together.'), ('If stuck', 'Stop at the word, read it part by part, reread the sentence.')], fx='rise', check=[s])
        elif name == 'timer':
            tw = sorted(W, key=len)[:6]; tw = mixed_order(tw, seed + 't')
            game = ('<img class="bg" src="%s/game_show.webp" style="position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover">'
                    '<div class="board sfx"%s>%s</div><div class="gametitle"><span>Beat the Timer!</span></div>') % (SHARED_ART, ' style="--fs:1"' if max(len(w) for w in tw) <= 6 else ' data-long="1"', ''.join(wh(L, w) for w in tw))
            add(frame(L, day, 'A', game, cue='all', cls='art'),
                [('Do', 'Tap the timer (30 s). Group reads all six, then partners.'), ('If stuck', 'Pause the clock, read the word together, restart.')], timer=30, check=tw)
        elif name == 'which':
            items = LD['which'][:4]
            def wr(rev):
                out = ''
                for it in items:
                    ch = (LD.get('whichItems') or {}).get(it['word']) or LD['whichChoices']
                    lab = lambda c: ('%s part%s' % (c, '' if c == '1' else 's')) if c.isdigit() else c
                    out += '<div class="wrow">%s%s</div>' % (wh(L, it['word']) if not (syl or CF.get('plainWhich')) else '<span class="w">%s</span>' % esc(it['word']),
                        ''.join('<span class="chpill%s">%s</span>' % (' hit' if rev and c == it['part'] else '', esc(lab(c))) for c in ch))
                return '<div class="wrows">%s</div>' % out
            add(frame(L, day, 'A', wr(False), cue='fingers', title=LD['whichLabel']),
                [('Say', '"%s"' % LD['whichLabel']), ('Kids', 'Read the word, point to the answer, hold, then "Show me."'), ('If stuck', 'Cover parts of the word and look again.')],
                reveal=frame(L, day, 'A', wr(True), cue='all', title=LD['whichLabel']), fx='pop', check=[it['word'] for it in items], core_title='Tap the answer')
        elif name == 'beat':
            hs = LD['hear'][:6] if k == 0 else (LD['hear'][2:] + LD['hear'][:2])[:6]
            r = random.Random(seed + 'beat'); wrong = set(r.sample(range(6), 3))
            bt = [(it['word'], (next((c for c in it['choices'] if c != it['word']), it['word']) if i in wrong else it['word']), i not in wrong) for i, it in enumerate(hs)]
            def brd(rev):
                cells = ''.join('<span class="w">%s%s</span>' % (esc(w), ('<i class="mk ok">&#10003;</i>' if ok else '<i class="mk no">&#10007;</i>') if rev else '') for w, _, ok in bt)
                return '<div class="beatgame"><img class="bz" src="img/zip-show/point.webp"><div class="bwords"%s>%s</div></div><div class="score"><span>Class: ___</span><span>Zip: ___</span></div>' % ((' data-long="1"' if max(len(w) for w, _, _ in bt) > 7 else ''), cells)
            add(frame(L, day, 'A', brd(False) + '<div class="say">Zip reads. Catch the mistakes!</div>', cue='thumbs', title='Beat Zip!'),
                [('Say', 'Read as Zip: %s.' % '; '.join('"%s"' % zs for _, zs, _ in bt)), ('Kids', 'Thumbs up or down. Fix each mistake: %s.' % ', '.join(w for w, _, ok in bt if not ok)),
                 ('If stuck', 'Say both versions side by side and ask which one matches the letters.')],
                reveal=frame(L, day, 'A', brd(True) + '<div class="say">Read them all the right way.</div>', cue='all', title='Beat Zip!'), fx='pop', check=[w for w, _, _ in bt], core_title='Game: Beat Zip')
        elif name == 'chain':
            ch = LD['chains'][k % len(LD['chains'])]
            def cn(rev):
                return '<div class="chain">%s</div>' % '<i>&#10140;</i>'.join(wh(L, w) if (rev or i == 0) else '<span class="blank"></span>' for i, w in enumerate(ch))
            add(frame(L, day, 'A', cn(False) + '<div class="say">Change one part each time.</div>', cue='boards', title='Word chain'),
                [('Say', '"%s. Now change it to %s." Keep going.' % (ch[0], ch[1])), ('Kids', 'Change one part on boards, read it, boards up.'), ('If stuck', 'Say both words; which part changed?')],
                reveal=frame(L, day, 'A', cn(True) + '<div class="say">Read the chain.</div>', cue='all', title='Word chain'), fx='pop', check=ch)
        elif name == 'story':
            st = LD['story']; pages = st[:3] if k == 0 else st
            for gi, p in enumerate(pages):
                deck.tok = 'story'
                add(frame(L, day, 'A', '<div class="storyrow"><img src="%s"><div class="storytxt"><p>%s</p></div></div>' % (p['img'], bss.sentence_html(p['text'])),
                          cue='partner' if gi % 2 else 'all', title=(LD['storyTitle'] if gi == 0 else None)),
                    [('Do', 'Everyone reads the page.' if gi % 2 == 0 else 'Partners, one line each, then the group rereads.'), ('Ask', 'One quick who, what or where question.'),
                     ('If stuck', 'Read the word part by part, then reread the line.')], fx='rise', check=[p['text']])
        elif name == 'yesno':
            ys = LD['fishYes'][:3]; ns = LD['fishNo'][:3]; ws = mixed_order(ys + ns, seed + 'yn')
            def yn(rev):
                return '<div class="ansrow">%s</div>' % ''.join('<span class="w">%s%s</span>' % (esc(w), ('<i class="mk ok">&#128077;</i>' if w in ys else '<i class="mk no">&#128078;</i>') if rev else '') for w in ws)
            t = 'Thumbs up if the word %s' % LD['fishLabel']
            add(frame(L, day, 'A', yn(False) + '<div class="say">%s.</div>' % esc(t), cue='thumbs', title='Thumbs up or down'),
                [('Say', '"%s."' % t), ('Kids', 'Read, then thumbs on "Show me."'), ('If stuck', 'Look at the part that decides, then decide again.')],
                reveal=frame(L, day, 'A', yn(True) + '<div class="say">Check your thumbs.</div>', cue='all', title='Thumbs up or down'), fx='pop', check=ws)
        elif name == 'scramble':
            if syl:
                sc = [w for w in LD['scramble'] if parts(L, w)][:3]
                def sr(rev):
                    out = ''
                    for w in sc:
                        ps = parts(L, w)
                        out += '<div class="brow">%s<span class="plus">&#10140;</span>%s</div>' % (''.join('<span class="w"><span class="syl%d">%s</span></span>' % (2 - i % 2, esc(p)) for i, p in enumerate(ps[::-1])),
                                                                                              wh(L, w) if rev else '<span class="w bq">?</span>')
                    return '<div class="brows">%s</div>' % out
                add(frame(L, day, 'A', sr(False) + '<div class="say">The parts are mixed up. Fix the order.</div>', cue='boards', title='Fix the order'),
                    [('Say', '"The parts are mixed up. Put them in order and read the word."'), ('Kids', 'Write it on boards, read it, boards up.'), ('If stuck', 'Try both orders out loud. Which is a real word?')],
                    reveal=frame(L, day, 'A', sr(True) + '<div class="say">Read them.</div>', cue='all', title='Fix the order'), fx='pop', check=sc)
            else:
                ms_ = []
                for w in LD['scramble']:
                    sp = team_span(L, w)
                    if sp: ms_.append((w, sp))
                ms_ = ms_[:3]; opts = sorted(set(LD['whichChoices']), key=lambda x: (len(x), x))[:4]
                def mr(rev):
                    out = ''
                    for w, (a, b) in ms_:
                        word = wh(L, w) if rev else '<span class="w">%s<span class="blankpat"></span>%s</span>' % (esc(w[:a]), esc(w[b:]))
                        out += '<div class="wrow">%s%s</div>' % (word, ''.join('<span class="chpill%s">%s</span>' % (' hit' if rev and o == w[a:b] else '', esc(o)) for o in opts))
                    return '<div class="wrows">%s</div>' % out
                deck.tok = 'missing'
                add(frame(L, day, 'A', mr(False) + '<div class="say">Which letters are missing?</div>', cue='boards', title='Missing letters'),
                    [('Say', 'Say each word: %s. "Which letters are missing?"' % ', '.join(w for w, _ in ms_)), ('Kids', 'Write the whole word on boards.'), ('If stuck', 'Say the word slowly; listen for the team sound.')],
                    reveal=frame(L, day, 'A', mr(True) + '<div class="say">Read them.</div>', cue='all', title='Missing letters'), fx='pop', check=[w for w, _ in ms_] + opts)
        elif name == 'question':
            img = LD['story'][-1]['img']
            add(frame(L, day, 'A', '<div class="sentrow"><img src="%s"><div class="qtext">%s</div></div>' % (img, esc(CF['question'])), cue='partner', title='Talk about the story'),
                [('Say', '"%s"' % CF['question']), ('Kids', 'Turn and tell a partner, then 2 share. Find the page that shows it.')], fx='rise', core_title='Talk about the story')
        elif name == 'check':
            items = check_items(L, k); bins = bins_of(L); num = {bid: i + 1 for i, (bid, _) in enumerate(bins)}
            legend = ''.join('<span class="pill">%d = %s</span>' % (i + 1, esc(lab)) for i, (_, lab) in enumerate(bins))
            def ck(rev):
                return '<div class="row mid ckrow">%s</div><div class="legend" style="flex-wrap:wrap;justify-content:center">%s</div>' % (
                    ''.join('<span class="w">%s%s</span>' % (esc(it['word']), ('<i class="pill ck">%d</i>' % num[it['bin']]) if rev else '') for it in items), legend)
            add(frame(L, day, 'A', ck(False) + '<div class="say">Read it on your own. Show the number on your chest.</div>', cue='fingers', title='Quick check: your turn'),
                [('Say', '"On your own. Read it in your head. Fingers on your chest."'), ('Do', 'Note who is unsure: %s.' % ', '.join('%s (%d)' % (it['word'], num[it['bin']]) for it in items)),
                 ('If stuck', 'Quietly ask the big-idea question, child rereads.')],
                reveal=frame(L, day, 'A', ck(True) + '<div class="say">Check: did you show the right number?</div>', cue='all', title='Quick check: your turn'), fx='pop', check=[it['word'] for it in items])
        elif name == 'dict':
            ws, _ = day_dict(LD, k)
            lvl = ['Spell it together', 'Spell it: your turn', 'Spell it on your own'][k]
            def rows(rev):
                return '<div class="dict">%s</div>' % ''.join('<div class="drow"><i class="num2">%d</i>%s</div>' % (n, wh(L, w, 'dw', split=syl) if rev else '<span class="dw"><span class="wline long" style="width:520px"></span></span>') for n, w in enumerate(ws, 1))
            how = ['Clap the parts, spell each part.' if syl else ('Say the base word, write it, then add the ending.' if CF['kind'] == 'suf' else ('Say the word, tap the sounds, add the silent e.' if CF['kind'] == 'vce' else 'Say the word, tap the sounds, write the team.')), 'Kids say the steps in a whisper.', 'No help: steps in their heads.'][k]
            add(frame(L, day, 'A', rows(False) + '<div class="say">Listen. Say it. Write it.</div>', cue='boards', title=lvl),
                [('Say', 'Each word, in a short sentence, again: %s.' % ', '.join(ws)), ('Do', how), ('If stuck', 'Fix only the wrong part, not the whole word.')],
                reveal=frame(L, day, 'A', rows(True) + '<div class="say">Check every letter.</div>', cue='boards', title=lvl), fx='pop', check=ws)
        elif name == 'sdict':
            _, s = day_dict(LD, k)
            body = lambda rev: '<div class="sdict"><div class="srow"><i class="num2">1</i>%s</div></div>' % (('<div class="sent sm">%s</div>' % bss.sentence_html(s)) if rev else '<div class="sline"><span class="wline long"></span></div>')
            add(frame(L, day, 'A', body(False) + '<div class="say">Listen. Say it. Write it. Capital and a dot.</div>', cue='boards', title='Spell the sentence'),
                [('Say', '"%s" Twice, then in chunks.' % s), ('Kids', 'Write it, reread it, check capital, spaces, dot.'), ('If stuck', 'Say the sentence again; count the words on fingers.')],
                reveal=frame(L, day, 'A', body(True) + '<div class="say">Check it.</div>', cue='boards', title='Spell the sentence'), fx='pop', check=[s])
        elif name == 'fix':
            w, wrong = CF['fixes'][k]; pic = pic_for(LD, w)
            ii = next((i for i in range(min(len(w), len(wrong))) if w[i] != wrong[i]), min(len(w), len(wrong)))
            body = '<div class="fix">%s<div class="fixw">%s<s>%s</s></div></div><div class="say">Zip spelled it wrong. Fix it.</div>' % ('<img src="%s">' % pic if pic else '', esc(wrong[:ii]), esc(wrong[ii:]))
            body_r = '<div class="fix">%s<div class="fixw ok">%s<ins>%s</ins></div></div><div class="say">Read it back.</div>' % ('<img src="%s">' % pic if pic else '', esc(w[:ii]), esc(w[ii:]))
            add(frame(L, day, 'A', body, cue='boards', title='Fix the spelling'),
                [('Say', '"Zip wrote %s for %s. Fix it on your board."' % (wrong, w)), ('Kids', 'Write it right, boards up, read it back.'), ('If stuck', 'Spell it part by part with you.')],
                reveal=frame(L, day, 'A', body_r, cue='boards', title='Fix the spelling'), fx='pop', check=[w])
        elif name == 'chant':
            lines = LD['chant']
            add(frame(L, day, 'K' if False else 'A', '<div class="sent" style="font-size:54px;text-align:left">%s</div>' % '<br>'.join(bss.sentence_html(x) for x in lines), cue='sing', title='Stand up and chant'),
                [('Do', 'Stand up. Chant it twice, clap the beat, then whisper it.'), ('Kids', 'Chant and clap, then sit down calm.')], fx='rise', check=lines)
        elif name == 'reflect':
            chips_ = ''.join('<span class="mini">%s</span>' % esc(c) for c in CF['chips'])
            box = '<div class="pagebox"><b>On your own</b><span>Practice Day %d</span></div>' % day
            add(frame(L, day, 'R', '<div class="split" style="width:100%%"><div class="pic"><img src="%s/reflect.webp"></div><div class="txt"><h2>Thumbs check</h2><p>Which was tricky today?<br>%s</p>%s</div></div>' % (SHARED_ART, chips_, box), cue='thumbs'),
                [('Say', '"Thumbs: easy, getting there, or tricky?"'), ('Do', 'Hand out Practice Day %d.%s' % (day, {1: ' Midpoint Check after it.', 2: ' End-of-Unit Test the next day.'}.get(di, '')))], fx='rise')
        elif name == 'kudos':
            kws = mixed_order(W, seed + 'k')[:6]
            stk = ['img/zf/zip-cheer.webp', 'img/zf/frill-cheer.webp', 'img/zf/frill-cheer.webp'][di]
            inner = '<div class="kick">Kudos, readers!</div><h1 style="font-size:54px">You can read</h1><div class="chips">%s</div><div class="sticker"><img src="%s"><span>Day %d sticker!</span></div>' % (
                ''.join('<span>%s</span>' % wh(L, w, 'x') for w in kws), stk, day)
            add(art_slide(L, day, 'K', SHARED_ART + '/kudos.webp', inner, side='right'),
                [('Say', '"Read these with me, fast." Name one thing the group did well.'), ('Kids', 'Read, silent cheer, add the sticker.')], fx='rise', check=kws)
        else: raise SystemExit('unknown token ' + tok)

def write(deck, shots):
    from PIL import Image
    import slide_pdfs
    L = deck.L; key = L['key']
    outdir = os.path.join(ROOT, L['_U']['out'], 'slides', key); os.makedirs(outdir, exist_ok=True)
    for f in os.listdir(outdir):
        if f.startswith('slide-') and f.endswith('.jpg'): os.remove(os.path.join(outdir, f))
    files, extras = [], {}
    for key2, n, suf, f in shots:
        if key2 != key: continue
        name = 'slide-%03d%s.jpg' % (n, suf)
        Image.open(f).convert('RGB').save(os.path.join(outdir, name), quality=80, optimize=True, progressive=True)
        if not suf: files.append(name)
    for i, s in enumerate(deck.slides):
        e = {'notes': s['notes']}
        if s['fx']: e['fx'] = s['fx']
        if s['reveal']: e['reveal'] = 'slide-%03dr.jpg' % (i + 1)
        if s['timer']: e['timer'] = s['timer']
        if s['link']: e['link'] = s['link']
        for mk, mv in (s.get('meta') or {}).items(): e[mk] = mv
        extras[str(i + 1)] = e
    starts = deck.starts + [len(deck.slides) + 1]
    days = [{'day': k + 1, 'label': 'Day %d' % (k + 1), 'start': starts[k], 'end': starts[k + 1] - 1, 'page': starts[k]} for k in range(len(deck.starts))]
    man = {'title': 'Lesson %s \u00b7 %s' % (L['n'], L['name']), 'format': 'spark', 'count': len(files), 'days': days, 'slides': files, 'extras': extras}
    json.dump(man, open(os.path.join(outdir, 'manifest.json'), 'w'), indent=1, ensure_ascii=False)
    sdir = os.path.relpath(outdir, ROOT); out = L['_U']['out']
    return slide_pdfs.build(sdir, '%s/Lesson%s_Slides.pdf' % (out, L['n']), '%s/Lesson%s_Teacher_Notes.pdf' % (out, L['n']), 'Lesson %s: %s' % (L['n'], L['name']))

def main():
    args = sys.argv[1:] or KEYS
    want = []
    for a in args:
        want += [k for k in KEYS if APP[k]['unit'] == int(a)] if a.isdigit() else [a]
    decks = {}
    for key in want:
        L = lesson_obj(key); d = Deck(L, L['LD']); starts = []
        for di in range(3):
            starts.append(len(d.slides) + 1); build_day(d, di)
        d.starts = starts; decks[key] = d
    probs = [p for d in decks.values() for p in d.problems]
    dash = [(k, i) for k, d in decks.items() for i, s in enumerate(d.slides) for t in (s['html'], s['notes'], s['reveal'] or '') if '\u2014' in t or '\u2013' in t]
    if probs: raise SystemExit('Not decodable yet:\n  ' + '\n  '.join(sorted(set(probs))))
    if dash: raise SystemExit('dash found %s' % dash)
    shots, over, pages = bss.render(decks)
    for key, d in decks.items():
        n, k = write(d, shots)
        print(key, 'app slides', len(d.slides), 'pdf pages', n, 'notes pages', k)
    if over: print('check overflow pages:', [(pages[i][0], pages[i][1], pages[i][2]) for i in over])

if __name__ == '__main__':
    main()
