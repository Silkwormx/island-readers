#!/usr/bin/env python3
"""Printable kit for Units 7 to 10, same format as the Lesson 6.2 (-ed) kit (Dec 11, 2026).

  python3 tools/build_kit_print.py u71 u72 u73     (or a unit number: 7)

Per lesson, into materials/unitN/:
  LessonN.M_Independent_Practice.pdf  Day 1 to Day 3, 2 pages a day, easier to harder, one short direction, an icon, a done example
  LessonN.M_Assessments.pdf           Pretest, Midpoint Check, End-of-Unit Test (the printed twin of Zip's Check), script, answer key, scoring
  LessonN.M_Teacher_Guide.pdf         10-minute scripts (from the core slides), error correction, word lists, slide reference and thumbnails
Run tools/build_kit_decks.py first (the guide reads the slide manifest). Uses the -ed kit's page style and renderer
(tools/build_unit_kit.py). Every student-facing word is checked against what has been taught by that lesson.
Slide numbers are the page numbers of the Slides PDF and the Teacher Notes.
"""
import html, json, os, random, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_unit_kit as buk
import build_spark_slides as bss
import build_kit_decks as bkd
import slide_pdfs
from build_unit_kit import esc, icon, header, footer, pic, tp_page, render_pdf
ROOT = buk.ROOT
buk.ICON_FOR.update({'which': 'circle', 'sort2': 'house', 'build2': 'plus', 'spell2': 'pencil'})
buk.CSS += r"""
.drawbox{height:118px}
.opt{font-size:24px}
.pickrow{padding:3px 0}

.houses.h4 .house h4{font-size:21px}.houses.h3 .house h4{font-size:23px}
.wbox{display:flex;align-items:center;gap:16px;padding:6px 0}
.wbox .w{min-width:180px}
"""

class Checker:
    def __init__(self, L, skip=()):
        if L['_U']['num'] == 2: L = next(x for x in bss.LESSONS if x['key'] == L['key'])   # Unit 2 checks by taught blends
        self.on, self.en, self.he = bss.scope(L, 2); self.bad = []
        self.skip = {w.lower() for w in skip}   # wrong answer choices copied from Zip's Check in the app (some are made-up words on purpose)
    def text(self, t, where):
        for w in bss.words_in(t):
            if w.lower() in self.skip and t == w: continue
            if not bss.decodable(w, self.on, self.en, self.he): self.bad.append('%s: "%s" in "%s"' % (where, w, t))
        if re.search('[\u2013\u2014]', t): self.bad.append('%s: dash in "%s"' % (where, t))
        return t
    def direction(self, t, where):
        if re.search('[\u2013\u2014]', t): self.bad.append('%s: dash in "%s"' % (where, t))
        return t

def story_pics(st):
    """Every story thumbnail, in story order (one per different picture), for Practice Day 3."""
    out, seen = [], set()
    for i, pg in enumerate(st):
        if pg['img'] in seen: continue
        seen.add(pg['img']); out.append('story%d' % (i + 1))
    return out

def setup(key):
    L = bkd.lesson_obj(key); LD = L['LD']
    P = {}
    for w in set(LD['words']) | set(LD.get('pics', {})) | {c['word'] for c in LD['check']} | {h['word'] for h in LD['hear']}:
        p = bkd.pic_for(LD, w)
        if p:
            v = LD.get('pics', {}).get(w)
            P[w] = (p, v[1] if isinstance(v, (list, tuple)) else 'center')
    for i, pg in enumerate(LD['story']): P['story%d' % (i + 1)] = (pg['img'], 'center')
    return L, LD, P

# ---------- generic sections (same look as the -ed pages) ----------
def sec_sort2(S, K, P, ck, rnd):
    ws = S['items']; ex = S['example']; bins = S['bins']
    for w, _ in ws + [ex]: ck.text(w, 'sort')
    bank = '<div class="bank"><span class="done">%s</span>%s</div>' % (esc(ex[0]), ''.join('<span>%s</span>' % esc(w) for w, _ in ws))
    per = {b: [w for w, x in ws if x == b] for b, _ in bins}
    n = max(len(v) for v in per.values()) + 1
    houses = ''
    for b, lab in bins:
        lines = (['<div class="ln hand">%s</div>' % esc(ex[0])] if ex[1] == b else []); lines += ['<div class="ln"></div>'] * (n - len(lines))
        houses += '<div class="house"><h4>%s</h4>%s</div>' % (esc(lab), ''.join(lines))
    return bank + '<div class="houses h%d">%s</div>' % (len(bins), houses)

