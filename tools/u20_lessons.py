# Original Unit 20 lesson content (Suffix Spelling Rules). Not copied from any program.
# Unit 19 added -er, -est, -ly, -ful with no change to the base word. Unit 20 teaches when the base changes:
# 20.1 double the last letter (hop, hopping; big, bigger); 20.2 drop the e (hope, hoping; cute, cutest);
# 20.3 change y to i (happy, happiest; cry, cried). Same shape as tools/u19_lessons.py.
import importlib.util, os
_spec = importlib.util.spec_from_file_location('u1012_lessons', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'u1012_lessons.py'))
_m = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_m)
S, hear, build, rhyme, which, sort, check, meet, day = _m.S, _m.hear, _m.build, _m.rhyme, _m.which, _m.sort, _m.check, _m.meet, _m.day

SUFFIXES = ('ing', 'est', 'ies', 'ied', 'ier', 'ily', 'ed', 'er', 'es', 'ly')

# Base words that end in a silent e (20.2), and words whose double letter was already in the base (tall, taller).
DROP_E = {'bake', 'smile', 'ride', 'hope', 'cute', 'skate', 'wave', 'dive', 'hike', 'slide', 'wide', 'make', 'hide', 'bike',
          'drive', 'save', 'date', 'nice', 'joke', 'close', 'shine', 'line'}
HAD_DOUBLE = {'tall', 'small', 'fill', 'spill', 'kiss', 'miss', 'buzz', 'fall', 'yell', 'sell', 'tell'}

def ending(word, rule):
    """The letters that show the rule: the doubled letter plus the suffix (hopping: pping),
    the suffix alone after a dropped e (hoping: ing), or i plus the suffix (happiest: iest)."""
    w = word.lower()
    if rule == 'yi':
        for s in ('iest', 'ies', 'ied', 'ier', 'ily'):
            if w.endswith(s): return s
        return None
    for s in ('ing', 'est', 'ed', 'er'):
        if w.endswith(s) and len(w) > len(s) + 1:
            b = w[:-len(s)]
            if rule == 'double':
                return w[-len(s) - 2:] if len(b) >= 2 and b[-1] == b[-2] and b not in HAD_DOUBLE else None
            return s if b + 'e' in DROP_E else None
    return None

LESSONS = []
def add(lesson):
    words = set()
    for k in ('pics', 'feed', 'fishYes', 'bellExtra', 'scramble'):
        words.update(lesson.get(k, []))
    for k in ('hear', 'check'):
        for it in lesson.get(k, []): words.update(it['choices'])
    for d in lesson['dayPlan']:
        for k in ('ido', 'wedo', 'youdo', 'spell', 'review'): words.update(d[k])
    for p in lesson['story'] + lesson['sentences']:
        for t in p['words']: words.add(''.join(ch for ch in t.lower() if ch.isalpha()))
    ends = {}
    for w in words:
        e = ending(w, lesson['rule'])
        if e: ends[w] = e
    lesson['ruleWords'] = sorted(ends)
    lesson['focus'] = sorted(set(ends.values()), key=lambda e: (-len(e), e))
    LESSONS.append(lesson)

