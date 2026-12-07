/* Unit 15 lesson data (Sliding Vowels: oi oy, ou as in out, ow as in cow).
   Original Island Readers lessons, UFLI Foundations order after lessons 92-93. Built by tools/build_u15.py.
   js/u1012.js adds these lessons to its older games (More games, Practice); data_gt_u15.js is the gem trail. */
window.IR_DATA_U15 = {
 "units": {
  "15": {
   "name": "Sliding Vowels",
   "sounds": "oi · oy · ou · ow"
  }
 },
 "lessons": [
  {
   "key": "u151",
   "n": "15.1",
   "unit": 15,
   "name": "oi, oy",
   "storyTitle": "The Coin and the Toy Boat",
   "blurb": "oi and oy both say the sound in coin and boy: coin, join, boy, toy.",
   "focus": [
    "oi",
    "oy"
   ],
   "focusKind": "pattern",
   "vowels": "aeiou",
   "label": "oi, oy",
   "keyword": "coin",
   "rec": [
    "oi"
   ],
   "meet": [
    {
     "who": "zip",
     "audio": "u151_m1",
     "word": "coin",
     "chips": [
      "coin",
      "join",
      "point",
      "soil"
     ],
       "sayWords": ["coin", "join", "point", "soil"],
     "cap": "oi as in coin.",
     "text": "The team o i says the sound in coin."
    },
    {
     "who": "frill",
     "audio": "u151_m2",
     "word": "boy",
     "chips": [
      "boy",
      "toy",
      "joy"
     ],
       "sayWords": ["boy", "toy", "joy"],
     "cap": "oy says it too.",
     "text": "The team o y says the same sound as in coin."
    },
    {
     "who": "zip",
     "audio": "u151_m3",
     "word": "noise",
     "chips": [
      "noise",
      "spoil",
      "coin",
      "boy"
     ],
       "sayWords": ["noise", "spoil", "coin", "boy"],
     "cap": "oi and oy say the same sound.",
     "text": "The team o i and the team o y say the same sound."
    }
   ],
   "chant": [
    "Coin, join, point,",
    "oil in the soil.",
    "Boy, toy, joy,",
    "what a fun noise!"
   ],
   "hear": [
    {
     "word": "coin",
     "choices": [
      "coin",
      "cone",
      "can"
     ]
    },
    {
     "word": "join",
     "choices": [
      "join",
      "june",
      "jam"
     ]
    },
    {
     "word": "point",
     "choices": [
      "point",
      "pint",
      "pant"
     ]
    },
    {
     "word": "soil",
     "choices": [
      "soil",
      "sail",
      "sell"
     ]
    },
    {
     "word": "boy",
     "choices": [
      "boy",
      "bay",
      "bow"
     ]
    },
    {
     "word": "toy",
     "choices": [
      "toy",
      "tea",
      "tie"
     ]
    },
    {
     "word": "joy",
     "choices": [
      "joy",
      "jay",
      "job"
     ]
    },
    {
     "word": "noise",
     "choices": [
      "noise",
      "nose",
      "nice"
     ]
    }
   ],
   "bellWords": [
    "coin",
    "join",
    "point",
    "soil",
    "boy",
    "toy",
    "joy",
    "noise",
    "boat",
    "oil",
    "boil",
    "spoil",
    "foil",
    "voice",
    "joint",
    "can",
    "bay",
    "jam",
    "sail",
    "enjoy",
    "royal",
    "oyster"
   ],
   "build": [
    {
     "word": "coin",
     "a": "c",
     "b": "oin",
     "altA": "j",
     "altB": "oin"
    },
    {
     "word": "join",
     "a": "j",
     "b": "oin",
     "altA": "c",
     "altB": "ane"
    },
    {
     "word": "point",
     "a": "p",
     "b": "oint",
     "altA": "j",
     "altB": "olt"
    },
    {
     "word": "soil",
     "a": "s",
     "b": "oil",
     "altA": "b",
     "altB": "ail"
    },
    {
     "word": "boy",
     "a": "b",
     "b": "oy",
     "altA": "t",
     "altB": "ay"
    },
    {
     "word": "toy",
     "a": "t",
     "b": "oy",
     "altA": "b",
     "altB": "ee"
    }
   ],
   "chains": [
    [
     "coin",
     "join",
     "joint",
     "point"
    ],
    [
     "boy",
     "toy",
     "joy"
    ]
   ],
   "scramble": [
    "coin",
    "join",
    "point",
    "soil",
    "boy",
    "toy"
   ],
   "feed": [
    "coin",
    "join",
    "point",
    "soil",
    "boy",
    "toy",
    "joy",
    "noise"
   ],
   "sentences": [
    {
     "text": "Zip has a coin.",
     "words": [
      "Zip",
      "has",
      "a",
      "coin."
     ]
    },
    {
     "text": "A boy has a toy.",
     "words": [
      "A",
      "boy",
      "has",
      "a",
      "toy."
     ]
    },
    {
     "text": "The toy boat is in the pond.",
     "words": [
      "The",
      "toy",
      "boat",
      "is",
      "in",
      "the",
      "pond."
     ]
    },
    {
     "text": "Point to the soil.",
     "words": [
      "Point",
      "to",
      "the",
      "soil."
     ]
    },
    {
     "text": "The pot can boil.",
     "words": [
      "The",
      "pot",
      "can",
      "boil."
     ]
    },
    {
     "text": "What a joy!",
     "words": [
      "What",
      "a",
      "joy!"
     ]
    }
   ],
   "fishLabel": "has the sound in coin",
   "fishYes": [
    "coin",
    "join",
    "point",
    "soil",
    "boy",
    "toy"
   ],
   "fishNo": [
    "can",
    "jam",
    "sail",
    "bay",
    "tea",
    "job"
   ],
   "bins": [
    {
     "id": "oi",
     "label": "oi"
    },
    {
     "id": "oy",
     "label": "oy"
    }
   ],
   "whichChoices": [
    "oi",
    "oy"
   ],
   "whichLabel": "Tap the team.",
   "words": [
    "coin",
    "join",
    "point",
    "soil",
    "boy",
    "toy",
    "joy",
    "noise",
    "boat",
    "oil",
    "boil",
    "spoil",
    "foil",
    "voice",
    "joint",
    "can",
    "bay",
    "jam",
    "sail",
    "enjoy",
    "royal",
    "oyster",
    "ploy",
    "tea",
    "jay",
    "cone",
    "nose"
   ],
   "days": [
    "oi as in coin",
    "oy as in boy",
    "Mix oi and oy"
   ],
   "rhyme": [
    {
     "prompt": "coin",
     "answer": "join",
     "choices": [
      "join",
      "can",
      "cone"
     ]
    },
    {
     "prompt": "soil",
     "answer": "boil",
     "choices": [
      "boil",
      "sail",
      "sell"
     ]
    },
    {
     "prompt": "boy",
     "answer": "toy",
     "choices": [
      "toy",
      "bay",
      "bee"
     ]
    },
    {
     "prompt": "toy",
     "answer": "joy",
     "choices": [
      "joy",
      "tea",
      "tie"
     ]
    },
    {
     "prompt": "point",
     "answer": "joint",
     "choices": [
      "joint",
      "pant",
      "pint"
     ]
    },
    {
     "prompt": "oil",
     "answer": "foil",
     "choices": [
      "foil",
      "all",
      "ill"
     ]
    }
   ],
   "sort": [
    {
     "word": "coin",
     "bin": "oi"
    },
    {
     "word": "boy",
     "bin": "oy"
    },
    {
     "word": "join",
     "bin": "oi"
    },
    {
     "word": "toy",
     "bin": "oy"
    },
    {
     "word": "point",
     "bin": "oi"
    },
    {
     "word": "joy",
     "bin": "oy"
    },
    {
     "word": "soil",
     "bin": "oi"
    },
    {
     "word": "noise",
     "bin": "oi"
    },
    {
     "word": "boil",
     "bin": "oi"
    },
    {
     "word": "oil",
     "bin": "oi"
    }
   ],
   "which": [
    {
     "word": "coin",
     "part": "oi"
    },
    {
     "word": "boy",
     "part": "oy"
    },
    {
     "word": "join",
     "part": "oi"
    },
    {
     "word": "toy",
     "part": "oy"
    },
    {
     "word": "point",
     "part": "oi"
    },
    {
     "word": "joy",
     "part": "oy"
    },
    {
     "word": "soil",
     "part": "oi"
    },
    {
     "word": "noise",
     "part": "oi"
    }
   ],
   "check": [
    {
     "type": "pick",
     "word": "coin",
     "choices": [
      "coin",
      "cone",
      "can"
     ]
    },
    {
     "type": "pick",
     "word": "join",
     "choices": [
      "join",
      "june",
      "jam"
     ]
    },
    {
     "type": "pick",
     "word": "point",
     "choices": [
      "point",
      "pant",
      "pint"
     ]
    },
    {
     "type": "pick",
     "word": "soil",
     "choices": [
      "soil",
      "sail",
      "sell"
     ]
    },
    {
     "type": "pick",
     "word": "boy",
     "choices": [
      "boy",
      "bay",
      "bow"
     ]
    },
    {
     "type": "pick",
     "word": "toy",
     "choices": [
      "toy",
      "tea",
      "tie"
     ]
    },
    {
     "type": "pick",
     "word": "joy",
     "choices": [
      "joy",
      "jay",
      "job"
     ]
    },
    {
     "type": "pick",
     "word": "noise",
     "choices": [
      "noise",
      "nose",
      "nice"
     ]
    },
    {
     "type": "pick",
     "word": "boil",
     "choices": [
      "boil",
      "bowl",
      "bell"
     ]
    },
    {
     "type": "pick",
     "word": "spoil",
     "choices": [
      "spoil",
      "spill",
      "spell"
     ]
    }
   ],
   "heart": [],
   "newWords": [],
   "pics": {
    "coin": "img/u15pics/coin.webp",
    "boy": "img/u15pics/boy.webp",
    "toy": "img/u15pics/toy.webp",
    "boat": "img/u15pics/boat.webp",
    "soil": "img/u15pics/soil.webp",
    "oil": "img/u15pics/oil.webp",
    "boil": "img/u15pics/boil.webp",
    "joy": "img/u15pics/joy.webp"
   },
   "story": [
    {
     "text": "Zip had a coin. He ran to join Frill at the pond.",
     "words": [
      "Zip",
      "had",
      "a",
      "coin.",
      "He",
      "ran",
      "to",
      "join",
      "Frill",
      "at",
      "the",
      "pond."
     ],
     "img": "img/u151_p01.webp"
    },
    {
     "text": "Frill had a toy boat. \"We can float it!\" she said.",
     "words": [
      "Frill",
      "had",
      "a",
      "toy",
      "boat.",
      "\"We",
      "can",
      "float",
      "it!\"",
      "she",
      "said."
     ],
     "img": "img/u151_p02.webp"
    },
    {
     "text": "\"I will pay with my coin,\" said Zip. A boy came up too.",
     "words": [
      "\"I",
      "will",
      "pay",
      "with",
      "my",
      "coin,\"",
      "said",
      "Zip.",
      "A",
      "boy",
      "came",
      "up",
      "too."
     ],
     "img": "img/u151_p03.webp"
    },
    {
     "text": "\"Point the boat to the soil on that side,\" said the boy.",
     "words": [
      "\"Point",
      "the",
      "boat",
      "to",
      "the",
      "soil",
      "on",
      "that",
      "side,\"",
      "said",
      "the",
      "boy."
     ],
     "img": "img/u151_p04.webp"
    },
    {
     "text": "The boat made a soft noise and did not tip. What a joy!",
     "words": [
      "The",
      "boat",
      "made",
      "a",
      "soft",
      "noise",
      "and",
      "did",
      "not",
      "tip.",
      "What",
      "a",
      "joy!"
     ],
     "img": "img/u151_p05.webp"
    },
    {
     "text": "\"The mud did not spoil it,\" said Frill. \"Good job, boat!\"",
     "words": [
      "\"The",
      "mud",
      "did",
      "not",
      "spoil",
      "it,\"",
      "said",
      "Frill.",
      "\"Good",
      "job,",
      "boat!\""
     ],
     "img": "img/u151_p06.webp"
    }
   ]
  },
  {
   "key": "u152",
   "n": "15.2",
   "unit": 15,
   "name": "ou (out)",
   "storyTitle": "The Loud Cloud",
   "blurb": "ou says the sound in out and cloud: out, shout, house, found. (Not the ow team yet.)",
   "focus": [
    "ou"
   ],
   "focusKind": "pattern",
   "vowels": "aeiou",
   "label": "ou",
   "keyword": "out",
   "rec": [
    "ou"
   ],
   "meet": [
    {
     "who": "zip",
     "audio": "u152_m1",
     "word": "out",
     "chips": [
      "out",
      "shout",
      "cloud",
      "loud"
     ],
       "sayWords": ["out", "shout", "cloud", "loud"],
     "cap": "ou as in out.",
     "text": "The team o u says the sound in out."
    },
    {
     "who": "frill",
     "audio": "u152_m2",
     "word": "house",
     "chips": [
      "house",
      "mouse",
      "mouth",
      "south"
     ],
       "sayWords": ["house", "mouse", "mouth", "south"],
     "cap": "Drop your jaw, then round your lips.",
     "text": "Drop your jaw, then round your lips. The team o u says the sound in out."
    },
    {
     "who": "zip",
     "audio": "u152_m3",
     "word": "found",
     "chips": [
      "found",
      "round",
      "sound",
      "ground"
     ],
       "sayWords": ["found", "round", "sound", "ground"],
     "cap": "ou says the sound in out.",
     "text": "The team o u says the sound in out."
    }
   ],
   "chant": [
    "Out, shout, cloud,",
    "a mouse in the house.",
    "Found, round, loud,",
    "ouch, what a sound!"
   ],
   "hear": [
    {
     "word": "out",
     "choices": [
      "out",
      "oat",
      "at"
     ]
    },
    {
     "word": "shout",
     "choices": [
      "shout",
      "shot",
      "shut"
     ]
    },
    {
     "word": "cloud",
     "choices": [
      "cloud",
      "clod",
      "clad"
     ]
    },
    {
     "word": "loud",
     "choices": [
      "loud",
      "lid",
      "led"
     ]
    },
    {
     "word": "house",
     "choices": [
      "house",
      "hose",
      "hiss"
     ]
    },
    {
     "word": "mouse",
     "choices": [
      "mouse",
      "mess",
      "moss"
     ]
    },
    {
     "word": "found",
     "choices": [
      "found",
      "fond",
      "fund"
     ]
    },
    {
     "word": "mouth",
     "choices": [
      "mouth",
      "moth",
      "math"
     ]
    }
   ],
   "bellWords": [
    "out",
    "shout",
    "cloud",
    "loud",
    "house",
    "mouse",
    "found",
    "mouth",
    "couch",
    "pot",
    "round",
    "sound",
    "ground",
    "south",
    "count",
    "ouch",
    "scout",
    "boat",
    "coat",
    "soap",
    "toad",
    "road"
   ],
   "build": [
    {
     "word": "out",
     "a": "ou",
     "b": "t",
     "altA": "oa",
     "altB": "t"
    },
    {
     "word": "shout",
     "a": "sh",
     "b": "out",
     "altA": "sh",
     "altB": "ot"
    },
    {
     "word": "cloud",
     "a": "cl",
     "b": "oud",
     "altA": "cl",
     "altB": "od"
    },
    {
     "word": "loud",
     "a": "l",
     "b": "oud",
     "altA": "l",
     "altB": "id"
    },
    {
     "word": "house",
     "a": "h",
     "b": "ouse",
     "altA": "m",
     "altB": "oss"
    },
    {
     "word": "found",
     "a": "f",
     "b": "ound",
     "altA": "f",
     "altB": "ond"
    }
   ],
   "chains": [
    [
     "out",
     "shout",
     "scout"
    ],
    [
     "found",
     "round",
     "sound",
     "ground"
    ]
   ],
   "scramble": [
    "out",
    "shout",
    "cloud",
    "loud",
    "house",
    "found"
   ],
   "feed": [
    "out",
    "shout",
    "cloud",
    "loud",
    "house",
    "mouse",
    "found",
    "mouth"
   ],
   "sentences": [
    {
     "text": "A big cloud hung in the south.",
     "words": [
      "A",
      "big",
      "cloud",
      "hung",
      "in",
      "the",
      "south."
     ]
    },
    {
     "text": "Zip found a round pot.",
     "words": [
      "Zip",
      "found",
      "a",
      "round",
      "pot."
     ]
    },
    {
     "text": "The mouse ran in the house.",
     "words": [
      "The",
      "mouse",
      "ran",
      "in",
      "the",
      "house."
     ]
    },
    {
     "text": "Frill gave a shout.",
     "words": [
      "Frill",
      "gave",
      "a",
      "shout."
     ]
    },
    {
     "text": "Drops hit the ground.",
     "words": [
      "Drops",
      "hit",
      "the",
      "ground."
     ]
    },
    {
     "text": "It is too loud out!",
     "words": [
      "It",
      "is",
      "too",
      "loud",
      "out!"
     ]
    }
   ],
   "fishLabel": "has the sound in out",
   "fishYes": [
    "out",
    "shout",
    "cloud",
    "loud",
    "house",
    "found"
   ],
   "fishNo": [
    "oat",
    "shot",
    "clod",
    "lid",
    "hose",
    "fond"
   ],
   "bins": [
    {
     "id": "ou",
     "label": "ou"
    },
    {
     "id": "oa",
     "label": "oa"
    }
   ],
   "whichChoices": [
    "ou",
    "oa"
   ],
   "whichLabel": "Tap the team.",
   "words": [
    "out",
    "shout",
    "cloud",
    "loud",
    "house",
    "mouse",
    "found",
    "mouth",
    "couch",
    "pot",
    "round",
    "sound",
    "ground",
    "south",
    "count",
    "ouch",
    "scout",
    "boat",
    "coat",
    "soap",
    "toad",
    "road",
    "oat",
    "shot",
    "clod",
    "fond",
    "moth",
    "sand",
    "hose"
   ],
   "days": [
    "ou as in out",
    "ou in more words",
    "Mix ou"
   ],
   "rhyme": [
    {
     "prompt": "out",
     "answer": "shout",
     "choices": [
      "shout",
      "oat",
      "at"
     ]
    },
    {
     "prompt": "cloud",
     "answer": "loud",
     "choices": [
      "loud",
      "clod",
      "clad"
     ]
    },
    {
     "prompt": "house",
     "answer": "mouse",
     "choices": [
      "mouse",
      "hose",
      "hiss"
     ]
    },
    {
     "prompt": "found",
     "answer": "round",
     "choices": [
      "round",
      "fond",
      "fund"
     ]
    },
    {
     "prompt": "mouth",
     "answer": "south",
     "choices": [
      "south",
      "moth",
      "math"
     ]
    },
    {
     "prompt": "sound",
     "answer": "ground",
     "choices": [
      "ground",
      "sand",
      "send"
     ]
    }
   ],
   "sort": [
    {
     "word": "out",
     "bin": "ou"
    },
    {
     "word": "boat",
     "bin": "oa"
    },
    {
     "word": "cloud",
     "bin": "ou"
    },
    {
     "word": "coat",
     "bin": "oa"
    },
    {
     "word": "house",
     "bin": "ou"
    },
    {
     "word": "soap",
     "bin": "oa"
    },
    {
     "word": "found",
     "bin": "ou"
    },
    {
     "word": "toad",
     "bin": "oa"
    },
    {
     "word": "loud",
     "bin": "ou"
    },
    {
     "word": "road",
     "bin": "oa"
    }
   ],
   "which": [
    {
     "word": "out",
     "part": "ou"
    },
    {
     "word": "boat",
     "part": "oa"
    },
    {
     "word": "cloud",
     "part": "ou"
    },
    {
     "word": "coat",
     "part": "oa"
    },
    {
     "word": "house",
     "part": "ou"
    },
    {
     "word": "soap",
     "part": "oa"
    },
    {
     "word": "found",
     "part": "ou"
    },
    {
     "word": "toad",
     "part": "oa"
    }
   ],
   "check": [
    {
     "type": "pick",
     "word": "out",
     "choices": [
      "out",
      "oat",
      "at"
     ]
    },
    {
     "type": "pick",
     "word": "shout",
     "choices": [
      "shout",
      "shot",
      "shut"
     ]
    },
    {
     "type": "pick",
     "word": "cloud",
     "choices": [
      "cloud",
      "clod",
      "clad"
     ]
    },
    {
     "type": "pick",
     "word": "loud",
     "choices": [
      "loud",
      "lid",
      "led"
     ]
    },
    {
     "type": "pick",
     "word": "house",
     "choices": [
      "house",
      "hose",
      "hiss"
     ]
    },
    {
     "type": "pick",
     "word": "mouse",
     "choices": [
      "mouse",
      "mess",
      "moss"
     ]
    },
    {
     "type": "pick",
     "word": "found",
     "choices": [
      "found",
      "fond",
      "fund"
     ]
    },
    {
     "type": "pick",
     "word": "mouth",
     "choices": [
      "mouth",
      "moth",
      "math"
     ]
    },
    {
     "type": "pick",
     "word": "count",
     "choices": [
      "count",
      "cant",
      "cent"
     ]
    },
    {
     "type": "pick",
     "word": "ground",
     "choices": [
      "ground",
      "grand",
      "grin"
     ]
    }
   ],
   "heart": [],
   "newWords": [],
   "pics": {
    "cloud": "img/u15pics/cloud.webp",
    "house": "img/u15pics/house.webp",
    "mouse": "img/u15pics/mouse.webp",
    "couch": "img/u15pics/couch.webp",
    "mouth": "img/u15pics/mouth.webp",
    "pot": "img/u15pics/pot.webp"
   },
   "story": [
    {
     "text": "Zip and Frill went out of the house. A big cloud hung in the south.",
     "words": [
      "Zip",
      "and",
      "Frill",
      "went",
      "out",
      "of",
      "the",
      "house.",
      "A",
      "big",
      "cloud",
      "hung",
      "in",
      "the",
      "south."
     ],
     "img": "img/u152_p01.webp"
    },
    {
     "text": "\"I found a round pot,\" said Zip. \"We can count the drops.\"",
     "words": [
      "\"I",
      "found",
      "a",
      "round",
      "pot,\"",
      "said",
      "Zip.",
      "\"We",
      "can",
      "count",
      "the",
      "drops.\""
     ],
     "img": "img/u152_p02.webp"
    },
    {
     "text": "The drops hit the ground. Then they hit Zip in the mouth. \"Ouch!\"",
     "words": [
      "The",
      "drops",
      "hit",
      "the",
      "ground.",
      "Then",
      "they",
      "hit",
      "Zip",
      "in",
      "the",
      "mouth.",
      "\"Ouch!\""
     ],
     "img": "img/u152_p03.webp"
    },
    {
     "text": "Frill gave a shout. A mouse ran in the house!",
     "words": [
      "Frill",
      "gave",
      "a",
      "shout.",
      "A",
      "mouse",
      "ran",
      "in",
      "the",
      "house!"
     ],
     "img": "img/u152_p04.webp"
    },
    {
     "text": "They found the mouse on the couch.",
     "words": [
      "They",
      "found",
      "the",
      "mouse",
      "on",
      "the",
      "couch."
     ],
     "img": "img/u152_p05.webp"
    },
    {
     "text": "\"Stay in the house, small mouse,\" said Frill. \"It is too loud out!\"",
     "words": [
      "\"Stay",
      "in",
      "the",
      "house,",
      "small",
      "mouse,\"",
      "said",
      "Frill.",
      "\"It",
      "is",
      "too",
      "loud",
      "out!\""
     ],
     "img": "img/u152_p06.webp"
    }
   ]
  },
  {
   "key": "u153",
   "n": "15.3",
   "unit": 15,
   "name": "ow (cow)",
   "storyTitle": "The Cow in Town",
   "blurb": "ow can also say the sound in cow: cow, how, down, town, owl, clown.",
   "focus": [
    "ow"
   ],
   "focusKind": "pattern",
   "vowels": "aeiou",
   "label": "ow",
   "keyword": "cow",
   "rec": [
    "ow"
   ],
   "meet": [
    {
     "who": "zip",
     "audio": "u153_m1",
     "word": "cow",
     "chips": [
      "cow",
      "how",
      "down",
      "town"
     ],
       "sayWords": ["cow", "how", "down", "town"],
     "cap": "ow as in cow.",
     "text": "The team o w can say the sound in cow."
    },
    {
     "who": "frill",
     "audio": "u153_m2",
     "word": "owl",
     "chips": [
      "owl",
      "howl",
      "clown",
      "crown"
     ],
       "sayWords": ["owl", "howl", "clown", "crown"],
     "cap": "The same sound as out, with o w.",
     "text": "The team o w can say the same sound as the team o u."
    },
    {
     "who": "zip",
     "audio": "u153_m3",
     "word": "snow",
     "chips": [
      "snow",
      "cow",
      "show",
      "how"
     ],
       "sayWords": ["snow", "cow", "show", "how"],
     "cap": "ow has two sounds.",
     "text": "The team o w has two sounds. Try the sound in snow. If it is not a word, try the sound in cow."
    }
   ],
   "chant": [
    "Cow, how, down,",
    "a clown in the town.",
    "Owl, howl, crown,",
    "the cow sat down!"
   ],
   "hear": [
    {
     "word": "cow",
     "choices": [
      "cow",
      "caw",
      "cap"
     ]
    },
    {
     "word": "how",
     "choices": [
      "how",
      "hay",
      "hat"
     ]
    },
    {
     "word": "down",
     "choices": [
      "down",
      "dawn",
      "den"
     ]
    },
    {
     "word": "town",
     "choices": [
      "town",
      "teen",
      "tan"
     ]
    },
    {
     "word": "owl",
     "choices": [
      "owl",
      "all",
      "ill"
     ]
    },
    {
     "word": "howl",
     "choices": [
      "howl",
      "hole",
      "hill"
     ]
    },
    {
     "word": "clown",
     "choices": [
      "clown",
      "clone",
      "clan"
     ]
    },
    {
     "word": "crown",
     "choices": [
      "crown",
      "crane",
      "cram"
     ]
    }
   ],
   "bellWords": [
    "cow",
    "how",
    "down",
    "town",
    "owl",
    "howl",
    "clown",
    "crown",
    "flower",
    "gown",
    "brown",
    "now",
    "wow",
    "plow",
    "snow",
    "show",
    "grow",
    "yellow",
    "window",
    "caw",
    "hay",
    "dawn"
   ],
   "build": [
    {
     "word": "cow",
     "a": "c",
     "b": "ow",
     "altA": "h",
     "altB": "ay"
    },
    {
     "word": "how",
     "a": "h",
     "b": "ow",
     "altA": "c",
     "altB": "at"
    },
    {
     "word": "down",
     "a": "d",
     "b": "own",
     "altA": "t",
     "altB": "een"
    },
    {
     "word": "town",
     "a": "t",
     "b": "own",
     "altA": "d",
     "altB": "awn"
    },
    {
     "word": "owl",
     "a": "ow",
     "b": "l",
     "altA": "al",
     "altB": "l"
    },
    {
     "word": "clown",
     "a": "cl",
     "b": "own",
     "altA": "cr",
     "altB": "ane"
    }
   ],
   "chains": [
    [
     "cow",
     "how",
     "now"
    ],
    [
     "down",
     "town",
     "gown",
     "crown"
    ]
   ],
   "scramble": [
    "cow",
    "how",
    "down",
    "town",
    "owl",
    "clown"
   ],
   "feed": [
    "cow",
    "how",
    "down",
    "town",
    "owl",
    "howl",
    "clown",
    "crown"
   ],
   "sentences": [
    {
     "text": "A brown cow came to town.",
     "words": [
      "A",
      "brown",
      "cow",
      "came",
      "to",
      "town."
     ]
    },
    {
     "text": "An owl sat in a big oak.",
     "words": [
      "An",
      "owl",
      "sat",
      "in",
      "a",
      "big",
      "oak."
     ]
    },
    {
     "text": "A clown in a crown ran down the street.",
     "words": [
      "A",
      "clown",
      "in",
      "a",
      "crown",
      "ran",
      "down",
      "the",
      "street."
     ]
    },
    {
     "text": "Frill put a flower on the cow.",
     "words": [
      "Frill",
      "put",
      "a",
      "flower",
      "on",
      "the",
      "cow."
     ]
    },
    {
     "text": "The cow sat down.",
     "words": [
      "The",
      "cow",
      "sat",
      "down."
     ]
    },
    {
     "text": "Now that cow is the queen of the town!",
     "words": [
      "Now",
      "that",
      "cow",
      "is",
      "the",
      "queen",
      "of",
      "the",
      "town!"
     ]
    }
   ],
   "fishLabel": "has the sound in cow",
   "fishYes": [
    "cow",
    "how",
    "down",
    "town",
    "owl",
    "clown"
   ],
   "fishNo": [
    "caw",
    "hay",
    "dawn",
    "teen",
    "hole",
    "clone"
   ],
   "bins": [
    {
     "id": "cow",
     "label": "ow: cow"
    },
    {
     "id": "snow",
     "label": "ow: snow"
    }
   ],
   "whichChoices": [
    "ow",
    "ou"
   ],
   "whichLabel": "Tap the team.",
   "words": [
    "cow",
    "how",
    "down",
    "town",
    "owl",
    "howl",
    "clown",
    "crown",
    "flower",
    "gown",
    "brown",
    "now",
    "wow",
    "plow",
    "snow",
    "show",
    "grow",
    "yellow",
    "window",
    "caw",
    "hay",
    "dawn",
    "shower",
    "crowd",
    "all",
    "hole",
    "clone",
    "cloud",
    "house",
    "coat"
   ],
   "days": [
    "ow as in cow",
    "ow in more words",
    "Two sounds of ow, and ou"
   ],
   "rhyme": [
    {
     "prompt": "cow",
     "answer": "how",
     "choices": [
      "how",
      "caw",
      "cap"
     ]
    },
    {
     "prompt": "down",
     "answer": "town",
     "choices": [
      "town",
      "dawn",
      "den"
     ]
    },
    {
     "prompt": "owl",
     "answer": "howl",
     "choices": [
      "howl",
      "all",
      "ill"
     ]
    },
    {
     "prompt": "clown",
     "answer": "crown",
     "choices": [
      "crown",
      "clone",
      "crane"
     ]
    },
    {
     "prompt": "gown",
     "answer": "brown",
     "choices": [
      "brown",
      "gain",
      "grin"
     ]
    },
    {
     "prompt": "flower",
     "answer": "shower",
     "choices": [
      "shower",
      "flame",
      "shell"
     ]
    }
   ],
   "sort": [
    {
     "word": "cow",
     "bin": "cow"
    },
    {
     "word": "snow",
     "bin": "snow"
    },
    {
     "word": "down",
     "bin": "cow"
    },
    {
     "word": "show",
     "bin": "snow"
    },
    {
     "word": "owl",
     "bin": "cow"
    },
    {
     "word": "grow",
     "bin": "snow"
    },
    {
     "word": "clown",
     "bin": "cow"
    },
    {
     "word": "yellow",
     "bin": "snow"
    },
    {
     "word": "town",
     "bin": "cow"
    },
    {
     "word": "window",
     "bin": "snow"
    }
   ],
   "which": [
    {
     "word": "cow",
     "part": "ow"
    },
    {
     "word": "cloud",
     "part": "ou"
    },
    {
     "word": "down",
     "part": "ow"
    },
    {
     "word": "house",
     "part": "ou"
    },
    {
     "word": "owl",
     "part": "ow"
    },
    {
     "word": "found",
     "part": "ou"
    },
    {
     "word": "clown",
     "part": "ow"
    },
    {
     "word": "shout",
     "part": "ou"
    }
   ],
   "check": [
    {
     "type": "pick",
     "word": "cow",
     "choices": [
      "cow",
      "caw",
      "cap"
     ]
    },
    {
     "type": "pick",
     "word": "how",
     "choices": [
      "how",
      "hay",
      "hat"
     ]
    },
    {
     "type": "pick",
     "word": "down",
     "choices": [
      "down",
      "dawn",
      "den"
     ]
    },
    {
     "type": "pick",
     "word": "town",
     "choices": [
      "town",
      "teen",
      "tan"
     ]
    },
    {
     "type": "pick",
     "word": "owl",
     "choices": [
      "owl",
      "all",
      "ill"
     ]
    },
    {
     "type": "pick",
     "word": "howl",
     "choices": [
      "howl",
      "hole",
      "hill"
     ]
    },
    {
     "type": "pick",
     "word": "clown",
     "choices": [
      "clown",
      "clone",
      "clan"
     ]
    },
    {
     "type": "pick",
     "word": "crown",
     "choices": [
      "crown",
      "crane",
      "cram"
     ]
    },
    {
     "type": "pick",
     "word": "flower",
     "choices": [
      "flower",
      "floor",
      "flame"
     ]
    },
    {
     "type": "pick",
     "word": "brown",
     "choices": [
      "brown",
      "brain",
      "bran"
     ]
    }
   ],
   "heart": [],
   "newWords": [],
   "pics": {
    "cow": "img/u15pics/cow.webp",
    "owl": "img/u15pics/owl.webp",
    "clown": "img/u15pics/clown.webp",
    "crown": "img/u15pics/crown.webp",
    "flower": "img/u15pics/flower.webp",
    "gown": "img/u15pics/gown.webp"
   },
   "story": [
    {
     "text": "A brown cow came to town. An owl sat in a big oak.",
     "words": [
      "A",
      "brown",
      "cow",
      "came",
      "to",
      "town.",
      "An",
      "owl",
      "sat",
      "in",
      "a",
      "big",
      "oak."
     ],
     "img": "img/u153_p01.webp"
    },
    {
     "text": "\"Did you hear that howl?\" said Zip. The owl did not howl. The cow did!",
     "words": [
      "\"Did",
      "you",
      "hear",
      "that",
      "howl?\"",
      "said",
      "Zip.",
      "The",
      "owl",
      "did",
      "not",
      "howl.",
      "The",
      "cow",
      "did!"
     ],
     "img": "img/u153_p02.webp"
    },
    {
     "text": "A clown in a crown ran down the street. \"How now, brown cow!\"",
     "words": [
      "A",
      "clown",
      "in",
      "a",
      "crown",
      "ran",
      "down",
      "the",
      "street.",
      "\"How",
      "now,",
      "brown",
      "cow!\""
     ],
     "img": "img/u153_p03.webp"
    },
    {
     "text": "Frill put a flower chain on the cow. The cow sat down.",
     "words": [
      "Frill",
      "put",
      "a",
      "flower",
      "chain",
      "on",
      "the",
      "cow.",
      "The",
      "cow",
      "sat",
      "down."
     ],
     "img": "img/u153_p04.webp"
    },
    {
     "text": "The clown spun around. The cow sat still in a flower-print gown.",
     "words": [
      "The",
      "clown",
      "spun",
      "around.",
      "The",
      "cow",
      "sat",
      "still",
      "in",
      "a",
      "flower-print",
      "gown."
     ],
     "img": "img/u153_p05.webp"
    },
    {
     "text": "\"Now that cow is the queen of the town!\" said Frill.",
     "words": [
      "\"Now",
      "that",
      "cow",
      "is",
      "the",
      "queen",
      "of",
      "the",
      "town!\"",
      "said",
      "Frill."
     ],
     "img": "img/u153_p06.webp"
    }
   ]
  }
 ]
};
