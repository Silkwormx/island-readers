#!/usr/bin/env python3
"""Unit-level Assessment Packs for Units 1 to 22 (5 pages each, 10/10/10 = 30 pts).

  python3 tools/build_unit_assessments.py           (all Units 1 to 22)

Units 11 to 22 data lives in tools/unit_assessments_u11_u22.py (same format).
  python3 tools/build_unit_assessments.py 1 5 10    (selected units)

Writes materials/unitN/UnitN_Assessment_Pack.pdf:
  Pages 1-2: Unit N Pretest (Student Pages, zero visible scoring)
    Part 1: 10 picture-to-word decoding items (5 rows of 2)
    Part 2: 10 plain numbered spelling lines (2 columns of 5)
    Part 3: 10 "Read to the teacher" words (2 rows of 5)
  Pages 3-4: Unit N End-of-Unit Test (Student Pages, zero word overlap with Pretest)
  Page 5:    Teacher Scoring Key and Directions (Pretest + End Test, /10 per section, /30 total)

Free tools only: Pillow, Playwright (headless Chrome), Andika (OFL).
"""
import html, os, re, shutil, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
esc = lambda s: html.escape(str(s), quote=True)

UNITS = {
  1: {
    'title': 'Unit 1: Short Vowels and Floss',
    'next': 'Unit 2',
    'legend': 'Skill tags: a, i, o, u, e = short vowels; floss = ff, ll, ss, zz.',
    'pre_p1': [
      ('img/u1pics/cat.webp', 'cat', ['cat', 'cot', 'can'], 'a'),
      ('img/u1pics/map.webp', 'map', ['mat', 'map', 'mop'], 'a'),
      ('img/u1pics/pig.webp', 'pig', ['peg', 'pit', 'pig'], 'i'),
      ('img/f0pics/lid.webp', 'lid', ['lad', 'lid', 'led'], 'i'),
      ('img/u15pics/pot.webp', 'pot', ['pot', 'pat', 'pet'], 'o'),
      ('img/f0pics/bug.webp', 'bug', ['bag', 'bug', 'big'], 'u'),
      ('img/f0pics/rug.webp', 'rug', ['rag', 'rug', 'rig'], 'u'),
      ('img/refresh_bed.jpg', 'bed', ['bad', 'bud', 'bed'], 'e'),
      ('img/u1pics/bell.webp', 'bell', ['bell', 'bill', 'sell'], 'floss'),
      ('img/u1pics/hill.webp', 'hill', ['fill', 'hill', 'hall'], 'floss'),
    ],
    'end_p1': [
      ('img/u1pics/cap.webp', 'cap', ['cob', 'cap', 'cab'], 'a'),
      ('img/u14pics/hat.webp', 'hat', ['hat', 'hut', 'hot'], 'a'),
      ('img/f0pics/wig.webp', 'wig', ['wag', 'win', 'wig'], 'i'),
      ('img/f0pics/tin.webp', 'tin', ['tan', 'ten', 'tin'], 'i'),
      ('img/f0pics/dog.webp', 'dog', ['dug', 'dog', 'dig'], 'o'),
      ('img/f0pics/mug.webp', 'mug', ['mug', 'mad', 'mud'], 'u'),
      ('img/u5pics/tub.webp', 'tub', ['tab', 'tub', 'cub'], 'u'),
      ('img/f0pics/leg.webp', 'leg', ['log', 'beg', 'leg'], 'e'),
      ('img/f0pics/net.webp', 'net', ['not', 'nut', 'net'], 'e'),
      ('img/u1pics/doll.webp', 'doll', ['doll', 'dull', 'tell'], 'floss'),
    ],
    'pre_p2': [
      ('fan', 'a', 'The fan is on.'),
      ('jam', 'a', 'I like red jam.'),
      ('sit', 'i', 'Sit on the rug.'),
      ('pin', 'i', 'Use a pin here.'),
      ('top', 'o', 'Spin the red top.'),
      ('cup', 'u', 'My cup is full.'),
      ('hen', 'e', 'The hen is in the pen.'),
      ('puff', 'floss', 'The wind can puff.'),
      ('miss', 'floss', 'I miss my pal.'),
      ('buzz', 'floss', 'A bee can buzz.'),
    ],
    'end_p2': [
      ('pan', 'a', 'The pan is hot.'),
      ('ham', 'a', 'We had ham for lunch.'),
      ('fin', 'i', 'The fish has a fin.'),
      ('lip', 'i', 'She bit her lip.'),
      ('dot', 'o', 'Put a dot on the line.'),
      ('pup', 'u', 'The pup can run.'),
      ('pen', 'e', 'Write with a pen.'),
      ('cuff', 'floss', 'Roll up your cuff.'),
      ('mess', 'floss', 'Clean up the mess.'),
      ('fizz', 'floss', 'The drink can fizz.'),
    ],
    'pre_p3': [
      ('sat', 'a'), ('bat', 'a'), ('zip', 'i'), ('fox', 'o'), ('sun', 'u'),
      ('web', 'e'), ('well', 'floss'), ('kiss', 'floss'), ('huff', 'floss'), ('fuzz', 'floss'),
    ],
    'end_p3': [
      ('dad', 'a'), ('tap', 'a'), ('sip', 'i'), ('hop', 'o'), ('bus', 'u'),
      ('vet', 'e'), ('mill', 'floss'), ('moss', 'floss'), ('fell', 'floss'), ('less', 'floss'),
    ],
  },
  2: {
    'title': 'Unit 2: Consonant Blends',
    'next': 'Unit 3',
    'legend': 'Skill tags: l-bl = l-blends; r-bl = r-blends; s-bl = s-blends; end-bl = ending blends.',
    'pre_p1': [
      ('img/u2pics/flag.webp', 'flag', ['flag', 'flat', 'flap'], 'l-bl'),
      ('img/u2pics/sled.webp', 'sled', ['slid', 'sled', 'slot'], 'l-bl'),
      ('img/u2pics/plug.webp', 'plug', ['plop', 'plus', 'plug'], 'l-bl'),
      ('img/u2pics/crab.webp', 'crab', ['cram', 'crab', 'crib'], 'r-bl'),
      ('img/u2pics/frog.webp', 'frog', ['frog', 'from', 'fret'], 'r-bl'),
      ('img/u2pics/drum.webp', 'drum', ['drip', 'drop', 'drum'], 'r-bl'),
      ('img/u2pics/stop.webp', 'stop', ['step', 'stop', 'stem'], 's-bl'),
      ('img/u2pics/swim.webp', 'swim', ['swam', 'swap', 'swim'], 's-bl'),
      ('img/u2pics/hand.webp', 'hand', ['hand', 'band', 'land'], 'end-bl'),
      ('img/u2pics/tent.webp', 'tent', ['tint', 'tent', 'rent'], 'end-bl'),
    ],
    'end_p1': [
      ('img/u2pics/clip.webp', 'clip', ['clap', 'clip', 'club'], 'l-bl'),
      ('img/u2pics/slug.webp', 'slug', ['slam', 'slip', 'slug'], 'l-bl'),
      ('img/u2pics/glass.webp', 'glass', ['glad', 'glass', 'gloss'], 'l-bl'),
      ('img/u2pics/dress.webp', 'dress', ['drill', 'dress', 'press'], 'r-bl'),
      ('img/u2pics/grin.webp', 'grin', ['grip', 'grin', 'grim'], 'r-bl'),
      ('img/u2pics/trip.webp', 'trip', ['trap', 'trim', 'trip'], 'r-bl'),
      ('img/u2pics/spin.webp', 'spin', ['span', 'spin', 'spun'], 's-bl'),
      ('img/u2pics/skip.webp', 'skip', ['skid', 'skin', 'skip'], 's-bl'),
      ('img/u2pics/lamp.webp', 'lamp', ['lamp', 'limp', 'lump'], 'end-bl'),
      ('img/u2pics/nest.webp', 'nest', ['best', 'nest', 'rest'], 'end-bl'),
    ],
    'pre_p2': [
      ('plan', 'l-bl', 'We have a good plan.'),
      ('flip', 'l-bl', 'Flip the card over.'),
      ('grab', 'r-bl', 'Grab your coat.'),
      ('trot', 'r-bl', 'The pony can trot.'),
      ('snap', 's-bl', 'Snap your fingers.'),
      ('spot', 's-bl', 'The dog has a black spot.'),
      ('camp', 'end-bl', 'We sleep at camp.'),
      ('gift', 'end-bl', 'Open your gift.'),
      ('milk', 'end-bl', 'Drink your milk.'),
      ('desk', 'end-bl', 'Sit at your desk.'),
    ],
    'end_p2': [
      ('plot', 'l-bl', 'Tell me the plot of the tale.'),
      ('slap', 'l-bl', 'Do not slap the table.'),
      ('brag', 'r-bl', 'Do not brag to friends.'),
      ('crop', 'r-bl', 'The farm grew a big crop.'),
      ('snip', 's-bl', 'Snip the paper with care.'),
      ('snug', 's-bl', 'The cat is snug in bed.'),
      ('belt', 'end-bl', 'Buckle your belt.'),
      ('raft', 'end-bl', 'Float on the raft.'),
      ('mask', 'end-bl', 'Put on a silly mask.'),
      ('west', 'end-bl', 'The sun sets in the west.'),
    ],
    'pre_p3': [
      ('blob', 'l-bl'), ('cliff', 'l-bl'), ('brim', 'r-bl'), ('grill', 'r-bl'), ('smell', 's-bl'),
      ('spill', 's-bl'), ('jump', 'end-bl'), ('sand', 'end-bl'), ('mint', 'end-bl'), ('pond', 'end-bl'),
    ],
    'end_p3': [
      ('blot', 'l-bl'), ('plum', 'l-bl'), ('prop', 'r-bl'), ('drag', 'r-bl'), ('sniff', 's-bl'),
      ('slim', 'l-bl'), ('plant', 'end-bl'), ('melt', 'end-bl'), ('wind', 'end-bl'), ('dust', 'end-bl'),
    ],
  },
  3: {
    'title': 'Unit 3: Digraphs (sh, ch, th, ck, wh)',
    'next': 'Unit 4',
    'legend': 'Skill tags: sh, ch, th, ck, wh = digraphs; rev = blend review.',
    'pre_p1': [
      ('img/u3pics/ship.webp', 'ship', ['ship', 'shop', 'chip'], 'sh'),
      ('img/u3pics/fish.webp', 'fish', ['bash', 'fish', 'wish'], 'sh'),
      ('img/u3pics/chin.webp', 'chin', ['thin', 'chin', 'shin'], 'ch'),
      ('img/u3pics/bath.webp', 'bath', ['back', 'bath', 'math'], 'th'),
      ('img/u3pics/moth.webp', 'moth', ['moth', 'moss', 'mock'], 'th'),
      ('img/u3pics/duck.webp', 'duck', ['dock', 'deck', 'duck'], 'ck'),
      ('img/u3pics/sock.webp', 'sock', ['sick', 'sock', 'soak'], 'ck'),
      ('img/u3pics/clock.webp', 'clock', ['click', 'clock', 'cluck'], 'ck'),
      ('img/u2pics/sled.webp', 'sled', ['slid', 'sled', 'slot'], 'rev'),
      ('img/u2pics/flag.webp', 'flag', ['flash', 'flag', 'flat'], 'rev'),
    ],
    'end_p1': [
      ('img/u3pics/dish.webp', 'dish', ['dash', 'dish', 'ditch'], 'sh'),
      ('img/u3pics/shell.webp', 'shell', ['shall', 'shell', 'shelf'], 'sh'),
      ('img/u6pics/branch.webp', 'branch', ['brunch', 'branch', 'bench'], 'ch'),
      ('img/u6pics/path.webp', 'path', ['pack', 'path', 'pass'], 'th'),
      ('img/u3pics/rock.webp', 'rock', ['rack', 'rick', 'rock'], 'ck'),
      ('img/u3pics/sack.webp', 'sack', ['sack', 'lack', 'tack'], 'ck'),
      ('img/u18pics/lock.webp', 'lock', ['lick', 'lock', 'luck'], 'ck'),
      ('img/u6pics/stick.webp', 'stick', ['stack', 'stick', 'stuck'], 'ck'),
      ('img/u2pics/drum.webp', 'drum', ['drip', 'drum', 'chum'], 'rev'),
      ('img/u2pics/frog.webp', 'frog', ['frog', 'fresh', 'from'], 'rev'),
    ],
    'pre_p2': [
      ('cash', 'sh', 'Pay with cash at the stand.'),
      ('rush', 'sh', 'Do not rush your work.'),
      ('chat', 'ch', 'We like to chat at lunch.'),
      ('chop', 'ch', 'Chop the carrots on the board.'),
      ('with', 'th', 'Come walk with me.'),
      ('then', 'th', 'Wash up, then eat.'),
      ('kick', 'ck', 'Kick the ball across the grass.'),
      ('neck', 'ck', 'Wrap the scarf on your neck.'),
      ('when', 'wh', 'Tell me when you are ready.'),
      ('whip', 'wh', 'Whip the cream in the bowl.'),
    ],
    'end_p2': [
      ('rash', 'sh', 'Put cream on the red rash.'),
      ('hush', 'sh', 'Hush, the baby is asleep.'),
      ('chap', 'ch', 'The wind made my lips chap.'),
      ('chug', 'ch', 'The train can chug up the hill.'),
      ('them', 'th', 'Give the books to them.'),
      ('that', 'th', 'Look at that bright star.'),
      ('pick', 'ck', 'Pick an apple from the tree.'),
      ('peck', 'ck', 'The hen will peck at seeds.'),
      ('whiz', 'wh', 'The bike went whiz past us.'),
      ('whim', 'wh', 'We stopped on a whim.'),
    ],
    'pre_p3': [
      ('mash', 'sh'), ('shut', 'sh'), ('rich', 'ch'), ('much', 'ch'), ('this', 'th'),
      ('thud', 'th'), ('buck', 'ck'), ('tuck', 'ck'), ('whiff', 'wh'), ('wham', 'wh'),
    ],
    'end_p3': [
      ('gush', 'sh'), ('shed', 'sh'), ('such', 'ch'), ('chest', 'ch'), ('cloth', 'th'),
      ('fifth', 'th'), ('nick', 'ck'), ('puck', 'ck'), ('whisk', 'wh'), ('which', 'wh'),
    ],
  },
  4: {
    'title': 'Unit 4: Welded Sounds (ng, nk)',
    'next': 'Unit 5',
    'legend': 'Skill tags: ng = ang/ing/ong/ung; nk = ank/ink/onk/unk; rev = blend/digraph contrast.',
    'pre_p1': [
      ('img/u4pics/king.webp', 'king', ['king', 'kink', 'kind'], 'ng'),
      ('img/u4pics/ring.webp', 'ring', ['rink', 'ring', 'rang'], 'ng'),
      ('img/u4pics/song.webp', 'song', ['sang', 'song', 'sung'], 'ng'),
      ('img/sentpics/u41_gong.webp', 'gong', ['gang', 'gong', 'long'], 'ng'),
      ('img/u4pics/ink.webp', 'ink', ['ink', 'inn', 'imp'], 'nk'),
      ('img/nk_c_skunk.webp', 'skunk', ['stunk', 'skunk', 'sunk'], 'nk'),
      ('img/u2pics/hand.webp', 'hand', ['hang', 'hand', 'hank'], 'rev'),
      ('img/u2pics/lamp.webp', 'lamp', ['lamp', 'lung', 'link'], 'rev'),
      ('img/u3pics/sock.webp', 'sock', ['sock', 'sank', 'sick'], 'rev'),
      ('img/u2pics/tent.webp', 'tent', ['tank', 'tent', 'ting'], 'rev'),
    ],
    'end_p1': [
      ('img/u4pics/wing.webp', 'wing', ['wink', 'wing', 'wind'], 'ng'),
      ('img/u4pics/sing.webp', 'sing', ['sift', 'sing', 'sting'], 'ng'),
      ('img/u4pics/swing.webp', 'swing', ['swung', 'swing', 'swam'], 'ng'),
      ('img/u4pics/string.webp', 'string', ['strong', 'string', 'strung'], 'ng'),
      ('img/u4pics/sink.webp', 'sink', ['pink', 'silk', 'sink'], 'nk'),
      ('img/nk_c_trunk.webp', 'trunk', ['truck', 'trunk', 'drunk'], 'nk'),
      ('img/u6pics/sand.webp', 'sand', ['send', 'sand', 'land'], 'rev'),
      ('img/u2pics/camp.webp', 'camp', ['camp', 'clang', 'clank'], 'rev'),
      ('img/u3pics/duck.webp', 'duck', ['duck', 'dunk', 'bunk'], 'rev'),
      ('img/u3pics/rock.webp', 'rock', ['rock', 'honk', 'bonk'], 'rev'),
    ],
    'pre_p2': [
      ('bang', 'ng', 'The door shut with a bang.'),
      ('fang', 'ng', 'The snake has a sharp fang.'),
      ('thing', 'ng', 'Pass me that thing, please.'),
      ('tong', 'ng', 'Use the tong to grab toast.'),
      ('hung', 'ng', 'She hung up her jacket.'),
      ('bank', 'nk', 'Put the coins in the bank.'),
      ('mink', 'nk', 'The brown mink has soft fur.'),
      ('crank', 'nk', 'Turn the handle to crank it.'),
      ('konk', 'nk', 'Do not konk your head.'),
      ('junk', 'nk', 'Clear out the old junk.'),
    ],
    'end_p2': [
      ('tang', 'ng', 'This orange has a sweet tang.'),
      ('pang', 'ng', 'I felt a quick pang of hunger.'),
      ('bring', 'ng', 'Bring your lunch box.'),
      ('prong', 'ng', 'The fork has a bent prong.'),
      ('rung', 'ng', 'Step on the top rung.'),
      ('rank', 'nk', 'Line up in neat rank.'),
      ('blink', 'nk', 'Do not blink your eyes.'),
      ('shrink', 'nk', 'Hot water can shrink wool.'),
      ('zonk', 'nk', 'The tired pup will zonk out.'),
      ('hunk', 'nk', 'Cut a big hunk of cheese.'),
    ],
    'pre_p3': [
      ('fangs', 'ng'), ('spring', 'ng'), ('pong', 'ng'), ('flung', 'ng'), ('thank', 'nk'),
      ('drink', 'nk'), ('think', 'nk'), ('chunk', 'nk'), ('pond', 'rev'), ('chest', 'rev'),
    ],
    'end_p3': [
      ('slang', 'ng'), ('sling', 'ng'), ('wrong', 'ng'), ('clung', 'ng'), ('blank', 'nk'),
      ('prank', 'nk'), ('stink', 'nk'), ('plunk', 'nk'), ('mint', 'rev'), ('bench', 'rev'),
    ],
  },
  5: {
    'title': 'Unit 5: Silent e (a_e, e_e, i_e, o_e, u_e)',
    'next': 'Unit 6',
    'legend': 'Skill tags: a_e, e_e, i_e, o_e, u_e = silent e; tricky = tricky silent e; rev = short vowel contrast.',
    'pre_p1': [
      ('img/u5_c_cake.webp', 'cake', ['cake', 'cave', 'came'], 'a_e'),
      ('img/u5pics/cane.webp', 'cane', ['can', 'cane', 'cone'], 'a_e'),
      ('img/u5_c_pete.webp', 'pete', ['pet', 'pete', 'pole'], 'e_e'),
      ('img/u5_c_kite.webp', 'kite', ['kit', 'kite', 'bite'], 'i_e'),
      ('img/u5_c_five.webp', 'five', ['fin', 'five', 'fine'], 'i_e'),
      ('img/u5_c_bone.webp', 'bone', ['bob', 'bone', 'tone'], 'o_e'),
      ('img/u5_c_cube.webp', 'cube', ['cub', 'cube', 'cute'], 'u_e'),
      ('img/u5pics/tube.webp', 'tube', ['tub', 'tube', 'tune'], 'u_e'),
      ('img/u5_c_dove.webp', 'dove', ['dove', 'dome', 'doze'], 'tricky'),
      ('img/u14pics/hat.webp', 'hat', ['hat', 'hate', 'hot'], 'rev'),
    ],
    'end_p1': [
      ('img/u5pics/cape.webp', 'cape', ['cap', 'cape', 'cope'], 'a_e'),
      ('img/u5_c_snake.webp', 'snake', ['snack', 'snake', 'shake'], 'a_e'),
      ('img/u5_c_hive.webp', 'hive', ['hid', 'hive', 'hide'], 'i_e'),
      ('img/u5_c_pine.webp', 'pine', ['pin', 'pine', 'pile'], 'i_e'),
      ('img/u5_c_rope.webp', 'rope', ['rod', 'rope', 'rose'], 'o_e'),
      ('img/u5_c_mule.webp', 'mule', ['mud', 'mule', 'mute'], 'u_e'),
      ('img/u5_c_glove.webp', 'glove', ['globe', 'glove', 'grove'], 'tricky'),
      ('img/u1pics/man.webp', 'man', ['man', 'mane', 'mate'], 'rev'),
      ('img/f0pics/hug.webp', 'hug', ['hug', 'huge', 'hut'], 'rev'),
      ('img/u1pics/mop.webp', 'mop', ['mop', 'mope', 'mole'], 'rev'),
    ],
    'pre_p2': [
      ('lake', 'a_e', 'We swam in the blue lake.'),
      ('game', 'a_e', 'Let us play a board game.'),
      ('these', 'e_e', 'Put these books on the shelf.'),
      ('bike', 'i_e', 'Ride your bike on the path.'),
      ('time', 'i_e', 'What time is lunch?'),
      ('home', 'o_e', 'Walk home after school.'),
      ('note', 'o_e', 'Write a kind note.'),
      ('dune', 'u_e', 'Climb the sand dune.'),
      ('have', 'tricky', 'I have two red pencils.'),
      ('come', 'tricky', 'Come sit by the tree.'),
    ],
    'end_p2': [
      ('bake', 'a_e', 'We will bake soft rolls.'),
      ('same', 'a_e', 'We wore the same hat.'),
      ('theme', 'e_e', 'Our party has a beach theme.'),
      ('hike', 'i_e', 'Let us hike up the trail.'),
      ('dime', 'i_e', 'A dime is ten cents.'),
      ('nose', 'o_e', 'The pup has a wet nose.'),
      ('vote', 'o_e', 'Vote for your favorite book.'),
      ('flute', 'u_e', 'She plays the silver flute.'),
      ('give', 'tricky', 'Give the dog a treat.'),
      ('some', 'tricky', 'May I have some water?'),
    ],
    'pre_p3': [
      ('gate', 'a_e'), ('late', 'a_e'), ('eve', 'e_e'), ('ride', 'i_e'), ('smile', 'i_e'),
      ('hope', 'o_e'), ('stone', 'o_e'), ('rule', 'u_e'), ('love', 'tricky'), ('done', 'tricky'),
    ],
    'end_p3': [
      ('wave', 'a_e'), ('plate', 'a_e'), ('steve', 'e_e'), ('wide', 'i_e'), ('slide', 'i_e'),
      ('joke', 'o_e'), ('smoke', 'o_e'), ('june', 'u_e'), ('live', 'tricky'), ('none', 'tricky'),
    ],
  },
  6: {
    'title': 'Unit 6: Inflectional Endings (-s, -es, -ed, -ing)',
    'next': 'Unit 7',
    'legend': 'Skill tags: -s/-es = plurals/verbs; -ed = past tense; -ing = happening now; base = base word contrast.',
    'pre_p1': [
      ('img/sentpics/u61_bugs.webp', 'bugs', ['bug', 'bugs', 'buns'], '-s/-es'),
      ('img/u6pics/boxes.webp', 'boxes', ['box', 'boxes', 'boxed'], '-s/-es'),
      ('img/u6pics/rocks.webp', 'rocks', ['rock', 'rocks', 'rocked'], '-s/-es'),
      ('img/u6pics/jumped.webp', 'jumped', ['jump', 'jumps', 'jumped'], '-ed'),
      ('img/act/packed.webp', 'packed', ['pack', 'packs', 'packed'], '-ed'),
      ('img/act/hanging.webp', 'hanging', ['hang', 'hangs', 'hanging'], '-ing'),
      ('img/act/lifting.webp', 'lifting', ['lift', 'lifted', 'lifting'], '-ing'),
      ('img/u6pics/bell.webp', 'bell', ['bell', 'bells', 'belled'], 'base'),
      ('img/u6pics/crab.webp', 'crab', ['crab', 'crabs', 'cribs'], 'base'),
      ('img/u6pics/stick.webp', 'stick', ['stick', 'sticks', 'stacked'], 'base'),
    ],
    'end_p1': [
      ('img/sentpics/u61_dishes.webp', 'dishes', ['dish', 'dishes', 'dished'], '-s/-es'),
      ('img/u6pics/shells.webp', 'shells', ['shell', 'shells', 'shelled'], '-s/-es'),
      ('img/u6pics/snacks.webp', 'snacks', ['snack', 'snacks', 'snacked'], '-s/-es'),
      ('img/u6pics/filled.webp', 'filled', ['fill', 'fills', 'filled'], '-ed'),
      ('img/act/hugged.webp', 'hugged', ['hug', 'hugs', 'hugged'], '-ed'),
      ('img/act/helping.webp', 'helping', ['help', 'helped', 'helping'], '-ing'),
      ('img/act/ringing.webp', 'ringing', ['ring', 'rings', 'ringing'], '-ing'),
      ('img/u6pics/branch.webp', 'branch', ['branch', 'branches', 'branched'], 'base'),
      ('img/u6pics/path.webp', 'path', ['path', 'paths', 'passed'], 'base'),
      ('img/u6pics/rope.webp', 'rope', ['rope', 'ropes', 'roped'], 'base'),
    ],
    'pre_p2': [
      ('cats', '-s/-es', 'Two cats sit in the sun.'),
      ('hats', '-s/-es', 'Hang the hats on hooks.'),
      ('buses', '-s/-es', 'Three buses wait outside.'),
      ('wishes', '-s/-es', 'She makes three wishes.'),
      ('bumped', '-ed', 'He bumped his elbow.'),
      ('landed', '-ed', 'The bird landed softly.'),
      ('melted', '-ed', 'The ice melted fast.'),
      ('jumping', '-ing', 'The frog is jumping high.'),
      ('resting', '-ing', 'The dog is resting now.'),
      ('singing', '-ing', 'We are singing a fun song.'),
    ],
    'end_p2': [
      ('dogs', '-s/-es', 'The dogs ran in the yard.'),
      ('maps', '-s/-es', 'Spread the maps on the desk.'),
      ('foxes', '-s/-es', 'Two foxes hid by the log.'),
      ('kisses', '-s/-es', 'Mom gave her sweet kisses.'),
      ('fished', '-ed', 'We fished from the dock.'),
      ('handed', '-ed', 'He handed me a crayon.'),
      ('tested', '-ed', 'We tested the toy boat.'),
      ('packing', '-ing', 'Dad is packing the bag.'),
      ('swinging', '-ing', 'She is swinging so high.'),
      ('wishing', '-ing', 'He is wishing on a star.'),
    ],
    'pre_p3': [
      ('cups', '-s/-es'), ('bags', '-s/-es'), ('rushes', '-s/-es'), ('kissed', '-ed'), ('ended', '-ed'),
      ('banged', '-ed'), ('rested', '-ed'), ('bumping', '-ing'), ('stacking', '-ing'), ('shifting', '-ing'),
    ],
    'end_p3': [
      ('caps', '-s/-es'), ('pins', '-s/-es'), ('dashes', '-s/-es'), ('yelled', '-ed'), ('mended', '-ed'),
      ('missed', '-ed'), ('dusted', '-ed'), ('hunting', '-ing'), ('blinking', '-ing'), ('planting', '-ing'),
    ],
  },
  7: {
    'title': 'Unit 7: Two-Syllable Words',
    'next': 'Unit 8',
    'legend': 'Skill tags: comp = compound words; vc/cv = two closed syllables; v/cv = open + closed/silent-e.',
    'pre_p1': [
      ('img/u7pics/backpack.webp', 'backpack', ['backpack', 'backbend', 'blacktop'], 'comp'),
      ('img/u7pics/bathtub.webp', 'bathtub', ['bathcap', 'bathtub', 'bathtime'], 'comp'),
      ('img/u7pics/catfish.webp', 'catfish', ['catnip', 'catfish', 'sunfish'], 'comp'),
      ('img/u7pics/sunset.webp', 'sunset', ['sunlit', 'sunset', 'sunhat'], 'comp'),
      ('img/u7pics/basket.webp', 'basket', ['basket', 'blanket', 'bucket'], 'vc/cv'),
      ('img/u7pics/helmet.webp', 'helmet', ['hamlet', 'helmet', 'velvet'], 'vc/cv'),
      ('img/u7pics/kitten.webp', 'kitten', ['mitten', 'kitten', 'bitten'], 'vc/cv'),
      ('img/u7pics/bacon.webp', 'bacon', ['basin', 'bacon', 'began'], 'v/cv'),
      ('img/u7pics/robot.webp', 'robot', ['robin', 'robot', 'roset'], 'v/cv'),
      ('img/u7pics/tulip.webp', 'tulip', ['tunic', 'tulip', 'topic'], 'v/cv'),
    ],
    'end_p1': [
      ('img/u7pics/cobweb.webp', 'cobweb', ['cobweb', 'catnap', 'cowbell'], 'comp'),
      ('img/u7pics/hotdog.webp', 'hotdog', ['hotpot', 'hotdog', 'hogpen'], 'comp'),
      ('img/u7pics/laptop.webp', 'laptop', ['hilltop', 'laptop', 'tiptop'], 'comp'),
      ('img/u7pics/sandbox.webp', 'sandbox', ['sandpit', 'sandbox', 'hatbox'], 'comp'),
      ('img/u7pics/cactus.webp', 'cactus', ['campus', 'cactus', 'canvas'], 'vc/cv'),
      ('img/u7pics/magnet.webp', 'magnet', ['magnet', 'mallet', 'mascot'], 'vc/cv'),
      ('img/u7pics/rabbit.webp', 'rabbit', ['radish', 'rabbit', 'ribbon'], 'vc/cv'),
      ('img/u7pics/hotel.webp', 'hotel', ['motel', 'hotel', 'hovel'], 'v/cv'),
      ('img/u7pics/pilot.webp', 'pilot', ['pivot', 'pilot', 'silent'], 'v/cv'),
      ('img/u7pics/zero.webp', 'zero', ['hero', 'zero', 'zebra'], 'v/cv'),
    ],
    'pre_p2': [
      ('sunbeam', 'comp', 'A bright sunbeam hit the rug.'),
      ('bedbug', 'comp', 'Do not let the bedbug bite.'),
      ('pigpen', 'comp', 'The pig ran to the pigpen.'),
      ('napkin', 'vc/cv', 'Put the napkin on your lap.'),
      ('picnic', 'vc/cv', 'We had a picnic on the grass.'),
      ('goblin', 'vc/cv', 'The story has a silly goblin.'),
      ('insect', 'vc/cv', 'Look at that tiny green insect.'),
      ('music', 'v/cv', 'We danced to the happy music.'),
      ('tiger', 'v/cv', 'A tiger has dark stripes.'),
      ('menu', 'v/cv', 'Read the lunch menu.'),
    ],
    'end_p2': [
      ('bathmat', 'comp', 'Step onto the soft bathmat.'),
      ('uphill', 'comp', 'We walked uphill to the park.'),
      ('dishpan', 'comp', 'Wash the bowls in the dishpan.'),
      ('muffin', 'vc/cv', 'I ate a warm muffin.'),
      ('puppet', 'vc/cv', 'Move the hand puppet.'),
      ('tablet', 'vc/cv', 'Draw a boat on the tablet.'),
      ('zigzag', 'vc/cv', 'Cut along the zigzag line.'),
      ('raven', 'v/cv', 'A black raven sat on the post.'),
      ('lemon', 'v/cv', 'Squeeze the yellow lemon.'),
      ('bonus', 'v/cv', 'We got a bonus sticker.'),
    ],
    'pre_p3': [
      ('eggshell', 'comp'), ('cupcake', 'comp'), ('fishnet', 'comp'), ('pumpkin', 'vc/cv'), ('trumpet', 'vc/cv'),
      ('tennis', 'vc/cv'), ('dentist', 'vc/cv'), ('open', 'v/cv'), ('even', 'v/cv'), ('unit', 'v/cv'),
    ],
    'end_p3': [
      ('pancake', 'comp'), ('dustpan', 'comp'), ('bobcat', 'comp'), ('contest', 'vc/cv'), ('bandit', 'vc/cv'),
      ('plastic', 'vc/cv'), ('fabric', 'vc/cv'), ('human', 'v/cv'), ('paper', 'v/cv'), ('minus', 'v/cv'),
    ],
  },
  8: {
    'title': 'Unit 8: tch, dge, and Wild Old Words',
    'next': 'Unit 9',
    'legend': 'Skill tags: tch = /ch/ after short vowel; dge = /j/ after short vowel; wild = -ild, -old, -ind, -olt, -ost.',
    'pre_p1': [
      ('img/u8pics/match.webp', 'match', ['match', 'hatch', 'watch'], 'tch'),
      ('img/u8pics/ditch.webp', 'ditch', ['ditch', 'hitch', 'twitch'], 'tch'),
      ('img/u8pics/witch.webp', 'witch', ['which', 'witch', 'wish'], 'tch'),
      ('img/u8pics/badge.webp', 'badge', ['badge', 'barge', 'bale'], 'dge'),
      ('img/u8pics/bridge.webp', 'bridge', ['brink', 'bridge', 'fridge'], 'dge'),
      ('img/u8pics/fudge.webp', 'fudge', ['fudge', 'grudge', 'sludge'], 'dge'),
      ('img/u8pics/child.webp', 'child', ['chill', 'child', 'chide'], 'wild'),
      ('img/u8pics/gold.webp', 'gold', ['golf', 'gold', 'bold'], 'wild'),
      ('img/u8pics/bolt.webp', 'bolt', ['belt', 'bolt', 'molt'], 'wild'),
      ('img/u8pics/post.webp', 'post', ['past', 'pest', 'post'], 'wild'),
    ],
    'end_p1': [
      ('img/u8pics/patch.webp', 'patch', ['batch', 'latch', 'patch'], 'tch'),
      ('img/u8pics/switch.webp', 'switch', ['sketch', 'switch', 'snatch'], 'tch'),
      ('img/u8pics/crutch.webp', 'crutch', ['clutch', 'crutch', 'hutch'], 'tch'),
      ('img/u8pics/hedge.webp', 'hedge', ['edge', 'hedge', 'sledge'], 'dge'),
      ('img/u8pics/lodge.webp', 'lodge', ['dodge', 'lodge', 'ledge'], 'dge'),
      ('img/u8pics/wedge.webp', 'wedge', ['wedge', 'pledge', 'ridge'], 'dge'),
      ('img/u8pics/blind.webp', 'blind', ['blink', 'blind', 'blend'], 'wild'),
      ('img/u8pics/colt.webp', 'colt', ['cold', 'colt', 'coat'], 'wild'),
      ('img/u8pics/kitchen.webp', 'kitchen', ['kitten', 'kitchen', 'pitcher'], 'tch'),
      ('img/u8pics/judge.webp', 'judge', ['budge', 'judge', 'trudge'], 'dge'),
    ],
    'pre_p2': [
      ('fetch', 'tch', 'The dog will fetch the stick.'),
      ('itch', 'tch', 'That bug bite can itch.'),
      ('scratch', 'tch', 'Do not scratch the bite.'),
      ('smudge', 'dge', 'Do not smudge the paint.'),
      ('drudge', 'dge', 'Cleaning up is not a drudge.'),
      ('wild', 'wild', 'Look at the wild flowers.'),
      ('told', 'wild', 'She told a funny joke.'),
      ('find', 'wild', 'Help me find my shoe.'),
      ('most', 'wild', 'I ate most of my apple.'),
      ('volt', 'wild', 'A battery gives one volt.'),
    ],
    'end_p2': [
      ('catch', 'tch', 'Catch the red ball.'),
      ('stretch', 'tch', 'Stretch your arms up high.'),
      ('pitch', 'tch', 'Pitch the ball to home plate.'),
      ('nudge', 'dge', 'Give the box a gentle nudge.'),
      ('badges', 'dge', 'We earned two gold badges.'),
      ('mild', 'wild', 'The weather is mild today.'),
      ('hold', 'wild', 'Hold my hand across the street.'),
      ('kind', 'wild', 'Always be kind to others.'),
      ('host', 'wild', 'Our host welcomed us inside.'),
      ('jolt', 'wild', 'The bump gave a sudden jolt.'),
    ],
    'pre_p3': [
      ('blotch', 'tch'), ('thatch', 'tch'), ('etch', 'tch'), ('bridges', 'dge'), ('fudges', 'dge'),
      ('fold', 'wild'), ('mold', 'wild'), ('mind', 'wild'), ('grind', 'wild'), ('frost', 'wild'),
    ],
    'end_p3': [
      ('stitch', 'tch'), ('notch', 'tch'), ('botch', 'tch'), ('hedges', 'dge'), ('lodges', 'dge'),
      ('sold', 'wild'), ('scold', 'wild'), ('wind', 'wild'), ('hind', 'wild'), ('ghost', 'wild'),
    ],
  },
  9: {
    'title': 'Unit 9: r-Controlled Vowels (ar, or, ore, er, ir, ur)',
    'next': 'Unit 10',
    'legend': 'Skill tags: ar = /ar/; or/ore = /or/; er = /er/; ir/ur = /er/ spelled ir or ur.',
    'pre_p1': [
      ('img/u9pics/barn.webp', 'barn', ['barn', 'bark', 'born'], 'ar'),
      ('img/u9pics/car.webp', 'car', ['cat', 'car', 'far'], 'ar'),
      ('img/u9pics/shark.webp', 'shark', ['sharp', 'shark', 'spark'], 'ar'),
      ('img/u9pics/fork.webp', 'fork', ['fort', 'fork', 'form'], 'or/ore'),
      ('img/u9pics/corn.webp', 'corn', ['core', 'corn', 'cork'], 'or/ore'),
      ('img/u9pics/fern.webp', 'fern', ['firm', 'fern', 'farm'], 'er'),
      ('img/u9pics/hammer.webp', 'hammer', ['hamper', 'hammer', 'summer'], 'er'),
      ('img/u9pics/bird.webp', 'bird', ['blur', 'bird', 'burp'], 'ir/ur'),
      ('img/u9pics/shirt.webp', 'shirt', ['short', 'shirt', 'swirl'], 'ir/ur'),
      ('img/u9pics/surf.webp', 'surf', ['sort', 'surf', 'turf'], 'ir/ur'),
    ],
    'end_p1': [
      ('img/u9pics/star.webp', 'star', ['scar', 'star', 'spar'], 'ar'),
      ('img/u9pics/card.webp', 'card', ['cart', 'card', 'cord'], 'ar'),
      ('img/u9pics/jar.webp', 'jar', ['jam', 'jar', 'jaw'], 'ar'),
      ('img/u9pics/horn.webp', 'horn', ['horn', 'torn', 'thorn'], 'or/ore'),
      ('img/u9pics/torch.webp', 'torch', ['porch', 'torch', 'scorch'], 'or/ore'),
      ('img/u9pics/perch.webp', 'perch', ['parch', 'perch', 'clerk'], 'er'),
      ('img/u9pics/ladder.webp', 'ladder', ['better', 'ladder', 'latter'], 'er'),
      ('img/u9pics/girl.webp', 'girl', ['gull', 'girl', 'grill'], 'ir/ur'),
      ('img/u9pics/skirt.webp', 'skirt', ['spurt', 'skirt', 'squirt'], 'ir/ur'),
      ('img/u9pics/curl.webp', 'curl', ['curb', 'curl', 'hurl'], 'ir/ur'),
    ],
    'pre_p2': [
      ('park', 'ar', 'We played at the park.'),
      ('dark', 'ar', 'It gets dark at night.'),
      ('arm', 'ar', 'Lift your arm up high.'),
      ('port', 'or/ore', 'The ship came to port.'),
      ('more', 'or/ore', 'May I read one more page?'),
      ('her', 'er', 'Give the book to her.'),
      ('herd', 'er', 'A herd of cows ate grass.'),
      ('dirt', 'ir/ur', 'Wash the dirt off your hands.'),
      ('turn', 'ir/ur', 'It is your turn to roll.'),
      ('fur', 'ir/ur', 'The kitten has soft fur.'),
    ],
    'end_p2': [
      ('yard', 'ar', 'Play catch in the yard.'),
      ('hard', 'ar', 'That puzzle was not hard.'),
      ('art', 'ar', 'We painted in art class.'),
      ('sport', 'or/ore', 'Soccer is a fun sport.'),
      ('store', 'or/ore', 'We walked to the store.'),
      ('verb', 'er', 'Jump is an action verb.'),
      ('term', 'er', 'We learned a new term.'),
      ('first', 'ir/ur', 'Stand first in line.'),
      ('burn', 'ir/ur', 'Do not burn the toast.'),
      ('hurt', 'ir/ur', 'Did you hurt your knee?'),
    ],
    'pre_p3': [
      ('scarf', 'ar'), ('dart', 'ar'), ('storm', 'or/ore'), ('shore', 'or/ore'), ('butter', 'er'),
      ('zipper', 'er'), ('stir', 'ir/ur'), ('twirl', 'ir/ur'), ('church', 'ir/ur'), ('purse', 'ir/ur'),
    ],
    'end_p3': [
      ('harp', 'ar'), ('yarn', 'ar'), ('north', 'or/ore'), ('snore', 'or/ore'), ('slipper', 'er'),
      ('letter', 'er'), ('chirp', 'ir/ur'), ('third', 'ir/ur'), ('burst', 'ir/ur'), ('nurse', 'ir/ur'),
    ],
  },
  10: {
    'title': 'Unit 10: air, are, and ear',
    'next': 'Unit 11',
    'legend': 'Skill tags: air = /air/ spelled air; are = /air/ spelled are; ear = ear words; rev = r-controlled contrast.',
    'pre_p1': [
      ('img/u10pics/chair.webp', 'chair', ['chair', 'char', 'cheer'], 'air'),
      ('img/u10pics/hair.webp', 'hair', ['hard', 'hair', 'harp'], 'air'),
      ('img/u10pics/stair.webp', 'stair', ['star', 'stare', 'stair'], 'air'),
      ('img/u10pics/ear.webp', 'ear', ['ear', 'are', 'art'], 'ear'),
      ('img/u10pics/gear.webp', 'gear', ['girl', 'gear', 'gore'], 'ear'),
      ('img/u9pics/car.webp', 'car', ['car', 'care', 'core'], 'rev'),
      ('img/u9pics/barn.webp', 'barn', ['barn', 'bark', 'born'], 'rev'),
      ('img/u9pics/dart.webp', 'dart', ['dart', 'dare', 'dark'], 'rev'),
      ('img/u9pics/fern.webp', 'fern', ['fern', 'firm', 'farm'], 'rev'),
      ('img/u9pics/fork.webp', 'fork', ['fork', 'fair', 'far'], 'rev'),
    ],
    'end_p1': [
      ('img/u10pics/pair.webp', 'pair', ['park', 'pair', 'part'], 'air'),
      ('img/u10pics/share.webp', 'share', ['shark', 'share', 'shore'], 'are'),
      ('img/u10pics/beard.webp', 'beard', ['bird', 'beard', 'blur'], 'ear'),
      ('img/u10pics/year.webp', 'year', ['yarn', 'yard', 'year'], 'ear'),
      ('img/sentpics/u101_bear.webp', 'bear', ['bear', 'bar', 'burn'], 'ear'),
      ('img/u9pics/card.webp', 'card', ['card', 'cord', 'curd'], 'rev'),
      ('img/u9pics/cart.webp', 'cart', ['cart', 'cork', 'curb'], 'rev'),
      ('img/u9pics/horn.webp', 'horn', ['horn', 'hare', 'herd'], 'rev'),
      ('img/u9pics/fort.webp', 'fort', ['fort', 'fare', 'form'], 'rev'),
      ('img/u9pics/corn.webp', 'corn', ['corn', 'torn', 'thorn'], 'rev'),
    ],
    'pre_p2': [
      ('air', 'air', 'Breathe in the fresh air.'),
      ('lair', 'air', 'The fox slept in its lair.'),
      ('chairlift', 'air', 'We rode up on the chairlift.'),
      ('mare', 'are', 'The brown mare ran fast.'),
      ('rare', 'are', 'That blue shell is rare.'),
      ('scare', 'are', 'The loud clap gave a scare.'),
      ('glare', 'are', 'The sun made a bright glare.'),
      ('near', 'ear', 'Sit near the window.'),
      ('hear', 'ear', 'Can you hear the waves?'),
      ('clear', 'ear', 'The blue sky is clear.'),
    ],
    'end_p2': [
      ('flair', 'air', 'She drew with real flair.'),
      ('upstairs', 'air', 'My room is upstairs.'),
      ('haircut', 'air', 'He got a neat haircut.'),
      ('bare', 'are', 'Walk on the sand with bare feet.'),
      ('spare', 'are', 'Bring a spare pair of socks.'),
      ('flare', 'are', 'Watch the bright orange flare.'),
      ('square', 'are', 'Draw a neat red square.'),
      ('dear', 'ear', 'Start the note with Dear Mom.'),
      ('fear', 'ear', 'Do not fear the dark.'),
      ('pear', 'ear', 'Eat a sweet green pear.'),
    ],
    'pre_p3': [
      ('fairly', 'air'), ('staircase', 'air'), ('glared', 'are'), ('cared', 'are'), ('dared', 'are'),
      ('stared', 'are'), ('tear', 'ear'), ('spear', 'ear'), ('smear', 'ear'), ('wear', 'ear'),
    ],
    'end_p3': [
      ('hairpin', 'air'), ('paired', 'air'), ('snare', 'are'), ('blare', 'are'), ('shared', 'are'),
      ('spared', 'are'), ('shear', 'ear'), ('dreary', 'ear'), ('yearly', 'ear'), ('nearly', 'ear'),
    ],
  },
}