def sec_build2(S, K, P, ck, rnd):
    def row(b, done):
        ck.text(b['word'], 'build')
        return '<div class="build"><span class="sbase">%s</span><span class="op">+</span><span class="sed">%s</span><span class="op">=</span>%s</div>' % (
            esc(b['a']), esc(b['b']), '<span class="wl hand">%s</span>' % esc(b['word']) if done else '<span class="wl"></span>')
    return '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>%s' % (row(S['example'], True), ''.join(row(b, False) for b in S['items']))

def sec_which(S, K, P, ck, rnd):
    def row(w, ch, ans, done):
        ck.text(w, 'which')
        return '<div class="row"><span class="w" style="min-width:170px">%s</span><div class="choices">%s</div></div>' % (esc(w), ''.join('<span class="ch%s">%s</span>' % (' on' if done and c == ans else '', esc(c)) for c in ch))
    w, ch, a = S['example']
    return '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>%s' % (row(w, ch, a, True), ''.join(row(w, ch, a, False) for w, ch, a in S['items']))

def sec_spell2(S, K, P, ck, rnd):
    def row(w, done):
        ck.text(w, 'spell')
        return '<div class="wbox">%s%s</div>' % (pic(P, w), '<span class="wl hand" style="min-width:300px">%s</span>' % esc(w) if done else '<span class="wl" style="min-width:300px"></span>')
    return '<div class="ex"><span class="lab">EXAMPLE</span>%s</div>%s' % (row(S['example'], True), ''.join(row(w, False) for w in S['items']))

buk.SECTIONS.update(sort2=sec_sort2, build2=sec_build2, which=sec_which, spell2=sec_spell2)

def which_label(c): return ('%s part%s' % (c, '' if c == '1' else 's')) if c.isdigit() else c

# Existing pictures that do not show their word clearly enough for a child working alone (kept out of picture items).
UNCLEAR_PICS = {'sat', 'at', 'sip', 'glad', 'grin', 'smell', 'brim', 'prop', 'snap', 'blot', 'plan', 'chin', 'trip', 'flip'}

# The "no" line on the Day 3 yes/no page. It must be false about THIS story (Dec 14, 2026 fix: the old "no" line was often a true
# paraphrase of the story, so a child who read it right was marked wrong). Each one changes one detail of the story.
YESNO_FALSE = {
    'u12': 'Dad is mad.', 'u14': 'The bell fell on the pup.', 'u22': 'A frog ran up from the mud.', 'u24': 'Zip and Frill land on a hill.',
    'u42': 'A king hops up from the trunk.', 'u51': 'The bell is on the sand.', 'u53': 'Frill spots a snake in the bell.',
    'u63': 'The stick is lifting the bell.', 'u73': 'The jet lands in a pond.', 'u82': 'Plop! The fudge lands on a rock.',
    'u92': 'Zip and Frill ran to a barn.', 'u93': 'Fern sent Frill a hat.', 'u94': 'A small bird sat on a rock.',
    'u101': 'Zip has a pink chair.', 'u102': 'A bear is near the dock.',
}

