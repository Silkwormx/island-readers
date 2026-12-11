"""Unit kit data: Lesson 6.2, -ed (IR-64, Dec 11, 2026). Read by tools/build_unit_kit.py.

Everything here follows the app's own Lesson 6.2 data (data_u6.js, data_gt_u6.js) and the slide content
(tools/spark_u6_content.py): sounds taught /ed/, /d/, /t/ in that order, heart words the, a, and, for, as.
The extra-beat sound is written /ed/ everywhere, the same label the app's sort game uses (it sounds like a quick /id/).
No doubled-letter or dropped-e words are spelled (that rule is Unit 20). Every student-facing word is checked
by the builder against what has been taught by Lesson 6.2.
To make a kit for another unit, copy this file to tools/kit/<key>.py and change the data.
"""
P = {  # pictures: existing Island Readers art only. (path, object-position for wide story pages)
    'jumped': ('img/u6pics/jumped.webp', 'center'), 'filled': ('img/u6pics/filled.webp', 'center'),
    'landed': ('img/u62_p06.webp', '87% 50%'), 'lifted': ('img/u62_p02.webp', '77% 50%'), 'hunted': ('img/u62_p08.webp', '32% 50%'),
    'spilled': ('img/u2pics/spill.webp', 'center'), 'smelled': ('img/u2pics/smell.webp', 'center'), 'sniffed': ('img/u2pics/sniff.webp', 'center'),
    'planted': ('img/u2pics/plant.webp', 'center'), 'fished': ('img/u789act/act_frill_fish.webp', 'center'),
    'stacked': ('img/u789act/act_zip_blocks.webp', 'center'), 'splashed': ('img/zip-show/splash.webp', '40% 50%'),
    'camped': ('img/u2pics/camp.webp', 'center'), 'crab': ('img/u6pics/crab.webp', 'center'), 'shells': ('img/u6pics/shells.webp', 'center'),
    'kite': ('img/u5_c_kite.webp', 'center'), 'boxes': ('img/u6pics/boxes.webp', 'center'),
}

UNIT = dict(
    key='u62', lesson='6.2', unit=6, unitName='Endings', name='-ed', title='Lesson 6.2: the -ed ending',
    slides='materials/unit6/slides/u62/manifest.json', out='materials/unit6',
    files=dict(practice='Lesson6.2_ed_Independent_Practice.pdf', tests='Lesson6.2_ed_Assessments.pdf', guide='Lesson6.2_ed_Teacher_Guide.pdf'),
    sounds=[('ed', '/ed/', 'Clap 2 times', 'Base word ends in t or d: e d adds a beat.'),
            ('d', '/d/', 'Hand on throat: buzz', 'Base word ends in a buzzy (voiced) sound.'),
            ('t', '/t/', 'Tap knees: quiet', 'Base word ends in a quiet sound: p, k, s, sh, ch, f, x.')],
    heart_new=['for'], heart_review=['the', 'a', 'and', 'as', 'said', 'was'],
    words={'ed': ['landed', 'rested', 'melted', 'handed', 'lifted', 'tested', 'hunted', 'ended', 'planted'],
           'd': ['filled', 'yelled', 'banged', 'spilled', 'smelled'],
           't': ['jumped', 'helped', 'packed', 'missed', 'wished', 'fixed', 'bumped', 'stacked', 'fished', 'sniffed', 'camped', 'splashed']},
    readonly=['grabbed', 'tugged', 'popped', 'zipped', 'flipped', 'swapped', 'spotted'],
    story='The Kite That Zipped',
)

