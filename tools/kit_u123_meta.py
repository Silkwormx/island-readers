#!/usr/bin/env python3
"""Units 1 to 3: add teacher-kit labels to the existing slideshows (Dec 2026).

  python3 tools/kit_u123_meta.py            (all ten lessons)
  python3 tools/kit_u123_meta.py u11 u24    (some lessons)

Justine kept the Unit 1 to 3 SPARK decks as they are (same slides, same order, same app notes). This script rebuilds
each deck in memory with tools/build_spark_slides.py (nothing is rendered), checks that every slide's notes still match
materials/unitN/slides/<key>/manifest.json, and adds to each slide in the manifest:
  title   slide name for the Teacher Notes and Teacher Guide
  phase   warm | learn | together | yourturn | wrap  (the I do / we do / you do step)
  token   what kind of slide it is (setup, model, wedo, dict, story, ...)
  core    True for the 10-minute lesson, False for extra slides
  short   2 or 3 short bullets (Say / Do / Kids / If stuck) for the printable Teacher Notes
The app ignores these keys; the slideshow, its pictures and its notes do not change.
"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_spark_slides as bss
ROOT = bss.ROOT

RULES = [  # (notes prefix regex, token)
    (r'Set Up', 'setup'), (r'Quick review', 'warm'), (r'Everyone reads each word on your tap', 'quick'), (r'I do', 'model'),
    (r'We do', 'wedo'), (r'Heart word review', 'heartcheck'), (r'Heart word', 'heart'), (r'You do', 'dict'), (r'Beat the Timer', 'timer'),
    (r'Mystery word', 'mystery'), (r'Decodable sentence', 'sent'), (r'Silly sentence', 'silly'), (r'Fix the word', 'fix'),
    (r'Word chain', 'chain'), (r'Joke time', 'joke'), (r'Story page', 'story'), (r'Sort game', 'sort'), (r'Song Stop', 'song'),
    (r'Reflect', 'reflect'), (r'Kudos', 'kudos')]
PHASE = dict(setup='warm', warm='warm', quick='warm', model='learn', heart='learn', wedo='together', heartcheck='together', timer='together',
             mystery='together', sent='together', silly='together', chain='together', joke='together', story='together', sort='together',
             dict='yourturn', fix='yourturn', song='wrap', reflect='wrap', kudos='wrap')
CORE = {'setup', 'warm', 'model', 'wedo', 'heart', 'heartcheck', 'dict', 'chain', 'sort', 'story', 'reflect', 'kudos'}
TITLE = dict(setup='Set Up: mission', warm='Warm-up: sounds you know', quick='Quick read', timer='Beat the Timer', joke='Joke time',
             song='Song Stop', reflect='Reflect: thumbs check', kudos='Kudos and sticker', story='Story page')

def token_of(notes):
    for pat, tok in RULES:
        if re.match(pat, notes): return tok
    raise SystemExit('unknown slide type: ' + notes[:60])

def text_of(h):
    return re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', h))).strip()

def quoted(notes):
    m = re.search(r'"([^"]{2,90})"', notes)
    return m.group(1) if m else ''

def short(tok, notes, html_, day, first_sent):
    q = quoted(notes)
    if tok == 'setup':
        m = re.search(r'<div class="mission"><b>Mission:</b> (.*?)</div>', html_)
        ms = html.unescape(m.group(1)) if m else ''
        return [('Say', '"%s"' % ms), ('Do', 'Boards, markers and Practice Day %d ready.%s' % (day, ' Give the Pretest before today.' if day == 1 else ''))]
    if tok == 'warm':
        return [('Do', 'Point to each card: kids say the sound, then read the word. About 1 minute.'), ('If stuck', 'Say it right, kids echo, come back to that card at the end.')]
    if tok == 'quick':
        m = re.search(r'Words: ([^.]+)\.', notes)
        return [('Do', 'Tap each word, everyone reads, then read the row backwards%s.' % (': ' + m.group(1) if m else '')), ('If stuck', 'Touch each sound, blend, reread.')]
    if tok == 'model':
        sm = re.search(r'Point to ([^:]+): "([^"]+)"', notes)
        kw = re.search(r'keyword(?: \w+)?: "([^"]+?)\.?"', notes)
        sw = re.search(r'Sweep under both: "(/[^/]+/)', notes)
        if sw:
            ls = re.findall(r'Point to (\w+): "(/[^/]+/)\."', notes)
            return [('Say', '"%s. %s." Key word: %s.' % (', '.join(x[1] for x in ls), sw.group(1), kw.group(1) if kw else '')), ('Kids', 'Echo the blend 3 times, then the key word.'),
                    ('If stuck', 'No extra uh: model it short and smooth once, kids repeat.')]
        rd = re.match(r'I do\. (Read [^.]+\.)', notes)
        if not sm and rd:
            return [('Say', rd.group(1) + ' Cover the end, read the start, then the whole word.'), ('Kids', 'Echo each word after you.'),
                    ('If stuck', 'Point to the letter that went missing; blend again in two chunks.')]
        say = ('"%s"' % re.sub(r'together\s+says', 'together say', sm.group(2))) if sm else ('"%s"' % q if q else 'Model the sound, then the key word.')
        if kw: say += ' Key word: %s.' % kw.group(1).rstrip('.')
        if 'slide them together' in text_of(html_) or 'Then slide them' in notes:
            return [('Say', say if sm else '"Say each sound. Then slide them together."'), ('Kids', 'Echo each sound, then the blend, then the key word.'),
                    ('If stuck', 'Say the two sounds slowly, then faster, until they glide.')]
        return [('Say', say), ('Kids', 'Echo the sound 3 times, then the key word, then write it in the air.'), ('If stuck', 'Point to the mouth picture, model it once, kids echo, back to the key word.')]
    if tok == 'wedo':
        if 'Build' in html_ or 'first sound, then the chunk' in notes:
            return [('Say', '"%s"' % q if q else 'Point to the first sound, then the chunk, then read it.'), ('Kids', 'Read the first sound, the chunk, then the whole word.'),
                    ('If stuck', 'Slide your finger under the parts, faster each time.')]
        return [('Do', 'You read, kids echo, then the group reads on your signal.'), ('Kids', 'Echo, then read each word with the group.'),
                ('If stuck', 'Stop at the word, touch each sound, blend, the group rereads.')]
    if tok == 'heart':
        m = re.search(r'Heart word "([^"]+)"', notes)
        return [('Say', '"This is a heart word: %s. The heart shows the part we learn by heart."' % (m.group(1) if m else '')),
                ('Kids', 'Say it, spell it in the air, say it again. Read the sentence.'), ('If stuck', '"We know this word by heart." Point to the heart, say it, kids repeat.')]
    if tok == 'heartcheck':
        return [('Do', 'Read it, spell it aloud, write it from memory. Boards up.'), ('If stuck', 'Show it, trace the heart part, erase, write again.')]
    if tok == 'dict':
        m = re.search(r'\(try ([^)]+)\)', notes)
        return [('Say', 'One word at a time, mixed order%s.' % (': ' + m.group(1) if m else '')), ('Kids', 'Say it, tap the sounds, write it, boards up.'),
                ('If stuck', 'Say it slowly, tap a finger per sound, then fix the board.')]
    if tok == 'timer':
        return [('Do', 'Tap the timer. The group reads all six before time runs out, then partners.'), ('If stuck', 'Pause the clock, read the word together, restart.')]
    if tok == 'mystery':
        return [('Say', '"%s"' % q if q else 'Read the clue aloud.'), ('Kids', 'Write the word on boards, then read it.'), ('If stuck', 'Say the word slowly, tap the sounds, fix the board.')]
    if tok == 'sent':
        return [('Do', 'Read it in your head, whisper read, then read it together.'), ('If stuck', 'Stop at the word, tap and blend, reread the sentence.')]
    if tok == 'silly':
        return [('Do', 'Whisper read both sentences. On "Show me," hold up 1 or 2 fingers for the silly one.'), ('If stuck', 'Reread both together, word by word.')]
    if tok == 'fix':
        m = re.search(r'The picture is "([^"]+)" but the word says "([^"]+?)\.?"', notes)
        return [('Say', '"Zip wrote %s for %s. Fix it."' % (m.group(2), m.group(1)) if m else '"Zip spelled it wrong. Fix it."'), ('Kids', 'Say the word, fix it on boards, read it back.'),
                ('If stuck', 'Say both slowly: which sound is missing?')]
    if tok == 'chain':
        m = re.search(r'"Write (\w+)\."', notes)
        return [('Say', '"Write %s." Then change one sound at a time.' % (m.group(1) if m else 'the first word')), ('Kids', 'Change one sound, read the new word, boards up.'),
                ('If stuck', 'Say the old and new word slowly: which sound changed?')]
    if tok == 'joke':
        return [('Do', 'Partners read one speech bubble each, then swap. Funny voices!'), ('If stuck', 'Tap and blend the word, then reread the bubble.')]
    if tok == 'story':
        return [('Do', 'Everyone reads the page.' if 'Everyone' in notes[:60] else 'Partners, one line each, then the group rereads.'),
                ('Ask', 'One quick who, what or where question.'), ('If stuck', 'Tap and blend the word, then reread the line.')]
    if tok == 'sort':
        return [('Say', '"Read the word. Which house does it go in?"'), ('Kids', 'Read it, point to the house, tell how they know.'), ('If stuck', 'Say the word slowly; listen for the sound that decides.')]
    if tok == 'song':
        return [('Do', 'Tap "Play the song." Sing along, about 1 minute.')]
    if tok == 'reflect':
        return [('Say', '"Thumbs: easy, getting there, or tricky?"'), ('Do', 'Hand out Practice Day %d.%s' % (day, {1: '', 2: ' Midpoint Check after it.', 3: ' End-of-Unit Test the next day.'}[day]))]
    if tok == 'kudos':
        return [('Say', '"Read these with me, fast." Name one thing the group did well.'), ('Kids', 'Read, silent cheer, add the sticker.')]
    raise SystemExit(tok)

def title_of(tok, html_, notes):
    if tok in TITLE and tok != 'story': return TITLE[tok]
    m = re.search(r'<h2>(.*?)</h2>', html_)
    if m: return text_of(m.group(1))
    if tok == 'model':
        ls = re.findall(r'Point to (\w+): "/', notes)
        if len(ls) > 1: return 'I do: %s' % ''.join(ls)
        m = re.search(r'Point to ([^:]+):', notes)
        return 'I do: %s' % (m.group(1) if m else 'new sound')
    if tok == 'story':
        m = re.match(r'Story page (\d+)', notes)
        return 'Story page %s' % (m.group(1) if m else '')
    return tok

def enrich(L, data):
    d = bss.Deck(L, data); starts = []
    for di in range(len(L['days'])):
        starts.append(len(d.slides) + 1); bss.build_day(d, di)
    sdir = os.path.join(ROOT, L['_U']['out'], 'slides', L['key'])
    mp = os.path.join(sdir, 'manifest.json')
    man = json.load(open(mp, encoding='utf-8'))
    if len(man['slides']) != len(d.slides): raise SystemExit('%s: slide count changed' % L['key'])
    days = {}
    for dd in man['days']:
        for i in range(dd['start'], dd['end'] + 1): days[i] = dd['day']
    for i, s in enumerate(d.slides, 1):
        ex = man['extras'][str(i)]
        if ex['notes'] != s['notes']: raise SystemExit('%s slide %d: notes do not match the deck' % (L['key'], i))
        tok = token_of(s['notes'])
        ex.update(title=title_of(tok, s['html'], s['notes']), phase=PHASE[tok], token=tok, core=tok in CORE,
                  short=[list(b) for b in short(tok, s['notes'], s['html'], days[i], i)])
        for b in ex['short']:
            if re.search('[\u2013\u2014]', b[1]): raise SystemExit('dash in ' + b[1])
    json.dump(man, open(mp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    print(L['key'], len(d.slides), 'slides labeled; core', sum(1 for e in man['extras'].values() if e['core']))

def main():
    want = sys.argv[1:] or [l['key'] for l in bss.LESSONS if l['_U']['num'] in (1, 2, 3)]
    datas = {}
    for L in bss.LESSONS:
        if L['key'] not in want: continue
        U = L['_U']
        if U['data'] not in datas: datas[U['data']] = bss.load_data(U)
        enrich(L, datas[U['data']][L['key']])

if __name__ == '__main__':
    main()
