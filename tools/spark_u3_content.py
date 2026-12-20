"""Unit 3 (Digraphs) SPARK slide content, Lessons 3.1 and 3.2 (Dec 7, 2026).
Student-facing words are checked against the app's own lists up to each lesson (Units 1 to 3 in data_u123.js), plus heart words."""

UNIT = dict(num=3, kicker='Unit 3 Digraphs', out='materials/unit3', art='img/slides/u3', pdf=True,
            data='data_u123.js', allow_from=['data_u123.js'], rule=False)
WB = lambda a: [(a, 'Look, read, circle'), (a + 1, 'Read, trace, write'), (a + 2, 'Read and sort, then Finish the sentence (page %d)' % (a + 3))]
BLENDS = [('cl', 'clap'), ('fl', 'flag'), ('cr', 'crab'), ('dr', 'drum'), ('st', 'stop'), ('nd', 'hand'), ('mp', 'lamp')]

LESSONS = [
  dict(key='u31', n='3.1', unit=3, name='sh, ch, th', kind='grapheme', pos='any', heart='want', heartSentence='I want a dish of chips.',
       setupArt='u31_setup', setupSide='right', jokeArt='u31_joke',
       song=dict(title='The Chef on the Ship', cover='img/u31-song-cover.jpg', href='#/u3/u31/trail/song'), workbook=WB(2),
       focus={'sh': dict(g='sh', say='sh', mouths=['sh'], kw='ship', bank=['shop', 'fish', 'shed', 'dish', 'wish', 'shut']),
              'ch': dict(g='ch', say='ch', mouths=['ch'], kw='chick', bank=['chip', 'much', 'chop', 'rich', 'chat', 'chick']),
              'th': dict(g='th', say='th', mouths=['th'], kw='thumb', bank=['thin', 'path', 'math', 'moth', 'thumb'])},
       days=[
         dict(focus=['sh'], mission='Get on the ship. Find the fish dish.', review=BLENDS[:6], reviewWords=['flag', 'crab', 'stop', 'hand', 'drum', 'clap'],
              mixed=['wish', 'shop', 'cash', 'fish', 'shut', 'mash', 'ship', 'dish'], timer=['shed', 'fish', 'shop', 'wish', 'ship', 'cash'],
              mystery=dict(word='fish', clue='It ends with sh. It can swim.'),
              sentences=['The ship is in the shed.', 'I wish I had a fish.'], silly=dict(a='The fish is in a dish.', b='The dish is in a fish.', silly='b')),
         dict(focus=['ch'], mission='Chips for lunch! Who will get them first?', review=[('sh', 'ship')] + BLENDS[:5], reviewWords=['dish', 'shut', 'wish', 'cash', 'shed', 'shop'],
              mixed=['chop', 'fish', 'much', 'chin', 'shed', 'rich', 'chat', 'shut'], timer=['chip', 'chin', 'much', 'chat', 'rich', 'chop'],
              fix=dict(word='chip', wrong='cip', missing='h'), sentences=['I put chips in a dish.', 'Then we chat and munch.'],
              joke=[dict(who='Zip', text='I want a chip!', x=40, y=10, tail='down'),
                    dict(who='Fish', text='I want a chip! Munch!', x=780, y=30, tail='down', tr=True)]),
         dict(focus=['th'], label='th, then mix', mission='Follow the moth down the path. Then read the story.',
              review=[('sh', 'ship'), ('ch', 'chin'), ('cl', 'clap'), ('st', 'stop'), ('nd', 'hand')], reviewWords=['chop', 'fish', 'much', 'shed', 'chin', 'wish'],
              sort=dict(bins=[('sh', 'sh'), ('ch', 'ch'), ('th', 'th')], words=[['moth', 'th'], ['ship', 'sh'], ['chip', 'ch'], ['path', 'th'], ['dish', 'sh'], ['much', 'ch']]),
              mixed=['math', 'chip', 'thin', 'shop', 'bath', 'chat', 'moth', 'cash'], timer=['path', 'thin', 'chin', 'moth', 'shut', 'math'],
              mystery=dict(word='moth', clue='It ends with th. It flaps to the lamp at night.'),
              chain=['ship', 'shop', 'chop', 'chip', 'chin', 'thin'], sentences=['That moth is on the path.', 'This math is fun.'], story=True),
       ]),
  dict(key='u32', n='3.2', unit=3, name='ck and wh', kind='grapheme', pos='any', heart='who', heartSentence='Who is stuck in the mud?',
       setupArt='u32_setup', setupSide='right', jokeArt='u32_joke',
       song=dict(title='Which Clock Is Quacking?', cover='img/u32-song-cover.jpg', href='#/u3/u32/trail/song'), workbook=WB(6),
       focus={'ck': dict(g='ck', say='k', mouths=['k'], kw='duck', bank=['sock', 'back', 'kick', 'rock', 'neck', 'pack']),
              'wh': dict(g='wh', say='w', mouths=['w'], kw='whip', bank=['whip', 'when', 'which', 'whiz'])},
       days=[
         dict(focus=['ck'], mission='A duck took a sock. Get it back!', review=[('sh', 'ship'), ('ch', 'chin'), ('th', 'bath'), ('fl', 'flag'), ('cr', 'crab'), ('st', 'stop')],
              reviewWords=['chop', 'path', 'fish', 'much', 'thin', 'shed'],
              mixed=['kick', 'sock', 'luck', 'back', 'deck', 'tick', 'rock', 'pack'], timer=['duck', 'sock', 'neck', 'sack', 'pick', 'luck'],
              mystery=dict(word='sock', clue='It ends with ck. It goes on a foot.'),
              sentences=['The duck is on the rock.', 'Pick up the sock.'], silly=dict(a='The duck has a sock.', b='The sock has a duck.', silly='b')),
         dict(focus=['wh'], mission='Which duck is it? Ask with wh.', review=[('ck', 'duck'), ('sh', 'ship'), ('ch', 'chin'), ('th', 'bath'), ('nd', 'hand')],
              reviewWords=['kick', 'back', 'rock', 'neck', 'pack', 'tick'],
              mixed=['when', 'duck', 'whip', 'which', 'sock', 'whiz', 'kick', 'back'], timer=['whip', 'when', 'which', 'whiz', 'deck', 'luck'],
              fix=dict(word='duck', wrong='duc', missing='k'), sentences=['When can we get a snack?', 'Which sack is black?'],
              joke=[dict(who='Frill', text='Which duck has the sock?', x=40, y=10, tail='down'),
                    dict(who='Duck', text='Not this duck! Quack!', x=780, y=30, tail='down', tr=True)]),
         dict(focus=[], label='Mix all digraphs', mission='Sort the digraphs. Then read The Duck and the Sock.',
              review=[('sh', 'ship'), ('ch', 'chin'), ('th', 'bath'), ('ck', 'duck'), ('wh', 'whip')], reviewWords=['which', 'sock', 'moth', 'chip', 'when', 'fish'],
              sort=dict(bins=[('ck', 'ck'), ('wh', 'wh'), ('sh', 'sh'), ('ch', 'ch')], words=[['duck', 'ck'], ['when', 'wh'], ['fish', 'sh'], ['chin', 'ch'], ['rock', 'ck'], ['whip', 'wh'], ['shop', 'sh'], ['much', 'ch']]),
              mixed=['whiz', 'chop', 'neck', 'path', 'when', 'dish', 'kick', 'chat'], timer=['sack', 'which', 'thin', 'shut', 'pick', 'whip'],
              mystery=dict(word='duck', clue='It ends with ck. It says quack.'),
              chain=['back', 'pack', 'pick', 'kick', 'tick', 'tack', 'sack', 'sock'], sentences=['Where is the clock?', 'Who is stuck in the mud?'], story=True),
       ]),
]