def make_kit(key):
    L, LD, P = setup(key); CF = L['CF']; U = L['_U']
    rnd = random.Random(key)
    ck_pre = Checker(L)
    _ok = lambda w: not w.startswith('story') and w not in UNCLEAR_PICS and bss.decodable(w, ck_pre.on, ck_pre.en, ck_pre.he)
    pw = [w for w in LD.get('pics', {}) if w in P and _ok(w)]
    lw = bkd.lesson_words(LD)
    for w in lw:
        if w in P and w not in pw and _ok(w):
            pw.append(w)
    for w in P:
        if w not in pw and _ok(w):
            pw.append(w)
    circ_raw = [c for c in LD['check'] if c['word'] in P and c['word'] not in UNCLEAR_PICS] or [c for c in LD['hear'] if c['word'] in P and c['word'] not in UNCLEAR_PICS]
    circ = [(c['word'], list(c['choices'])) for c in circ_raw]
    if LD['unit'] <= 5:   # Units 1 to 5: picture items use real-word choices (the hear lists)
        hear_circ = [(h['word'], list(h['choices'])) for h in LD['hear'] if h['word'] in P and h['word'] not in UNCLEAR_PICS]
        if hear_circ: circ = hear_circ
    if CF.get('circle'): circ = [(w, list(ch)) for w, ch in CF['circle'] if w in P]
    # Deduplicate circ by word and ensure at least 8 distinct picture-circle items so Day 1 and Day 2 never repeat rows
    seen_c = set(); dedup_c = []
    for w, ch in circ:
        if w not in seen_c:
            seen_c.add(w); dedup_c.append((w, ch))
    circ = dedup_c
    word_bank = [x for x in dict.fromkeys(list(LD.get('words') or []) + list(LD.get('bellWords') or []) + lw) if isinstance(x, str) and x.islower() and len(x) >= 3]
    def _mk_choices(w):
        cands = [x for x in word_bank if x != w and (x[0] == w[0] or x[-2:] == w[-2:])]
        rest = [x for x in word_bank if x != w and x not in cands]
        r = random.Random('circ_' + key + '_' + w); r.shuffle(cands); r.shuffle(rest)
        ch = [w] + (cands + rest)[:2]; r.shuffle(ch); return ch
    for w in pw:
        if len(circ) >= 10: break
        if w not in seen_c and not w.startswith('story'):
            seen_c.add(w); circ.append((w, _mk_choices(w)))
    # Order circ so Day 1 (indices 0..2) and Day 2 (indices 3..5) use distinct pictures, and Day 2 avoids Day 1 match pictures when possible
    d1_match = set(pw[:4])
    circ_d1 = circ[:3]
    used_d1 = d1_match | {w for w, _ in circ_d1}
    circ_d2_fresh = [c for c in circ[3:] if c[0] not in used_d1]
    circ_d2_rest = [c for c in circ[3:] if c[0] in used_d1]
    circ = circ_d1 + circ_d2_fresh + circ_d2_rest
    bins = bkd.bins_of(L); srt = [(s['word'], s['bin']) for s in LD['sort']]
    builds = LD['build']
    whichs = [(it['word'], [which_label(c) for c in ((LD.get('whichItems') or {}).get(it['word']) or LD['whichChoices'])], which_label(it['part'])) for it in LD['which']]
    st = LD['story']; stext = [p['text'] for p in st]
    others = ([YESNO_FALSE[key]] if YESNO_FALSE.get(key) else []) + [s['text'] for s in LD['sentences'] if s['text'] not in stext] + list(LD.get('sillyNo') or []) + ([CF['noSent']] if CF.get('noSent') else [])
    S0 = bkd.day_sents(LD, 0)
    sh = sorted(range(len(stext)), key=lambda i: len(stext[i]))[:4]
    def cyc(lst, i): return lst[i % len(lst)]
    PR = [
      dict(day=1, focus=CF['learn'][0], pages=[
        [dict(type='match', dir='Draw a line from the picture to its word.', example=(pw[0], pw[0]), items=[(w, w) for w in pw[1:4]]),
         dict(type='circle', dir='Circle the word that matches the picture.', example=cyc(circ, 0), items=[cyc(circ, 1), cyc(circ, 2)])],
        [dict(type='sort2', dir='Read the word. Write it in its house.', bins=bins, example=srt[0], items=srt[1:5]),
         dict(type='draw', dir='Read it. Draw it.', example=(stext[0], 'story1'), items=[next((x for x in S0 if x != stext[0]), S0[-1])])]]),
      dict(day=2, focus=CF['learn'][1], pages=[
        [dict(type='circle', dir='Circle the word that matches the picture.', example=cyc(circ, 3), items=[cyc(circ, 4), cyc(circ, 5)]),
         dict(type='build2', dir='Put the parts together. Write the word.', example=builds[0], items=builds[1:4])],
        [dict(type='which', dir=LD['whichLabel'].replace('Tap the', 'Find the').replace('Listen to the end.', 'Look at the end.') + ' Circle it.', example=whichs[0], items=whichs[1:3]),
         dict(type='pick', dir='Circle the sentence that matches the picture.', example=('story%d' % (sh[0] + 1), stext[sh[0]], stext[sh[1]]), items=[('story%d' % (sh[2] + 1), stext[sh[2]], stext[sh[3]])])]]),
      dict(day=3, focus=CF['learn'][2], pages=[
        [dict(type='read', dir='Read the story two times.', title=LD['storyTitle'], pics=story_pics(st), text=stext)],
        [dict(type='yesno', dir='Read it. Circle yes or no.', about=LD['storyTitle'], example=(stext[0], 'yes'), items=[(stext[2], 'yes'), (others[0], 'no')]),
         dict(type='spell2', dir='Say the picture word. Write it.', example=pw[4 % len(pw)], items=[cyc(pw, 5), cyc(pw, 6)])]]),
    ]
    stk = {1: 'img/zf/zip-cheer.webp', 2: 'img/zf/frill-cheer.webp', 3: 'img/zf/frill-cheer.webp'}
    buk.STICKER.update({'d1': stk[1], 'd2': stk[2], 'd3': stk[3]})
    for D in PR: D['sticker'] = 'd%d' % D['day']
    # tests
    END = [dict(type='listen', say=c['word'], choices=list(c['choices'])) for c in LD['check']][:10]
    used = {c['say'] for c in END}
    pool = [w for w in bkd.lesson_words(LD) if w not in used and w in set(LD['words'])]
    if LD['unit'] <= 5 and len(pool) < 10:   # short early lessons: add the lesson's other taught words, then reuse end-test words
        extra = [w for w in LD.get('bellWords', []) if w.islower() and len(w) > 2 and w not in pool and w not in used]
        pool += extra + [w for w in bkd.lesson_words(LD) if w not in pool and w not in extra]
    WW = LD['words'] if LD['unit'] > 5 else [x for x in dict.fromkeys(LD['words'] + LD.get('bellWords', [])) if x.islower() and len(x) > 2]
    if LD['unit'] <= 5: pool = [w for w in pool if w.islower() and len(w) > 2]
    def distract(w):
        cands = [x for x in WW if x.lower() != w.lower() and (x[0] == w[0] or x[-2:] == w[-2:])]
        rest = [x for x in WW if x.lower() != w.lower() and x not in cands]
        r = random.Random(w); r.shuffle(cands); r.shuffle(rest); return (cands + rest)[:2]
    PRE = []
    for w in pool:
        if len(PRE) == 10: break
        ch = [w] + distract(w); random.Random(w + 'o').shuffle(ch); PRE.append(dict(type='listen', say=w, choices=ch))
    mp = [c for c in circ if c[0] not in {p for p, _ in [circ[i % len(circ)] for i in range(6)]}] or circ[-2:]
    MID = [dict(type='piccircle', pic=mp[0][0], choices=mp[0][1], answer=mp[0][0]), dict(type='piccircle', pic=cyc(mp, 1)[0], choices=cyc(mp, 1)[1], answer=cyc(mp, 1)[0]),
           dict(type='which', word=whichs[4 % len(whichs)][0], choices=whichs[4 % len(whichs)][1], answer=whichs[4 % len(whichs)][2]),
           dict(type='which', word=whichs[5 % len(whichs)][0], choices=whichs[5 % len(whichs)][1], answer=whichs[5 % len(whichs)][2]),
           dict(type='build2', a=builds[4 % len(builds)]['a'], b=builds[4 % len(builds)]['b'], answer=builds[4 % len(builds)]['word']),
           dict(type='pick', pic='story3', a=stext[2], b=stext[5], answer='a')]
    return L, LD, P, CF, U, PR, PRE, MID, END