# ---------------- Independent practice: 3 days, easier to harder ----------------
PRACTICE = [
  dict(day=1, focus='/ed/ and /d/', sticker='kite', pages=[
    [dict(type='match', dir='Draw a line from the picture to its word.',
          example=('filled', 'filled'), items=[('landed', 'landed'), ('spilled', 'spilled'), ('smelled', 'smelled')]),
     dict(type='circle', dir='Circle the word that matches the picture.',
          example=('filled', ['filled', 'yelled', 'landed']),
          items=[('lifted', ['landed', 'lifted', 'melted']), ('hunted', ['handed', 'rested', 'hunted'])])],
    [dict(type='ending', dir='Add e d. Read the word. Circle how many claps.',
          example='land', items=['fill', 'rest', 'yell']),
     dict(type='draw', dir='Read it. Draw it.', examplePos='60% 96%',
          example=('The kite landed on the sand.', 'landed'), items=['Zip filled a box with shells.'])]]),
  dict(day=2, focus='/t/ and sorting all three', sticker='crab', pages=[
    [dict(type='circle', dir='Circle the word that matches the picture.',
          example=('jumped', ['jumped', 'helped', 'packed']),
          items=[('fished', ['filled', 'fixed', 'fished']), ('stacked', ['stacked', 'splashed', 'sniffed'])]),
     dict(type='sort', dir='Read the word. Write it in its house.',
          example='landed', items=['jumped', 'filled', 'rested', 'packed', 'yelled', 'wished'])],
    [dict(type='build', dir='Put the parts together. Write the new word.',
          example='help', items=['jump', 'fix', 'melt']),
     dict(type='pick', dir='Circle the sentence that matches the picture.',
          example=('jumped', 'Zip jumped up.', 'Zip fished in the pond.'),
          items=[('camped', 'We camped in a tent.', 'We spilled the milk.')])]]),
  dict(day=3, focus='all three sounds, spelling, and reading', sticker='badge', pages=[
    [dict(type='spell', dir='Say the picture word. Trace the base word. Add e d.',
          example='jumped', items=['spilled', 'sniffed', 'planted']),
     dict(type='read', dir='Read the story two times.', title='The Crab and the Shell',
          pics=['crab', 'shells'],
          text=['Zip and Frill camped on the sand.', 'Zip filled a box with shells.', 'A crab sniffed the box.',
                'It lifted a shell!', 'Frill handed the crab a big shell.', 'The crab rested in it.'])],
    [dict(type='yesno', dir='Read it. Circle yes or no.', about='The Crab and the Shell',
          example=('A crab sniffed the box.', 'yes'),
          items=[('Zip and Frill camped on the sand.', 'yes'), ('Zip filled a box with rocks.', 'no'), ('The crab rested in a shell.', 'yes')]),
     dict(type='question', dir='Read the question. Circle the picture.',
          q='What did Frill hand the crab?', choices=['kite', 'shells', 'boxes'], answer='shells')]]),
]

# ---------------- Assessments ----------------
# The end-of-unit test is the printed twin of Zip's Check in the app (data_u6.js u62 "check"): same 10 items, same order.
# The pretest has the same item types in the same order with different words of matched difficulty.
END_TEST = [
  dict(type='listen', say='jumped', choices=['jumped', 'jump', 'jumps']),
  dict(type='listen', say='filled', choices=['filled', 'fill', 'lifted']),
  dict(type='listen', say='landed', choices=['landed', 'land', 'ended']),
  dict(type='sound', sound='t', choices=['jumped', 'filled', 'landed'], answer='jumped'),
  dict(type='sound', sound='d', choices=['filled', 'packed', 'rested'], answer='filled'),
  dict(type='sound', sound='ed', choices=['lifted', 'jumped', 'packed'], answer='lifted'),
  dict(type='listen', say='packed', choices=['packed', 'pack', 'packs']),
  dict(type='listen', say='rested', choices=['rested', 'rest', 'tested']),
  dict(type='finish', base='jump', say='jumped', choices=['s', 'es', 'ed'], answer='ed'),
  dict(type='listen', say='helped', choices=['helped', 'help', 'helps']),
]
PRETEST = [
  dict(type='listen', say='wished', choices=['wished', 'wish', 'wishes']),
  dict(type='listen', say='yelled', choices=['yelled', 'yell', 'melted']),
  dict(type='listen', say='handed', choices=['handed', 'hand', 'hunted']),
  dict(type='sound', sound='t', choices=['fixed', 'spilled', 'melted'], answer='fixed'),
  dict(type='sound', sound='d', choices=['smelled', 'bumped', 'tested'], answer='smelled'),
  dict(type='sound', sound='ed', choices=['hunted', 'wished', 'fished'], answer='hunted'),
  dict(type='listen', say='stacked', choices=['stacked', 'stack', 'stacks']),
  dict(type='listen', say='nested', choices=['nested', 'nest', 'tested']),
  dict(type='finish', base='fish', say='fished', choices=['s', 'es', 'ed'], answer='ed'),
  dict(type='listen', say='bumped', choices=['bumped', 'bump', 'bumps']),
]
MIDPOINT = [
  dict(type='piccircle', pic='spilled', choices=['spilled', 'splashed', 'smelled'], answer='spilled'),
  dict(type='piccircle', pic='sniffed', choices=['stacked', 'sniffed', 'spilled'], answer='sniffed'),
  dict(type='sound', sound='ed', choices=['camped', 'planted', 'smelled'], answer='planted'),
  dict(type='sound', sound='t', choices=['rested', 'spilled', 'camped'], answer='camped'),
  dict(type='build', base='mix', answer='mixed'),
  dict(type='pick', pic='stacked', a='Zip stacked the blocks.', b='Zip fished in the pond.', answer='a'),
]
SCORING = dict(
  end=[('9 to 10', 'Move on', 'Start Lesson 6.3 (-ing). Keep -ed in the warm-up for a week.'),
       ('7 to 8', 'Review first', 'One review day: replay the Day 2 sort and Beat Zip slides, then redo the missed item types with new words.'),
       ('6 or below', 'Re-teach', 'Re-teach Lesson 6.2 in a small group (Day 1 and Day 2 core slides, then practice Day 2 again), then retest.')],
  pre=[('9 to 10', 'Already strong', 'Teach the lesson quickly (core slides only) and push spelling: Day 3 dictation on Day 1.'),
       ('5 to 8', 'Teach as planned', 'Teach all three days. Watch the item types they missed.'),
       ('4 or below', 'Extra support', 'Teach all three days and add a 5-minute small-group repeat of the I do and We do slides each day.')],
  mid=[('5 to 6', 'On track', 'Go on to Day 3.'),
       ('4', 'Extra practice', 'Before Day 3, a 5-minute small group: Ears only and Sound sort slides from Day 2.'),
       ('3 or below', 'Re-teach', 'Re-teach Day 2 (/t/ and the rule) in a small group before Day 3.')],
)

