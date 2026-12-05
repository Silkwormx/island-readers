# Original Unit 21 lesson content (Prefixes). Not copied from any program.
# 21.1 un- and dis- (not, the opposite): lock, unlock; agree, disagree.
# 21.2 re- and pre- (again, before): build, rebuild; heat, preheat.
# Each lesson also teaches the cover-it check: cover the prefix, and a real base word must be left
# (unhappy: happy; uncle: cle, so uncle has no prefix). Same shape as tools/u20_lessons.py.
import importlib.util, os
_spec = importlib.util.spec_from_file_location('u1012_lessons', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'u1012_lessons.py'))
_m = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_m)
S, hear, build, rhyme, which, sort, check, meet, day = _m.S, _m.hear, _m.build, _m.rhyme, _m.which, _m.sort, _m.check, _m.meet, _m.day

# Real prefixed words used in Unit 21. Only these get the prefix coloured, so un in uncle, fun, under,
# re in ready, there, red, and pre in pretty, present stay plain.
REAL = {
    'un': {'unlock', 'unlocked', 'unzip', 'unzipped', 'untie', 'untied', 'unwrap', 'unwrapped', 'unpack', 'unpacked', 'unhappy',
           'unfair', 'unkind', 'unsafe', 'undo', 'unplug', 'unplugged', 'unlucky', 'unable', 'unbutton', 'unclear', 'unwell'},
    'dis': {'disappear', 'disappeared', 'disagree', 'dislike', 'disliked', 'disobey', 'dishonest', 'disconnect', 'disloyal', 'distrust'},
    're': {'redo', 'rewrite', 'reread', 'refill', 'refilled', 'replay', 'repaint', 'repainted', 'rebuild', 'rebuilt', 'reheat',
           'retie', 'replant', 'reuse', 'rewind', 'retell', 'recheck', 'remake', 'reopen', 'rerun'},
    'pre': {'preheat', 'preview', 'prepay', 'preschool', 'precut', 'presoak', 'pretest', 'preset', 'prewash', 'premade'},
}
ALL_REAL = set().union(*REAL.values())

def prefix(word):
    w = ''.join(ch for ch in word.lower() if ch.isalpha())
    for p in ('pre', 'dis', 'un', 're'):
        if w in REAL[p]: return p
    return None

LESSONS = []
def add(lesson):
    words = set()
    for k in ('pics', 'feed', 'fishYes', 'fishNo', 'bellExtra', 'scramble'):
        words.update(lesson.get(k, []))
    for k in ('hear', 'check'):
        for it in lesson.get(k, []): words.update(it['choices'])
    for d in lesson['dayPlan']:
        for k in ('ido', 'wedo', 'youdo', 'spell', 'review'): words.update(d[k])
    for p in lesson['story'] + lesson['sentences']:
        for t in p['words']: words.add(''.join(ch for ch in t.lower() if ch.isalpha()))
    found = {w: prefix(w) for w in words if prefix(w) in lesson['prefixes']}
    lesson['ruleWords'] = sorted(found)
    lesson['focusWords'] = lesson['ruleWords']
    lesson['focus'] = sorted(set(found.values()), key=lambda e: (-len(e), e))
    LESSONS.append(lesson)

