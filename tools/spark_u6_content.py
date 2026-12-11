"""Unit 6 (Endings) SPARK slide content. Lesson 6.2, -ed (first unit after the Unit 2 sample, Dec 7, 2026).
Revised Dec 7 (Justine): sounds taught in the order /ed/, /d/, /t/; spelling is the main focus (anchor slide, spell routine, daily dictation with
stages of help, mistake-fix slides). No doubled-letter or dropped-e words in spelling work (those rules are Unit 20). Each day is a 'seq' of slide tokens.
Every student-facing line is checked by tools/build_spark_slides.py against what has been taught by Lesson 6.2
(Units 1 to 5 words, Unit 6 lists, decodable closed and silent e syllables with -s, -es, -ed). Word lists are in mixed order on purpose.
IR-64 (Dec 11, 2026): teacher-led upgrade for the -ed sample kit. Each day now has an agenda slide and an agenda strip
(Warm-up, Learn, Practice Together, Your Turn, Wrap-up; the SPARK chip stays at the top), I-do think-aloud slides
(model:<word>), ears-only and movement rounds, listen-and-point (same job as Zip's Check), build, Beat Zip, picture reveal,
a private quick check, a word wall, and a sticker on Kudos. 'core' lists the slides of the 10-minute lesson in the Teacher Guide.
Kept from the older Nov 21 deck: Day map, Ears only, Listen and point, Move break, Build it, the 3-column word list."""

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
    key='u62', n='6.2', unit=6, name='-ed', pos='end', kind='suffix', spell=True, hl=['ed'], agenda=True, notesPdf='Lesson6.2_ed_Teacher_Notes.pdf',
    heart='for', heartSentence='Frill swapped a snack for the kite.',
    setupArt='u62_setup', setupSide='right', jokeArt='u62_joke',
    song=dict(title='Yesterday Was Silly', cover='img/u62-song-cover.jpg', href='#/u6/u62/trail/song'),
    onyourown=[('Practice page: Day 1', 'Match, circle, add the ending, then read and draw'),
               ('Practice page: Day 2', 'Circle, sort into /ed/ /d/ /t/, build, then pick the sentence'),
               ('Practice page: Day 3', 'Read the story, answer yes or no, then spell it')],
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
           seq=['setup', 'agenda', 'warm', 'quick',
                'meaning', 'anchor', 'teach:ed', 'model:landed', 'teach:d', 'model:filled', 'heart', 'routine',
                'ears', 'read:ed', 'read:d', 'clap', 'move', 'cover', 'point:0', 'reveal:0', 'sent:1', 'mixed',
                'dict:0', 'fix:0', 'fix:1', 'check:0',
                'song', 'reflect', 'kudos'],
           core=['setup', 'agenda', 'warm', 'meaning', 'anchor', 'teach:ed', 'model:landed', 'teach:d', 'routine', 'ears', 'move', 'dict:0', 'check:0', 'reflect', 'kudos'],
           agenda=dict(warm='Sounds we know', learn='e d says /ed/ and /d/', together='Listen, read, and move', yourturn='Spell it, then a quick check', wrap='Song and a sticker'),
           ears=dict(cards=['ed', 'd'], words=['landed', 'filled', 'rested', 'yelled', 'melted', 'spilled']),
           move=dict(cards=['ed', 'd'], words=['handed', 'smelled', 'lifted', 'filled', 'rested', 'yelled']),
           point=[[('landed', ['lands', 'landed', 'land']), ('fill', ['filled', 'fills', 'fill']), ('rested', ['rest', 'rested', 'rests'])]],
           reveal=[('The kite landed on the sand.', 'img/u62_p06.webp')],
           check=[['melted', 'spilled', 'handed']],
           sticker=('img/u5_c_kite.webp', 'Day 1 sticker: the kite!'),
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
           seq=['setup', 'agenda', 'warm', 'quick', 'cumul',
                'anchor', 'teach:t', 'model:jumped', 'rule', 'model:packed',
                'ears', 'read:t', 'move', 'sort', 'build:0', 'beat:0', 'heart', 'cover', 'timer', 'sent:0', 'sent:1', 'joke',
                'dict:0', 'dict:1', 'fix:0', 'fix:1', 'check:0',
                'song', 'reflect', 'kudos'],
           core=['setup', 'agenda', 'warm', 'anchor', 'teach:t', 'model:jumped', 'rule', 'ears', 'sort', 'beat:0', 'dict:1', 'check:0', 'reflect', 'kudos'],
           agenda=dict(warm='Review /ed/ and /d/', learn='e d says /t/, and the rule', together='Sort, build, and Beat Zip', yourturn='Spell it, then a quick check', wrap='Song and a sticker'),
           cumul=['cake', 'ring', 'pink', 'dishes', 'shop', 'chin'],
           ears=dict(cards=['ed', 'd', 't'], words=['jumped', 'landed', 'filled', 'packed', 'rested', 'yelled']),
           move=dict(cards=['ed', 'd', 't'], words=['helped', 'melted', 'smelled', 'wished', 'handed', 'fixed']),
           build=[['help', 'land', 'fill']],
           beat=[[('jumped', 'jump ... ed (two beats)', False), ('filled', 'filled', True), ('packed', 'pack ... ed (two beats)', False),
                  ('rested', 'rested', True), ('missed', 'missed', True), ('melted', 'meltd (no extra beat)', False)]],
           check=[['fixed', 'yelled', 'tested']],
           sticker=('img/u6pics/crab.webp', 'Day 2 sticker: the crab!'),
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
           seq=['setup', 'agenda', 'warm', 'quick',
                'anchor', 'model:handed',
                'point:0', 'beat:0', 'wordlist', 'heart', 'mixed', 'reveal:0', 'sent:0', 'story',
                'check:0', 'dict:0', 'dict:1', 'sdict:0', 'fix:0', 'fix:1',
                'song', 'reflect', 'kudos'],
           core=['setup', 'agenda', 'warm', 'anchor', 'model:handed', 'point:0', 'beat:0', 'story', 'check:0', 'dict:1', 'reflect', 'kudos'],
           agenda=dict(warm='All three sounds', learn='Remember the rule', together='Beat Zip, then the kite story', yourturn='Quick check, then spell it alone', wrap='Song and the -ed badge'),
           point=[[('fixed', ['fix', 'fixed', 'fixes']), ('melts', ['melted', 'melts', 'melt']), ('smelled', ['smells', 'smell', 'smelled'])]],
           beat=[[('handed', 'handed', True), ('wished', 'wish ... ed (two beats)', False), ('banged', 'banged', True),
                  ('lifted', 'liftt (no extra beat)', False), ('bumped', 'bumped', True), ('yelled', 'yell ... ed (two beats)', False)]],
           reveal=[('Zip and Frill hunted for the kite.', 'img/u62_p08.webp')],
           check=[['smelled', 'missed', 'ended']],
           sticker=('img/zf/frill-cheer.webp', 'You earned the -ed badge!'),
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