# ---------------- Teacher guide: 10-minute scripts (slide numbers come from the app's slide manifest by token) ----------------
SCRIPT = {
 1: [('setup', 0.5, 'Read the mission: "Get the kite up. Learn the ending that adds a beat, and the one that buzzes."', 'Listen. Say "Let\'s go!"'),
     ('agenda', 0.25, '"Here is our map: warm up, learn, practice together, your turn, wrap up."', 'Say the five steps with you.'),
     ('warm', 0.75, '"Say the sound, then read the word." Point to each card, then 3 out of order.', 'Say each sound and word.'),
     ('meaning', 0.75, '"When I add e d, it already happened. I land now. Yesterday I landed."', 'Echo land, landed. Thumbs up for words that already happened.'),
     ('anchor', 0.75, '"Hear it three ways. Write it one way: e d."', 'Chant it. Air-write e d.'),
     ('teach:ed', 0.75, '"land plus e d is landed. After t or d, e d is a whole extra beat: /ed/."', 'Echo /ed/ three times, then landed. Clap 2 beats.'),
     ('model:landed', 0.5, 'I do: "I cover the ending: land. Does it end in t or d? Yes. So: landed."', 'Watch, then echo landed twice.'),
     ('teach:d', 0.75, '"fill plus e d is filled. Hand on your throat: buzz. Here e d says /d/."', 'Hand on throat. Echo /d/, then filled.'),
     ('routine', 0.75, '"Say the base word. Write it. Add e d. Read it back."', 'Tap a finger for each step.'),
     ('ears', 0.75, '"Eyes closed. Do the move for the ending: clap 2 times or buzz."', 'Clap or buzz for each word you say.'),
     ('move', 0.75, '"Stand up! Read it, then do the move."', 'Read and move, then sit down calm.'),
     ('dict:0', 1.25, 'Say each word in a sentence. "Add the ending on your board."', 'Write e d on whiteboards. Boards up.'),
     ('check:0', 0.5, '"Read it on your own. Fingers on your chest: 1 for /ed/, 2 for /d/."', 'Show fingers privately. Note who is unsure.'),
     ('reflect', 0.25, '"Thumbs: easy, getting there, or tricky?" Hand out Practice Day 1.', 'Thumbs. Then work alone on the practice page.'),
     ('kudos', 0.25, '"You earned the kite sticker!"', 'Read the words once more. Silent cheer.')],
 2: [('setup', 0.25, 'Read the mission: "Meet the quiet ending. Then sort and spell all three."', 'Listen.'),
     ('agenda', 0.25, '"Today: review, learn /t/ and the rule, practice, your turn, wrap up."', 'Say the steps with you.'),
     ('warm', 0.5, '"Say the sound, then the word." Include /ed/ and /d/ from Day 1.', 'Say each sound and word.'),
     ('anchor', 0.25, '"Remember: you always write e d."', 'Chant it.'),
     ('teach:t', 0.75, '"jump plus e d is jumped. Hand on your throat: quiet. Here e d says /t/."', 'Hand on throat. Echo /t/, then jumped.'),
     ('model:jumped', 0.5, 'I do: "jump. Ends in t or d? No. Buzz or quiet? Quiet. So: jumped, /t/."', 'Watch, then echo jumped.'),
     ('rule', 1.0, '"First ask: does the base word end in t or d? Then it adds a beat. If not, buzz is /d/, quiet is /t/."', 'Answer for rest, hum, pack, fill.'),
     ('ears', 0.75, '"Eyes closed. Clap 2 times, buzz, or tap your knees."', 'Do the move for each word.'),
     ('sort', 1.0, '"Whisper the word. Fingers: 1 /ed/, 2 /d/, 3 /t/."', 'Whisper, show fingers, tell how they know.'),
     ('beat:0', 1.25, 'Read as Zip in a silly voice. "Thumbs up if Zip is right, down if Zip makes a mistake."', 'Thumbs up or down. Fix Zip\'s mistakes.'),
     ('dict:1', 1.5, 'Say each word in a sentence. "Say the base word. Write it. Add e d. Read it back."', 'Write the whole word on whiteboards.'),
     ('check:0', 0.5, '"Fingers on your chest: 1, 2, or 3."', 'Show fingers privately.'),
     ('reflect', 0.25, '"Thumbs check." Hand out Practice Day 2. Give the Midpoint Check after the practice page.', 'Thumbs. Then work alone.'),
     ('kudos', 0.25, '"You earned the crab sticker!"', 'Read the words once more.')],
 3: [('setup', 0.25, 'Read the mission: "Spell every -ed word right. Then read the kite story."', 'Listen.'),
     ('agenda', 0.25, '"Today: all three sounds, the rule, Beat Zip, the story, your turn."', 'Say the steps with you.'),
     ('warm', 0.5, '"Say the sound, then the word."', 'Say each sound and word.'),
     ('anchor', 0.25, '"Hear it three ways. Write it one way."', 'Chant it.'),
     ('model:handed', 0.5, 'I do: "hand. Ends in t or d? Yes, d. So: handed, two beats."', 'Watch, then echo handed.'),
     ('point:0', 0.75, '"Point to the word I say." Say fixed, melts, smelled.', 'Point, hold still, then check.'),
     ('beat:0', 1.0, 'Read as Zip. "Catch Zip\'s mistakes."', 'Thumbs up or down. Fix the mistakes.'),
     ('story', 3.5, '"Read the page together." Partners on even pages. Ask one quick question per page.', 'Read chorally or with a partner.'),
     ('check:0', 0.5, '"Fingers on your chest: 1, 2, or 3."', 'Show fingers privately.'),
     ('dict:1', 1.75, 'Say each word in a sentence. "On your own: use the 4 steps in your head."', 'Write each word alone.'),
     ('reflect', 0.25, '"Thumbs check." Hand out Practice Day 3. Give the End-of-Unit Test the next day.', 'Thumbs. Then work alone.'),
     ('kudos', 0.25, '"You earned the -ed badge!"', 'Read the words once more. Cheer.')],
}
ERRORS = [
  ('Says the ending as its own word ("land ... ed")', 'Model it smooth once: "landed, one word." Sweep your finger under the whole word. Child repeats.'),
  ('Gives every word the extra beat ("jump-ed")', '"Does jump end in t or d? No. So no extra beat." Hand on throat: buzz or quiet? Reread.'),
  ('Mixes up /t/ and /d/', '"Hand on your throat for the last sound of the base word. Buzz or quiet?" Then reread.'),
  ('Spells the ending with t or d (jumpt, filld) or i (landid)', '"You heard /t/, so your ears are working. But the ending is always e d." Say the base word, write it, add e d.'),
  ('Leaves off the ending (jump for jumped)', '"Read it back. Does it say jumped? It already happened, so add e d."'),
  ('Guesses from the first letters', 'Cover the ending, read the base word, uncover and add the ending, then blend.'),
]
