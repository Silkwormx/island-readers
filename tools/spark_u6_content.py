"""Unit 6 (Endings) SPARK slide content. Lesson 6.2, -ed (first unit after the Unit 2 sample, Dec 7, 2026).
Every student-facing line is checked by tools/build_spark_slides.py against what has been taught by Lesson 6.2
(Units 1 to 5 words, Unit 6 lists, decodable closed and silent e syllables with -s, -es, -ed). Word lists are in mixed order on purpose."""

UNIT = dict(num=6, kicker='Unit 6 Endings', out='materials/unit6', art='img/slides/u6', pdf=True,
            data='data_u6.js', allow_from=['data_u123.js', 'data_u4.js', 'data_u5.js', 'data_u6.js'], allow_upto='u62')

LESSONS = [
  dict(
    key='u62', n='6.2', unit=6, name='-ed', pos='end', kind='suffix', hl=['ed'],
    heart='for', heartSentence='Frill swapped a snack for the kite.',
    setupArt='u62_setup', setupSide='right', jokeArt='u62_joke',
    song=dict(title='Yesterday Was Silly', cover='img/u62-song-cover.jpg', href='#/u6/u62/trail/song'),
    onyourown=[('Lesson 6.2 word list', 'Read it to a partner, then circle 3 words that end in /t/'),
               ('Lesson 6.2 word list', 'Read the /ed/ words, clap the two beats, then write 3 of them'),
               ('Gem Trail: Lesson 6.2', 'Play Hear and tap and the -ed sort on your own')],
    # focus = one sound of the -ed ending. Each one is taught, then gets its own practice slide.
    focus={
      't':  dict(say='t', mouths=['t'], kw='jumped', base='jump', rule='After a quiet end sound like p, k, s, sh, ch: ed says /t/.',
                 bank=['jumped', 'helped', 'packed', 'missed', 'wished', 'bumped']),
      'd':  dict(say='d', mouths=['d'], kw='filled', base='fill', rule='After a voice-on end sound like l, g, n, m, b: ed says /d/.',
                 bank=['filled', 'hugged', 'banged', 'rubbed', 'yelled', 'hummed']),
      'ed': dict(say='ed', mouths=['i', 'd'], kw='landed', kwpic='img/u62_p06.webp', base='land', rule='After t or d: ed is a whole extra beat, /ed/.',
                 bank=['landed', 'rested', 'melted', 'handed', 'lifted', 'tested']),
    },
    days=[
      dict(focus=['t', 'd'], mission='Get the kite up. Then find out what the crab did.',
           review=[('-s', 'hats'), ('-s', 'bugs'), ('-es', 'boxes'), ('a_e', 'cake'), ('i_e', 'kite'), ('ng', 'ring'), ('nk', 'pink')],
           reviewWords=['dishes', 'rings', 'kite', 'foxes', 'cups', 'maps'],
           meaning=dict(base='jump', word='jumped'),
           mixed=['hugged', 'packed', 'filled', 'missed', 'yelled', 'bumped', 'rubbed', 'helped'],
           timer=['jumped', 'filled', 'packed', 'hugged', 'wished', 'yelled'],
           mystery=dict(word='jumped', clue='It ends with ed and says /t/ at the end. Zip did it up and down on the bed.'),
           sentences=['Zip jumped and jumped on the bed.', 'Frill filled the box with shells.'],
           silly=dict(a='Zip hugged the crab.', b='The crab hugged the sand dune.', silly='b')),
      dict(focus=['ed'], mission='Sort every -ed word by the sound at the end.',
           review=[('-ed', 'jumped'), ('-ed', 'filled'), ('-s', 'bugs'), ('-es', 'boxes'), ('a_e', 'cake'), ('ck', 'pack')],
           reviewWords=['helped', 'hugged', 'missed', 'yelled', 'packed', 'rubbed'],
           beats=['landed', 'jumped', 'rested', 'filled', 'melted', 'packed'],
           mixed=['lifted', 'hugged', 'rested', 'packed', 'handed', 'filled', 'melted', 'missed'],
           timer=['landed', 'helped', 'tested', 'yelled', 'lifted', 'bumped'],
           sort=dict(bins=[('t', '/t/'), ('d', '/d/'), ('ed', '/ed/')], words=['landed', 'jumped', 'filled', 'rested', 'packed', 'hugged']),
           sentences=['The kite landed on the sand.', 'The crab grabbed the kite and rested.'],
           joke=[dict(who='Frill', text='The crab grabbed the kite!', x=730, y=0, tail='down', tr=True),
                 dict(who='Crab', text='And the kite grabbed the crab!', x=40, y=120, tail='down', tr=True)]),
      dict(focus=[], label='Mix it up', mission='Read the kite story. Then catch every -ed word.',
           review=[('-ed', 'jumped'), ('-ed', 'filled'), ('-ed', 'landed'), ('-s', 'hats'), ('-es', 'dishes'), ('i_e', 'kite')],
           reviewWords=['melted', 'wished', 'banged', 'handed', 'bumped', 'tested'],
           pairs=[('jump', 'jumped'), ('land', 'landed'), ('fill', 'filled'), ('rest', 'rested'), ('help', 'helped'), ('hug', 'hugged')],
           mixed=['handed', 'yelled', 'wished', 'melted', 'hummed', 'lifted', 'bumped', 'rubbed'],
           timer=['tested', 'banged', 'missed', 'handed', 'hummed', 'lifted'],
           fix=dict(word='jumped', wrong='jumpt', note='It sounds like /t/, but we spell the ending e d.'),
           chain=['jump', 'jumped', 'bumped', 'pumped', 'pumps', 'pump'],
           sentences=['The wind huffed and puffed.', 'Zip fixed the string, and the kite lifted up!'],
           silly=dict(a='Zip fished. Frill napped.', b='The fish fished for Zip.', silly='b'),
           story=True),
    ]),
]