DIRS = {'listen': 'Listen. Circle the word you hear.', 'piccircle': 'Circle the word that matches the picture.', 'which': 'Read the word. Circle the answer.',
        'build2': 'Put the parts together. Write the word.', 'pick': 'Circle the sentence that matches the picture.'}

def test_rows(items, P, ck, kind, offset, seen, exs):
    out = ''; groups = []; last = None
    def one(it, num, done):
        t = it['type']
        if t == 'listen':
            for c in it['choices']: ck.text(c, kind)
            body = '<div class="choices">%s</div>' % ''.join('<span class="ch%s">%s</span>' % (' on' if done and c == it['say'] else '', esc(c)) for c in it['choices'])
        elif t == 'piccircle':
            for c in it['choices']: ck.text(c, kind)
            body = '%s<div class="choices">%s</div>' % (pic(P, it['pic']), ''.join('<span class="ch">%s</span>' % esc(c) for c in it['choices']))
        elif t == 'which':
            ck.text(it['word'], kind)
            body = '<span class="w" style="min-width:170px">%s</span><div class="choices">%s</div>' % (esc(it['word']), ''.join('<span class="ch%s">%s</span>' % (' on' if done and c == it['answer'] else '', esc(c)) for c in it['choices']))
        elif t == 'build2':
            ck.text(it['answer'], kind)
            body = '<div class="build"><span class="sbase">%s</span><span class="op">+</span><span class="sed">%s</span><span class="op">=</span><span class="wl"></span></div>' % (esc(it['a']), esc(it['b']))
        elif t == 'pick':
            ck.text(it['a'], kind); ck.text(it['b'], kind)
            body = '%s<div class="opts"><div class="opt"><span class="bub"></span><span>%s</span></div><div class="opt"><span class="bub"></span><span>%s</span></div></div>' % (pic(P, it['pic']), esc(it['a']), esc(it['b']))
        lab = '<span class="tnum" style="background:#B9A88F">Ex</span>' if num is None else '<span class="tnum">%d</span>' % num
        return '<div class="trow">%s%s</div>' % (lab, body)
    for n, it in enumerate(items, offset + 1):
        if it['type'] != last: groups.append([it['type'], []]); last = it['type']
        groups[-1][1].append((n, it))
    for t, rows in groups:
        ex = ''
        if t in exs and t not in seen: ex = '<div class="ex"><span class="lab">EXAMPLE, WE DO IT TOGETHER</span>%s</div>' % one(exs[t], None, True)
        seen.add(t)
        out += '<div class="sec"><div class="dir">%s<span>%s</span></div>%s%s</div>' % (icon(t), esc(DIRS[t]), ex, ''.join(one(it, k, False) for k, it in rows))
    return out