add({
    'key': 'u201', 'n': '20.1', 'unit': 20, 'name': 'Double the last letter', 'rule': 'double',
    'storyTitle': 'The Hopping Contest',
    'blurb': 'When a short word ends in one vowel and one consonant, double the last letter before -ing, -ed, -er, or -est: hop, hopping. Big, bigger.',
    'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': 'double the last letter', 'keyword': 'hopping',
    'rec': ['ing', 'ed'],
    'days': ['Double before -ing and -ed', 'Double before -er and -est', 'Double or just add'],
    'meet': [
        meet('zip', 'u201_m1', 'hopping', ['hop', 'hopping', 'hopped'],
             'Hop, hopping. One vowel, one last letter: double it.', 'Hop. Hopping. Hop has one vowel and ends with one consonant, so we double the p before we add -ing. Hop, hopping.'),
        meet('frill', 'u201_m2', 'bigger', ['big', 'bigger', 'biggest'],
             'Big, bigger, biggest. Double the g.', 'Big, bigger, biggest. The same rule works for -er and -est. Double the g, then add the ending.'),
        meet('zip', 'u201_m3', 'jumping', ['jump', 'jumping', 'hop', 'hopping'],
             'Two letters at the end? Just add.', 'Jump already ends with two consonants, m and p. So we just add -ing. Jump, jumping. Hop, hopping.'),
    ],
    'chant': ['Hop, hopping,', 'skip, skipping,', 'one short vowel,', 'double it and go!'],
    'hear': [
        hear('hopping', 'hoping', 'hopped'), hear('running', 'runner', 'run'),
        hear('bigger', 'biggest', 'big'), hear('clapped', 'clapping', 'clap'),
        hear('swimming', 'swimmer', 'swim'), hear('hottest', 'hotter', 'hot'),
        hear('sitting', 'sit', 'sitter'), hear('stopped', 'stopping', 'stop'),
    ],
    'build': [
        build('hopping', 'hopp', 'ing', 'hop', 'ed'), build('bigger', 'bigg', 'er', 'big', 'est'),
        build('running', 'runn', 'ing', 'run', 'er'), build('clapped', 'clapp', 'ed', 'clap', 'ing'),
        build('hottest', 'hott', 'est', 'hot', 'er'), build('swimming', 'swimm', 'ing', 'swim', 'er'),
    ],
    'chains': [['hop', 'hopping', 'hopped'], ['big', 'bigger', 'biggest']],
    'scramble': ['hopping', 'running', 'bigger', 'clapped', 'hottest', 'sitting'],
    'feed': ['hopping', 'running', 'swimming', 'digging', 'clapping', 'napping', 'bigger', 'biggest', 'hottest', 'skipping'],
    'sentences': [
        S('Zip and Frill had a hopping contest.'), S('Zip hopped from stone to stone.'),
        S('Frill was clapping and grinning.'), S('Hop to the biggest stone.'),
        S('Zip slipped and got wetter.'), S('Now Zip is sitting in the sun.'),
    ],
    'fishLabel': 'doubled the last letter',
    'fishYes': ['hopping', 'running', 'swimming', 'digging', 'clapping', 'napping', 'bigger', 'biggest', 'hottest', 'skipping'],
    'fishNo': ['jumping', 'helping', 'fastest', 'landed', 'camping', 'colder'],
    'bins': [{'id': 'dbl', 'label': 'double it'}, {'id': 'add', 'label': 'just add'}],
    'whichChoices': ['ing', 'ed', 'er'],
    'whichLabel': 'Tap the ending.',
    'which': [
        which('hopping', 'ing'), which('running', 'ing'), which('sitting', 'ing'), which('clapped', 'ed'),
        which('stopped', 'ed'), which('skipped', 'ed'), which('bigger', 'er'), which('swimmer', 'er'),
    ],
    'rhyme': [
        rhyme('hopping', 'shopping', 'hopped', 'running'), rhyme('bigger', 'digger', 'biggest', 'hotter'),
        rhyme('clapping', 'napping', 'clapped', 'sitting'), rhyme('running', 'sunning', 'runner', 'hopping'),
        rhyme('swimming', 'trimming', 'swimmer', 'skipping'), rhyme('hotter', 'otter', 'hottest', 'bigger'),
    ],
    'sort': [
        sort('hopping', 'dbl'), sort('running', 'dbl'), sort('bigger', 'dbl'), sort('clapped', 'dbl'),
        sort('jumping', 'add'), sort('helping', 'add'), sort('fastest', 'add'), sort('landed', 'add'),
    ],
    'check': [
        check('hopping', 'hoping', 'hopped'), check('running', 'runner', 'run'), check('bigger', 'biggest', 'big'),
        check('clapped', 'clapping', 'clap'), check('swimming', 'swimmer', 'swim'), check('hottest', 'hotter', 'hot'),
        check('sitting', 'sitter', 'sit'), check('stopped', 'stopping', 'stop'), check('napping', 'napped', 'nap'),
        check('digging', 'digger', 'dig'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['hopping', 'running', 'swimming', 'digging', 'clapping', 'napping', 'bigger', 'biggest', 'hottest', 'skipping'],
    'bellExtra': ['hopping', 'running', 'swimming', 'digging', 'clapping', 'napping', 'bigger', 'biggest', 'hottest', 'skipping'],
    'story': [
        S('Zip and Frill had a hopping contest on the stones.'),
        S('Zip hopped, skipped, and flipped.'),
        S('Frill was clapping and grinning.'),
        S('"Hop to the biggest stone!" said Frill.'),
        S('Zip jumped, but he slipped and got wetter and wetter.'),
        S('Now he is sitting in the sun, and he is the hottest gecko on the beach.'),
    ],
    'dayPlan': [
        day('Day 1', 'Double before -ing and -ed', 'One short vowel and one last consonant? Double that letter before -ing or -ed: hop, hopping, hopped.',
            ['hopping', 'running', 'sitting', 'clapped'], ['swimming', 'stopped', 'napping'],
            ['hopping', 'running', 'sitting', 'clapped', 'stopped', 'digging'], ['hopping', 'running', 'sitting', 'stopped'],
            ['hop', 'hopping', 'run', 'running', 'clap', 'clapped'],
            [['-ing', ['hopping', 'running', 'sitting', 'swimming']], ['-ed', ['clapped', 'stopped', 'hopped']]]),
        day('Day 2', 'Double before -er and -est', 'The same rule works for -er and -est: big, bigger, biggest. Hot, hotter, hottest.',
            ['bigger', 'biggest', 'hotter', 'hottest'], ['wetter', 'sadder', 'flattest'],
            ['bigger', 'biggest', 'hotter', 'hottest', 'wetter', 'saddest'], ['bigger', 'biggest', 'hotter', 'hottest'],
            ['taller', 'tallest', 'big', 'bigger', 'hot', 'hotter'],
            [['-er', ['bigger', 'hotter', 'wetter', 'sadder']], ['-est', ['biggest', 'hottest', 'saddest']]]),
        day('Day 3', 'Double or just add', 'Look at the end of the base word. One vowel and one consonant: double. Two consonants: just add. Hop, hopping. Jump, jumping.',
            ['hopping', 'jumping', 'bigger', 'faster'], ['running', 'helping', 'hottest', 'coldest'],
            ['hopping', 'jumping', 'bigger', 'faster', 'running', 'helping'], ['hopping', 'jumping', 'bigger', 'faster'],
            ['hop', 'hopping', 'jump', 'jumping', 'big', 'bigger'],
            [['double', ['hopping', 'bigger', 'running', 'hottest']], ['just add', ['jumping', 'faster', 'helping', 'coldest']]]),
    ],
})

add({
    'key': 'u202', 'n': '20.2', 'unit': 20, 'name': 'Drop the e', 'rule': 'drop',
    'storyTitle': 'The Cutest Cake',
    'blurb': 'When a word ends in a silent e, drop the e before an ending that starts with a vowel: hope, hoping. Cute, cutest.',
    'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': 'drop the e', 'keyword': 'baking',
    'rec': ['ing', 'ed'],
    'days': ['Drop the e before -ing', 'Drop the e before -ed, -er, -est', 'Drop the e or keep it'],
    'meet': [
        meet('zip', 'u202_m1', 'baking', ['bake', 'baking', 'baked'],
             'Bake, baking. Drop the e, then add -ing.', 'Bake. Baking. Bake ends with a silent e. The ending -ing starts with a vowel, so the e steps aside. Bake, baking.'),
        meet('frill', 'u202_m2', 'cutest', ['cute', 'cuter', 'cutest'],
             'Cute, cuter, cutest. The e drops again.', 'Cute, cuter, cutest. Drop the e before -er and -est too. The vowel still says its name.'),
        meet('zip', 'u202_m3', 'hoping', ['hope', 'hoping', 'hop', 'hopping'],
             'Hoping or hopping? The letters tell you.', 'Hope, hoping. Hop, hopping. One p keeps the long o. Two p\'s keep the short o. Read the letters carefully.'),
    ],
    'chant': ['Bake, baking,', 'smile, smiling,', 'say goodbye to e,', 'and keep on riding!'],
    'hear': [
        hear('baking', 'bake', 'baker'), hear('smiling', 'smile', 'smiled'),
        hear('riding', 'ride', 'rider'), hear('hoping', 'hopping', 'hoped'),
        hear('cutest', 'cuter', 'cute'), hear('skating', 'skate', 'skater'),
        hear('waving', 'wave', 'waved'), hear('diving', 'dive', 'diver'),
    ],
    'build': [
        build('baking', 'bak', 'ing', 'bake', 'ed'), build('smiling', 'smil', 'ing', 'smile', 'er'),
        build('cutest', 'cut', 'est', 'cute', 'ing'), build('riding', 'rid', 'ing', 'ride', 'er'),
        build('waved', 'wav', 'ed', 'wave', 'ing'), build('skater', 'skat', 'er', 'skate', 'est'),
    ],
    'chains': [['bake', 'baking', 'baked'], ['cute', 'cuter', 'cutest']],
    'scramble': ['baking', 'smiling', 'riding', 'cutest', 'skating', 'waving'],
    'feed': ['baking', 'baker', 'smiling', 'riding', 'skating', 'cutest', 'sliding', 'hiking', 'diving', 'waving'],
    'sentences': [
        S('Frill was baking a cake.'), S('She was hoping it was the cutest cake.'),
        S('Zip came riding by.'), S('He was smiling and waving.'),
        S('Zip was skating too fast.'), S('The cake went sliding.'),
    ],
    'fishLabel': 'dropped the e',
    'fishYes': ['baking', 'baker', 'smiling', 'riding', 'skating', 'cutest', 'sliding', 'hiking', 'diving', 'waving'],
    'fishNo': ['hopping', 'jumping', 'tallest', 'helping', 'sitting', 'playing'],
    'bins': [{'id': 'drop', 'label': 'drop the e'}, {'id': 'add', 'label': 'just add'}],
    'whichChoices': ['ing', 'ed', 'est'],
    'whichLabel': 'Tap the ending.',
    'which': [
        which('baking', 'ing'), which('riding', 'ing'), which('smiling', 'ing'), which('hiking', 'ing'),
        which('waved', 'ed'), which('smiled', 'ed'), which('cutest', 'est'), which('widest', 'est'),
    ],
    'rhyme': [
        rhyme('baking', 'making', 'baked', 'riding'), rhyme('riding', 'hiding', 'rider', 'smiling'),
        rhyme('hiking', 'biking', 'hiked', 'diving'), rhyme('diving', 'driving', 'diver', 'waving'),
        rhyme('waving', 'saving', 'waved', 'baking'), rhyme('skating', 'dating', 'skater', 'hiking'),
    ],
    'sort': [
        sort('baking', 'drop'), sort('smiling', 'drop'), sort('cutest', 'drop'), sort('hiking', 'drop'),
        sort('jumping', 'add'), sort('singing', 'add'), sort('tallest', 'add'), sort('playing', 'add'),
    ],
    'check': [
        check('baking', 'bake', 'baker'), check('smiling', 'smile', 'smiled'), check('riding', 'ride', 'rider'),
        check('hoping', 'hopping', 'hope'), check('cutest', 'cuter', 'cute'), check('skating', 'skate', 'skater'),
        check('waving', 'wave', 'waved'), check('diving', 'dive', 'diver'), check('hiking', 'hike', 'hiker'),
        check('sliding', 'slide', 'slid'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['baking', 'baker', 'smiling', 'riding', 'skating', 'cutest', 'sliding', 'hiking', 'diving', 'waving'],
    'bellExtra': ['baking', 'baker', 'smiling', 'riding', 'skating', 'cutest', 'sliding', 'hiking', 'diving', 'waving'],
    'story': [
        S('Frill was baking a cake for Zip.'),
        S('She was hoping it would be the cutest cake on the island.'),
        S('Zip came riding by on his skates, smiling and waving.'),
        S('"Is that cake for me?" he asked.'),
        S('He was skating too fast, and the cake went sliding!'),
        S('Now Zip has the cutest hat, and it is made of cake.'),
    ],
    'dayPlan': [
        day('Day 1', 'Drop the e before -ing', 'A silent e steps aside when the ending starts with a vowel: bake, baking. Ride, riding.',
            ['baking', 'riding', 'smiling', 'hiking'], ['skating', 'waving', 'diving'],
            ['baking', 'riding', 'smiling', 'hiking', 'skating', 'waving'], ['baking', 'riding', 'smiling', 'hiking'],
            ['bake', 'baking', 'ride', 'riding', 'hope', 'hoping'],
            [['-ing', ['baking', 'riding', 'smiling', 'hiking', 'waving']]]),
        day('Day 2', 'Drop the e before -ed, -er, -est', 'Drop the e before -ed, -er, and -est too: wave, waved. Cute, cuter, cutest.',
            ['waved', 'smiled', 'cuter', 'cutest'], ['baker', 'rider', 'widest'],
            ['waved', 'smiled', 'cuter', 'cutest', 'baker', 'widest'], ['waved', 'smiled', 'cuter', 'cutest'],
            ['cute', 'cutest', 'wide', 'wider', 'bake', 'baker'],
            [['-ed', ['waved', 'smiled', 'hiked']], ['-er', ['cuter', 'baker', 'rider']], ['-est', ['cutest', 'widest']]]),
        day('Day 3', 'Drop the e or keep it', 'Hope, hoping. Hop, hopping. One consonant after the vowel can mean a dropped e. Two can mean a doubled letter.',
            ['hoping', 'hopping', 'riding', 'ridding'], ['baking', 'jumping', 'cutest', 'tallest'],
            ['hoping', 'hopping', 'baking', 'jumping', 'cutest', 'tallest'], ['hoping', 'hopping', 'baking', 'cutest'],
            ['hope', 'hoping', 'hop', 'hopping', 'bake', 'baking'],
            [['drop the e', ['hoping', 'baking', 'cutest', 'riding']], ['double', ['hopping', 'ridding', 'bigger']]]),
    ],
})

add({
    'key': 'u203', 'n': '20.3', 'unit': 20, 'name': 'Change y to i', 'rule': 'yi',
    'storyTitle': 'The Funniest Puppies',
    'blurb': 'When a word ends in a consonant and y, change the y to i before -es, -ed, -er, -est, or -ly: happy, happiest. Cry, cried. Keep the y before -ing: crying.',
    'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': 'change y to i', 'keyword': 'happiest',
    'rec': ['iest', 'ied'],
    'days': ['y to i before -er and -est', 'y to i before -es, -ed, -ly', 'y to i, or keep the y'],
    'meet': [
        meet('frill', 'u203_m1', 'happiest', ['happy', 'happier', 'happiest'],
             'Happy, happier, happiest. The y turns into i.', 'Happy, happier, happiest. Happy ends with a consonant and y. Change the y to i, then add the ending.'),
        meet('zip', 'u203_m2', 'cried', ['cry', 'cried', 'cries'],
             'Cry, cried, cries. Change y to i.', 'Cry, cried, cries. The same switch works for -ed and -es. Change the y to i, then add the ending.'),
        meet('frill', 'u203_m3', 'crying', ['cry', 'crying', 'play', 'played'],
             'Keep the y before -ing.', 'Two times we keep the y. Before -ing: cry, crying. And after a vowel: play, played. Otherwise, y turns to i.'),
    ],
    'chant': ['Happy, happier,', 'happiest of all!', 'Change the y to i,', 'and stand up tall!'],
    'hear': [
        hear('happiest', 'happier', 'happy'), hear('cried', 'cries', 'cry'),
        hear('funniest', 'funnier', 'funny'), hear('babies', 'baby', 'babied'),
        hear('puppies', 'puppy', 'poppies'), hear('tiniest', 'tinier', 'tiny'),
        hear('berries', 'berry', 'buried'), hear('flies', 'fly', 'flew'),
    ],
    'build': [
        build('happiest', 'happi', 'est', 'happy', 'ing'), build('cried', 'cri', 'ed', 'cry', 'ing'),
        build('puppies', 'puppi', 'es', 'puppy', 'ing'), build('funnier', 'funni', 'er', 'funny', 'ing'),
        build('tiniest', 'tini', 'est', 'tiny', 'ing'), build('happily', 'happi', 'ly', 'happy', 'ing'),
    ],
    'chains': [['happy', 'happier', 'happiest'], ['cry', 'cried', 'cries']],
    'scramble': ['happiest', 'cried', 'puppies', 'funnier', 'tiniest', 'babies'],
    'feed': ['happiest', 'babies', 'puppies', 'cried', 'funniest', 'tiniest', 'muddier', 'flies', 'berries', 'carried'],
    'sentences': [
        S('Two puppies ran to the dock.'), S('They were the muddiest puppies on the island.'),
        S('Zip tried to wash them.'), S('They are the happiest puppies.'),
        S('Zip got muddier than the puppies.'), S('Frill cried, "Help!"'),
    ],
    'fishLabel': 'changed y to i',
    'fishYes': ['happiest', 'babies', 'puppies', 'cried', 'funniest', 'tiniest', 'muddier', 'flies', 'berries', 'carried'],
    'fishNo': ['crying', 'playing', 'played', 'happy', 'funny', 'trying'],
    'bins': [{'id': 'yi', 'label': 'y to i'}, {'id': 'keep', 'label': 'keep the y'}],
    'whichChoices': ['est', 'ed', 'es'],
    'whichLabel': 'Tap the ending.',
    'which': [
        which('happiest', 'est'), which('funniest', 'est'), which('tiniest', 'est'), which('cried', 'ed'),
        which('tried', 'ed'), which('carried', 'ed'), which('puppies', 'es'), which('babies', 'es'),
    ],
    'rhyme': [
        rhyme('cried', 'fried', 'cries', 'tried'), rhyme('flies', 'tries', 'fly', 'cried'),
        rhyme('berries', 'cherries', 'berry', 'babies'), rhyme('funniest', 'sunniest', 'funnier', 'tiniest'),
        rhyme('tiniest', 'shiniest', 'tinier', 'happiest'), rhyme('happier', 'snappier', 'happiest', 'funnier'),
    ],
    'sort': [
        sort('happiest', 'yi'), sort('cried', 'yi'), sort('puppies', 'yi'), sort('funnier', 'yi'),
        sort('crying', 'keep'), sort('playing', 'keep'), sort('played', 'keep'), sort('trying', 'keep'),
    ],
    'check': [
        check('happiest', 'happier', 'happy'), check('cried', 'cries', 'cry'), check('funniest', 'funnier', 'funny'),
        check('babies', 'baby', 'babied'), check('puppies', 'puppy', 'poppies'), check('tiniest', 'tinier', 'tiny'),
        check('berries', 'berry', 'buried'), check('flies', 'fly', 'flew'), check('muddier', 'muddy', 'muddiest'),
        check('carried', 'carry', 'carries'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['happiest', 'babies', 'puppies', 'cried', 'funniest', 'tiniest', 'muddier', 'flies', 'berries', 'carried'],
    'bellExtra': ['happiest', 'babies', 'puppies', 'cried', 'funniest', 'tiniest', 'muddier', 'flies', 'berries', 'carried'],
    'story': [
        S('Two puppies ran to the dock, wagging their tails.'),
        S('They were the muddiest puppies on the island.'),
        S('Zip tried to wash them, but they ran off.'),
        S('"They are the happiest puppies I know," said Frill.'),
        S('Then the puppies shook, and Zip got muddier than they were!'),
        S('Frill giggled, Zip cried, "Help!" and the puppies looked happier than ever.'),
    ],
    'dayPlan': [
        day('Day 1', 'y to i before -er and -est', 'A consonant and y at the end? Change the y to i, then add -er or -est: happy, happier, happiest.',
            ['happier', 'happiest', 'funnier', 'funniest'], ['tinier', 'tiniest', 'muddier'],
            ['happier', 'happiest', 'funnier', 'funniest', 'tiniest', 'muddier'], ['happier', 'happiest', 'funnier', 'tiniest'],
            ['happy', 'happier', 'funny', 'funnier', 'tiny', 'tiniest'],
            [['-er', ['happier', 'funnier', 'tinier', 'muddier']], ['-est', ['happiest', 'funniest', 'tiniest']]]),
        day('Day 2', 'y to i before -es, -ed, -ly', 'The y turns to i before -es, -ed, and -ly too: puppy, puppies. Cry, cried. Happy, happily.',
            ['puppies', 'babies', 'cried', 'tried'], ['berries', 'carried', 'happily'],
            ['puppies', 'babies', 'cried', 'tried', 'berries', 'carried'], ['puppies', 'babies', 'cried', 'tried'],
            ['puppy', 'puppies', 'cry', 'cried', 'happy', 'happily'],
            [['-es', ['puppies', 'babies', 'berries', 'flies']], ['-ed', ['cried', 'tried', 'carried']], ['-ly', ['happily']]]),
        day('Day 3', 'y to i, or keep the y', 'Keep the y before -ing (crying) and after a vowel (played). Otherwise, change y to i.',
            ['cried', 'crying', 'played', 'happiest'], ['tried', 'trying', 'playing', 'puppies'],
            ['cried', 'crying', 'played', 'happiest', 'tried', 'trying'], ['cried', 'crying', 'tried', 'trying'],
            ['cry', 'cried', 'crying', 'play', 'played', 'playing'],
            [['y to i', ['cried', 'tried', 'happiest', 'puppies']], ['keep the y', ['crying', 'trying', 'played', 'playing']]]),
    ],
})
