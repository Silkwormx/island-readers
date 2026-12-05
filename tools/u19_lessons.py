# Original Unit 19 lesson content (Suffixes). Not copied from any program.
# Skills follow the Island Readers 22-unit map / UFLI order after Silent Letters:
# 19.1 -er, -est (comparing); 19.2 -ly, -ful. Base words need no spelling change
# (doubling, drop e, and y to i wait for Unit 20).
# Same shape as tools/u18_lessons.py.
import importlib.util, os
_spec = importlib.util.spec_from_file_location('u1012_lessons', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'u1012_lessons.py'))
_m = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_m)
S, hear, build, rhyme, which, sort, check, meet, day = _m.S, _m.hear, _m.build, _m.rhyme, _m.which, _m.sort, _m.check, _m.meet, _m.day

LESSONS = []
def add(lesson):
    LESSONS.append(lesson)

add({
    'key': 'u191', 'n': '19.1', 'unit': 19, 'name': '-er, -est',
    'storyTitle': 'The Tallest Tower',
    'blurb': 'A suffix is a word part at the end of a word. -er compares two things, as in taller. -est compares three or more, as in tallest.',
    'focus': ['est', 'er'], 'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': '-er and -est', 'keyword': 'taller',
    'rec': ['er', 'est'],
    'days': ['-er as in taller and faster', '-est as in tallest and fastest', 'Mix -er and -est'],
    'meet': [
        meet('zip', 'u191_m1', 'taller', ['tall', 'taller', 'fast', 'faster'],
             '-er compares two things, as in taller.', 'Tall. Taller. Add -er to compare two things. My tower is taller than yours. Tall, taller.'),
        meet('frill', 'u191_m2', 'tallest', ['tall', 'taller', 'tallest'],
             '-est compares three or more, as in tallest.', 'Tall, taller, tallest. Add -est to compare three or more things. The tallest one wins. Tall, taller, tallest.'),
        meet('zip', 'u191_m3', 'fastest', ['fast', 'faster', 'fastest'],
             'Read the base word, then the suffix.', 'Read the base word first, then the suffix. Fast, faster, fastest. Long, longer, longest.'),
    ],
    'chant': ['Tall, taller, tallest,', 'small, smaller, smallest!', 'Fast, faster, fastest,', 'my snack is the best!'],
    'hear': [
        hear('taller', 'tallest', 'tall'), hear('faster', 'fastest', 'fast'),
        hear('longest', 'longer', 'long'), hear('smaller', 'smallest', 'small'),
        hear('louder', 'loudest', 'loud'), hear('coldest', 'colder', 'cold'),
        hear('darker', 'darkest', 'dark'), hear('softest', 'softer', 'soft'),
    ],
    'build': [
        build('taller', 'tall', 'er', 'tell', 'est'), build('fastest', 'fast', 'est', 'fist', 'er'),
        build('longer', 'long', 'er', 'lung', 'est'), build('smallest', 'small', 'est', 'smell', 'er'),
        build('louder', 'loud', 'er', 'lid', 'est'), build('coldest', 'cold', 'est', 'colt', 'er'),
    ],
    'chains': [['tall', 'taller', 'tallest'], ['fast', 'faster', 'fastest']],
    'scramble': ['taller', 'faster', 'longest', 'smallest', 'louder', 'coldest'],
    'feed': ['taller', 'tallest', 'faster', 'fastest', 'longer', 'longest', 'smaller', 'smallest', 'louder', 'coldest'],
    'sentences': [
        S('Zip built a tall sand tower.'), S('Frill built a taller one.'),
        S('A crab built the tallest tower of all.'), S('The wind got stronger.'),
        S('The crab has the loudest laugh.'), S('That crab is the fastest builder on the sand.'),
    ],
    'fishLabel': 'ends with -er or -est',
    'fishYes': ['taller', 'tallest', 'faster', 'fastest', 'longer', 'longest', 'smaller', 'smallest', 'louder', 'coldest'],
    'fishNo': ['tall', 'fast', 'long', 'small', 'loud', 'cold'],
    'bins': [{'id': 'er', 'label': '-er  two'}, {'id': 'est', 'label': '-est  three or more'}],
    'whichChoices': ['er', 'est', 'ly'],
    'whichLabel': 'Tap the suffix.',
    'which': [
        which('taller', 'er'), which('faster', 'er'), which('longer', 'er'), which('louder', 'er'),
        which('tallest', 'est'), which('fastest', 'est'), which('longest', 'est'), which('coldest', 'est'),
    ],
    'rhyme': [
        rhyme('taller', 'smaller', 'tallest', 'longer'), rhyme('longest', 'strongest', 'longer', 'loudest'),
        rhyme('coldest', 'boldest', 'colder', 'fastest'), rhyme('louder', 'prouder', 'loudest', 'softer'),
        rhyme('darker', 'marker', 'darkest', 'taller'), rhyme('faster', 'plaster', 'fastest', 'longer'),
    ],
    'sort': [
        sort('taller', 'er'), sort('faster', 'er'), sort('longer', 'er'), sort('louder', 'er'),
        sort('tallest', 'est'), sort('fastest', 'est'), sort('longest', 'est'), sort('coldest', 'est'),
    ],
    'check': [
        check('taller', 'tallest', 'tall'), check('fastest', 'faster', 'fast'), check('longer', 'longest', 'long'),
        check('smallest', 'smaller', 'small'), check('louder', 'loudest', 'loud'), check('coldest', 'colder', 'cold'),
        check('darker', 'darkest', 'dark'), check('softest', 'softer', 'soft'), check('stronger', 'strongest', 'strong'),
        check('quickest', 'quicker', 'quick'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['taller', 'tallest', 'faster', 'fastest', 'longer', 'longest', 'smaller', 'smallest', 'louder', 'coldest'],
    'bellExtra': ['taller', 'tallest', 'faster', 'fastest', 'longer', 'longest', 'smaller', 'smallest', 'louder', 'coldest'],
    'story': [
        S('Zip built a tall sand tower.'),
        S('Frill built a taller one, with shells on top.'),
        S('Then a crab built the tallest tower of all!'),
        S('"That is the fastest crab on the beach," said Zip.'),
        S('The wind got stronger, and the towers got smaller.'),
        S('Now the crab has the smallest tower and the loudest laugh.'),
    ],
    'dayPlan': [
        day('Day 1', '-er as in taller and faster', 'A suffix is a part at the end of a word. -er compares two things. Read the base word, then the suffix: tall, taller.',
            ['taller', 'faster', 'longer', 'smaller'], ['louder', 'colder', 'darker'],
            ['taller', 'faster', 'longer', 'smaller', 'louder', 'darker'], ['taller', 'faster', 'longer', 'smaller'],
            ['tall', 'taller', 'fast', 'faster', 'long', 'longer'],
            [['-er', ['taller', 'faster', 'longer', 'smaller', 'louder']]]),
        day('Day 2', '-est as in tallest and fastest', '-est compares three or more things. Read the base word, then the suffix: tall, tallest.',
            ['tallest', 'fastest', 'longest', 'smallest'], ['loudest', 'coldest', 'darkest'],
            ['tallest', 'fastest', 'longest', 'smallest', 'coldest', 'darkest'], ['tallest', 'fastest', 'longest', 'smallest'],
            ['taller', 'tallest', 'faster', 'fastest', 'longer', 'longest'],
            [['-est', ['tallest', 'fastest', 'longest', 'smallest', 'coldest']]]),
        day('Day 3', 'Mix -er and -est', '-er compares two. -est compares three or more. Tall, taller, tallest.',
            ['taller', 'tallest', 'faster', 'fastest'], ['longer', 'longest', 'louder', 'coldest'],
            ['taller', 'tallest', 'faster', 'fastest', 'longer', 'longest'], ['taller', 'tallest', 'faster', 'fastest'],
            ['tall', 'taller', 'tallest', 'cold', 'colder', 'coldest'],
            [['-er', ['taller', 'faster', 'longer', 'louder']], ['-est', ['tallest', 'fastest', 'longest', 'coldest']]]),
    ],
})

add({
    'key': 'u192', 'n': '19.2', 'unit': 19, 'name': '-ly, -ful',
    'storyTitle': 'The Helpful Gull',
    'blurb': '-ly tells how something is done, as in slowly and softly. -ful means full of, as in helpful and careful.',
    'focus': ['ful', 'ly'], 'focusKind': 'suffix', 'vowels': 'aeiou',
    'label': '-ly and -ful', 'keyword': 'helpful',
    'rec': ['ly', 'ful'],
    'days': ['-ly as in slowly and softly', '-ful as in helpful and careful', 'Mix -ly and -ful'],
    'meet': [
        meet('zip', 'u192_m1', 'slowly', ['slow', 'slowly', 'soft', 'softly'],
             '-ly tells how, as in slowly.', 'Slow. Slowly. Add -ly to tell how something is done. The turtle walks slowly. Slow, slowly.'),
        meet('frill', 'u192_m2', 'helpful', ['help', 'helpful', 'care', 'careful'],
             '-ful means full of, as in helpful.', 'Help. Helpful. -ful means full of. A helpful friend is full of help. Help, helpful. Care, careful.'),
        meet('zip', 'u192_m3', 'quickly', ['quickly', 'playful', 'loudly', 'thankful'],
             'Read the base word, then the suffix.', 'Read the base word first, then the suffix. Quick, quickly. Play, playful. Loud, loudly. Thank, thankful.'),
    ],
    'chant': ['Slowly, softly,', 'tiptoe through the hall.', 'Helpful, careful,', 'catch that ball!'],
    'hear': [
        hear('slowly', 'slow', 'slower'), hear('quickly', 'quick', 'quicker'),
        hear('softly', 'soft', 'softer'), hear('loudly', 'loud', 'louder'),
        hear('helpful', 'help', 'helper'), hear('careful', 'care', 'cared'),
        hear('playful', 'play', 'player'), hear('thankful', 'thank', 'thanked'),
    ],
    'build': [
        build('slowly', 'slow', 'ly', 'slew', 'ful'), build('quickly', 'quick', 'ly', 'quack', 'ful'),
        build('helpful', 'help', 'ful', 'held', 'ly'), build('careful', 'care', 'ful', 'core', 'ly'),
        build('softly', 'soft', 'ly', 'sift', 'ful'), build('playful', 'play', 'ful', 'plan', 'ly'),
    ],
    'chains': [['slow', 'slowly', 'quickly'], ['help', 'helpful', 'careful']],
    'scramble': ['slowly', 'quickly', 'softly', 'helpful', 'careful', 'playful'],
    'feed': ['slowly', 'quickly', 'softly', 'loudly', 'sadly', 'helpful', 'careful', 'playful', 'cheerful', 'thankful'],
    'sentences': [
        S('A gull flew slowly over the dock.'), S('It was a helpful gull.'),
        S('The fish landed softly on a hat.'), S('Zip quickly hid his hat.'),
        S('Frill was careful on the dock.'), S('The gull was playful in the wind.'),
    ],
    'fishLabel': 'ends with -ly or -ful',
    'fishYes': ['slowly', 'quickly', 'softly', 'loudly', 'sadly', 'helpful', 'careful', 'playful', 'cheerful', 'thankful'],
    'fishNo': ['slow', 'quick', 'help', 'care', 'play', 'thank'],
    'bins': [{'id': 'ly', 'label': '-ly  how'}, {'id': 'ful', 'label': '-ful  full of'}],
    'whichChoices': ['ly', 'ful', 'er'],
    'whichLabel': 'Tap the suffix.',
    'which': [
        which('slowly', 'ly'), which('quickly', 'ly'), which('softly', 'ly'), which('loudly', 'ly'),
        which('helpful', 'ful'), which('careful', 'ful'), which('playful', 'ful'), which('thankful', 'ful'),
    ],
    'rhyme': [
        rhyme('sadly', 'badly', 'sadder', 'softly'), rhyme('loudly', 'proudly', 'louder', 'slowly'),
        rhyme('neatly', 'sweetly', 'nicely', 'neater'), rhyme('boldly', 'coldly', 'bolder', 'kindly'),
        rhyme('quickly', 'thickly', 'quicker', 'sadly'), rhyme('slowly', 'lowly', 'slower', 'loudly'),
    ],
    'sort': [
        sort('slowly', 'ly'), sort('quickly', 'ly'), sort('softly', 'ly'), sort('loudly', 'ly'),
        sort('helpful', 'ful'), sort('careful', 'ful'), sort('playful', 'ful'), sort('thankful', 'ful'),
    ],
    'check': [
        check('slowly', 'slow', 'slower'), check('quickly', 'quick', 'quicker'), check('softly', 'soft', 'softer'),
        check('loudly', 'loud', 'louder'), check('sadly', 'sad', 'sadder'), check('helpful', 'help', 'helper'),
        check('careful', 'care', 'cared'), check('playful', 'play', 'player'), check('cheerful', 'cheer', 'cheered'),
        check('thankful', 'thank', 'thanked'),
    ],
    'heart': [],
    'newWords': [],
    'pics': ['slowly', 'quickly', 'softly', 'loudly', 'sadly', 'helpful', 'careful', 'playful', 'cheerful', 'thankful'],
    'bellExtra': ['slowly', 'quickly', 'softly', 'loudly', 'sadly', 'helpful', 'careful', 'playful', 'cheerful', 'thankful'],
    'story': [
        S('A gull flew slowly over the dock.'),
        S('It was a helpful gull, but not a careful one.'),
        S('It dropped a fish, and the fish landed softly on Zip\'s hat.'),
        S('"How thankful you must be," said Frill with a grin.'),
        S('Zip thanked the gull kindly.'),
        S('Then he quickly hid his hat in a bucket.'),
    ],
    'dayPlan': [
        day('Day 1', '-ly as in slowly and softly', '-ly tells how something is done. Read the base word, then the suffix: slow, slowly.',
            ['slowly', 'quickly', 'softly', 'loudly'], ['sadly', 'kindly', 'neatly'],
            ['slowly', 'quickly', 'softly', 'loudly', 'sadly', 'kindly'], ['slowly', 'quickly', 'softly', 'loudly'],
            ['slow', 'slowly', 'quick', 'quickly', 'soft', 'softly'],
            [['-ly', ['slowly', 'quickly', 'softly', 'loudly', 'sadly']]]),
        day('Day 2', '-ful as in helpful and careful', '-ful means full of. Read the base word, then the suffix: help, helpful.',
            ['helpful', 'careful', 'playful', 'cheerful'], ['thankful', 'hopeful', 'useful'],
            ['helpful', 'careful', 'playful', 'cheerful', 'thankful', 'hopeful'], ['helpful', 'careful', 'playful', 'thankful'],
            ['help', 'helpful', 'care', 'careful', 'play', 'playful'],
            [['-ful', ['helpful', 'careful', 'playful', 'cheerful', 'thankful']]]),
        day('Day 3', 'Mix -ly and -ful', '-ly tells how. -ful means full of. Find the base word, then read the suffix.',
            ['slowly', 'helpful', 'quickly', 'careful'], ['softly', 'playful', 'loudly', 'thankful'],
            ['slowly', 'helpful', 'quickly', 'careful', 'softly', 'playful'], ['slowly', 'helpful', 'quickly', 'careful'],
            ['slow', 'slowly', 'help', 'helpful', 'quick', 'quickly'],
            [['-ly', ['slowly', 'quickly', 'softly', 'loudly']], ['-ful', ['helpful', 'careful', 'playful', 'thankful']]]),
    ],
})
