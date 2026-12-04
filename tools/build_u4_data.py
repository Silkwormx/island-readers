"""Unit 4 Glued Sounds lesson data for the gem trail (IR-29, Dec 4 2026).
Words, story pages, story audio and heart words come from the existing Unit 4 lessons
(data.js for 4.1 ng "The Twigs in the Bell", data_nk.js for 4.2 nk "The Skunk in the Trunk").
Same lesson shape as data_u123.js so js/gemtrail.js runs it. Writes data_u4.js.
Run: python3 tools/build_u4_data.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def node_json(expr, files):
    import subprocess
    js = "global.window={};" + ''.join("require(%r);" % os.path.join(ROOT, f) for f in files) + "process.stdout.write(JSON.stringify(%s))" % expr
    return json.loads(subprocess.check_output(['node', '-e', js]))

NG = node_json('window.IR_DATA', ['data.js'])
NK = node_json('window.IR_DATA_NK', ['data_nk.js'])

def S(t): return {'text': t, 'words': t.split()}

u41 = dict(
  key='u41', n='4.1', unit=4, name='ng', storyTitle=NG['storyTitle'],
  blurb='UFLI glued sounds ang, ing, ong, ung.',
  focus=['ang', 'ing', 'ong', 'ung'], focusKind='glued', vowels='aiou', label='ng', keyword='king',
  meet=[
    dict(who='zip', mode='I do', audio='u123_p_u41_m1', word='king', chips=['king', 'ring', 'sing', 'long'], cap='n and g are glued. Together they say one sound.',
         text='I do. Look at king. The letters n and g are glued together. Together they say this sound.', sounds=['audio/ng.mp3']),
    dict(who='frill', mode='We do', audio='u123_p_u41_m2', big='ng', mouth='img/u4-mouth-ng.webp', chips=['wing', 'song', 'bang', 'hung'], cap='Hum it in your nose. Say it with me.',
         text='We do. Put a finger on your nose and hum the sound with me.', sounds=['audio/ng.mp3']),
    dict(who='zip', mode='We do', audio='u123_p_u41_m3', word='sing', chips=['sang', 'sing', 'song', 'sung'], cap='ang, ing, ong, ung. Then add s.',
         text='A vowel goes in front of ng. Say each chunk with me. Then add s.', sounds=['audio/ang.mp3', 'audio/ing.mp3', 'audio/ong.mp3', 'audio/ung.mp3'])
  ],
  hear=[dict(word=w, choices=c) for w, c in [('king', ['king', 'kid', 'kit']), ('song', ['song', 'sock', 'sob']), ('ring', ['ring', 'rip', 'rim']),
                                              ('sang', ['sang', 'sing', 'sung']), ('hung', ['hung', 'hug', 'hang']), ('wing', ['wing', 'win', 'wig'])]],
  bellWords=['sang', 'sing', 'song', 'sung', 'ring', 'king', 'long', 'hung', 'bang', 'wing', 'rang', 'hang', 'gong', 'lung', 'swing', 'string'],
  build=[dict(word='king', a='k', b='ing', altA='w', altB='ang'), dict(word='sing', a='s', b='ing', altA='m', altB='ang'),
         dict(word='rang', a='r', b='ang', altA='h', altB='ung'), dict(word='long', a='l', b='ong', altA='d', altB='ing'),
         dict(word='hung', a='h', b='ung', altA='s', altB='ong'), dict(word='bang', a='b', b='ang', altA='k', altB='ong')],
  chains=[['sing', 'sang', 'hang', 'hung', 'sung', 'song'], ['king', 'wing', 'ring', 'rang', 'fang', 'hang']],
  scramble=['sing', 'king', 'long', 'hung', 'bang'],
  feed=['sing', 'king', 'ring', 'long', 'hung', 'bang', 'wing', 'song'],
  sentences=[S('The king has a ring.'), S('Ring the gong!'), S('The swing is long.'), S('I can sing a long song.')],
  rhyme=[], fishLabel='has ng', fishYes=NG['fish']['ng'], fishNo=NG['fish']['other'],
  bins=[{'id': 'ang', 'label': 'ang'}, {'id': 'ing', 'label': 'ing'}, {'id': 'ong', 'label': 'ong'}, {'id': 'ung', 'label': 'ung'}],
  sort=[dict(word=w, bin=b) for w, b in [('sang', 'ang'), ('king', 'ing'), ('song', 'ong'), ('hung', 'ung'), ('bang', 'ang'), ('ring', 'ing'),
                                         ('long', 'ong'), ('sung', 'ung'), ('rang', 'ang'), ('gong', 'ong'), ('lung', 'ung'), ('wing', 'ing')]],
  which=[], whichChoices=[], whichLabel='', check=[],
  heart=[{'w': x['w']} for x in NG['heart']], newWords=NG.get('newWords', []),
  pics={'king': 'img/u4pics/king.webp', 'ring': 'img/u4pics/ring.webp', 'wing': 'img/u4pics/wing.webp', 'swing': 'img/u4pics/swing.webp',
        'string': 'img/u4pics/string.webp', 'sing': 'img/u4pics/sing.webp', 'gong': 'img/u1-gong.webp', 'bell': 'img/u1pics/bell.webp'},
  story=[dict(text=p['text'], words=p['words'], img=p['img'], audio='audio/s_%d.mp3' % p['n']) for p in NG['story']],
  days=['ang ing ong ung', 'Build and chain', 'Read the story'],
)
u42 = dict(
  key='u42', n='4.2', unit=4, name='nk', storyTitle=NK['storyTitle'],
  blurb='UFLI glued sounds ank, ink, onk, unk, then mix ng and nk.',
  focus=['ank', 'ink', 'onk', 'unk'], focusKind='glued', vowels='aiou', label='nk', keyword='skunk',
  meet=[
    dict(who='zip', mode='I do', audio='u123_p_u42_m1', word='ink', chips=['ink', 'sink', 'pink', 'wink'], cap='n and k are glued. Hum, then pop the k.',
         text='I do. Look at ink. The letters n and k are glued together. Together they say this sound.', sounds=['audio/ng.mp3', 'audio/phonemes/k.mp3']),
    dict(who='frill', mode='We do', audio='u123_p_u42_m2', big='nk', mouth='img/u4-mouth-nk.webp', chips=['bank', 'honk', 'junk', 'tank'], cap='Hum in your nose, then pop a little k.',
         text='We do. Hum in your nose, then pop a little k. Say it with me.', sounds=['audio/ng.mp3', 'audio/phonemes/k.mp3']),
    dict(who='zip', mode='We do', audio='u123_p_u42_m3', word='skunk', chips=['sank', 'sink', 'sunk', 'honk'], cap='Read the whole word.',
         text='Now read the whole word. Sound out the start, then say the glued sound.', sounds=[])
  ],
  hear=[dict(word=w, choices=c) for w, c in [('sink', ['sink', 'sing', 'sick']), ('wink', ['wink', 'wing', 'win']), ('bank', ['bank', 'bang', 'back']),
                                              ('honk', ['honk', 'hunk', 'junk']), ('think', ['think', 'thing', 'thin']), ('pink', ['pink', 'pig', 'pin'])]],
  bellWords=['sink', 'sank', 'sunk', 'pink', 'wink', 'ink', 'bank', 'tank', 'honk', 'bonk', 'junk', 'bunk', 'dunk', 'skunk', 'trunk', 'think', 'stink'],
  build=[dict(word='sink', a='s', b='ink', altA='p', altB='unk'), dict(word='bank', a='b', b='ank', altA='t', altB='onk'),
         dict(word='junk', a='j', b='unk', altA='h', altB='ink'), dict(word='honk', a='h', b='onk', altA='b', altB='ank'),
         dict(word='wink', a='w', b='ink', altA='s', altB='unk'), dict(word='tank', a='t', b='ank', altA='s', altB='ink')],
  chains=[NK['chain'], ['pink', 'wink', 'wing', 'sing', 'sink']],
  scramble=NK['scramble'], feed=['sink', 'bank', 'junk', 'honk', 'wink', 'pink', 'tank', 'skunk'],
  sentences=[S('The skunk is in the trunk.'), S('The ink is in the sink.'), S('I think the sock is pink.'), S('Frill winks at Zip.')],
  rhyme=[], fishLabel='has nk', fishYes=['sink', 'bank', 'honk', 'junk', 'pink', 'skunk'], fishNo=['sing', 'bang', 'hog', 'jug', 'pig', 'sun'],
  bins=[{'id': 'ank', 'label': 'ank'}, {'id': 'ink', 'label': 'ink'}, {'id': 'onk', 'label': 'onk'}, {'id': 'unk', 'label': 'unk'}],
  sort=[dict(word=w, bin=b) for w, b in [('bank', 'ank'), ('sink', 'ink'), ('honk', 'onk'), ('junk', 'unk'), ('tank', 'ank'), ('pink', 'ink'),
                                         ('bonk', 'onk'), ('skunk', 'unk'), ('wink', 'ink'), ('trunk', 'unk')]],
  which=[], whichChoices=[], whichLabel='', check=[],
  heart=[{'w': x['w']} for x in NK['heart']], newWords=NK.get('newWords', []),
  pics={'sink': 'img/u4pics/sink.webp', 'ink': 'img/u4pics/ink.webp', 'skunk': 'img/nk_c_skunk.webp', 'trunk': 'img/nk_c_trunk.webp',
        'pen': 'img/nk_c_pen.webp', 'duck': 'img/nk_c_duck.webp', 'sock': 'img/nk_c_sock.webp'},
  story=[dict(text=p['text'], words=p['words'], img=p['img'], audio=p.get('audio') or 'audio/nk_s_%d.mp3' % p['n']) for p in NK['story']],
  days=['ank ink onk unk', 'Build and chain', 'Mix ng and nk'],
)
data = {'units': {'4': {'name': 'Glued Sounds', 'sounds': 'ang \u00b7 ing \u00b7 ong \u00b7 ung \u00b7 ank \u00b7 ink \u00b7 onk \u00b7 unk'}}, 'lessons': [u41, u42]}
for L in data['lessons']:
    for m in L['meet']:
        for f in m.get('sounds', []) + ([m['mouth']] if m.get('mouth') else []): assert os.path.exists(os.path.join(ROOT, f)), f
    for p in L['story']: assert os.path.exists(os.path.join(ROOT, p['img'])), p['img']; assert os.path.exists(os.path.join(ROOT, p['audio'])), p['audio']
    for w, src in L['pics'].items(): assert os.path.exists(os.path.join(ROOT, src)), src
out = ('/* Unit 4 Glued Sounds (4.1 ng, 4.2 nk) for the gem trail. Built by tools/build_u4_data.py from data.js and data_nk.js. */\n'
       'window.IR_DATA_U4 = ' + json.dumps(data, indent=1, ensure_ascii=False) + ';\n')
open(os.path.join(ROOT, 'data_u4.js'), 'w', encoding='utf8').write(out)
words = set()
for L in data['lessons']:
    for x in L['hear']: words |= set(x['choices'])
    words |= set(L['bellWords']) | {w for c in L['chains'] for w in c} | {b['word'] for b in L['build']} | {s['word'] for s in L['sort']} | set(L['pics'])
    for m in L['meet']:
        words |= set(m['chips'])
        if m.get('word'): words.add(m['word'])
miss = sorted(w for w in words if not os.path.exists(os.path.join(ROOT, 'audio/w_' + w + '.mp3')))
print('lessons', len(data['lessons']), 'missing word audio', miss)
json.dump(miss, open('/tmp/u4_missing_words.json', 'w'))
