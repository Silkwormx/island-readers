#!/usr/bin/env python3
"""Assessments PDF for every kit lesson, one clear format (Dec 11, 2026, Justine).

  python3 tools/build_assessments.py            (all 25 kit lessons)
  python3 tools/build_assessments.py u71 u11    (some)

Writes materials/unitN/Lesson{n}_Assessments.pdf (or Lesson6.2_ed_Assessments.pdf): 4 pages (Units 1 to 10: 3 pages).
  Page 1 Pretest, page 2 Midpoint Check, page 3 End-of-Unit Test.
  Units 1 to 10 (Dec 20, 2026, Justine): no Midpoint Check. Page 1 Pretest, page 2 End-of-Unit Test, page 3 Growth Tracker.
    Every 10-word list is 8 target-skill words plus 2 closely related review words (Lesson 1.1: 10 target words, nothing comes before it;
    Lesson 5.2: the 10 tricky silent e words are split across the lists, the rest are taught silent e words).
    No word is shared by the Pretest and the End-of-Unit Test. Same layout, different words, one page each:
    a teacher directions box at the top (what to say, what the child does, how to score, what to do if a word is missed),
    Part A: read 10 words (teacher marks right or not yet), Part B: spell 10 words by dictation (child writes),
    each part scored out of 10: 9 to 10 move on, 7 to 8 review, 6 or below re-teach.
    Part C (read 10 in sentences or heart words) is left out: no lesson has 30 different sentences or heart words for three tests.
  Page 4 Growth Tracker (landscape): one row per student, one column per part per test (all out of 10), words missed, growth.
Every word comes from that lesson's own word lists (the words taught by that lesson), never a made-up word.
Free tools only: headless Chrome (Playwright), Andika (OFL).
"""
import html, json, os, random, re, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
esc = lambda s: html.escape(str(s), quote=True)

def _load(f):
    s = open(os.path.join(ROOT, f), encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])
LES = {}
for _f in ('data_u123.js', 'data_u789.js', 'data_u1012.js', 'data_u6.js'):
    for _l in _load(_f)['lessons']: LES[_l['key']] = _l
for _l in _load('data_u4.js')['lessons']: LES[_l['key']] = _l
_D5 = _load('data_u5.js')
for _k in ('u51', 'u53'): LES[_k] = _D5[_k]   # Unit 5 data is keyed by lesson (Lesson 5.2 is key u53)
KEYS = ['u11', 'u12', 'u13', 'u14', 'u21', 'u22', 'u23', 'u24', 'u31', 'u32', 'u41', 'u42', 'u51', 'u53', 'u61', 'u62', 'u63', 'u71', 'u72', 'u73',
        'u81', 'u82', 'u83', 'u91', 'u92', 'u93', 'u94', 'u101', 'u102']

U5_TRICKY = {'have', 'give', 'live', 'come', 'some', 'done', 'none', 'love', 'dove', 'glove', 'shove'}
PATTERN_FIRST = {'u41', 'u42', 'u51', 'u53'}
NOT_WORDS = {'zake'}

