"""Unit 6 (Endings) SPARK slide content. Lesson 6.2, -ed (first unit after the Unit 2 sample, Dec 7, 2026).
Revised Dec 7 (Justine): sounds taught in the order /ed/, /d/, /t/; spelling is the main focus (anchor slide, spell routine, daily dictation with
stages of help, mistake-fix slides). No doubled-letter or dropped-e words in spelling work (those rules are Unit 20). Each day is a 'seq' of slide tokens.
Every student-facing line is checked by tools/build_spark_slides.py against what has been taught by Lesson 6.2
(Units 1 to 5 words, Unit 6 lists, decodable closed and silent e syllables with -s, -es, -ed). Word lists are in mixed order on purpose."""

UNIT = dict(num=6, kicker='Unit 6 Endings', out='materials/unit6', art='img/slides/u6', pdf=True,
            data='data_u6.js', allow_from=['data_u123.js', 'data_u4.js', 'data_u5.js', 'data_u6.js'], allow_upto='u62')


# Every -ed word on a slide must be listed here with the sound its ending makes (checked against a rule in the builder).
CAT = {}
for _c, _ws in {'ed': 'landed rested melted handed lifted tested ended hunted',
                'd': 'filled yelled banged spilled smelled clanged',
                't': 'jumped helped packed missed wished fixed bumped kissed stacked fished pinched huffed puffed'}.items():
    for _w in _ws.split(): CAT[_w] = _c
# read-only words in the story and joke (a letter is doubled, spelling them is Unit 20): grabbed tugged popped zipped flipped swapped spotted