import os as _os, sys as _sys
_sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
from unit_assessments_u11_u22 import U as _U11_22
UNITS.update(_U11_22)

CSS = r"""
@font-face{font-family:Andika;src:url(fonts/Andika-Regular.woff2) format('woff2');font-weight:400}
@font-face{font-family:Andika;src:url(fonts/Andika-Bold.woff2) format('woff2');font-weight:700}
@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Andika,sans-serif;font-variant-ligatures:none;font-feature-settings:"liga" 0,"clig" 0;color:#2B2540;background:#FFF8EC}
.page{width:8.5in;height:11in;padding:.38in .5in .3in;background:#FFF8EC;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
.hd{display:flex;align-items:center;gap:12px;border-bottom:3px solid #E8D6B8;padding-bottom:6px;margin-bottom:8px}
.hd img{width:46px;height:46px;border-radius:50%;object-fit:cover;border:3px solid #fff;box-shadow:0 2px 0 #E8D6B8}
.hd .t{font-size:14px;font-weight:700;color:#7A6650;line-height:1.2}.hd .t b{display:block;font-size:22px;color:#2B2540}
.pill{margin-left:auto;background:#F2A02A;color:#fff;font-weight:700;font-size:13px;border-radius:14px;padding:3px 13px;white-space:nowrap}
.who{display:flex;gap:32px;font-size:17px;font-weight:700;color:#5A4A3A;margin:0 0 8px}
.who span{flex:1;display:flex}.who i{flex:1;border-bottom:2px solid #9A8670;margin-left:8px}
.sec{background:#fff;border-radius:18px;box-shadow:0 3px 0 #E8D6B8;padding:10px 16px 10px;margin-bottom:10px}
.dir{display:flex;align-items:center;gap:10px;font-size:21px;font-weight:700;line-height:1.2;margin-bottom:8px}
.dir .n{flex:none;display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#2B2540;color:#fff;font-size:18px}
.dir small{margin-left:auto;font-size:13.5px;font-weight:400;color:#7A6650}
.p1{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(5,1fr);gap:8px 14px;flex:1}
.item{display:flex;align-items:center;gap:10px;border:2px solid #EFE3CF;border-radius:14px;padding:6px 10px;background:#FFFDF8}
.item .num{align-self:flex-start;font-size:14px;font-weight:700;color:#9A8670;width:18px;flex:none}
.item img{width:1.18in;height:1.18in;object-fit:cover;border-radius:14px;border:3px solid #fff;box-shadow:0 2px 0 #E8D6B8,0 0 0 1px #EFE3CF;background:#fff;flex:none}
.chs{display:flex;flex-direction:column;gap:2px;flex:1;align-items:center;justify-content:center}
.ch{font-size:25px;letter-spacing:.04em;line-height:1.22;padding:0 12px 1px;border-radius:20px;min-width:1.05in;text-align:center;white-space:nowrap}
.ch.long{font-size:21px;letter-spacing:.02em}
.sp{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(5,1fr);grid-auto-flow:column;gap:0 40px;flex:1;align-items:center}
.sl{display:flex;align-items:flex-end;gap:12px;padding-bottom:4px}
.sl .k{font-size:20px;font-weight:700;color:#7A6650;width:28px;text-align:right}
.sl .ln{flex:1;border-bottom:3px solid #5A4A3A;height:.54in}
.r3{border:3px solid #0E7C7C;border-radius:18px;background:#fff;padding:10px 16px 14px;margin-top:2px}
.r3 .dir{color:#0E5F5F}
.r3 .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px 8px;margin-top:4px}
.r3 .wd{display:flex;flex-direction:column;align-items:center;justify-content:space-between;min-height:.88in;background:#FFF8EC;border:2px solid #E8D6B8;border-radius:12px;padding:5px 4px 8px}
.r3 .wd i{font-style:normal;font-size:12px;color:#9A8670;font-weight:700}
.r3 .wd b{font-size:31px;letter-spacing:.04em;font-weight:400;white-space:nowrap}
.r3 .wd b.long{font-size:22px;letter-spacing:.02em;margin:auto 0}
.ft{margin-top:auto;display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:#9A8670;padding-top:4px}
/* teacher page 5 */
.tp{padding:.3in .38in .22in}
.tp .hd{margin-bottom:5px;padding-bottom:4px}
.tp .hd img{width:40px;height:40px}
.tp .hd .t b{font-size:19px}
.tp h2{font-size:13.5px;color:#0E7C7C;margin:5px 0 2px}
.tp p,.tp li{font-size:11px;line-height:1.3}
.tbox{border:2px solid #0E7C7C;border-radius:10px;background:#EAF6F3;padding:4px 10px}
.tbox ol{padding-left:18px}.tbox li{margin:0}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.akrow{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.akl{border:1.5px solid #CDB49A;border-radius:9px;background:#fff;padding:3px 7px 4px}
.akl>b{display:block;font-size:11px;color:#7A6650;margin-bottom:1px}
.ak{display:grid;grid-template-columns:repeat(2,1fr);gap:1px 8px}
.ak span{font-size:11px;white-space:nowrap}
.ak i{font-style:normal;color:#9A8670;font-size:10px;display:inline-block;width:15px}
.ak b{font-size:13px;letter-spacing:.02em}
table{border-collapse:collapse;width:100%}
th,td{border:1px solid #CDB49A;padding:1px 4px;font-size:10.5px;text-align:center;vertical-align:middle}
th{background:#F4EAD6;font-weight:700}
td.l{text-align:left}
.kw{font-size:12.5px;letter-spacing:.02em;font-weight:700}
.tag{display:inline-block;font-size:9px;font-weight:700;border-radius:6px;padding:0 4px;background:#F4EAD6;color:#5A4A3A;white-space:nowrap}
.or2{display:grid;grid-template-columns:1fr 1fr;gap:4px}
.or th{font-size:9px;padding:1px 2px;white-space:nowrap}
.or td{height:.185in;padding:0 2px;font-size:10px}
.or td.kw{font-size:11.5px}
.or td:last-child{width:.38in}
.or .jl{border-bottom:1px dotted #9A8670;display:inline-block;width:100%;height:10px}
.bx{display:inline-block;width:10px;height:10px;border:1.3px solid #7A6650;border-radius:2px;vertical-align:-1px;background:#fff}
.totline{margin-top:2px;text-align:center;white-space:nowrap;font-size:10.5px}
.bands{display:flex;gap:5px;margin-top:3px;font-size:10.5px}
.bands span{flex:1;text-align:center;border-radius:7px;padding:3px 4px;font-weight:700;line-height:1.2}
.b1{background:#CDEBD3}.b2{background:#FBE9B7}.b3{background:#F6CFCF}
"""