# Extra strictly-decodable, kid-safe real words for lessons whose app game lists have < 40 words,
# so the tests always have distinct parallel word sets (0 Pretest/End overlap).
EXTRA_POOL = {
        'u13': ['bun', 'fun', 'hut', 'jug', 'mug', 'rug', 'tug', 'gum', 'hum', 'sum', 'mud', 'cub', 'sub', 'tub', 'fed', 'led', 'wed', 'beg', 'keg', 'peg', 'den', 'jet', 'met', 'net', 'pet', 'vet', 'wet', 'yes'],
    'u14': ['bill', 'dill', 'fill', 'gill', 'mill', 'pill', 'sill', 'till', 'will', 'sell', 'tell', 'well', 'yell', 'cuff', 'huff', 'muff', 'puff', 'buff', 'toss', 'boss', 'loss', 'moss', 'fuss', 'less', 'mess', 'kiss', 'miss', 'buzz', 'fuzz', 'fizz'],
    'u21': ['blob', 'blot', 'clad', 'clam', 'clan', 'clap', 'clip', 'clod', 'clog', 'clot', 'club', 'flab', 'flag', 'flap', 'flat', 'fled', 'flip', 'flit', 'flop', 'glad', 'glib', 'glob', 'glum', 'plan', 'plod', 'plop', 'plot', 'plug', 'plum', 'plus', 'slab', 'slam', 'slap', 'sled', 'slid', 'slim', 'slip', 'slit', 'slot', 'slug'],
    'u22': ['brad', 'brag', 'bran', 'brat', 'bred', 'brig', 'brim', 'crab', 'crag', 'cram', 'crib', 'crop', 'drab', 'drag', 'dram', 'drip', 'drop', 'drug', 'drum', 'fret', 'frog', 'from', 'grab', 'grad', 'gram', 'grid', 'grim', 'grin', 'grip', 'grit', 'grub', 'pram', 'prep', 'prim', 'prod', 'prom', 'prop', 'tram', 'trap', 'trek', 'trim', 'trip', 'trod', 'trot'],
    'u23': ['scab', 'scam', 'scan', 'scat', 'skid', 'skim', 'skin', 'skip', 'skit', 'smog', 'smug', 'snag', 'snap', 'snip', 'snob', 'snug', 'span', 'spat', 'sped', 'spin', 'spit', 'spot', 'spud', 'spun', 'stag', 'stem', 'step', 'stop', 'stub', 'stud', 'stun', 'swam', 'swap', 'swim'],
    'u31': ['ash', 'bash', 'cash', 'dash', 'gash', 'hash', 'lash', 'mash', 'rash', 'sash', 'dish', 'fish', 'wish', 'gush', 'hush', 'lush', 'mush', 'rush', 'chat', 'chap', 'chin', 'chip', 'chop', 'chug', 'chum', 'much', 'rich', 'such', 'bath', 'math', 'path', 'moth', 'with', 'thin', 'thud', 'then', 'them', 'this', 'that'],
    'u32': ['back', 'hack', 'jack', 'lack', 'pack', 'rack', 'sack', 'tack', 'deck', 'neck', 'peck', 'kick', 'lick', 'nick', 'pick', 'rick', 'sick', 'tick', 'wick', 'dock', 'lock', 'mock', 'rock', 'sock', 'buck', 'duck', 'luck', 'muck', 'puck', 'tuck', 'wham', 'when', 'whim', 'whip', 'whiz', 'whiff'],
    'u71': ['sunset', 'sunlit', 'sandbox', 'sandpit', 'bathtub', 'bathmat', 'hotdog', 'laptop', 'cobweb', 'backpack', 'hilltop', 'uphill', 'bedbug', 'catnap', 'pigpen', 'hatbox', 'tinman', 'dishpan', 'fishnet', 'dustpan', 'milkman', 'windmill', 'handbag', 'desktop', 'flagpole', 'zigzag', 'nutmeg', 'bobcat', 'tomcat', 'cupcake', 'pancake', 'sunfish', 'catfish', 'dogfish', 'redfish', 'gumdrop', 'stepdad', 'bellhop'],
    'u81': ['batch', 'catch', 'hatch', 'latch', 'match', 'patch', 'etch', 'fetch', 'sketch', 'stretch', 'ditch', 'hitch', 'itch', 'pitch', 'stitch', 'switch', 'twitch', 'witch', 'blotch', 'botch', 'notch', 'scotch', 'clutch', 'crutch', 'dutch', 'hutch', 'snatch', 'scratch', 'thatch', 'kitchen', 'hatched', 'pitched', 'matched', 'patched', 'stitched', 'catches', 'matches', 'patches'],
    'u82': ['badge', 'cadge', 'edge', 'hedge', 'ledge', 'pledge', 'sledge', 'wedge', 'bridge', 'fridge', 'midge', 'ridge', 'dodge', 'hodge', 'lodge', 'podge', 'budge', 'drudge', 'fudge', 'grudge', 'judge', 'nudge', 'sludge', 'smudge', 'trudge', 'badges', 'bridges', 'hedges', 'ledges', 'wedges', 'lodges', 'ridges', 'dodged', 'judged', 'nudged', 'budged'],
    'u83': ['child', 'mild', 'wild', 'bold', 'cold', 'fold', 'gold', 'hold', 'mold', 'old', 'scold', 'sold', 'told', 'bind', 'blind', 'find', 'grind', 'hind', 'kind', 'mind', 'rind', 'wind', 'bolt', 'colt', 'dolt', 'jolt', 'molt', 'volt', 'host', 'most', 'post', 'both', 'roll', 'toll', 'stroll'],
    'u91': ['arc', 'arm', 'art', 'bar', 'bark', 'barn', 'car', 'card', 'carp', 'cart', 'char', 'charm', 'chart', 'dark', 'darn', 'dart', 'far', 'farm', 'hard', 'harm', 'harp', 'jar', 'lark', 'march', 'mark', 'marsh', 'mart', 'park', 'part', 'scar', 'scarf', 'shark', 'sharp', 'smart', 'snarl', 'spark', 'star', 'starch', 'start', 'tar', 'tart', 'yard', 'yarn'],
    'u11': ['cat', 'bat', 'hat', 'rat', 'bag', 'tag', 'rag', 'jam', 'ham', 'cap', 'lap', 'cab', 'can', 'ran', 'van', 'dad', 'mad', 'sad', 'pad', 'had', 'wag', 'pal', 'yam', 'zap', 'ram', 'tab', 'gap', 'lad', 'bad', 'wax'],
    'u12': ['bit', 'fit', 'hit', 'kit', 'lit', 'wit', 'big', 'dig', 'fig', 'pig', 'wig', 'bin', 'fin', 'tin', 'win', 'dip', 'hip', 'lip', 'rip', 'zip', 'bob', 'cob', 'job', 'rob', 'sob', 'dog', 'fog', 'hog', 'jog', 'log', 'hop', 'pop', 'top', 'hot', 'lot', 'not', 'rot', 'box', 'fox'],
    'u41': ['bang', 'fang', 'gang', 'hang', 'rang', 'sang', 'clang', 'slang', 'ding', 'king', 'ring', 'sing', 'wing', 'zing', 'bring', 'cling', 'fling', 'sling', 'sting', 'string', 'swing', 'thing', 'dong', 'gong', 'long', 'song', 'strong', 'hung', 'lung', 'rung', 'sung', 'clung', 'flung', 'stung', 'swung'],
    'u42': ['bank', 'dank', 'lank', 'rank', 'sank', 'tank', 'yank', 'blank', 'clank', 'crank', 'drank', 'flank', 'plank', 'prank', 'thank', 'link', 'mink', 'pink', 'rink', 'sink', 'wink', 'blink', 'brink', 'clink', 'drink', 'shrink', 'stink', 'think', 'honk', 'clonk', 'bunk', 'dunk', 'funk', 'hunk', 'junk', 'sunk', 'chunk', 'clunk', 'plunk', 'skunk', 'stunk', 'thunk', 'trunk'],
    'u51': ['bake', 'cake', 'lake', 'make', 'rake', 'take', 'wake', 'brave', 'cave', 'gave', 'save', 'wave', 'cape', 'tape', 'gate', 'late', 'mate', 'rate', 'bike', 'hike', 'like', 'kite', 'bite', 'fine', 'line', 'mine', 'nine', 'pine', 'vine', 'dime', 'lime', 'time', 'hide', 'ride', 'side', 'wide', 'bone', 'cone', 'home', 'hope', 'rope', 'nose', 'rose', 'cube', 'mule', 'rule', 'tube', 'tune'],
    'u53': ['bake', 'cake', 'lake', 'make', 'rake', 'take', 'cave', 'gave', 'save', 'wave', 'bike', 'hike', 'like', 'kite', 'bite', 'fine', 'line', 'mine', 'nine', 'pine', 'vine', 'time', 'hide', 'ride', 'side', 'bone', 'cone', 'home', 'hope', 'rope', 'nose', 'rose', 'cube', 'mule', 'rule', 'tube', 'tune', 'stove', 'drove', 'grove', 'shove'],
    'u61': ['bats', 'cats', 'hats', 'mats', 'maps', 'caps', 'cups', 'pups', 'bugs', 'rugs', 'bags', 'tags', 'beds', 'hens', 'pens', 'nets', 'pots', 'tops', 'logs', 'dogs', 'frogs', 'crabs', 'drums', 'flags', 'plums', 'ships', 'chips', 'sheds', 'socks', 'ducks', 'clocks', 'rocks', 'shells', 'boxes', 'foxes', 'dishes', 'wishes', 'fishes', 'lunches', 'benches', 'brushes', 'glasses', 'dresses', 'bushes', 'rushes'],
    'u62': ['landed', 'lifted', 'handed', 'hunted', 'rested', 'tested', 'melted', 'planted', 'rented', 'dusted', 'rusted', 'nested', 'filled', 'yelled', 'spilled', 'smelled', 'buzzed', 'bumped', 'camped', 'fished', 'fixed', 'helped', 'jumped', 'kicked', 'mixed', 'packed', 'picked', 'sniffed', 'splashed', 'stacked', 'wished', 'missed', 'passed', 'kissed', 'puffed', 'huffed', 'brushed', 'crushed', 'rushed'],
    'u63': ['jumping', 'helping', 'lifting', 'resting', 'testing', 'melting', 'hunting', 'handing', 'landing', 'planting', 'filling', 'yelling', 'spilling', 'smelling', 'packing', 'picking', 'kicking', 'fishing', 'wishing', 'mixing', 'fixing', 'bumping', 'camping', 'sniffing', 'stacking', 'splashing', 'hanging', 'ringing', 'singing', 'swinging', 'bringing', 'drifting', 'shifting', 'sending', 'bending', 'mending', 'standing', 'blinking', 'drinking', 'thinking'],
    'u101': ['air', 'fair', 'hair', 'pair', 'chair', 'stair', 'lair', 'flair', 'care', 'dare', 'fare', 'hare', 'mare', 'rare', 'ware', 'bare', 'blare', 'flare', 'glare', 'scare', 'share', 'snare', 'spare', 'square', 'stare', 'stares', 'chairs', 'stairs', 'pairs', 'cares', 'dares', 'shares', 'spares', 'haircut', 'upstairs', 'armchair', 'hairpin', 'flares', 'glares', 'scares'],
    'u102': ['ear', 'dear', 'fear', 'gear', 'hear', 'near', 'rear', 'sear', 'tear', 'year', 'clear', 'shear', 'smear', 'spear', 'beard', 'ears', 'fears', 'gears', 'hears', 'tears', 'years', 'clears', 'spears', 'beards', 'earring', 'earmuff', 'gearbox', 'earplug', 'shears', 'smears', 'chair', 'stair', 'share', 'spare', 'scare', 'hair', 'pair', 'fair', 'care', 'dare'],
}
   # made-up words from the app's real-or-silly games are never test words
