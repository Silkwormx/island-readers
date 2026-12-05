# Original Unit 22 lesson content (Big Endings). Not copied from any program.
# 22.1 -tion says /shun/: act, action; mo, motion; sta, station.
# 22.2 -ture says /cher/: pic, picture; na, nature; ad-ven-ture.
# 22.3 -ment goes on a base word: pay, payment; move, movement (keep the e). Cover-it check: moment, cement.
# Each ending is taught as a chunk. Same shape as tools/u21_lessons.py.
import importlib.util, os
_spec = importlib.util.spec_from_file_location('u1012_lessons', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'u1012_lessons.py'))
_m = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_m)
S, hear, build, rhyme, which, sort, check, meet, day = _m.S, _m.hear, _m.build, _m.rhyme, _m.which, _m.sort, _m.check, _m.meet, _m.day

# Real ending words used in Unit 22. Only these get the ending coloured, so ocean, lemon, button,
# teacher, pitcher, mature, moment, cement and comment stay plain.
REAL = {
    'tion': {'action', 'motion', 'station', 'lotion', 'potion', 'nation', 'fraction', 'traction', 'vacation', 'location',
             'collection', 'direction', 'invention', 'reflection', 'construction', 'section'},
    'ture': {'picture', 'nature', 'capture', 'mixture', 'creature', 'vulture', 'pasture', 'puncture', 'sculpture',
             'furniture', 'adventure', 'feature', 'fixture', 'culture', 'posture', 'denture'},
    'ment': {'payment', 'shipment', 'movement', 'pavement', 'basement', 'treatment', 'enjoyment', 'agreement',
             'equipment', 'excitement', 'amazement', 'placement', 'statement', 'improvement', 'employment'},
}
ALL_REAL = set().union(*REAL.values())

def ending(word):
    w = ''.join(ch for ch in word.lower() if ch.isalpha())
    for e in ('tion', 'ture', 'ment'):
        if w in REAL[e]: return e
    return None

LESSONS = []
def add(lesson):
    words = set()
    for k in ('pics', 'feed', 'fishYes', 'fishNo', 'bellExtra', 'scramble'):
        words.update(lesson.get(k, []))
    for k in ('hear', 'check'):
        for it in lesson.get(k, []): words.update(it['choices'])
    for it in lesson['sort'] + lesson['which']: words.add(it['word'])
    for it in lesson['rhyme']: words.update(it['choices'] + [it['prompt']])
    for ch in lesson['chains']: words.update(ch)
    for it in lesson['build']: words.add(it['word'])
    for m in lesson['meet']: words.update(m['chips'] + [m['word']])
    for d in lesson['dayPlan']:
        for k in ('ido', 'wedo', 'youdo', 'spell', 'review'): words.update(d[k])
        for _, ws in d['families']: words.update(ws)
    for p in lesson['story'] + lesson['sentences']:
        for t in p['words']: words.add(''.join(ch for ch in t.lower() if ch.isalpha()))
    found = {w: ending(w) for w in words if ending(w) in lesson['endings']}
    lesson['ruleWords'] = sorted(found)
    lesson['focusWords'] = lesson['ruleWords']
    lesson['focus'] = sorted(set(found.values()))
    LESSONS.append(lesson)