# Units 11 to 22: longer words must not push the Page 5 oral reading tables past the page edge.
CSS_U11_FIT = '.two>div{min-width:0}.or th,.or td{padding:0 1px}.or td.kw{font-size:10px;letter-spacing:0}'

def optimize_img(rel_path, cache_dir, size=300):
    src = os.path.join(ROOT, rel_path)
    key = re.sub(r'[^a-zA-Z0-9_.-]', '_', rel_path) + f'_{size}.jpg'
    dst = os.path.join(cache_dir, key)
    if not os.path.exists(dst):
        im = Image.open(src).convert('RGB')
        w, h = im.size
        m = min(w, h)
        # center-crop to square so object-fit:cover matches cleanly
        left = (w - m) // 2
        top = (h - m) // 2
        im = im.crop((left, top, left + m, top + m)).resize((size, size), Image.Resampling.LANCZOS)
        im.save(dst, 'JPEG', quality=84, optimize=True)
    return 'file://' + dst

def validate_unit(u, d):
    assert len(d['pre_p1']) == 10 and len(d['end_p1']) == 10, f'U{u} p1 len'
    assert len(d['pre_p2']) == 10 and len(d['end_p2']) == 10, f'U{u} p2 len'
    assert len(d['pre_p3']) == 10 and len(d['end_p3']) == 10, f'U{u} p3 len'
    def words_of(p1, p2, p3):
        s = []
        for pic, t, ch, sk in p1:
            assert t in ch and len(ch) == 3, f'U{u} bad choice {t} {ch}'
            assert os.path.exists(os.path.join(ROOT, pic)), f'U{u} missing img {pic}'
            s += [c.lower() for c in ch]
        s += [w.lower() for w, _, _ in p2]
        s += [w.lower() for w, _ in p3]
        return s
    pw = words_of(d['pre_p1'], d['pre_p2'], d['pre_p3'])
    ew = words_of(d['end_p1'], d['end_p2'], d['end_p3'])
    over = sorted(set(pw) & set(ew))
    if over:
        raise ValueError(f'Unit {u} Pretest/End overlap: {over}')
    for nm, ws in (('pre', pw), ('end', ew)):
        dups = sorted({w for w in ws if ws.count(w) > 1})
        if dups:
            raise ValueError(f'Unit {u} {nm} internal duplicates: {dups}')