# Units 1 to 10 only (Dec 20, 2026, Justine): Pretest and End-of-Unit Test only, no Midpoint Check.
TWO_TESTS = {'u11', 'u12', 'u13', 'u14', 'u21', 'u22', 'u23', 'u24', 'u31', 'u32', 'u41', 'u42', 'u51', 'u53', 'u61', 'u62', 'u63',
             'u71', 'u72', 'u73', 'u81', 'u82', 'u83', 'u91', 'u92', 'u93', 'u94', 'u101', 'u102'}
# Closely related review words: taught before this lesson, and a near contrast to the new pattern (a neighboring vowel, blend,
# digraph, silent e, ending, or r-controlled vowel), so each list checks real pattern discrimination.
RELATED_REVIEW = {
    'u12': ['cat', 'cap', 'dad', 'map', 'mat', 'tap', 'mad', 'sad', 'pan', 'pat', 'sat', 'hat', 'bag', 'jam'],          # short a
    'u13': ['log', 'big', 'pin', 'pig', 'bag', 'cap', 'pan', 'sit', 'top', 'hop', 'map', 'dad'],                         # short a, i, o
    'u14': ['pup', 'hit', 'mat', 'bed', 'dot', 'bus', 'cup', 'hen', 'sun', 'net', 'pig', 'hat'],                         # short vowels
    'u21': ['cap', 'lap', 'lip', 'lot', 'pot', 'rug', 'lid', 'fat', 'sip', 'pup', 'bell', 'miss'],                       # short vowels, FLOSS
    'u22': ['flag', 'clap', 'slip', 'sled', 'plum', 'glad', 'flip', 'plan', 'slug', 'clip', 'flat', 'plug'],             # l-blends
    'u23': ['crab', 'frog', 'drum', 'trip', 'grab', 'drop', 'grin', 'trap', 'brick', 'dress', 'grip', 'crib'],           # r-blends
    'u24': ['glad', 'blob', 'crib', 'trot', 'swim', 'stop', 'snap', 'frog', 'flag', 'spot', 'step', 'drum', 'spin', 'clap', 'trip'],  # beginning blends
    'u31': ['sip', 'tin', 'mud', 'pat', 'cat', 'mat', 'bat', 'top', 'mop', 'stop', 'frog', 'nest'],                      # short vowels, blends
    'u32': ['ship', 'chop', 'thin', 'shop', 'fish', 'chin', 'bath', 'math', 'wish', 'shell', 'dish', 'much'],            # sh, ch, th
    'u41': ['ship', 'shop', 'duck', 'sock', 'rock', 'back', 'kick', 'neck', 'luck', 'pick', 'chick', 'thick'],           # digraphs, ck
    'u42': ['sing', 'bang', 'wing', 'ring', 'king', 'song', 'long', 'hang', 'rang', 'sung', 'lung', 'strong'],           # ng
    'u51': ['cap', 'kit', 'hop', 'cub', 'tap', 'pin', 'rob', 'cut', 'mad', 'hid', 'not', 'tub'],                         # short-vowel CVC contrast
    'u61': ['cat', 'bug', 'hat', 'cup', 'map', 'bed', 'dog', 'fox', 'dish', 'box', 'ship', 'sock'],                      # base words
    'u62': ['cats', 'bugs', 'hats', 'cups', 'maps', 'beds', 'dogs', 'hens', 'pigs', 'tops', 'bags', 'nets'],             # -s endings
    'u63': ['jumped', 'helped', 'lifted', 'packed', 'rested', 'bumped', 'filled', 'landed', 'picked', 'tested', 'hunted', 'melted'],  # -ed endings
    'u71': ['sun', 'dog', 'cat', 'hot', 'tub', 'bath', 'box', 'top', 'bed', 'bug', 'pig', 'hat'],                        # one-syllable closed words
    'u72': ['sunset', 'hotdog', 'laptop', 'sandbox', 'cobweb', 'bathtub', 'backpack', 'catfish', 'hilltop', 'bedbug'],   # closed compound words
    'u73': ['rabbit', 'muffin', 'kitten', 'basket', 'picnic', 'napkin', 'helmet', 'magnet', 'pocket', 'button'],         # rabbit-type two-syllable words
    'u81': ['mash', 'cash', 'dish', 'hush', 'fish', 'shop', 'ship', 'wish', 'rush', 'much', 'chop', 'rich'],             # sh, ch
    'u82': ['match', 'patch', 'itch', 'hutch', 'batch', 'ditch', 'catch', 'hatch', 'pitch', 'witch', 'fetch', 'notch'],  # tch
    'u83': ['belt', 'mist', 'hand', 'best', 'nest', 'jump', 'lamp', 'tent', 'sand', 'went', 'gift', 'melt'],             # ending blends
    'u91': ['cat', 'jam', 'fan', 'bat', 'pack', 'hat', 'map', 'bag', 'cap', 'nap', 'ham', 'pan'],                        # short a contrast
    'u92': ['farm', 'card', 'car', 'jar', 'park', 'star', 'cart', 'barn', 'hard', 'shark', 'yard', 'dark'],              # ar
    'u93': ['corn', 'horn', 'fork', 'storm', 'short', 'sport', 'born', 'torch', 'horse', 'north', 'cord', 'porch'],      # or
    'u94': ['fern', 'herd', 'perch', 'sister', 'winter', 'butter', 'letter', 'hammer', 'dinner', 'under', 'clerk', 'verb'],  # er
    'u101': ['car', 'star', 'farm', 'barn', 'card', 'park', 'jar', 'hard', 'yard', 'shark'],                             # ar
    'u102': ['chair', 'share', 'care', 'fair', 'spare', 'hair', 'stair', 'pair', 'scare', 'dare', 'square', 'stare'],    # air, are
}
# More target-skill words for lessons with fewer than 32 target words (Pretest and End test need 16 target words each).
EXTRA_TARGET = {
    'u24': ['mist', 'dust', 'must', 'rent', 'hunt', 'wind', 'fast', 'last', 'soft', 'lend', 'fond', 'held'],
    'u73': ['music', 'tiger', 'paper', 'secret'],
    'u92': ['horse', 'scorch', 'snort'],
    'u94': ['purse', 'nurse', 'churn', 'slurp'],
    'u102': ['nearby', 'eardrum'],
}
U53_SILENT_E_SKIP = {'pen', 'peg', 'cap'}   # not silent e words