def script_for(items):
    out = []
    for n, it in enumerate(items, 1):
        t = it['type']
        if t == 'listen': out.append((n, 'Say: "Number %d. Circle %s. %s."' % (n, it['say'], it['say']), it['say']))
        elif t == 'piccircle': out.append((n, 'Say: "Number %d. Circle the word that matches the picture."' % n, it['answer']))
        elif t == 'which': out.append((n, 'Say: "Number %d. Read the word. Circle the answer."' % n, it['answer']))
        elif t == 'build2': out.append((n, 'Say: "Number %d. Put the parts together and write the word."' % n, it['answer']))
        elif t == 'pick': out.append((n, 'Say: "Number %d. Read both sentences. Circle the one that matches the picture."' % n, it['a'] if it['answer'] == 'a' else it['b']))
    return out

def scoring(LD, nxt):
    n = LD['n']
    return dict(
      end=[('9 to 10', 'Move on', 'Start %s. Keep these words in the warm-up for a week.' % nxt), ('7 to 8', 'Review first', 'One review day: replay the Day 2 core slides, then redo the missed item types with new words.'),
           ('6 or below', 'Re-teach', 'Re-teach Lesson %s in a small group (Day 1 and Day 2 core slides, then practice Day 2 again), then retest.' % n)],
      pre=[('9 to 10', 'Already strong', 'Teach the lesson quickly (core slides only) and push spelling and the story.'), ('5 to 8', 'Teach as planned', 'Teach all three days. Watch the item types they missed.'),
           ('4 or below', 'Extra support', 'Teach all three days and add a 5-minute small-group repeat of the I do and We do slides each day.')],
      mid=[('9 to 10', 'Move on', 'Go on to Day 3.'), ('7 to 8', 'Review', 'Before Day 3, a 5-minute small group: replay the Day 2 sort and Beat Zip slides.'),
           ('6 or below', 'Re-teach', 'Re-teach Day 2 in a small group before Day 3.')])

MIN = {'setup': 0.5, 'warm': 0.75, 'anchor': 1.0, 'model': 1.0, 'echo': 0.5, 'point': 0.75, 'sort': 1.25, 'check': 0.5, 'dict': 1.5, 'reflect': 0.25, 'kudos': 0.25,
       'which': 0.75, 'beat': 1.0, 'story': 0.5, 'yesno': 0.75,
       'wedo': 0.75, 'heart': 0.75, 'heartcheck': 0.5, 'chain': 1.0, 'sent': 0.5}   # Units 1 to 3 slide types (tools/kit_u123_meta.py)