def build_html(u, d, cache_dir):
    title = d['title']
    zip_ico = optimize_img('img/zf/zip-cheer.webp', cache_dir, 120)
    frill_ico = optimize_img('img/zf/frill-talk.webp', cache_dir, 120)

    def ft(left, right):
        return '<div class="ft"><span>%s</span><span>%s</span></div>' % (esc(left), esc(right))

    def p1_page(name, p1, pg):
        items = ''
        for i, (pic, t, ch, sk) in enumerate(p1, 1):
            is_long = any(len(c) >= 7 for c in ch)
            cls = 'ch long' if is_long else 'ch'
            opt_src = optimize_img(pic, cache_dir, 300)
            items += '<div class="item"><span class="num">%d</span><img src="%s" alt=""><div class="chs">%s</div></div>' % (
                i, opt_src, ''.join('<span class="%s">%s</span>' % (cls, esc(c)) for c in ch))
        return (
            '<section class="page"><div class="hd"><img src="%s" alt=""><div class="t">Island Readers, %s<b>Unit %d %s</b></div><span class="pill">Student page 1 of 2</span></div>'
            '<div class="who"><span>Name<i></i></span><span style="flex:.6">Date<i></i></span></div>'
            '<div class="sec" style="flex:1;display:flex;flex-direction:column;margin-bottom:6px">'
            '<div class="dir"><span class="n">1</span>Look at the picture. Circle the word.</div>'
            '<div class="p1">%s</div></div>%s</section>'
        ) % (zip_ico, esc(title), u, esc(name), items, ft('Island Readers. %s. Unit %d %s.' % (title, u, name), 'Page %d of 5' % pg))

    def p23_page(name, p3, pg):
        lines = ''.join('<div class="sl"><span class="k">%d</span><span class="ln"></span></div>' % i for i in range(1, 11))
        ws = ''
        for i, (w, _) in enumerate(p3, 1):
            cls = ' class="long"' if len(w) >= 7 else ''
            ws += '<div class="wd"><i>%d</i><b%s>%s</b></div>' % (i, cls, esc(w))
        return (
            '<section class="page"><div class="hd"><img src="%s" alt=""><div class="t">Island Readers, %s<b>Unit %d %s</b></div><span class="pill">Student page 2 of 2</span></div>'
            '<div class="who"><span>Name<i></i></span><span style="flex:.6">Date<i></i></span></div>'
            '<div class="sec" style="flex:1;margin-bottom:10px;display:flex;flex-direction:column">'
            '<div class="dir"><span class="n">2</span>Spell the word.<small>Listen to your teacher. Write one word on each line.</small></div>'
            '<div class="sp">%s</div></div>'
            '<div class="r3"><div class="dir"><span class="n">3</span>Read to the teacher.<small>Read each word out loud.</small></div>'
            '<div class="grid">%s</div></div>%s</section>'
        ) % (zip_ico, esc(title), u, esc(name), lines, ws, ft('Island Readers. %s. Unit %d %s.' % (title, u, name), 'Page %d of 5' % pg))

    def key_page():
        def ak(p1):
            return '<div class="ak">%s</div>' % ''.join(
                '<span><i>%d.</i> <b>%s</b> <span class="tag">%s</span></span>' % (i, esc(t), esc(sk)) for i, (_, t, _, sk) in enumerate(p1, 1))
        def dl(p2):
            return '<table class="dl"><tr><th>#</th><th>Say</th><th>Skill</th><th>Sentence</th></tr>%s</table>' % ''.join(
                '<tr><td>%d</td><td class="kw">%s</td><td><span class="tag">%s</span></td><td class="l">%s</td></tr>' % (i, esc(w), esc(sk), esc(s)) for i, (w, sk, s) in enumerate(p2, 1))
        def oral(p3):
            row = lambda i, w, sk: '<tr><td>%d</td><td class="kw">%s</td><td><span class="tag">%s</span></td><td><span class="bx"></span></td><td><span class="bx"></span></td><td><span class="jl"></span></td></tr>' % (i, esc(w), esc(sk))
            hd = '<tr><th>#</th><th>Word</th><th>Skill</th><th>Right</th><th>Not yet</th><th>Said</th></tr>'
            t = lambda part, off: '<table class="or">%s%s</table>' % (hd, ''.join(row(i + off, w, sk) for i, (w, sk) in enumerate(part, 1)))
            return '<div class="or2">%s%s</div>' % (t(p3[:5], 0), t(p3[5:], 5))
        return (
            '<section class="page tp"><div class="hd"><img src="%s" alt=""><div class="t">Island Readers, %s<b>Unit %d Teacher Scoring Key and Directions</b></div><span class="pill">Teacher only</span></div>'
            '<div class="tbox"><b>Directions (about 10 minutes per child)</b><ol>'
            '<li><b>Say first:</b> "This is just like our worksheets. Do your best. It is okay to miss one."</li>'
            '<li><b>Part 1, circle the word (1:1 or group):</b> "Look at the picture. Read the three words. Circle the word that matches the picture." Score 1 point each, out of 10.</li>'
            '<li><b>Part 2, spell the word (1:1 or group):</b> Say the word, use it in the sentence, say the word again. The child writes one word per line. Score 1 point if every letter is right, out of 10.</li>'
            '<li><b>Part 3, read to the teacher (quick 1:1):</b> The child brings the paper up and reads the 10 words out loud. Mark right or not yet here, never on the child\'s paper. Sounding out then blending counts as right.</li>'
            '<li><b>If a word is missed:</b> do not correct during the test. Afterward say "My turn," read or spell it with sounds, and have the child repeat. Note missed skill tags for review.</li></ol></div>'
            '<h2>Part 1 answer keys (10 items each)</h2>'
            '<div class="akrow"><div class="akl"><b>Pretest</b>%s</div><div class="akl"><b>End-of-Unit Test</b>%s</div></div>'
            '<div class="two"><div><h2>Pretest: Part 2 dictated words</h2>%s</div><div><h2>End-of-Unit Test: Part 2 dictated words</h2>%s</div></div>'
            '<div class="two">'
            '<div><h2>Pretest: Part 3 oral reading record</h2>%s<p class="totline">P1 ___/10 &nbsp; P2 ___/10 &nbsp; P3 ___/10 &nbsp; <b>Total ___/30</b></p></div>'
            '<div><h2>End-of-Unit Test: Part 3 oral reading record</h2>%s<p class="totline">P1 ___/10 &nbsp; P2 ___/10 &nbsp; P3 ___/10 &nbsp; <b>Total ___/30</b></p></div></div>'
            '<h2>Mastery guide (30 points total; 10 points per section)</h2>'
            '<div class="bands">'
            '<span class="b1">27 to 30 (90%%+): %s<br>(9 to 10 per section)</span>'
            '<span class="b2">21 to 26 (70 to 89%%): Review missed skills<br>(7 to 8 per section)</span>'
            '<span class="b3">20 or below: Re-teach, then retest<br>(6 or below per section)</span>'
            '</div>'
            '<p style="margin-top:3px;color:#5A4A3A">%s</p>%s</section>'
        ) % (frill_ico, esc(title), u, ak(d['pre_p1']), ak(d['end_p1']), dl(d['pre_p2']), dl(d['end_p2']),
             oral(d['pre_p3']), oral(d['end_p3']), esc('Program complete!' if u == 22 else 'Move on to ' + d['next']), esc(d['legend']),
             ft('Island Readers. %s. Teacher Scoring Key.' % title, 'Page 5 of 5'))

    pages = (
        p1_page('Pretest', d['pre_p1'], 1) +
        p23_page('Pretest', d['pre_p3'], 2) +
        p1_page('End-of-Unit Test', d['end_p1'], 3) +
        p23_page('End-of-Unit Test', d['end_p3'], 4) +
        key_page()
    )
    css = CSS if u < 11 else CSS + CSS_U11_FIT
    doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://%s/"><style>%s</style></head><body>%s</body></html>' % (ROOT, css, pages)
    if re.search('[\u2013\u2014]', doc):
        raise ValueError(f'Unit {u}: em/en dash found in HTML!')
    return doc

