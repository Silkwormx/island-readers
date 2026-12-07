/* Unit 13 lesson data (The oo Sounds: oo and u as in book, oo as in moon, ew ui ue).
   Original Island Readers lessons, UFLI Foundations lessons 89-91 order. Built by tools/build_u13.py.
   js/u1012.js adds these lessons to its older games (More games, Practice); data_gt_u13.js is the gem trail. */
window.IR_DATA_U13 = {
 "units": {
  "13": {
   "name": "The oo Sounds",
   "sounds": "oo · u · ew · ui · ue"
  }
 },
 "lessons": [
  {
   "key": "u131",
   "n": "13.1",
   "unit": 13,
   "name": "oo, u (book)",
   "storyTitle": "Zip Cooks by the Book",
   "blurb": "oo can say the sound in book. Sometimes u says it too, as in put.",
   "focus": [
    "oo"
   ],
   "focusKind": "pattern",
   "vowels": "aeiou",
   "label": "oo, u",
   "keyword": "book, put",
   "rec": [
    "oo"
   ],
   "meet": [
    {
     "who": "zip",
     "audio": "u131_m1",
     "word": "book",
     "chips": [
      "book",
      "look",
      "cook",
      "hook"
     ],
       "sayWords": ["book", "look", "cook", "hook"],
     "cap": "oo as in book.",
     "text": "The team o o says the sound in book."
    },
    {
     "who": "frill",
     "audio": "u131_m2",
     "word": "foot",
     "chips": [
      "foot",
      "good",
      "wood",
      "stood"
     ],
       "sayWords": ["foot", "good", "wood", "stood"],
     "cap": "Round your lips a little.",
     "text": "Round your lips a little and say the sound in book."
    },
    {
     "who": "zip",
     "audio": "u131_m3",
     "word": "put",
     "chips": [
      "put",
      "push",
      "pull",
      "full"
     ],
       "sayWords": ["put", "push", "pull", "full"],
     "cap": "u can say it too.",
     "text": "Sometimes the letter u says the same sound."
    }
   ],
   "chant": [
    "Book, look, cook,",
    "a hook in the brook.",
    "Put, push, pull,",
    "the bull is full."
   ],
   "hear": [
    {
     "word": "book",
     "choices": [
      "book",
      "back",
      "buck"
     ]
    },
    {
     "word": "look",
     "choices": [
      "look",
      "lock",
      "lick"
     ]
    },
    {
     "word": "cook",
     "choices": [
      "cook",
      "cake",
      "kick"
     ]
    },
    {
     "word": "foot",
     "choices": [
      "foot",
      "feet",
      "fit"
     ]
    },
    {
     "word": "good",
     "choices": [
      "good",
      "gold",
      "gate"
     ]
    },
    {
     "word": "wood",
     "choices": [
      "wood",
      "wed",
      "wade"
     ]
    },
    {
     "word": "push",
     "choices": [
      "push",
      "posh",
      "pass"
     ]
    },
    {
     "word": "pull",
     "choices": [
      "pull",
      "pal",
      "pill"
     ]
    }
   ],
   "bellWords": [
    "book",
    "look",
    "cook",
    "foot",
    "good",
    "wood",
    "push",
    "pull",
    "hook",
    "hood",
    "wool",
    "bull",
    "bush",
    "took",
    "nook",
    "brook",
    "shook",
    "hoof",
    "full",
    "back",
    "lock",
    "pot"
   ],
   "build": [
    {
     "word": "book",
     "a": "b",
     "b": "ook",
     "altA": "l",
     "altB": "ood"
    },
    {
     "word": "hook",
     "a": "h",
     "b": "ook",
     "altA": "c",
     "altB": "oot"
    },
    {
     "word": "good",
     "a": "g",
     "b": "ood",
     "altA": "w",
     "altB": "ook"
    },
    {
     "word": "foot",
     "a": "f",
     "b": "oot",
     "altA": "h",
     "altB": "ood"
    },
    {
     "word": "stood",
     "a": "st",
     "b": "ood",
     "altA": "sh",
     "altB": "ook"
    },
    {
     "word": "shook",
     "a": "sh",
     "b": "ook",
     "altA": "st",
     "altB": "ood"
    }
   ],
   "chains": [
    [
     "book",
     "look",
     "hook",
     "took"
    ],
    [
     "good",
     "hood",
     "wood",
     "wool"
    ]
   ],
   "scramble": [
    "book",
    "look",
    "good",
    "wood",
    "foot",
    "hook"
   ],
   "feed": [
    "book",
    "look",
    "cook",
    "hook",
    "good",
    "wood",
    "foot",
    "push"
   ],
   "sentences": [
    {
     "text": "Zip took a look at the book.",
     "words": [
      "Zip",
      "took",
      "a",
      "look",
      "at",
      "the",
      "book."
     ]
    },
    {
     "text": "Frill stood in the wood.",
     "words": [
      "Frill",
      "stood",
      "in",
      "the",
      "wood."
     ]
    },
    {
     "text": "The cook has a good hook.",
     "words": [
      "The",
      "cook",
      "has",
      "a",
      "good",
      "hook."
     ]
    },
    {
     "text": "Put the wool in the bag.",
     "words": [
      "Put",
      "the",
      "wool",
      "in",
      "the",
      "bag."
     ]
    },
    {
     "text": "Push the cart up the hill.",
     "words": [
      "Push",
      "the",
      "cart",
      "up",
      "the",
      "hill."
     ]
    },
    {
     "text": "The bull is full.",
     "words": [
      "The",
      "bull",
      "is",
      "full."
     ]
    }
   ],
   "fishLabel": "has the sound in book",
   "fishYes": [
    "book",
    "look",
    "good",
    "foot",
    "hood",
    "push"
   ],
   "fishNo": [
    "back",
    "lock",
    "gate",
    "fan",
    "rain",
    "cut"
   ],
   "bins": [
    {
     "id": "oo",
     "label": "oo"
    },
    {
     "id": "u",
     "label": "u"
    }
   ],
   "whichChoices": [
    "oo",
    "u"
   ],
   "whichLabel": "Tap the letters that say the sound in book.",
   "words": [
    "book",
    "look",
    "cook",
    "foot",
    "good",
    "wood",
    "push",
    "pull",
    "hook",
    "hood",
    "wool",
    "bull",
    "bush",
    "took",
    "nook",
    "brook",
    "shook",
    "hoof",
    "full",
    "back",
    "lock",
    "pot",
    "hat",
    "stood",
    "put",
    "cake",
    "gold",
    "wed",
    "pal",
    "pass",
    "fan"
   ],
   "days": [
    "oo as in book",
    "u as in put",
    "Mix oo and u"
   ],
   "rhyme": [
    {
     "prompt": "book",
     "answer": "look",
     "choices": [
      "look",
      "back",
      "lick"
     ]
    },
    {
     "prompt": "good",
     "answer": "hood",
     "choices": [
      "hood",
      "gold",
      "had"
     ]
    },
    {
     "prompt": "hook",
     "answer": "took",
     "choices": [
      "took",
      "hack",
      "tick"
     ]
    },
    {
     "prompt": "stood",
     "answer": "wood",
     "choices": [
      "wood",
      "stud",
      "wed"
     ]
    },
    {
     "prompt": "full",
     "answer": "pull",
     "choices": [
      "pull",
      "fill",
      "fell"
     ]
    },
    {
     "prompt": "push",
     "answer": "bush",
     "choices": [
      "bush",
      "pass",
      "pick"
     ]
    }
   ],
   "sort": [
    {
     "word": "book",
     "bin": "oo"
    },
    {
     "word": "put",
     "bin": "u"
    },
    {
     "word": "cook",
     "bin": "oo"
    },
    {
     "word": "push",
     "bin": "u"
    },
    {
     "word": "hood",
     "bin": "oo"
    },
    {
     "word": "pull",
     "bin": "u"
    },
    {
     "word": "foot",
     "bin": "oo"
    },
    {
     "word": "full",
     "bin": "u"
    },
    {
     "word": "wool",
     "bin": "oo"
    },
    {
     "word": "bush",
     "bin": "u"
    }
   ],
   "which": [
    {
     "word": "book",
     "part": "oo"
    },
    {
     "word": "put",
     "part": "u"
    },
    {
     "word": "look",
     "part": "oo"
    },
    {
     "word": "push",
     "part": "u"
    },
    {
     "word": "wood",
     "part": "oo"
    },
    {
     "word": "pull",
     "part": "u"
    },
    {
     "word": "hood",
     "part": "oo"
    },
    {
     "word": "full",
     "part": "u"
    }
   ],
   "check": [
    {
     "type": "pick",
     "word": "book",
     "choices": [
      "book",
      "back",
      "buck"
     ]
    },
    {
     "type": "pick",
     "word": "look",
     "choices": [
      "look",
      "lock",
      "lake"
     ]
    },
    {
     "type": "pick",
     "word": "cook",
     "choices": [
      "cook",
      "cake",
      "kick"
     ]
    },
    {
     "type": "pick",
     "word": "hook",
     "choices": [
      "hook",
      "hack",
      "hike"
     ]
    },
    {
     "type": "pick",
     "word": "good",
     "choices": [
      "good",
      "gold",
      "gate"
     ]
    },
    {
     "type": "pick",
     "word": "wood",
     "choices": [
      "wood",
      "wed",
      "wade"
     ]
    },
    {
     "type": "pick",
     "word": "foot",
     "choices": [
      "foot",
      "fit",
      "feet"
     ]
    },
    {
     "type": "pick",
     "word": "stood",
     "choices": [
      "stood",
      "stud",
      "stand"
     ]
    },
    {
     "type": "pick",
     "word": "push",
     "choices": [
      "push",
      "posh",
      "pass"
     ]
    },
    {
     "type": "pick",
     "word": "pull",
     "choices": [
      "pull",
      "pal",
      "pill"
     ]
    }
   ],
   "heart": [],
   "newWords": [],
   "pics": {
    "book": "img/u13pics/book.webp",
    "hook": "img/u13pics/hook.webp",
    "foot": "img/u13pics/foot.webp",
    "wool": "img/u13pics/wool.webp",
    "bull": "img/u13pics/bull.webp",
    "bush": "img/u13pics/bush.webp",
    "cook": "img/u13pics/cook.webp",
    "wood": "img/u13pics/wood.webp"
   },
   "story": [
    {
     "text": "Zip took a cook book from the shelf. \"I will cook a good lunch,\" he said.",
     "words": [
      "Zip",
      "took",
      "a",
      "cook",
      "book",
      "from",
      "the",
      "shelf.",
      "\"I",
      "will",
      "cook",
      "a",
      "good",
      "lunch,\"",
      "he",
      "said."
     ],
     "img": "img/u131_p01.webp"
    },
    {
     "text": "The book said to put in one egg. Zip put in ten.",
     "words": [
      "The",
      "book",
      "said",
      "to",
      "put",
      "in",
      "one",
      "egg.",
      "Zip",
      "put",
      "in",
      "ten."
     ],
     "img": "img/u131_p02.webp"
    },
    {
     "text": "The pot shook. Frill took a look. \"That is a lot of egg,\" she said.",
     "words": [
      "The",
      "pot",
      "shook.",
      "Frill",
      "took",
      "a",
      "look.",
      "\"That",
      "is",
      "a",
      "lot",
      "of",
      "egg,\"",
      "she",
      "said."
     ],
     "img": "img/u131_p03.webp"
    },
    {
     "text": "Zip had to push the pot to the hook. It was full to the top.",
     "words": [
      "Zip",
      "had",
      "to",
      "push",
      "the",
      "pot",
      "to",
      "the",
      "hook.",
      "It",
      "was",
      "full",
      "to",
      "the",
      "top."
     ],
     "img": "img/u131_p04.webp"
    },
    {
     "text": "Then a bull in a wool hood stood by the gate. \"I smell lunch,\" he said.",
     "words": [
      "Then",
      "a",
      "bull",
      "in",
      "a",
      "wool",
      "hood",
      "stood",
      "by",
      "the",
      "gate.",
      "\"I",
      "smell",
      "lunch,\"",
      "he",
      "said."
     ],
     "img": "img/u131_p05.webp"
    },
    {
     "text": "Zip and Frill gave the bull a big plate. \"Good cook!\" said the bull. Zip had a grin from ear to ear.",
     "words": [
      "Zip",
      "and",
      "Frill",
      "gave",
      "the",
      "bull",
      "a",
      "big",
      "plate.",
      "\"Good",
      "cook!\"",
      "said",
      "the",
      "bull.",
      "Zip",
      "had",
      "a",
      "grin",
      "from",
      "ear",
      "to",
      "ear."
     ],
     "img": "img/u131_p06.webp"
    }
   ]
  },
  {
   "key": "u132",
   "n": "13.2",
   "unit": 13,
   "name": "oo (moon)",
   "storyTitle": "Zoom to the Moon",
   "blurb": "oo can also say the sound in moon. The team oo has two sounds.",
   "focus": [
    "oo"
   ],
   "focusKind": "pattern",
   "vowels": "aeiou",
   "label": "oo",
   "keyword": "moon",
   "rec": [
    "oo"
   ],
   "meet": [
    {
     "who": "zip",
     "audio": "u132_m1",
     "word": "moon",
     "chips": [
      "moon",
      "spoon",
      "soon",
      "noon"
     ],
       "sayWords": ["moon", "spoon", "soon", "noon"],
     "cap": "oo as in moon.",
     "text": "Here the team o o says the sound in moon."
    },
    {
     "who": "frill",
     "audio": "u132_m2",
     "word": "pool",
     "chips": [
      "pool",
      "cool",
      "food",
      "boot"
     ],
       "sayWords": ["pool", "cool", "food", "boot"],
     "cap": "Lips small and round.",
     "text": "Make your lips small and round, like you will blow."
    },
    {
     "who": "zip",
     "audio": "u132_m3",
     "word": "boot",
     "chips": [
      "book",
      "boot",
      "look",
      "loop"
     ],
       "sayWords": ["book", "boot", "look", "loop"],
     "cap": "oo has two sounds.",
     "text": "The team o o has two sounds. Try one, then try the other."
    }
   ],
   "chant": [
    "Moon, spoon, noon,",
    "a goose in the room.",
    "Food, pool, cool,",
    "a boot on a stool."
   ],
   "hear": [
    {
     "word": "moon",
     "choices": [
      "moon",
      "man",
      "mean"
     ]
    },
    {
     "word": "spoon",
     "choices": [
      "spoon",
      "span",
      "spin"
     ]
    },
    {
     "word": "food",
     "choices": [
      "food",
      "fed",
      "fad"
     ]
    },
    {
     "word": "pool",
     "choices": [
      "pool",
      "pal",
      "pill"
     ]
    },
    {
     "word": "boot",
     "choices": [
      "boot",
      "bat",
      "bit"
     ]
    },
    {
     "word": "room",
     "choices": [
      "room",
      "ram",
      "rim"
     ]
    },
    {
     "word": "zoo",
     "choices": [
      "zoo",
      "zap",
      "zip"
     ]
    },
    {
     "word": "tooth",
     "choices": [
      "tooth",
      "teeth",
      "tenth"
     ]
    }
   ],
   "bellWords": [
    "moon",
    "spoon",
    "food",
    "pool",
    "boot",
    "room",
    "zoo",
    "tooth",
    "broom",
    "boots",
    "goose",
    "stool",
    "noon",
    "soon",
    "cool",
    "tool",
    "hoop",
    "loop",
    "roof",
    "book",
    "good",
    "man"
   ],
   "build": [
    {
     "word": "moon",
     "a": "m",
     "b": "oon",
     "altA": "sp",
     "altB": "ool"
    },
    {
     "word": "spoon",
     "a": "sp",
     "b": "oon",
     "altA": "n",
     "altB": "oot"
    },
    {
     "word": "pool",
     "a": "p",
     "b": "ool",
     "altA": "t",
     "altB": "oom"
    },
    {
     "word": "boot",
     "a": "b",
     "b": "oot",
     "altA": "r",
     "altB": "ool"
    },
    {
     "word": "room",
     "a": "r",
     "b": "oom",
     "altA": "br",
     "altB": "oon"
    },
    {
     "word": "broom",
     "a": "br",
     "b": "oom",
     "altA": "z",
     "altB": "oot"
    }
   ],
   "chains": [
    [
     "moon",
     "noon",
     "soon",
     "spoon"
    ],
    [
     "cool",
     "pool",
     "tool",
     "stool"
    ]
   ],
   "scramble": [
    "moon",
    "spoon",
    "food",
    "pool",
    "boot",
    "broom"
   ],
   "feed": [
    "moon",
    "spoon",
    "food",
    "pool",
    "boot",
    "room",
    "zoo",
    "tooth"
   ],
   "sentences": [
    {
     "text": "The moon is up at noon.",
     "words": [
      "The",
      "moon",
      "is",
      "up",
      "at",
      "noon."
     ]
    },
    {
     "text": "Zip eats food with a spoon.",
     "words": [
      "Zip",
      "eats",
      "food",
      "with",
      "a",
      "spoon."
     ]
    },
    {
     "text": "The pool is cool.",
     "words": [
      "The",
      "pool",
      "is",
      "cool."
     ]
    },
    {
     "text": "Frill has red boots.",
     "words": [
      "Frill",
      "has",
      "red",
      "boots."
     ]
    },
    {
     "text": "A goose is in the room.",
     "words": [
      "A",
      "goose",
      "is",
      "in",
      "the",
      "room."
     ]
    },
    {
     "text": "Sweep with the broom.",
     "words": [
      "Sweep",
      "with",
      "the",
      "broom."
     ]
    }
   ],
   "fishLabel": "has the sound in moon",
   "fishYes": [
    "moon",
    "spoon",
    "food",
    "pool",
    "boot",
    "zoo"
   ],
   "fishNo": [
    "man",
    "spin",
    "fed",
    "pal",
    "book",
    "rim"
   ],
   "bins": [
    {
     "id": "moon",
     "label": "oo: moon"
    },
    {
     "id": "book",
     "label": "oo: book"
    }
   ],
   "whichChoices": [
    "oo",
    "o"
   ],
   "whichLabel": "Tap the team.",
   "words": [
    "moon",
    "spoon",
    "food",
    "pool",
    "boot",
    "room",
    "zoo",
    "tooth",
    "broom",
    "boots",
    "goose",
    "stool",
    "noon",
    "soon",
    "cool",
    "tool",
    "hoop",
    "loop",
    "roof",
    "book",
    "good",
    "man",
    "pal",
    "look",
    "wood",
    "foot",
    "span",
    "fed",
    "bat",
    "ram"
   ],
   "days": [
    "oo as in moon",
    "More oo as in moon",
    "Two sounds of oo"
   ],
   "rhyme": [
    {
     "prompt": "moon",
     "answer": "soon",
     "choices": [
      "soon",
      "man",
      "mine"
     ]
    },
    {
     "prompt": "pool",
     "answer": "cool",
     "choices": [
      "cool",
      "pal",
      "pile"
     ]
    },
    {
     "prompt": "boot",
     "answer": "root",
     "choices": [
      "root",
      "bat",
      "bite"
     ]
    },
    {
     "prompt": "room",
     "answer": "broom",
     "choices": [
      "broom",
      "ram",
      "rim"
     ]
    },
    {
     "prompt": "food",
     "answer": "mood",
     "choices": [
      "mood",
      "fad",
      "fed"
     ]
    },
    {
     "prompt": "hoop",
     "answer": "loop",
     "choices": [
      "loop",
      "hip",
      "hop"
     ]
    }
   ],
   "sort": [
    {
     "word": "moon",
     "bin": "moon"
    },
    {
     "word": "book",
     "bin": "book"
    },
    {
     "word": "spoon",
     "bin": "moon"
    },
    {
     "word": "look",
     "bin": "book"
    },
    {
     "word": "pool",
     "bin": "moon"
    },
    {
     "word": "good",
     "bin": "book"
    },
    {
     "word": "food",
     "bin": "moon"
    },
    {
     "word": "wood",
     "bin": "book"
    },
    {
     "word": "boot",
     "bin": "moon"
    },
    {
     "word": "foot",
     "bin": "book"
    }
   ],
   "which": [
    {
     "word": "moon",
     "part": "oo"
    },
    {
     "word": "spoon",
     "part": "oo"
    },
    {
     "word": "food",
     "part": "oo"
    },
    {
     "word": "pool",
     "part": "oo"
    },
    {
     "word": "boot",
     "part": "oo"
    },
    {
     "word": "room",
     "part": "oo"
    },
    {
     "word": "zoo",
     "part": "oo"
    },
    {
     "word": "broom",
     "part": "oo"
    }
   ],
   "check": [
    {
     "type": "pick",
     "word": "moon",
     "choices": [
      "moon",
      "man",
      "mean"
     ]
    },
    {
     "type": "pick",
     "word": "spoon",
     "choices": [
      "spoon",
      "span",
      "spin"
     ]
    },
    {
     "type": "pick",
     "word": "food",
     "choices": [
      "food",
      "fed",
      "fad"
     ]
    },
    {
     "type": "pick",
     "word": "pool",
     "choices": [
      "pool",
      "pal",
      "pill"
     ]
    },
    {
     "type": "pick",
     "word": "boot",
     "choices": [
      "boot",
      "bat",
      "bit"
     ]
    },
    {
     "type": "pick",
     "word": "room",
     "choices": [
      "room",
      "ram",
      "rim"
     ]
    },
    {
     "type": "pick",
     "word": "zoo",
     "choices": [
      "zoo",
      "zap",
      "zip"
     ]
    },
    {
     "type": "pick",
     "word": "tooth",
     "choices": [
      "tooth",
      "teeth",
      "tenth"
     ]
    },
    {
     "type": "pick",
     "word": "broom",
     "choices": [
      "broom",
      "brim",
      "brag"
     ]
    },
    {
     "type": "pick",
     "word": "goose",
     "choices": [
      "goose",
      "gas",
      "geese"
     ]
    }
   ],
   "heart": [],
   "newWords": [],
   "pics": {
    "moon": "img/u13pics/moon.webp",
    "spoon": "img/u13pics/spoon.webp",
    "boots": "img/u13pics/boots.webp",
    "broom": "img/u13pics/broom.webp",
    "goose": "img/u13pics/goose.webp",
    "pool": "img/u13pics/pool.webp",
    "tooth": "img/u13pics/tooth.webp",
    "stool": "img/u13pics/stool.webp"
   },
   "story": [
    {
     "text": "At noon, Zip and Frill made a moon ship from a broom and a big tin can.",
     "words": [
      "At",
      "noon,",
      "Zip",
      "and",
      "Frill",
      "made",
      "a",
      "moon",
      "ship",
      "from",
      "a",
      "broom",
      "and",
      "a",
      "big",
      "tin",
      "can."
     ],
     "img": "img/u132_p01.webp"
    },
    {
     "text": "\"Three, two, one!\" Zoom! The ship shot up past the roof of the barn.",
     "words": [
      "\"Three,",
      "two,",
      "one!\"",
      "Zoom!",
      "The",
      "ship",
      "shot",
      "up",
      "past",
      "the",
      "roof",
      "of",
      "the",
      "barn."
     ],
     "img": "img/u132_p02.webp"
    },
    {
     "text": "Soon they were on the moon. It was cool and still, and the dust was gray.",
     "words": [
      "Soon",
      "they",
      "were",
      "on",
      "the",
      "moon.",
      "It",
      "was",
      "cool",
      "and",
      "still,",
      "and",
      "the",
      "dust",
      "was",
      "gray."
     ],
     "img": "img/u132_p03.webp"
    },
    {
     "text": "A goose in big boots stood by a pool. She had a spoon in her hand.",
     "words": [
      "A",
      "goose",
      "in",
      "big",
      "boots",
      "stood",
      "by",
      "a",
      "pool.",
      "She",
      "had",
      "a",
      "spoon",
      "in",
      "her",
      "hand."
     ],
     "img": "img/u132_p04.webp"
    },
    {
     "text": "\"Who are you?\" said the goose. \"We need a snack,\" said Zip. The goose gave them moon jam.",
     "words": [
      "\"Who",
      "are",
      "you?\"",
      "said",
      "the",
      "goose.",
      "\"We",
      "need",
      "a",
      "snack,\"",
      "said",
      "Zip.",
      "The",
      "goose",
      "gave",
      "them",
      "moon",
      "jam."
     ],
     "img": "img/u132_p05.webp"
    },
    {
     "text": "Zip and Frill got home by bedtime. Frill keeps a moon rock in her room.",
     "words": [
      "Zip",
      "and",
      "Frill",
      "got",
      "home",
      "by",
      "bedtime.",
      "Frill",
      "keeps",
      "a",
      "moon",
      "rock",
      "in",
      "her",
      "room."
     ],
     "img": "img/u132_p06.webp"
    }
   ]
  },
  {
   "key": "u133",
   "n": "13.3",
   "unit": 13,
   "name": "ew, ui, ue",
   "storyTitle": "The Case of the Missing Fruit",
   "blurb": "ew, ui, and ue say the same sound as oo in moon: new, fruit, glue.",
   "focus": [
    "ew",
    "ui",
    "ue"
   ],
   "focusKind": "pattern",
   "vowels": "aeiou",
   "label": "ew, ui, ue",
   "keyword": "new, fruit, glue",
   "rec": [
    "ew"
   ],
   "meet": [
    {
     "who": "zip",
     "audio": "u133_m1",
     "word": "new",
     "chips": [
      "new",
      "few",
      "chew",
      "stew"
     ],
       "sayWords": ["new", "few", "chew", "stew"],
     "cap": "ew as in new.",
     "text": "The team e w says the sound in moon."
    },
    {
     "who": "frill",
     "audio": "u133_m2",
     "word": "fruit",
     "chips": [
      "fruit",
      "suit",
      "glue",
      "blue"
     ],
       "sayWords": ["fruit", "suit", "glue", "blue"],
     "cap": "ui and ue say it too.",
     "text": "The teams u i and u e say the same sound."
    },
    {
     "who": "zip",
     "audio": "u133_m3",
     "word": "clue",
     "chips": [
      "crew",
      "fruit",
      "clue",
      "true"
     ],
       "sayWords": ["crew", "fruit", "clue", "true"],
     "cap": "Three teams, one sound.",
     "text": "Three teams, one sound."
    }
   ],
   "chant": [
    "New, few, stew,",
    "the crew drew a clue.",
    "Fruit in a suit,",
    "and blue glue too."
   ],
   "hear": [
    {
     "word": "new",
     "choices": [
      "new",
      "nap",
      "net"
     ]
    },
    {
     "word": "chew",
     "choices": [
      "chew",
      "chop",
      "chin"
     ]
    },
    {
     "word": "stew",
     "choices": [
      "stew",
      "step",
      "stop"
     ]
    },
    {
     "word": "flew",
     "choices": [
      "flew",
      "flap",
      "flip"
     ]
    },
    {
     "word": "fruit",
     "choices": [
      "fruit",
      "fret",
      "fresh"
     ]
    },
    {
     "word": "suit",
     "choices": [
      "suit",
      "sit",
      "set"
     ]
    },
    {
     "word": "glue",
     "choices": [
      "glue",
      "glad",
      "glow"
     ]
    },
    {
     "word": "blue",
     "choices": [
      "blue",
      "bled",
      "blow"
     ]
    }
   ],
   "bellWords": [
    "new",
    "chew",
    "stew",
    "flew",
    "fruit",
    "suit",
    "glue",
    "blue",
    "few",
    "crew",
    "newt",
    "screw",
    "dew",
    "grew",
    "drew",
    "true",
    "clue",
    "net",
    "sit",
    "glad",
    "chop",
    "step"
   ],
   "build": [
    {
     "word": "stew",
     "a": "st",
     "b": "ew",
     "altA": "dr",
     "altB": "ue"
    },
    {
     "word": "crew",
     "a": "cr",
     "b": "ew",
     "altA": "st",
     "altB": "ui"
    },
    {
     "word": "fruit",
     "a": "fr",
     "b": "uit",
     "altA": "s",
     "altB": "ew"
    },
    {
     "word": "suit",
     "a": "s",
     "b": "uit",
     "altA": "fr",
     "altB": "ue"
    },
    {
     "word": "glue",
     "a": "gl",
     "b": "ue",
     "altA": "bl",
     "altB": "ew"
    },
    {
     "word": "blue",
     "a": "bl",
     "b": "ue",
     "altA": "cl",
     "altB": "uit"
    }
   ],
   "chains": [
    [
     "new",
     "few",
     "dew",
     "chew"
    ],
    [
     "blue",
     "glue",
     "clue"
    ]
   ],
   "scramble": [
    "stew",
    "crew",
    "fruit",
    "suit",
    "glue",
    "blue"
   ],
   "feed": [
    "new",
    "few",
    "chew",
    "stew",
    "fruit",
    "suit",
    "glue",
    "blue"
   ],
   "sentences": [
    {
     "text": "Zip has a new suit.",
     "words": [
      "Zip",
      "has",
      "a",
      "new",
      "suit."
     ]
    },
    {
     "text": "Frill made a pot of stew.",
     "words": [
      "Frill",
      "made",
      "a",
      "pot",
      "of",
      "stew."
     ]
    },
    {
     "text": "The crew ate the fruit.",
     "words": [
      "The",
      "crew",
      "ate",
      "the",
      "fruit."
     ]
    },
    {
     "text": "Zip drew a blue fish.",
     "words": [
      "Zip",
      "drew",
      "a",
      "blue",
      "fish."
     ]
    },
    {
     "text": "Is it true?",
     "words": [
      "Is",
      "it",
      "true?"
     ]
    },
    {
     "text": "Chew the fruit.",
     "words": [
      "Chew",
      "the",
      "fruit."
     ]
    }
   ],
   "fishLabel": "has ew, ui, or ue",
   "fishYes": [
    "new",
    "stew",
    "fruit",
    "suit",
    "glue",
    "blue"
   ],
   "fishNo": [
    "net",
    "step",
    "sit",
    "glad",
    "frog",
    "bled"
   ],
   "bins": [
    {
     "id": "ew",
     "label": "ew"
    },
    {
     "id": "ui",
     "label": "ui"
    },
    {
     "id": "ue",
     "label": "ue"
    }
   ],
   "whichChoices": [
    "ew",
    "ui",
    "ue"
   ],
   "whichLabel": "Tap the team.",
   "words": [
    "new",
    "chew",
    "stew",
    "flew",
    "fruit",
    "suit",
    "glue",
    "blue",
    "few",
    "crew",
    "newt",
    "screw",
    "dew",
    "grew",
    "drew",
    "true",
    "clue",
    "net",
    "sit",
    "glad",
    "chop",
    "step",
    "due",
    "bled",
    "moon",
    "pool",
    "food"
   ],
   "days": [
    "ew",
    "ui and ue",
    "Mix ew, ui, ue"
   ],
   "rhyme": [
    {
     "prompt": "new",
     "answer": "few",
     "choices": [
      "few",
      "nap",
      "fan"
     ]
    },
    {
     "prompt": "blue",
     "answer": "glue",
     "choices": [
      "glue",
      "blow",
      "bled"
     ]
    },
    {
     "prompt": "chew",
     "answer": "stew",
     "choices": [
      "stew",
      "chop",
      "stop"
     ]
    },
    {
     "prompt": "flew",
     "answer": "crew",
     "choices": [
      "crew",
      "flap",
      "crab"
     ]
    },
    {
     "prompt": "suit",
     "answer": "fruit",
     "choices": [
      "fruit",
      "sit",
      "fret"
     ]
    },
    {
     "prompt": "clue",
     "answer": "true",
     "choices": [
      "true",
      "clap",
      "trap"
     ]
    }
   ],
   "sort": [
    {
     "word": "new",
     "bin": "ew"
    },
    {
     "word": "fruit",
     "bin": "ui"
    },
    {
     "word": "glue",
     "bin": "ue"
    },
    {
     "word": "chew",
     "bin": "ew"
    },
    {
     "word": "suit",
     "bin": "ui"
    },
    {
     "word": "blue",
     "bin": "ue"
    },
    {
     "word": "stew",
     "bin": "ew"
    },
    {
     "word": "clue",
     "bin": "ue"
    },
    {
     "word": "crew",
     "bin": "ew"
    },
    {
     "word": "true",
     "bin": "ue"
    }
   ],
   "which": [
    {
     "word": "new",
     "part": "ew"
    },
    {
     "word": "fruit",
     "part": "ui"
    },
    {
     "word": "glue",
     "part": "ue"
    },
    {
     "word": "chew",
     "part": "ew"
    },
    {
     "word": "suit",
     "part": "ui"
    },
    {
     "word": "blue",
     "part": "ue"
    },
    {
     "word": "stew",
     "part": "ew"
    },
    {
     "word": "clue",
     "part": "ue"
    }
   ],
   "check": [
    {
     "type": "pick",
     "word": "new",
     "choices": [
      "new",
      "nap",
      "net"
     ]
    },
    {
     "type": "pick",
     "word": "chew",
     "choices": [
      "chew",
      "chop",
      "chin"
     ]
    },
    {
     "type": "pick",
     "word": "stew",
     "choices": [
      "stew",
      "step",
      "stop"
     ]
    },
    {
     "type": "pick",
     "word": "flew",
     "choices": [
      "flew",
      "flap",
      "flip"
     ]
    },
    {
     "type": "pick",
     "word": "fruit",
     "choices": [
      "fruit",
      "fret",
      "fresh"
     ]
    },
    {
     "type": "pick",
     "word": "suit",
     "choices": [
      "suit",
      "sit",
      "set"
     ]
    },
    {
     "type": "pick",
     "word": "glue",
     "choices": [
      "glue",
      "glad",
      "glow"
     ]
    },
    {
     "type": "pick",
     "word": "blue",
     "choices": [
      "blue",
      "bled",
      "blow"
     ]
    },
    {
     "type": "pick",
     "word": "crew",
     "choices": [
      "crew",
      "crab",
      "crow"
     ]
    },
    {
     "type": "pick",
     "word": "clue",
     "choices": [
      "clue",
      "clip",
      "clap"
     ]
    }
   ],
   "heart": [],
   "newWords": [],
   "pics": {
    "glue": "img/u13pics/glue.webp",
    "fruit": "img/u13pics/fruit.webp",
    "suit": "img/u13pics/suit.webp",
    "stew": "img/u13pics/stew.webp",
    "newt": "img/u13pics/newt.webp",
    "screw": "img/u13pics/screw.webp"
   },
   "story": [
    {
     "text": "Frill made a pot of stew. Then the fruit for the stew went missing!",
     "words": [
      "Frill",
      "made",
      "a",
      "pot",
      "of",
      "stew.",
      "Then",
      "the",
      "fruit",
      "for",
      "the",
      "stew",
      "went",
      "missing!"
     ],
     "img": "img/u133_p01.webp"
    },
    {
     "text": "Zip put on his blue suit. \"I am on the case,\" he said. \"I need a clue.\"",
     "words": [
      "Zip",
      "put",
      "on",
      "his",
      "blue",
      "suit.",
      "\"I",
      "am",
      "on",
      "the",
      "case,\"",
      "he",
      "said.",
      "\"I",
      "need",
      "a",
      "clue.\""
     ],
     "img": "img/u133_p02.webp"
    },
    {
     "text": "He drew a map of the yard. Frill held the lamp.",
     "words": [
      "He",
      "drew",
      "a",
      "map",
      "of",
      "the",
      "yard.",
      "Frill",
      "held",
      "the",
      "lamp."
     ],
     "img": "img/u133_p03.webp"
    },
    {
     "text": "Bits of plum and peach led up the path to a tree.",
     "words": [
      "Bits",
      "of",
      "plum",
      "and",
      "peach",
      "led",
      "up",
      "the",
      "path",
      "to",
      "a",
      "tree."
     ],
     "img": "img/u133_p04.webp"
    },
    {
     "text": "In the tree sat a newt in a red cap. It had fruit on its chin.",
     "words": [
      "In",
      "the",
      "tree",
      "sat",
      "a",
      "newt",
      "in",
      "a",
      "red",
      "cap.",
      "It",
      "had",
      "fruit",
      "on",
      "its",
      "chin."
     ],
     "img": "img/u133_p05.webp"
    },
    {
     "text": "\"It is true. I ate the fruit,\" said the newt. Frill gave him stew, and he is the new pal on the crew.",
     "words": [
      "\"It",
      "is",
      "true.",
      "I",
      "ate",
      "the",
      "fruit,\"",
      "said",
      "the",
      "newt.",
      "Frill",
      "gave",
      "him",
      "stew,",
      "and",
      "he",
      "is",
      "the",
      "new",
      "pal",
      "on",
      "the",
      "crew."
     ],
     "img": "img/u133_p06.webp"
    }
   ]
  }
 ]
};