def build(key, nxt):
    L, LD, P, CF, U, PR, PRE, MID, END = make_kit(key)
    ck = Checker(L, skip=[c for it in LD['check'] for c in it['choices'] if c != it['word']])
    UU = dict(key=key, lesson=LD['n'], unit=LD['unit'], name=LD['name'], title='Lesson %s: %s' % (LD['n'], LD['name']))
    K = type('K', (), dict(UNIT=UU, P=P, PRACTICE=PR))
    practice = buk.build_practice(K, ck)
    if os.environ.get('IR_ONLY_PRACTICE'):
        if ck.bad: raise SystemExit('Not decodable yet or dashes:\n  ' + '\n  '.join(sorted(set(ck.bad))))
        out = os.path.join(ROOT, U['out']); n = LD['n']
        f = os.path.join(out, 'Lesson%s_Independent_Practice.pdf' % n)
        render_pdf(practice, f)
        print('wrote', os.path.relpath(f, ROOT))
        return {'Independent_Practice': f}
    # tests
    pages = []; exs = {'listen': dict(type='listen', say=END[0]['choices'][1], choices=END[0]['choices'])}
    if LD['unit'] <= 5:   # example row with real words (Zip's Check in Units 1 to 5 can have made-up choices)
        hx = LD['hear'][-1]; exs['listen'] = dict(type='listen', say=hx['choices'][1], choices=list(hx['choices'])[:3])
        if LD.get('whichLabel'): DIRS['which'] = 'Read the word. %s. Circle it.' % LD['whichLabel'].replace('Tap the', 'Find the').rstrip('.')
    for title, when, items, cut in [('Pretest', 'Before Day 1', PRE, 5), ('Midpoint Check', 'After Day 2', MID, 3), ('End-of-Unit Test', 'After Day 3', END, 5)]:
        seen = set()
        for part, chunk, off in ((1, items[:cut], 0), (2, items[cut:], cut)):
            body = test_rows(chunk, P, ck, title, off, seen, exs)
            pages.append('<section class="page">%s%s%s</section>' % (header(UU, title, 'Island Readers %s %s  |  %s' % (LD['n'], LD['name'], when)), body,
                         footer(UU, '%s  |  page %d of 2' % (title, part), '<span class="sticker" style="font-size:16px">Score: ______ of %d</span>' % len(items) if part == 2 else '')))
    SC = scoring(LD, nxt)
    inner = '<h1>Assessments: teacher script and answer key</h1><p>%s. Read each line exactly. Say each word once more if a child asks. Do the example rows together first; they are not scored. Kids work alone after the example.</p>' % esc(UU['title'])
    for title, when, items in [('Pretest', 'Give before Day 1. Do not teach during the test.', PRE), ('Midpoint Check', 'Give after the Day 2 practice page.', MID),
                               ('End-of-Unit Test', 'Give the day after Day 3. It is the printed twin of Zip\'s Check in the app (same 10 items, same order).', END)]:
        rows = ''.join('<tr><td class="num">%d</td><td>%s</td><td class="kw"><b>%s</b></td></tr>' % (n, esc(s), esc(a)) for n, s, a in script_for(items))
        inner += '<h2>%s</h2><p>%s</p><table><tr><th style="width:34px">#</th><th>What to say</th><th style="width:170px">Answer</th></tr>%s</table>' % (esc(title), esc(when), rows)
    pages.append(tp_page(inner + footer(UU, 'Assessments  |  teacher script')))
    rule = lambda lst: ''.join('<tr><td class="num">%s</td><td><b>%s</b></td><td>%s</td></tr>' % (esc(a), esc(b), esc(c)) for a, b, c in lst)
    rows = ''.join('<tr><td style="height:30px"></td><td></td><td></td><td></td><td>&#9744; Move on &nbsp; &#9744; Review &nbsp; &#9744; Re-teach</td></tr>' for _ in range(9))
    pages.append(tp_page(('<h1>Scoring sheet: %s</h1><p>Record all three scores. The pretest and the end test are both "listen and circle", so you can compare them.</p>'
             '<table><tr><th style="width:30%%">Student</th><th>Pretest (of 10)</th><th>Midpoint (of 6)</th><th>End test (of 10)</th><th style="width:34%%">Next step</th></tr>%s</table>'
             '<div class="cols2"><div><h2>End-of-Unit Test: what to do next</h2><table>%s</table></div><div><h2>Pretest: how to plan</h2><table>%s</table><h2>Midpoint Check</h2><table>%s</table></div></div>') % (
        esc(UU['title']), rows, rule(SC['end']), rule(SC['pre']), rule(SC['mid'])) + footer(UU, 'Assessments  |  scoring sheet')))
    tests = pages
    # guide
    sdir = '%s/slides/%s' % (U['out'], key)
    man = json.load(open(os.path.join(ROOT, sdir, 'manifest.json'), encoding='utf-8'))
    pm = slide_pdfs.page_map(sdir); dr = slide_pdfs.day_ranges(sdir)
    slides = []
    for i, f in enumerate(man['slides'], 1):
        ex = man['extras'][str(i)]; day = next(d['day'] for d in man['days'] if d['start'] <= i <= d['end'])
        slides.append(dict(n=pm[i], file=f, day=day, **{k: ex.get(k) for k in ('title', 'phase', 'token', 'core', 'reveal', 'short')}))
    PH = buk.PH
    gp = []
    flow = ''.join('<tr><td class="num">Day %d</td><td>Slides %d to %d</td><td>Core: slides %s</td><td>Practice Day %d%s</td></tr>' % (
        d['day'], d['start'], d['end'], buk.nums([s['n'] for s in slides if s['day'] == d['day'] and s['core']]), d['day'],
        {1: '. Pretest before this lesson.', 2: '. Midpoint Check after the practice page.', 3: '. End-of-Unit Test the next day.'}[d['day']]) for d in dr)
    wl = ''.join('<tr><td class="num">Day %d</td><td class="kw">%s</td><td>%s</td></tr>' % (d + 1, esc(', '.join(bkd.day_words(LD, d))), esc(' '.join(bkd.day_sents(LD, d)))) for d in range(3))
    inner = ('<h1>Teacher Guide: %s</h1><p>Island Readers, %s. Three days, about 10 minutes of teacher-led lesson each day (the Core slides), plus independent practice. '
             'The full slideshow runs about 20 minutes if you have time. Slide numbers are the page numbers of the Slides PDF and the Teacher Notes.</p>'
             '<h2>The lesson at a glance</h2><table><tr><th>Day</th><th>Slideshow</th><th>10-minute lesson</th><th>Practice and checks</th></tr>%s</table>'
             '<h2>The big idea</h2><p>%s</p><p>How we read a new word: %s.</p>'
             '<h2>Words and sentences by day</h2><table><tr><th>Day</th><th>Words</th><th>Sentences</th></tr>%s</table>'
             '<h2>Heart words</h2><p>%s: <b class="kw">%s</b>. Sentence: "%s"</p><h2>Story</h2><p><b>%s</b>: %s</p>'
             '<h2>Materials</h2><ul><li>Slides PDF (project it) or the Slideshow button in Teacher Materials. Teacher Notes PDF: print it and follow along.</li>'
             '<li>Whiteboards and markers; the Practice page for the day; stickers.</li><li>Assessments PDF: Pretest, Midpoint Check, End-of-Unit Test, script, scoring sheet.</li></ul>') % (
        esc(UU['title']), esc(U['kicker']), flow, esc(CF['rule']),
        esc('; '.join(CF.get('steps') or [s for s, _ in (bkd.C.SYL_STEPS if CF['kind'] == 'syl' else (bkd.C.SUF_STEPS if CF['kind'] == 'suf' else bkd.C.PAT_STEPS))])),
        wl, esc(CF.get('heartLabel', 'New')), esc(', '.join(L['hearts'])), esc(CF['heartSent']), esc(LD['storyTitle']), esc(CF.get('storyPlan') or 'Day 2 reads pages 1 to 3, Day 3 reads the whole story.'))
    gp.append(tp_page(inner + footer(UU, 'Teacher Guide  |  overview')))
    for d in dr:
        t = 0.0; body = ''; seen = set()
        for s in [s for s in slides if s['day'] == d['day'] and s['core']]:
            tok = (s['token'] or '').partition(':')[0]
            if tok == 'story' and 'story' in seen: continue
            seen.add(tok)
            sh = s.get('short') or []
            say = next((b for a, b in sh if a in ('Say', 'Do')), '')
            kids = next((b for a, b in sh if a == 'Kids'), next((b for a, b in sh if a == 'Do' and b != say), ''))
            mins = MIN.get(tok, 0.5) * (len([x for x in slides if x['day'] == d['day'] and x['token'] == 'story']) if tok == 'story' else 1)
            if tok == 'anchor' and d['day'] > 1: mins = 0.25
            nn = [x['n'] for x in slides if x['day'] == d['day'] and x['token'] == s['token']]
            body += '<tr><td class="num">%d:%02d</td><td class="num">%s</td><td><span class="pill ph-%s">%s</span><br>%s</td><td>%s</td><td>%s</td></tr>' % (
                int(t), round((t - int(t)) * 60), buk.nums(nn), s['phase'], PH[s['phase']], esc('Story pages' if tok == 'story' else s['title']), esc(say), esc(kids))
            t += mins
        extras = ', '.join('%d %s' % (s['n'], esc(s['title'])) for s in slides if s['day'] == d['day'] and not s['core'])
        pd = PR[d['day'] - 1]
        inner = ('<h1>Day %d: 10-minute lesson</h1><p>Focus: %s. I do (Learn), We do (Practice Together), You do (Your Turn). Total about %d minutes.</p>'
                 '<table><tr><th style="width:44px">Time</th><th style="width:62px">Slide</th><th style="width:150px">Step</th><th>You say and do</th><th style="width:180px">Kids do</th></tr>%s</table>'
                 '<h2>Have more time? Extra slides for Day %d</h2><p style="font-size:13px">%s</p>'
                 '<h2>Practice Day %d (kids work alone, 10 to 15 minutes)</h2><p>Read each direction aloud once and point to the done example. Then kids work alone. Sticker when the page is done.</p>') % (
            d['day'], esc(pd['focus']), round(t), body, d['day'], extras, d['day'])
        if d['day'] == 2: inner += '<div class="box2"><b>Midpoint Check today.</b> After Day 2 practice: Part A read 10, Part B spell 10. Each part out of 10: 9 to 10 move on, 7 to 8 review, 6 or below re-teach.</div>'
        if d['day'] == 3: inner += '<div class="box2"><b>End-of-Unit Test next.</b> The day after Day 3 (10 items, about 8 minutes). 9 to 10 move on, 7 to 8 review first, 6 or below re-teach.</div>'
        gp.append(tp_page(inner + footer(UU, 'Teacher Guide  |  Day %d' % d['day'])))
    err = ''.join('<tr><td>%s</td><td>%s</td></tr>' % (esc(a), esc(b)) for a, b in CF['errors'])
    prac = ''.join('<tr><td class="num">Day %d</td><td>%s</td><td>%s</td></tr>' % (D['day'], esc(D['focus']), ' '.join('<b>%d.</b> %s' % (i, esc(x)) for i, x in enumerate([S['dir'] for p in D['pages'] for S in p], 1))) for D in PR)
    gp.append(tp_page(('<h1>Error correction, practice, and checks</h1><h2>Quick fixes (say it, then have the child try again)</h2><table><tr><th style="width:38%%">If a child...</th><th>Say and do</th></tr>%s</table>'
             '<p>Keep corrections short and kind: model, the child repeats, then come back to the word once more before moving on.</p>'
             '<h2>How to use the practice pages</h2><table><tr><th>Day</th><th>Focus</th><th>Sections (easier to harder)</th></tr>%s</table>'
             '<h2>When to give each check</h2><ul><li><b>Pretest:</b> before Day 1 (about 8 minutes). Use it to plan, not to grade.</li><li><b>Midpoint Check:</b> after the Day 2 practice page (about 5 minutes).</li>'
             '<li><b>End-of-Unit Test:</b> the day after Day 3 (about 8 minutes). Same 10 items as Zip\'s Check in the app.</li></ul>'
             '<div class="cols2"><div><h3>End-of-Unit Test</h3><table>%s</table></div><div><h3>Pretest</h3><table>%s</table><h3>Midpoint Check</h3><table>%s</table></div></div>') % (
        err, prac, rule(SC['end']), rule(SC['pre']), rule(SC['mid'])) + footer(UU, 'Teacher Guide  |  errors and checks')))
    for d in dr:
        rows = ''.join('<tr><td class="num">%d</td><td>%s%s</td><td><span class="pill ph-%s">%s</span></td><td class="%s">%s</td></tr>' % (
            s['n'], esc(s['title']), ' <span style="color:#9A8670">(answers on the next page)</span>' if s['reveal'] else '', s['phase'], PH[s['phase']], 'core' if s['core'] else 'extra', 'Core' if s['core'] else 'Extra')
            for s in slides if s['day'] == d['day'])
        gp.append(tp_page('<h1>Slide reference: Day %d (slides %d to %d)</h1><p style="font-size:13px">Numbers are Slides PDF pages; titles and pictures match the app slideshow.</p>'
                          '<table><tr><th style="width:40px">#</th><th>Slide</th><th style="width:130px">Step</th><th style="width:60px">10 min</th></tr>%s</table>%s' % (
                              d['day'], d['start'], d['end'], rows, footer(UU, 'Teacher Guide  |  slide list, Day %d' % d['day']))))
        thumbs = ''.join('<figure><img src="%s/%s"><figcaption><b>%d</b> %s</figcaption></figure>' % (sdir, s['file'], s['n'], esc(s['title'])) for s in slides if s['day'] == d['day'])
        gp.append(tp_page('<h1>Slide thumbnails: Day %d</h1><div class="thumbs">%s</div>%s' % (d['day'], thumbs, footer(UU, 'Teacher Guide  |  thumbnails, Day %d' % d['day']))))
    if ck.bad: raise SystemExit('Not decodable yet or dashes:\n  ' + '\n  '.join(sorted(set(ck.bad))))
    out = os.path.join(ROOT, U['out']); n = LD['n']
    res = {}
    only = os.environ.get('IR_ONLY_PRACTICE')   # IR_ONLY_PRACTICE=1 rebuilds just the practice PDF and leaves the other two PDFs untouched
    for kind, pg in (('Independent_Practice', practice), ('Assessments', tests), ('Teacher_Guide', gp)):
        if only and kind != 'Independent_Practice': continue
        f = os.path.join(out, 'Lesson%s_%s.pdf' % (n, kind)); render_pdf(pg, f); res[kind] = f
    return res