def main():
    want = [int(a) for a in sys.argv[1:]] if len(sys.argv) > 1 else sorted(UNITS.keys())
    for u in want:
        validate_unit(u, UNITS[u])
    tmp = tempfile.mkdtemp(prefix='u_assess_')
    cache_dir = os.path.join(tmp, 'imgs')
    os.makedirs(cache_dir, exist_ok=True)
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
            pg = b.new_page()
            for u in want:
                doc = build_html(u, UNITS[u], cache_dir)
                html_path = os.path.join(tmp, f'u{u}.html')
                open(html_path, 'w', encoding='utf-8').write(doc)
                pg.goto('file://' + html_path)
                pg.wait_for_load_state('networkidle')
                pg.evaluate('document.fonts.ready')
                over = pg.evaluate("[...document.querySelectorAll('.page')].map((el,i)=>el.scrollHeight>el.clientHeight+1?i+1:0).filter(Boolean)")
                out_path = os.path.join(ROOT, f'materials/unit{u}/Unit{u}_Assessment_Pack.pdf')
                os.makedirs(os.path.dirname(out_path), exist_ok=True)
                pg.pdf(path=out_path, prefer_css_page_size=True, print_background=True)
                kb = os.path.getsize(out_path) / 1024.0
                print(f'Unit {u:2d}: {out_path} ({kb:.1f} KB) overflow={over}')
                if over:
                    raise SystemExit(f'Unit {u} overflowed on pages {over}!')
            b.close()
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

if __name__ == '__main__':
    main()