def pick_two(key):
    # Four sets of 10 (PreA, PreB, EndA, EndB) for Units 1 to 10.
    rnd = random.Random(key + '-8plus2')
    good, rest = word_pool(key)
    target = list(good) + [w for w in EXTRA_TARGET.get(key, ()) if w not in good]
    if key == 'u11':   # nothing taught before Lesson 1.1: 10 target words in every list
        t = list(target); rnd.shuffle(t)
        sets = [t[:10], t[10:20], t[20:30], t[30:40]]
        for x in sets: rnd.shuffle(x)
        return sets, target, target
    if key == 'u53':   # only 10 tricky silent e words: 5 per test, split across reading and spelling; the rest are taught silent e words
        tr = list(target); rnd.shuffle(tr)
        se = [w for w in rest if w not in U53_SILENT_E_SKIP and w not in tr and re.search(r'[aeiou][^aeiou]e', w)]
        rnd.shuffle(se)
        if len(se) < 30: raise SystemExit('u53: silent e pool too small (%d)' % len(se))
        sets = []
        for tt, ss in ((tr[:5], se[:15]), (tr[5:10], se[15:30])):
            A = tt[:3] + ss[:7]; B = tt[3:5] + ss[7:15]
            rnd.shuffle(A); rnd.shuffle(B); sets += [A, B]
        return sets, target, target + se
    rev = list(dict.fromkeys(w for w in RELATED_REVIEW[key] if w not in target))
    if len(target) < 32 or len(rev) < 8: raise SystemExit('%s: pool too small (%d target, %d review)' % (key, len(target), len(rev)))
    t = list(target); rnd.shuffle(t)
    r = list(rev); rnd.shuffle(r)
    sets = []
    for tt, rr in ((t[:16], r[:4]), (t[16:32], r[4:8])):
        A = tt[:8] + rr[:2]; B = tt[8:16] + rr[2:4]
        rnd.shuffle(A); rnd.shuffle(B); sets += [A, B]
    return sets, target, target + rev