add({
    'key': 'u221', 'n': '22.1', 'unit': 22, 'name': '-tion', 'rule': 'suffix', 'endings': ('tion',),
    'storyTitle': 'The Potion Station',
    'blurb': 'The ending -tion says /shun/. Read the first part, then /shun/: act, action. Mo, motion. Sta, station.',
    'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': '-tion', 'keyword': 'action',
    'rec': ['tion'],
    'days': ['-tion says shun', 'Longer -tion words', 'tion or not?'],
    'meet': [
        meet('zip', 'u221_m1', 'action', ['act', 'action', 'motion'],
             'The ending -tion says /shun/.', 'Act. Action. The ending t, i, o, n says shun. Act, action. Mo, motion.'),
        meet('frill', 'u221_m2', 'station', ['station', 'lotion', 'potion'],
             'Read the first part, then /shun/.', 'Sta, station. Lo, lotion. Po, potion. Read the first part, then finish with shun.'),
        meet('zip', 'u221_m3', 'motion', ['motion', 'ocean', 'lemon'],
             'See t-i-o-n at the end? Say /shun/.', 'Motion ends in t, i, o, n, so it says shun. Ocean says shun too, but it is spelled another way. Lemon just ends with un. See t, i, o, n at the end? Say shun.'),
    ],
    'chant': ['Act, action,', 'mo, motion,', 't-i-o-n', 'says shun!'],
    'hear': [
        hear('action', 'act', 'fraction'), hear('motion', 'ocean', 'lotion'),
        hear('station', 'nation', 'stash'), hear('lotion', 'potion', 'lemon'),
        hear('potion', 'motion', 'pocket'), hear('fraction', 'action', 'fresh'),
        hear('vacation', 'station', 'vacant'), hear('direction', 'collection', 'reflection'),
    ],
    'build': [
        build('action', 'ac', 'tion', 'ax', 'shun'), build('motion', 'mo', 'tion', 'ma', 'shun'),
        build('station', 'sta', 'tion', 'sto', 'shun'), build('lotion', 'lo', 'tion', 'la', 'shun'),
        build('potion', 'po', 'tion', 'pa', 'shun'), build('fraction', 'frac', 'tion', 'fric', 'shun'),
    ],
    'chains': [['action', 'fraction', 'traction'], ['motion', 'lotion', 'potion']],
    'scramble': ['action', 'motion', 'station', 'lotion', 'potion', 'fraction'],
    'feed': ['action', 'motion', 'station', 'lotion', 'potion', 'fraction', 'vacation', 'collection', 'direction', 'invention'],
    'sentences': [
        S('Frill set up a potion station.'), S('Try the motion potion!'),
        S('Zip took a sip.'), S('His feet went into action!'),
        S('He spun in every direction.'), S('Zip just likes to dance.'),
    ],
    'fishLabel': 'ends with -tion',
    'fishYes': ['action', 'motion', 'station', 'lotion', 'potion', 'fraction'],
    'fishNo': ['ocean', 'lemon', 'kitten', 'button', 'cotton', 'wagon'],
    'bins': [{'id': 'tion', 'label': '-tion'}, {'id': 'no', 'label': 'no \u2011tion'}],
    'whichChoices': ['tion', 'ing', 'ed'],
    'whichLabel': 'Tap the ending.',
    'which': [
        which('action', 'tion'), which('acting', 'ing'), which('motion', 'tion'), which('acted', 'ed'),
        which('station', 'tion'), which('jumping', 'ing'), which('lotion', 'tion'), which('fraction', 'tion'),
    ],
    'rhyme': [
        rhyme('motion', 'ocean', 'station', 'picture'), rhyme('lotion', 'potion', 'action', 'pocket'),
        rhyme('station', 'nation', 'motion', 'stamp'), rhyme('action', 'fraction', 'lotion', 'actor'),
        rhyme('vacation', 'location', 'collection', 'vacant'), rhyme('section', 'collection', 'station', 'second'),
    ],
    'sort': [
        sort('action', 'tion'), sort('motion', 'tion'), sort('station', 'tion'), sort('lotion', 'tion'),
        sort('ocean', 'no'), sort('lemon', 'no'), sort('button', 'no'), sort('wagon', 'no'),
    ],
    'check': [
        check('action', 'act', 'fraction'), check('motion', 'ocean', 'potion'), check('station', 'nation', 'stamp'),
        check('lotion', 'lemon', 'motion'), check('potion', 'pocket', 'lotion'), check('fraction', 'action', 'fresh'),
        check('nation', 'station', 'napkin'), check('vacation', 'vacant', 'station'), check('direction', 'reflection', 'dinner'),
        check('collection', 'section', 'cotton'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['station', 'lotion', 'potion', 'fraction', 'vacation', 'collection', 'direction', 'invention', 'reflection', 'construction'],
    'bellExtra': ['station', 'lotion', 'potion', 'fraction', 'vacation', 'collection', 'direction', 'invention', 'reflection', 'construction'],
    'story': [
        S('Frill set up a potion station by the dock.'),
        S('"Try the motion potion," said Frill. "It is just lime juice."'),
        S('Zip took one sip. Then his feet went into action!'),
        S('He spun in every direction and did a flip.'),
        S('A crowd of crabs came to see the dance in motion.'),
        S('"It is not magic," said Frill. "Zip just likes to dance."'),
    ],
    'dayPlan': [
        day('Day 1', '-tion says shun', 'The ending -tion says shun. Read the first part, then shun: act, action. Mo, motion.',
            ['action', 'motion', 'station', 'lotion'], ['potion', 'nation', 'fraction'],
            ['action', 'motion', 'station', 'lotion', 'potion', 'nation'], ['action', 'motion', 'lotion', 'potion'],
            ['act', 'fact', 'lot', 'pot', 'stand', 'trap'],
            [['-tion', ['action', 'fraction', 'traction']], ['-otion', ['motion', 'lotion', 'potion']]]),
        day('Day 2', 'Longer -tion words', 'Read long words part by part, then finish with shun: va, ca, tion, vacation. Di, rec, tion, direction.',
            ['vacation', 'direction', 'collection', 'invention'], ['reflection', 'construction', 'station'],
            ['vacation', 'direction', 'collection', 'invention', 'reflection', 'section'], ['section', 'station', 'vacation', 'fraction'],
            ['action', 'motion', 'lotion', 'potion', 'nation', 'fraction'],
            [['-ection', ['direction', 'collection', 'reflection', 'section']], ['-ation', ['vacation', 'station', 'nation', 'location']]]),
        day('Day 3', 'tion or not?', 'When t, i, o, n is at the end, say shun: motion, station. Ocean says shun too, but it is spelled another way. Lemon and button just end with un.',
            ['motion', 'ocean', 'station', 'button'], ['lotion', 'lemon', 'action'],
            ['motion', 'ocean', 'station', 'button', 'lotion', 'lemon'], ['motion', 'station', 'lotion', 'action'],
            ['action', 'wagon', 'potion', 'kitten', 'vacation', 'cotton'],
            [['-tion', ['motion', 'station', 'lotion', 'action']], ['no -tion', ['ocean', 'lemon', 'button', 'wagon']]]),
    ],
})

add({
    'key': 'u222', 'n': '22.2', 'unit': 22, 'name': '-ture', 'rule': 'suffix', 'endings': ('ture', 'tion'),
    'storyTitle': 'The Picture Adventure',
    'blurb': 'The ending -ture says /cher/. Read the first part, then /cher/: pic, picture. Na, nature. Ad, ven, adventure.',
    'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': '-ture', 'keyword': 'picture',
    'rec': ['ture'],
    'days': ['-ture says cher', 'Longer -ture words', 'ture or not?'],
    'meet': [
        meet('frill', 'u222_m1', 'picture', ['picture', 'nature', 'capture'],
             'The ending -ture says /cher/.', 'Pic, picture. Na, nature. The ending t, u, r, e says cher. Read the first part, then cher.'),
        meet('zip', 'u222_m2', 'adventure', ['adventure', 'creature', 'furniture'],
             'Read it part by part.', 'Ad, ven, ture. Adventure. Crea, ture. Creature. Read each part, and finish with cher.'),
        meet('frill', 'u222_m3', 'teacher', ['picture', 'teacher', 'catcher'],
             'See t-u-r-e at the end? Say /cher/.', 'Picture ends in t, u, r, e, so it says cher. Teacher and catcher say cher too, but they are spelled another way. See t, u, r, e at the end? Say cher.'),
    ],
    'chant': ['Pic, picture,', 'na, nature,', 't-u-r-e', 'says cher!'],
    'hear': [
        hear('picture', 'pitcher', 'mixture'), hear('nature', 'native', 'capture'),
        hear('creature', 'creek', 'feature'), hear('capture', 'captain', 'pasture'),
        hear('mixture', 'mixer', 'picture'), hear('vulture', 'culture', 'vault'),
        hear('furniture', 'furnace', 'adventure'), hear('sculpture', 'scalp', 'puncture'),
    ],
    'build': [
        build('picture', 'pic', 'ture', 'pac', 'cher'), build('nature', 'na', 'ture', 'ne', 'cher'),
        build('capture', 'cap', 'ture', 'cup', 'cher'), build('mixture', 'mix', 'ture', 'max', 'cher'),
        build('pasture', 'pas', 'ture', 'pos', 'cher'), build('vulture', 'vul', 'ture', 'val', 'cher'),
    ],
    'chains': [['picture', 'mixture', 'fixture'], ['capture', 'pasture', 'posture']],
    'scramble': ['picture', 'nature', 'capture', 'mixture', 'creature', 'vulture'],
    'feed': ['picture', 'nature', 'capture', 'mixture', 'creature', 'vulture', 'pasture', 'puncture', 'sculpture', 'furniture'],
    'sentences': [
        S('Zip wanted a picture of a sea creature.'), S('He set off on an adventure.'),
        S('The creature did not come.'), S('Frill had a mixture of fruit and nuts.'),
        S('The creature popped up for the snack.'), S('Zip got his picture after all.'),
    ],
    'fishLabel': 'ends with -ture',
    'fishYes': ['picture', 'nature', 'capture', 'mixture', 'creature', 'vulture'],
    'fishNo': ['teacher', 'catcher', 'pitcher', 'kitchen', 'ladder', 'winter'],
    'bins': [{'id': 'ture', 'label': '-ture'}, {'id': 'tion', 'label': '-tion'}],
    'whichChoices': ['ture', 'tion', 'er'],
    'whichLabel': 'Tap the ending.',
    'which': [
        which('picture', 'ture'), which('nature', 'ture'), which('motion', 'tion'), which('teacher', 'er'),
        which('capture', 'ture'), which('station', 'tion'), which('catcher', 'er'), which('mixture', 'ture'),
    ],
    'rhyme': [
        rhyme('picture', 'mixture', 'nature', 'pitch'), rhyme('creature', 'teacher', 'capture', 'creek'),
        rhyme('feature', 'bleacher', 'picture', 'feet'), rhyme('vulture', 'culture', 'pasture', 'vault'),
        rhyme('adventure', 'denture', 'nature', 'dentist'), rhyme('pitcher', 'richer', 'pasture', 'pit'),
    ],
    'sort': [
        sort('picture', 'ture'), sort('nature', 'ture'), sort('capture', 'ture'), sort('mixture', 'ture'),
        sort('action', 'tion'), sort('motion', 'tion'), sort('station', 'tion'), sort('lotion', 'tion'),
    ],
    'check': [
        check('picture', 'pitcher', 'mixture'), check('nature', 'native', 'pasture'), check('capture', 'captain', 'creature'),
        check('mixture', 'mixer', 'fixture'), check('creature', 'creek', 'feature'), check('vulture', 'culture', 'vault'),
        check('pasture', 'pastry', 'posture'), check('puncture', 'punch', 'picture'), check('furniture', 'furnace', 'future'),
        check('adventure', 'advent', 'adjust'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['picture', 'creature', 'furniture', 'mixture', 'sculpture', 'vulture', 'pasture', 'puncture', 'capture', 'adventure'],
    'bellExtra': ['picture', 'creature', 'furniture', 'mixture', 'sculpture', 'vulture', 'pasture', 'puncture', 'capture', 'adventure'],
    'story': [
        S('Zip wanted to take a picture of a rare sea creature.'),
        S('He packed a map and set off on an adventure.'),
        S('He waited in the reeds all day, but the creature did not come.'),
        S('Then Frill came by with a mixture of fruit and nuts.'),
        S('Pop! The creature came up. It wanted the snack, not a picture.'),
        S('Zip got his picture after all: a happy creature with its mouth full.'),
    ],
    'dayPlan': [
        day('Day 1', '-ture says cher', 'The ending -ture says cher. Read the first part, then cher: pic, picture. Na, nature.',
            ['picture', 'nature', 'capture', 'mixture'], ['pasture', 'vulture', 'creature'],
            ['picture', 'nature', 'capture', 'mixture', 'pasture', 'vulture'], ['picture', 'capture', 'mixture', 'pasture'],
            ['action', 'motion', 'station', 'pick', 'mix', 'cap'],
            [['-ture', ['picture', 'mixture', 'capture', 'pasture']], ['-eature', ['creature', 'feature']]]),
        day('Day 2', 'Longer -ture words', 'Read long words part by part, then finish with cher: ad, ven, ture, adventure. Fur, ni, ture, furniture.',
            ['adventure', 'furniture', 'sculpture', 'puncture'], ['creature', 'feature', 'vulture'],
            ['adventure', 'furniture', 'sculpture', 'puncture', 'creature', 'feature'], ['creature', 'vulture', 'nature', 'picture'],
            ['vacation', 'direction', 'picture', 'nature', 'lotion', 'mixture'],
            [['-ture', ['adventure', 'furniture', 'sculpture', 'puncture']], ['-tion', ['action', 'motion', 'station']]]),
        day('Day 3', 'ture or not?', 'When t, u, r, e is at the end, say cher: picture, nature. Teacher, catcher, and pitcher say cher too, but they are spelled another way.',
            ['picture', 'pitcher', 'nature', 'teacher'], ['capture', 'catcher', 'mixture'],
            ['picture', 'pitcher', 'nature', 'teacher', 'capture', 'catcher'], ['picture', 'nature', 'capture', 'mixture'],
            ['creature', 'kitchen', 'vulture', 'winter', 'motion', 'station'],
            [['-ture', ['picture', 'nature', 'capture', 'mixture']], ['no -ture', ['teacher', 'catcher', 'pitcher', 'kitchen']]]),
    ],
})

add({
    'key': 'u223', 'n': '22.3', 'unit': 22, 'name': '-ment', 'rule': 'suffix', 'endings': ('ment', 'tion', 'ture'),
    'storyTitle': 'The Basement Band',
    'blurb': 'The ending -ment goes on a base word: pay, payment. Move, movement. Cover -ment and a real word is left.',
    'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': '-ment', 'keyword': 'payment',
    'rec': ['ment'],
    'days': ['-ment on a base word', 'Keep the e', 'ment or not?'],
    'meet': [
        meet('zip', 'u223_m1', 'payment', ['pay', 'payment', 'ship', 'shipment'],
             'The ending -ment goes on a base word.', 'Pay, payment. Ship, shipment. The ending m, e, n, t goes at the end of a base word. Read the base word, then ment.'),
        meet('frill', 'u223_m2', 'excitement', ['excite', 'excitement', 'move', 'movement'],
             'Keep the e, then add -ment.', 'Excite, excitement. Move, movement. The base word keeps its silent e. Then add ment.'),
        meet('zip', 'u223_m3', 'moment', ['payment', 'moment', 'cement'],
             'Cover it. Is a real word left?', 'Payment. Cover ment, and pay is left. That is a real word. Moment: cover ment, and mo is left. Not a word, so moment is not a base word plus ment. Cement is the same.'),
    ],
    'chant': ['Pay, payment,', 'move, movement,', 'a base word', 'and then ment!'],
    'hear': [
        hear('payment', 'pavement', 'pay'), hear('shipment', 'ship', 'equipment'),
        hear('movement', 'move', 'moment'), hear('pavement', 'pave', 'payment'),
        hear('basement', 'base', 'placement'), hear('treatment', 'treat', 'statement'),
        hear('excitement', 'excite', 'amazement'), hear('agreement', 'agree', 'enjoyment'),
    ],
    'build': [
        build('payment', 'pay', 'ment', 'play', 'mint'), build('shipment', 'ship', 'ment', 'shop', 'mint'),
        build('movement', 'move', 'ment', 'mov', 'mint'), build('pavement', 'pave', 'ment', 'pav', 'mint'),
        build('basement', 'base', 'ment', 'bas', 'mint'), build('treatment', 'treat', 'ment', 'tret', 'mint'),
    ],
    'chains': [['pay', 'payment', 'pavement'], ['ship', 'shipment', 'equipment']],
    'scramble': ['payment', 'shipment', 'movement', 'pavement', 'basement', 'treatment'],
    'feed': ['payment', 'pavement', 'shipment', 'basement', 'excitement', 'amazement', 'movement', 'agreement', 'equipment', 'treatment'],
    'sentences': [
        S('Zip and Frill found band equipment.'), S('It was in the basement.'),
        S('Zip got a drum, and Frill got a horn.'), S('The house shook with excitement.'),
        S('No payment needed!'), S('The crabs dance on the pavement.'),
    ],
    'fishLabel': 'base word + -ment',
    'fishYes': ['payment', 'shipment', 'movement', 'pavement', 'basement', 'treatment'],
    'fishNo': ['moment', 'cement', 'helmet', 'magnet', 'comet', 'basket'],
    'bins': [{'id': 'ment', 'label': 'base word'}, {'id': 'no', 'label': 'no base word'}],
    'whichChoices': ['ment', 'tion', 'ture'],
    'whichLabel': 'Tap the ending.',
    'which': [
        which('payment', 'ment'), which('motion', 'tion'), which('picture', 'ture'), which('movement', 'ment'),
        which('station', 'tion'), which('nature', 'ture'), which('basement', 'ment'), which('shipment', 'ment'),
    ],
    'rhyme': [
        rhyme('movement', 'improvement', 'payment', 'moving'), rhyme('shipment', 'equipment', 'pavement', 'ship'),
        rhyme('basement', 'placement', 'treatment', 'basket'), rhyme('enjoyment', 'employment', 'amazement', 'enjoy'),
        rhyme('pave', 'cave', 'pay', 'pen'), rhyme('treat', 'street', 'tree', 'trap'),
    ],
    'sort': [
        sort('payment', 'ment'), sort('movement', 'ment'), sort('basement', 'ment'), sort('shipment', 'ment'),
        sort('moment', 'no'), sort('cement', 'no'), sort('comment', 'no'), sort('helmet', 'no'),
    ],
    'check': [
        check('payment', 'pay', 'pavement'), check('shipment', 'ship', 'equipment'), check('movement', 'moment', 'move'),
        check('pavement', 'pave', 'payment'), check('basement', 'base', 'basket'), check('treatment', 'treat', 'statement'),
        check('excitement', 'excite', 'amazement'), check('agreement', 'agree', 'enjoyment'), check('amazement', 'amaze', 'basement'),
        check('equipment', 'equip', 'shipment'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['payment', 'pavement', 'shipment', 'basement', 'excitement', 'amazement', 'movement', 'agreement', 'equipment', 'treatment'],
    'bellExtra': ['payment', 'pavement', 'shipment', 'basement', 'excitement', 'amazement', 'movement', 'agreement', 'equipment', 'treatment'],
    'story': [
        S('Zip and Frill found old band equipment in the basement.'),
        S('Zip got a drum. Frill got a horn.'),
        S('They played, and the whole house shook with excitement.'),
        S('The neighbors came to the door in amazement.'),
        S('"Can we join?" they asked. "Yes, and no payment needed!" said Zip.'),
        S('Now the basement band plays each Sunday, and crabs dance on the pavement.'),
    ],
    'dayPlan': [
        day('Day 1', '-ment on a base word', 'The ending -ment goes on a base word: pay, payment. Ship, shipment. Read the base word, then ment.',
            ['payment', 'shipment', 'treatment', 'enjoyment'], ['agreement', 'equipment', 'statement'],
            ['payment', 'shipment', 'treatment', 'enjoyment', 'agreement', 'equipment'], ['payment', 'shipment', 'treatment', 'agreement'],
            ['pay', 'ship', 'treat', 'agree', 'picture', 'motion'],
            [['-ment', ['payment', 'shipment', 'treatment', 'agreement']], ['base word', ['pay', 'ship', 'treat', 'agree']]]),
        day('Day 2', 'Keep the e', 'If the base word ends in silent e, keep the e, then add -ment: move, movement. Pave, pavement. Excite, excitement.',
            ['movement', 'pavement', 'basement', 'excitement'], ['amazement', 'placement', 'payment'],
            ['movement', 'pavement', 'basement', 'excitement', 'amazement', 'placement'], ['movement', 'pavement', 'basement', 'placement'],
            ['move', 'pave', 'base', 'amaze', 'nature', 'station'],
            [['keep the e', ['movement', 'pavement', 'basement', 'excitement']], ['base word', ['move', 'pave', 'base', 'excite']]]),
        day('Day 3', 'ment or not?', 'Cover -ment. If a real word is left, it is the ending: payment, pay. If not, it is just part of the word: moment, cement.',
            ['payment', 'moment', 'basement', 'cement'], ['shipment', 'comment', 'movement'],
            ['payment', 'moment', 'basement', 'cement', 'shipment', 'movement'], ['payment', 'basement', 'shipment', 'movement'],
            ['action', 'picture', 'treatment', 'helmet', 'vacation', 'adventure'],
            [['base word', ['payment', 'basement', 'shipment', 'movement']], ['no base word', ['moment', 'cement', 'comment', 'helmet']]]),
    ],
})