LESSONS = [
  dict(
    key='u62', n='6.2', unit=6, name='-ed', pos='end', kind='suffix', spell=True, hl=['ed'],
    heart='for', heartSentence='Frill swapped a snack for the kite.',
    setupArt='u62_setup', setupSide='right', jokeArt='u62_joke',
    song=dict(title='Yesterday Was Silly', cover='img/u62-song-cover.jpg', href='#/u6/u62/trail/song'),
    onyourown=[('Lesson 6.2 word list', 'Read the /ed/ and /d/ words. Then write 3 of them: base word first, then e d'),
               ('Lesson 6.2 word list', 'Read the /t/ words to a partner. Then write 3 of them: base word first, then e d'),
               ('Gem Trail: Lesson 6.2', 'Play Hear and tap and the -ed sort, then write 3 words from the word list')],
    focus={
      'ed': dict(say='ed', mouths=['i', 'd'], kw='landed', kwpic='img/u62_p06.webp', base='land', how='Clap it: land (1) ed (2). It adds a beat.',
                 bank=['landed', 'rested', 'melted', 'handed', 'lifted', 'tested']),
      'd':  dict(say='d', mouths=['d'], kw='filled', base='fill', how='Hand on your throat: it buzzes.',
                 bank=['filled', 'yelled', 'banged', 'spilled', 'smelled', 'clanged']),
      't':  dict(say='t', mouths=['t'], kw='jumped', base='jump', how='Hand on your throat: quiet, no buzz.',
                 bank=['jumped', 'helped', 'packed', 'missed', 'wished', 'fixed']),
    },
    days=[
      dict(focus=['ed', 'd'], chips=['ed', 'd'], mission='Get the kite up. Learn the ending that adds a beat, and the one that buzzes.',
           review=[('-s', 'hats'), ('-s', 'bugs'), ('-es', 'boxes'), ('a_e', 'cake'), ('i_e', 'kite'), ('ng', 'ring'), ('nk', 'pink')],
           reviewWords=['dishes', 'rings', 'kite', 'foxes', 'cups', 'maps'],
           meaning=dict(base='land', word='landed'),
           seq=['setup', 'warm', 'quick', 'meaning', 'anchor', 'teach:ed', 'read:ed', 'clap', 'teach:d', 'read:d', 'cover', 'routine',
                'dict:0', 'fix:0', 'fix:1', 'heart', 'mixed', 'sent:0', 'sent:1', 'song', 'reflect', 'kudos'],
           clap=['landed', 'filled', 'rested', 'spilled', 'melted', 'yelled'],
           cover=['land', 'fill', 'rest', 'yell', 'melt', 'spill'],
           dict=[dict(level='add', title='Spell it with help', words=['land', 'fill', 'rest'])],
           fixes=[('landed', 'landid'), ('filled', 'filld')],
           mixed=['lifted', 'filled', 'rested', 'yelled', 'handed', 'spilled', 'melted', 'banged'],
           timer=['landed', 'filled', 'rested', 'yelled', 'melted', 'spilled'],
           sentences=['The kite landed on the sand.', 'Zip filled a box for Frill.']),
      dict(focus=['t'], chips=['ed', 'd', 't'], mission='Meet the quiet ending. Then sort and spell all three.',
           review=[('/ed/', 'landed'), ('/d/', 'filled'), ('-s', 'bugs'), ('-es', 'boxes'), ('a_e', 'cake'), ('ck', 'pack')],
           reviewWords=['landed', 'filled', 'rested', 'yelled', 'melted', 'spilled'],
           seq=['setup', 'warm', 'quick', 'teach:t', 'read:t', 'rule', 'anchor', 'sort', 'cover', 'dict:0', 'dict:1', 'fix:0', 'fix:1',
                'heart', 'mixed', 'timer', 'sent:0', 'sent:1', 'joke', 'song', 'reflect', 'kudos'],
           cover=['jump', 'pack', 'help', 'fix', 'miss', 'wish'],
           sort=dict(bins=[('ed', '/ed/'), ('d', '/d/'), ('t', '/t/')], words=['landed', 'jumped', 'filled', 'rested', 'packed', 'yelled']),
           dict=[dict(level='add', title='Spell it with help', words=['jump', 'pack', 'help']),
                 dict(level='say', title='Spell it: your turn', words=['packed', 'filled', 'landed', 'jumped'])],
           fixes=[('jumped', 'jumpt'), ('packed', 'packt')],
           mixed=['packed', 'handed', 'filled', 'missed', 'lifted', 'jumped', 'yelled', 'wished'],
           timer=['jumped', 'rested', 'helped', 'filled', 'fixed', 'melted'],
           sentences=['Zip jumped and jumped on the bed.', 'Frill packed a bag and helped Zip.'],
           joke=[dict(who='Frill', text='The crab pinched the kite!', x=730, y=0, tail='down', tr=True),
                 dict(who='Crab', text='And the kite pinched the crab!', x=40, y=120, tail='down', tr=True)]),
      dict(focus=[], chips=['ed', 'd', 't'], label='Spell and read', mission='Spell every -ed word right. Then read the kite story.',
           review=[('/ed/', 'landed'), ('/d/', 'filled'), ('/t/', 'jumped'), ('-s', 'hats'), ('-es', 'dishes'), ('i_e', 'kite')],
           reviewWords=['melted', 'wished', 'banged', 'handed', 'bumped', 'tested'],
           seq=['setup', 'warm', 'quick', 'anchor', 'dict:0', 'dict:1', 'sdict:0', 'fix:0', 'fix:1', 'mixed', 'heart', 'sent:0',
                'story', 'song', 'reflect', 'kudos'],
           dict=[dict(level='say', title='Spell it: your turn', words=['rested', 'jumped', 'yelled', 'helped']),
                 dict(level='alone', title='Spell it on your own', words=['fixed', 'melted', 'spilled', 'kissed', 'handed'])],
           sdict=[['Zip jumped and landed.', 'Frill filled a box for Zip.']],
           fixes=[('helped', 'helpt'), ('rested', 'restid')],
           mixed=['handed', 'yelled', 'wished', 'melted', 'banged', 'lifted', 'bumped', 'tested'],
           timer=['tested', 'banged', 'missed', 'handed', 'smelled', 'lifted'],
           sentences=['Zip fixed the string, and the kite lifted up!'],
           story=True),
    ]),
]