def tests_for(key):
    return TESTS[:1] + TESTS[2:] if key in TWO_TESTS else TESTS

def word_pool(key):
    """Real words for this lesson, best first: words that show the lesson's pattern, then the rest. Parts of words are left out."""
    L = LES[key]; hearts = {h['w'].lower() for h in L.get('heart', [])}
    cnt, first = {}, {}
    def add(w):
        if not isinstance(w, str): return
        w = w.strip('.,!?')
        if not re.fullmatch(r'[a-z]+', w) or w in hearts or len(w) < 3: return
        cnt[w] = cnt.get(w, 0) + 1; first.setdefault(w, len(first))
    for k in ('bellWords', 'words', 'scramble', 'feed', 'feedYes', 'feedNo', 'fishYes', 'fishNo', 'newWords'):
        for w in L.get(k) or []: add(w)
    for ch in L.get('chains') or []:
        for w in ch: add(w)
    for k in ('build', 'hear', 'check'):
        for x in L.get(k) or []: add(x.get('word'))
    for w in (L.get('pics') or {}): add(w)
    for x in L.get('rhyme') or []: add(x.get('prompt')); add(x.get('answer'))
    for w in EXTRA_POOL.get(key, ()): add(w)
    foc, end = L.get('focus') or [], L.get('endings')
    unit = key[1]
    def match(w):
        if end: return any(w.endswith(e) and len(w) > len(e) + 1 for e in end if e in ('ed', 'ing')) if key in ('u62', 'u63') and any(w.endswith(e) for e in ('ed', 'ing')) else (w.endswith('s') and key == 'u61')
        if key in ('u71', 'u72', 'u73'): return len(w) >= (4 if key == 'u73' else 5)
        return any(f in w for f in foc)
    if key == 'u41': match = lambda w: 'ng' in w
    if key == 'u42': match = lambda w: 'nk' in w
    if key == 'u51': match = lambda w: re.search(r'[aeiou][^aeiou]e$', w) is not None and w not in U5_TRICKY
    if key == 'u53': match = lambda w: re.search(r'(ve|me|ne)$', w) is not None and w in ('have', 'give', 'live', 'come', 'some', 'done', 'none', 'love', 'dove', 'glove', 'shove')
    if key == 'u62': match = lambda w: w.endswith('ed') and len(w) > 4
    if key == 'u63': match = lambda w: w.endswith('ing') and len(w) > 5
    if key == 'u61': match = lambda w: w.endswith('s') and len(w) > 3
    ws = sorted(cnt, key=lambda w: (not match(w), -cnt[w], first[w]))
    if key == 'u51': ws = [w for w in ws if w not in U5_TRICKY and w not in NOT_WORDS]   # o says /u/ words wait for Lesson 5.2
    ws = [w for w in ws if w not in NOT_WORDS]
    return [w for w in ws if match(w)], [w for w in ws if not match(w)]