NEXT = {'u11': 'Lesson 1.2', 'u12': 'Lesson 1.3', 'u13': 'Lesson 1.4', 'u14': 'Lesson 2.1', 'u21': 'Lesson 2.2', 'u22': 'Lesson 2.3', 'u23': 'Lesson 2.4',
        'u24': 'Lesson 3.1', 'u31': 'Lesson 3.2', 'u32': 'Lesson 4.1', 'u41': 'Lesson 4.2', 'u42': 'Lesson 5.1', 'u51': 'Lesson 5.2', 'u53': 'Lesson 6.1',
        'u61': 'Lesson 6.2', 'u63': 'Lesson 7.1', 'u71': 'Lesson 7.2', 'u72': 'Lesson 7.3', 'u73': 'Lesson 8.1', 'u81': 'Lesson 8.2', 'u82': 'Lesson 8.3', 'u83': 'Lesson 9.1', 'u91': 'Lesson 9.2',
        'u92': 'Lesson 9.3', 'u93': 'Lesson 9.4', 'u94': 'Lesson 10.1', 'u101': 'Lesson 10.2', 'u102': 'Lesson 11.1'}

if __name__ == '__main__':
    args = sys.argv[1:]
    want = []
    for a in args: want += [k for k in bkd.PRINT_KEYS if bkd.APP[k]['unit'] == int(a)] if a.isdigit() else [a]
    for key in want: build(key, NEXT[key])