add({
    'key': 'u211', 'n': '21.1', 'unit': 21, 'name': 'un- and dis-', 'rule': 'prefix', 'prefixes': ('un', 'dis'),
    'storyTitle': 'The Snack That Disappeared',
    'blurb': 'The prefixes un- and dis- mean not, or the opposite: lock, unlock. Agree, disagree. Cover the prefix and a real word is left.',
    'focusKind': 'prefix', 'vowels': 'aeiou',
    'label': 'un- or dis-', 'keyword': 'unlock',
    'rec': ['un', 'dis'],
    'days': ['un- means not', 'dis- means not', 'Prefix or not?'],
    'meet': [
        meet('zip', 'u211_m1', 'unlock', ['lock', 'unlock', 'zip', 'unzip'],
             'un- means not, or the opposite.', 'Lock. Unlock. The prefix un- goes at the front of a word and flips it. Lock, unlock. Zip, unzip.'),
        meet('frill', 'u211_m2', 'disagree', ['agree', 'disagree', 'like', 'dislike'],
             'dis- flips a word too.', 'Agree, disagree. Like, dislike. The prefix dis- also means not, or the opposite. Read the prefix, then the base word.'),
        meet('zip', 'u211_m3', 'unhappy', ['unhappy', 'uncle', 'under'],
             'Cover it. Is a real word left?', 'Unhappy. Cover un, and happy is left. That is a real word, so un is a prefix. Uncle: cover un, and cle is left. Not a word. No prefix there.'),
    ],
    'chant': ['Lock, unlock,', 'like, dislike,', 'flip the word', 'with un and dis!'],
    'hear': [
        hear('unlock', 'lock', 'unpack'), hear('unzip', 'zip', 'untie'),
        hear('dislike', 'like', 'disagree'), hear('unhappy', 'happy', 'unfair'),
        hear('disappear', 'appear', 'dislike'), hear('unwrap', 'wrap', 'unpack'),
        hear('untie', 'tie', 'unzip'), hear('disagree', 'agree', 'disappear'),
    ],
    'build': [
        build('unlock', 'un', 'lock', 'dis', 'look'), build('dislike', 'dis', 'like', 'un', 'lick'),
        build('unzip', 'un', 'zip', 'dis', 'zap'), build('disagree', 'dis', 'agree', 'un', 'agreed'),
        build('unpack', 'un', 'pack', 'dis', 'peck'), build('unwrap', 'un', 'wrap', 'dis', 'trap'),
    ],
    'chains': [['lock', 'unlock', 'unlocked'], ['like', 'dislike', 'disliked']],
    'scramble': ['unlock', 'unzip', 'dislike', 'unpack', 'unfair', 'disagree'],
    'feed': ['unlock', 'unzip', 'untie', 'unwrap', 'unpack', 'unhappy', 'unplug', 'disappear', 'disagree', 'dislike'],
    'sentences': [
        S('Zip unzipped his satchel.'), S('The snack had disappeared!'),
        S('That is unfair, said Zip.'), S('A crab unwrapped the snack.'),
        S('Zip and Frill did not disagree.'), S('Now Zip can unlock his snack box.'),
    ],
    'fishLabel': 'has un- or dis-',
    'fishYes': ['unlock', 'unzip', 'unhappy', 'disappear', 'disagree', 'dislike'],
    'fishNo': ['uncle', 'under', 'until', 'dish', 'disk', 'fun'],
    'bins': [{'id': 'un', 'label': 'un-'}, {'id': 'dis', 'label': 'dis-'}],
    'whichChoices': ['un', 'dis', 're'],
    'whichLabel': 'Tap the prefix.',
    'which': [
        which('unlock', 'un'), which('unzip', 'un'), which('unfair', 'un'), which('unhappy', 'un'),
        which('dislike', 'dis'), which('disagree', 'dis'), which('disappear', 'dis'), which('disobey', 'dis'),
    ],
    'rhyme': [
        rhyme('unlock', 'clock', 'unpack', 'unzip'), rhyme('unzip', 'ship', 'untie', 'unlock'),
        rhyme('untie', 'pie', 'unwrap', 'dislike'), rhyme('unpack', 'snack', 'unplug', 'untie'),
        rhyme('dislike', 'bike', 'disagree', 'unzip'), rhyme('disagree', 'tree', 'dislike', 'unwrap'),
    ],
    'sort': [
        sort('unlock', 'un'), sort('unzip', 'un'), sort('unfair', 'un'), sort('unwrap', 'un'),
        sort('dislike', 'dis'), sort('disagree', 'dis'), sort('disappear', 'dis'), sort('disobey', 'dis'),
    ],
    'check': [
        check('unlock', 'lock', 'unpack'), check('unzip', 'zip', 'untie'), check('unhappy', 'happy', 'unfair'),
        check('dislike', 'like', 'disagree'), check('disappear', 'appear', 'dislike'), check('unwrap', 'wrap', 'unpack'),
        check('untie', 'tie', 'unzip'), check('unfair', 'fair', 'unkind'), check('disagree', 'agree', 'disobey'),
        check('unplug', 'plug', 'unpack'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['unlock', 'unzip', 'untie', 'unwrap', 'unpack', 'unhappy', 'unplug', 'disappear', 'disagree', 'dislike'],
    'bellExtra': ['unlock', 'unzip', 'untie', 'unwrap', 'unpack', 'unhappy', 'unplug', 'disappear', 'disagree', 'dislike'],
    'story': [
        S('Zip unzipped his satchel to get his snack.'),
        S('But the snack had disappeared!'),
        S('"That is unfair!" said Zip. He was very unhappy.'),
        S('Frill spotted a crab that looked a little too happy.'),
        S('The crab had unwrapped the snack and eaten every crumb.'),
        S('Now Zip keeps his snacks in a box that only he can unlock.'),
    ],
    'dayPlan': [
        day('Day 1', 'un- means not', 'The prefix un- goes at the front of a word and means not, or the opposite: lock, unlock. Happy, unhappy.',
            ['unlock', 'unzip', 'unhappy', 'unfair'], ['untie', 'unpack', 'unkind'],
            ['unlock', 'unzip', 'unhappy', 'unfair', 'untie', 'unpack'], ['unlock', 'unzip', 'unfair', 'unpack'],
            ['lock', 'unlock', 'zip', 'unzip', 'fair', 'unfair'],
            [['un-', ['unlock', 'unzip', 'unhappy', 'unfair']], ['base word', ['lock', 'zip', 'happy', 'fair']]]),
        day('Day 2', 'dis- means not', 'The prefix dis- means not, or the opposite, too: like, dislike. Agree, disagree.',
            ['dislike', 'disagree', 'disappear', 'disobey'], ['unlock', 'dislike', 'unwrap'],
            ['dislike', 'disagree', 'disappear', 'disobey', 'unwrap', 'unplug'], ['dislike', 'disagree', 'unwrap', 'unplug'],
            ['like', 'dislike', 'agree', 'disagree', 'pack', 'unpack'],
            [['un-', ['unwrap', 'unplug', 'unpack']], ['dis-', ['dislike', 'disagree', 'disappear', 'disobey']]]),
        day('Day 3', 'Prefix or not?', 'Cover the prefix. If a real word is left, it is a prefix: unhappy, happy. If not, it is just part of the word: uncle, under, dish.',
            ['unhappy', 'uncle', 'dislike', 'dish'], ['unfair', 'under', 'disagree'],
            ['unhappy', 'uncle', 'dislike', 'dish', 'unfair', 'under'], ['unhappy', 'dislike', 'unfair', 'disagree'],
            ['unhappy', 'uncle', 'dislike', 'dish', 'unlock', 'under'],
            [['prefix', ['unhappy', 'dislike', 'unfair', 'unlock']], ['no prefix', ['uncle', 'under', 'dish', 'until']]]),
    ],
})

add({
    'key': 'u212', 'n': '21.2', 'unit': 21, 'name': 're- and pre-', 'rule': 'prefix', 'prefixes': ('re', 'pre'),
    'storyTitle': 'The Sandcastle Redo',
    'blurb': 'The prefix re- means again: build, rebuild. The prefix pre- means before: heat, preheat. Cover the prefix and a real word is left.',
    'focusKind': 'prefix', 'vowels': 'aeiou',
    'label': 're- or pre-', 'keyword': 'rebuild',
    'rec': ['re', 'pre'],
    'days': ['re- means again', 'pre- means before', 'Prefix or not?'],
    'meet': [
        meet('frill', 'u212_m1', 'rebuild', ['build', 'rebuild', 'paint', 'repaint'],
             're- means again.', 'Build, rebuild. Paint, repaint. The prefix re- means again. Rebuild means build it again.'),
        meet('zip', 'u212_m2', 'preheat', ['heat', 'preheat', 'view', 'preview'],
             'pre- means before.', 'Heat, preheat. We preheat the oven before we bake. The prefix pre- means before. View, preview.'),
        meet('frill', 'u212_m3', 'refill', ['refill', 'ready', 'pretty'],
             'Cover it. Is a real word left?', 'Refill. Cover re, and fill is left, a real word. Ready: cover re, and ady is left. Not a word, so ready has no prefix. Pretty is the same.'),
    ],
    'chant': ['Do it, redo it,', 'heat it, preheat it,', 're is again,', 'pre comes first!'],
    'hear': [
        hear('rebuild', 'build', 'repaint'), hear('refill', 'fill', 'reheat'),
        hear('preheat', 'heat', 'preview'), hear('rewrite', 'write', 'retie'),
        hear('preview', 'view', 'preheat'), hear('repaint', 'paint', 'replant'),
        hear('retie', 'tie', 'rewrite'), hear('preschool', 'school', 'preheat'),
    ],
    'build': [
        build('rebuild', 're', 'build', 'pre', 'built'), build('preheat', 'pre', 'heat', 're', 'hat'),
        build('refill', 're', 'fill', 'pre', 'fell'), build('preview', 'pre', 'view', 're', 'few'),
        build('repaint', 're', 'paint', 'pre', 'pant'), build('rewrite', 're', 'write', 'pre', 'white'),
    ],
    'chains': [['build', 'rebuild', 'rebuilt'], ['heat', 'reheat', 'preheat']],
    'scramble': ['rebuild', 'refill', 'preheat', 'repaint', 'preview', 'retie'],
    'feed': ['refill', 'repaint', 'rebuild', 'rewrite', 'retie', 'reheat', 'replant', 'preheat', 'preschool', 'preview'],
    'sentences': [
        S('A wave knocked the sandcastle flat.'), S('We will rebuild it, said Frill.'),
        S('They refilled the buckets.'), S('Zip repainted the flags.'),
        S('Let us preview where the waves go.'), S('They rebuilt it up high.'),
    ],
    'fishLabel': 'has re- or pre-',
    'fishYes': ['refill', 'repaint', 'rebuild', 'rewrite', 'preheat', 'preview'],
    'fishNo': ['ready', 'red', 'real', 'pretty', 'press', 'there'],
    'bins': [{'id': 're', 'label': 're-'}, {'id': 'pre', 'label': 'pre-'}],
    'whichChoices': ['re', 'pre', 'un'],
    'whichLabel': 'Tap the prefix.',
    'which': [
        which('rebuild', 're'), which('refill', 're'), which('repaint', 're'), which('rewrite', 're'),
        which('preheat', 'pre'), which('preview', 'pre'), which('preschool', 'pre'), which('prepay', 'pre'),
    ],
    'rhyme': [
        rhyme('refill', 'hill', 'rebuild', 'retie'), rhyme('reheat', 'feet', 'refill', 'rewrite'),
        rhyme('retie', 'pie', 'repaint', 'preview'), rhyme('rewrite', 'kite', 'reheat', 'refill'),
        rhyme('preview', 'zoo', 'preheat', 'rebuild'), rhyme('preheat', 'seat', 'preview', 'retie'),
    ],
    'sort': [
        sort('rebuild', 're'), sort('refill', 're'), sort('repaint', 're'), sort('rewrite', 're'),
        sort('preheat', 'pre'), sort('preview', 'pre'), sort('preschool', 'pre'), sort('prepay', 'pre'),
    ],
    'check': [
        check('rebuild', 'build', 'repaint'), check('refill', 'fill', 'reheat'), check('preheat', 'heat', 'preview'),
        check('rewrite', 'write', 'retie'), check('preview', 'view', 'preheat'), check('repaint', 'paint', 'replant'),
        check('retie', 'tie', 'rewrite'), check('preschool', 'school', 'prepay'), check('reheat', 'heat', 'refill'),
        check('replant', 'plant', 'repaint'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['refill', 'repaint', 'rebuild', 'rewrite', 'retie', 'reheat', 'replant', 'preheat', 'preschool', 'preview'],
    'bellExtra': ['refill', 'repaint', 'rebuild', 'rewrite', 'retie', 'reheat', 'replant', 'preheat', 'preschool', 'preview'],
    'story': [
        S('Zip and Frill built a sandcastle by the sea.'),
        S('Then a big wave came and knocked it flat.'),
        S('"We will rebuild it," said Frill, "and make it even better."'),
        S('They refilled the buckets, and Zip repainted the flags.'),
        S('"Let us preview where the waves go first," said Zip.'),
        S('They rebuilt the castle way up high, and the waves could only wave.'),
    ],
    'dayPlan': [
        day('Day 1', 're- means again', 'The prefix re- means again: build, rebuild. Fill, refill.',
            ['rebuild', 'refill', 'repaint', 'rewrite'], ['retie', 'reheat', 'replant'],
            ['rebuild', 'refill', 'repaint', 'rewrite', 'retie', 'reheat'], ['rebuild', 'refill', 'repaint', 'retie'],
            ['build', 'rebuild', 'fill', 'refill', 'paint', 'repaint'],
            [['re-', ['rebuild', 'refill', 'repaint', 'rewrite']], ['base word', ['build', 'fill', 'paint', 'write']]]),
        day('Day 2', 'pre- means before', 'The prefix pre- means before: heat, preheat. View, preview. School, preschool.',
            ['preheat', 'preview', 'preschool', 'prepay'], ['reheat', 'preheat', 'rewrite'],
            ['preheat', 'preview', 'preschool', 'prepay', 'reheat', 'rewrite'], ['preheat', 'preview', 'reheat', 'rewrite'],
            ['heat', 'preheat', 'reheat', 'view', 'preview', 'review'],
            [['re-', ['reheat', 'rewrite', 'refill']], ['pre-', ['preheat', 'preview', 'preschool', 'prepay']]]),
        day('Day 3', 'Prefix or not?', 'Cover the prefix. If a real word is left, it is a prefix: refill, fill. If not, it is just part of the word: ready, red, pretty.',
            ['refill', 'ready', 'preheat', 'pretty'], ['rebuild', 'real', 'preview'],
            ['refill', 'ready', 'preheat', 'pretty', 'rebuild', 'real'], ['refill', 'preheat', 'rebuild', 'preview'],
            ['refill', 'ready', 'preheat', 'pretty', 'repaint', 'red'],
            [['prefix', ['refill', 'preheat', 'rebuild', 'preview']], ['no prefix', ['ready', 'red', 'pretty', 'real']]]),
    ],
})