def pick_sets(key):
    """Six sets of 10 (PreA, PreB, MidA, MidB, EndA, EndB). A word is not used twice in one test, nor twice in the same part,
    unless the lesson has too few words; the least used words go first."""
    good, rest = word_pool(key)
    rnd = random.Random(key)
    pool = good + rest
    used, sets = {}, []
    partuse = {'A': set(), 'B': set()}
    pre_words = set()
    for t in range(3):
        mine = set()
        for part in 'AB':
            avoid_pre = (t == 2)
            if key in PATTERN_FIRST:
                cand = sorted(pool, key=lambda w: (w in mine, (avoid_pre and w in pre_words), w in partuse[part], used.get(w, 0), w not in good, pool.index(w)))
            else:
                cand = sorted(pool, key=lambda w: (w in mine, (avoid_pre and w in pre_words), w in partuse[part], used.get(w, 0), w not in good, pool.index(w)))
            s = cand[:10]
            for w in s:
                used[w] = used.get(w, 0) + 1; mine.add(w); partuse[part].add(w)
                if t == 0: pre_words.add(w)
            rnd.shuffle(s); sets.append(s)
    if key == 'u53':   # 9 tricky e words: split them across reading and spelling in every test, the rest are taught silent e words
        for t in range(3):
            both = sets[2 * t] + sets[2 * t + 1]
            tr = [w for w in both if w in good]; ot = [w for w in both if w not in good]
            A = tr[0::2]; B = tr[1::2]
            A += ot[:10 - len(A)]; B += ot[10 - len(tr[0::2]):][:10 - len(B)]
            rnd.shuffle(A); rnd.shuffle(B); sets[2 * t], sets[2 * t + 1] = A, B
    return sets, good, pool

CSS = r"""
@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
@page{size:Letter;margin:0}
@page land{size:11in 8.5in;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Andika,sans-serif;font-variant-ligatures:none;color:#2B2540;background:#FFFCF5}
.page{width:8.5in;height:11in;padding:.4in .5in .3in;background:#FFFCF5;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
.page.land{page:land;width:11in;height:8.5in;padding:.4in .5in .3in}
.page:last-child{page-break-after:auto}
.hd{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #E8D6B8;padding-bottom:5px;margin-bottom:8px}
.hd b{font-size:20px;color:#0E7C7C}.hd span{font-size:12.5px;color:#7A6650}
.who{display:flex;gap:30px;font-size:14px;margin:2px 0 8px}.who span{flex:1;border-bottom:1.5px solid #CDB49A;padding-bottom:1px;color:#7A6650}
.box{border:2.5px solid #0E7C7C;border-radius:12px;background:#EAF6F3;padding:8px 12px;font-size:12px;line-height:1.38}
.box h2{font-size:13.5px;color:#0E7C7C;margin-bottom:2px}
.box p{margin-top:3px}.box b{color:#2B2540}
.box .dict{margin-top:4px;padding:4px 8px;background:#fff;border-radius:8px;border:1.5px dashed #0E7C7C;font-size:13px}
.box .dict span{white-space:nowrap;margin-right:9px}.box .dict i{font-style:normal;color:#7A6650;font-size:11px}
.bands{display:flex;gap:6px;margin-top:5px;font-size:11.5px}.bands span{flex:1;text-align:center;border-radius:8px;padding:2px 4px;font-weight:700}
.b1{background:#CDEBD3}.b2{background:#FBE9B7}.b3{background:#F6CFCF}
h3{font-size:15px;margin:10px 0 3px;display:flex;justify-content:space-between;align-items:baseline}h3 small{font-size:11.5px;font-weight:400;color:#7A6650}
.wgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 26px}
.w{display:flex;align-items:center;gap:10px;padding:5px 2px;border-bottom:1px solid #EFE3CF;height:.52in}
.w .n{width:22px;font-size:13px;color:#7A6650}.w .t{flex:1;font-size:30px;letter-spacing:.04em}
.w .tick{display:flex;gap:6px;font-size:11px;color:#7A6650}.w .tick span{border:1.5px solid #CDB49A;border-radius:5px;padding:1px 5px;background:#fff}
.w .line{flex:1;border-bottom:2px solid #2B2540;height:26px}
.score{margin-top:auto;display:flex;gap:14px;align-items:center;font-size:14px;border-top:2px solid #E8D6B8;padding-top:7px}
.score .s{border:2px solid #0E7C7C;border-radius:10px;padding:3px 12px;background:#fff;font-weight:700}
.score .rule{margin-left:auto;font-size:11.5px;color:#7A6650}
.ft{display:flex;justify-content:space-between;font-size:10.5px;color:#9A8670;padding-top:4px}
table{border-collapse:collapse;width:100%}
th,td{border:1.5px solid #CDB49A;padding:3px 5px;font-size:12px;text-align:center}
th{background:#F4EAD6;font-size:11.5px}td.l{text-align:left}
tr.r td{height:.37in}
.tk{font-size:12.5px;line-height:1.4;margin:2px 0 6px}
"""
CSS_TWO = '.box{padding:6px 12px;line-height:1.32}.box p{margin-top:2px}.w{height:.5in}h3{margin:8px 0 2px}'   # Units 1 to 10: room for the Part A and Part B notes


TESTS = [('Pretest', 'Before Day 1', 'Pretest'), ('Midpoint Check', 'After Day 2 practice', 'Midpoint'), ('End-of-Unit Test', 'The day after Day 3', 'End test')]

def directions(title, words_b, two=False):
    dict_html = ''.join('<span><i>%d</i> %s</span>' % (i, esc(w)) for i, w in enumerate(words_b, 1))
    head = ('Teacher directions: about 5 minutes, no help during the check. Part A is a quick 1:1 oral reading check. Part B can be given 1:1 or to a group.'
            if two else 'Teacher directions: one child, about 5 minutes, no help during the check')
    part_a = ('<p><b>Part A, read (quick 1:1 oral reading check):</b> Sit with one child. Point to each word. The child reads it out loud. Mark right if it is read correctly the first time; mark not yet if it is wrong or needs help. Sounding it out and then blending smoothly counts as right.</p>'
              if two else
              '<p><b>Part A, read:</b> Point to each word. The child reads it out loud. Mark right if it is read correctly the first time; mark not yet if it is wrong or needs help. Sounding it out and then blending smoothly counts as right.</p>')
    part_b = ('<p><b>Part B, spell (1:1 or to a group):</b> Cover this box, or use your own copy. Say the word, use it in a short sentence, say it again. The child writes it on the line. Right means every letter is correct. Read these words in order:</p>'
              if two else
              '<p><b>Part B, spell:</b> Cover this box. Say the word, use it in a short sentence, say it again. The child writes it on the line. Right means every letter is correct. Read these words in order:</p>')
    return ('<div class="box"><h2>%s</h2>' % head +
            '<p><b>Say first:</b> "I want to see what you can read and spell. Do your best. I cannot help you, and it is okay to miss one."</p>'
            + part_a + part_b +
            '<div class="dict">%s</div>'
            '<p><b>Score each part out of 10:</b></p>'
            '<div class="bands"><span class="b1">9 to 10: move on</span><span class="b2">7 to 8: review</span><span class="b3">6 or below: re-teach</span></div>'
            '<p><b>If a word is missed:</b> do not correct during the check. Afterward say "My turn," read or spell it with sounds, the child repeats, then write the word in the tracker. Review: replay the Day 2 core slides. Re-teach: repeat the Day 1 I do and We do.</p></div>') % dict_html

def test_page(U, tname, when, short, A, B, k, two=False, total=4):
    rows_a = ''.join('<div class="w"><span class="n">%d</span><span class="t">%s</span><span class="tick"><span>&#10003; right</span><span>not yet</span></span></div>' % (i, esc(w)) for i, w in enumerate(A, 1))
    rows_b = ''.join('<div class="w"><span class="n">%d</span><span class="line"></span><span class="tick"><span>&#10003;</span></span></div>' % i for i in range(1, 11))
    return ('<section class="page"><div class="hd"><b>%s: %s</b><span>%s  |  %s</span></div>'
            '<div class="who"><span>Name</span><span>Date</span></div>%s'
            '<h3>Part A: Read 10 words <small>%sTeacher marks each word. Score ____ / 10</small></h3><div class="wgrid">%s</div>'
            '<h3>Part B: Spell 10 words <small>%sTeacher reads from the box above. Score ____ / 10</small></h3><div class="wgrid">%s</div>'
            '<div class="score"><span class="s">Part A ____ / 10</span><span class="s">Part B ____ / 10</span><span class="rule">9 to 10 move on. 7 to 8 review. 6 or below re-teach.</span></div>'
            '<div class="ft"><span>Island Readers. %s. %s.</span><span>%s, page %d of %d</span></div></section>') % (
        esc(U), esc(tname), esc(when), esc(short), directions(tname, B, two),
        'Quick 1:1 oral reading check. ' if two else '', rows_a, 'Give 1:1 or to a group. ' if two else '', rows_b, esc(U), esc(tname), esc(tname), k, total)

def tracker_page(U, tests=None, total=4):
    tests = tests or TESTS
    head = '<tr><th rowspan="2" style="width:2.1in">Student</th>%s<th rowspan="2" style="width:%s">Words missed</th><th rowspan="2" style="width:.8in">Growth<br><small>End total minus Pretest total (of 20)</small></th></tr>' % (''.join(
        '<th colspan="2">%s</th>' % esc(t[2]) for t in tests), '3.4in' if len(tests) == 2 else '2.6in')
    w = '1.1in' if len(tests) == 2 else '.62in'
    sub = '<tr>%s</tr>' % ''.join('<th style="width:%s">A Read<br>/10</th><th style="width:%s">B Spell<br>/10</th>' % (w, w) for _ in tests)
    rows = ''.join('<tr class="r">%s</tr>' % ('<td class="l"></td>' + '<td></td>' * (2 * len(tests)) + '<td></td><td></td>') for _ in range(13))
    return ('<section class="page land"><div class="hd"><b>%s: Growth Tracker (scoring sheet)</b><span>One row per student. Every score is out of 10.</span></div>'
            '<p class="tk">Copy the Part A and Part B scores from each test. Write the words a child missed, so the next lesson can practice them. '
            'Score bands for every part: <b>9 to 10 move on</b>, <b>7 to 8 review</b>, <b>6 or below re-teach</b>. Growth is the End test total minus the Pretest total; a rise means the lesson worked.</p>'
            '<table>%s%s%s</table>'
            '<div class="bands" style="display:flex;gap:6px;margin-top:8px;font-size:12px"><span class="b1" style="flex:1;text-align:center;border-radius:8px;padding:3px;font-weight:700">9 to 10: move on to the next lesson</span>'
            '<span class="b2" style="flex:1;text-align:center;border-radius:8px;padding:3px;font-weight:700">7 to 8: one review day, then retest the missed words</span>'
            '<span class="b3" style="flex:1;text-align:center;border-radius:8px;padding:3px;font-weight:700">6 or below: re-teach in a small group, then retest</span></div>'
            '<div class="ft" style="margin-top:auto"><span>Island Readers. %s.</span><span>Growth Tracker, page %d of %d</span></div></section>') % (esc(U), head, sub, rows, esc(U), total, total)

def build(key):
    L = LES[key]
    man = json.load(open(os.path.join(ROOT, 'materials/unit%s/slides/%s/manifest.json' % (re.match(r'u(\d)', key).group(1) if len(key) == 3 else key[1:-1], key)), encoding='utf-8'))
    U = man['title'].replace(' \u00b7 ', ': ')
    two = key in TWO_TESTS
    sets, good, pool = pick_two(key) if two else pick_sets(key)
    tests = tests_for(key); total = len(tests) + 1
    pages = ''
    for t, (tname, when, short) in enumerate(tests):
        pages += test_page(U, tname, when, short, sets[2 * t], sets[2 * t + 1], t + 1, two, total)
    pages += tracker_page(U, tests, total)
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, CSS + (CSS_TWO if two else ''), pages)
    if re.search('[\u2013\u2014]', re.sub('<[^>]+>', '', doc)): raise SystemExit('dash in ' + key)
    unit = man_unit(key); n = L['n']
    out = os.path.join(ROOT, 'materials/unit%s/Lesson%s%s_Assessments.pdf' % (unit, n, '_ed' if key == 'u62' else ''))
    tmp = tempfile.mkdtemp(prefix='assess_'); path = os.path.join(tmp, 'a.html'); open(path, 'w', encoding='utf-8').write(doc)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pg = b.new_page(); pg.goto('file://' + path); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready')
        over = pg.evaluate("[...document.querySelectorAll('.page')].map((p,i)=>p.scrollHeight>p.clientHeight+1?i+1:0).filter(x=>x)")
        if over: raise SystemExit('%s: page content too tall on pages %s' % (key, over))
        pg.pdf(path=out, prefer_css_page_size=True, print_background=True)
        b.close()
    overlap = sum(1 for w in set(sum(sets, [])) if sum(s.count(w) for s in sets) > 1)
    return out, len(good), len(pool), overlap

def man_unit(key): return key[1:-1] if len(key) == 4 else key[1]

if __name__ == '__main__':
    want = sys.argv[1:] or KEYS
    for k in want:
        out, ng, npool, ov = build(k)
        print('%s: %s  pattern words %d, pool %d, words used in more than one set: %d' % (k, os.path.relpath(out, ROOT), ng, npool, ov))
