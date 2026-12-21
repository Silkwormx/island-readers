/* Unit 15 Sliding Vowels (15.1 oi/oy, 15.2 ou as in out, 15.3 ow as in cow) on the gem trail (Dec 2026). UFLI Foundations order after lessons 92-93, original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u15.js (#/u15/u151/hear ...). */
(function () {
  /* Songs: the lesson's spelling pattern (tch, dge, ar ...) is colored in each lyric word. */
  function FM(list) {
    const L = list.slice().sort((a, b) => b.length - a.length);
    return function (tok) {
      const s = String(tok).toLowerCase().replace(/[^a-z]/g, '');
      for (const f of L) { const i = s.indexOf(f); if (i >= 0) { const o = {}; for (let k = 0; k < f.length; k++) o[i + k] = 1; return o; } }
      return null;
    };
  }
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
   "units": {
    "15": {
     "name": "Sliding Vowels",
     "sounds": "oi · oy · ou · ow"
    }
   },
   "lessons": [
    {
     "key": "u151",
     "sentencePics": {
      "Zip has a coin.": "img/u151_p01.webp",
      "A boy has a toy.": "img/sentpics/u151_boy.webp",
      "The toy boat is in the pond.": "img/u151_p02.webp",
      "Point to the soil.": "img/u151_p04.webp"
     },
     "n": "15.1",
     "unit": 15,
     "name": "oi, oy",
     "cardTitle": "oi, oy",
     "storyTitle": "The Coin and the Toy Boat",
     "blurb": "UFLI oi and oy: the sound in coin and boy.",
     "routine": {
      "songName": "Sing and hear oi, oy"
     },
     "stopNames": {
      "meet": "Meet oi, oy"
     },
     "focus": [
      "oi",
      "oy"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "oi, oy",
     "keyword": "coin",
     "meet": [
      {
       "who": "zip",
       "audio": "u15g_p_u151_m1",
       "word": "coin",
       "chips": [
        "cot",
        "coin"
       ],
       "sayWords": ["cot", "coin"],
       "cap": "Cot, coin. The team o i says the sound in coin.",
       "text": "In coin, the letters o i are a team. They say the sound in coin."
      },
      {
       "who": "frill",
       "audio": "u15g_p_u151_m2",
       "big": "oi oy",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "boy",
        "toy",
        "joy",
        "join"
       ],
       "sayWords": ["boy", "toy", "joy", "join"],
       "cap": "Drop your jaw, then smile a little.",
       "text": "Drop your jaw, then smile a little. The team o y says the same sound as in coin. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u15g_p_u151_m3",
       "word": "boy",
       "chips": [
        "coin",
        "boy",
        "soil",
        "toy"
       ],
       "sayWords": ["coin", "boy", "soil", "toy"],
       "cap": "o i and o y say the same sound.",
       "text": "The team o i and the team o y say the same sound. You can hear it in the middle of coin and at the end of boy."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /oi/?",
       "label": "/oi/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "coin",
         "answer": "yes"
        },
        {
         "word": "cat",
         "answer": "no"
        },
        {
         "word": "boy",
         "answer": "yes"
        },
        {
         "word": "bell",
         "answer": "no"
        },
        {
         "word": "toy",
         "answer": "yes"
        },
        {
         "word": "tent",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/oi.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /oi/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "coin": "img/u15pics/coin.webp",
        "boy": "img/u15pics/boy.webp",
        "toy": "img/u15pics/toy.webp",
        "boat": "img/u15pics/boat.webp",
        "soil": "img/u15pics/soil.webp",
        "duck": "img/u3pics/duck.webp",
        "doll": "img/u1pics/doll.webp",
        "frog": "img/u2pics/frog.webp",
        "belt": "img/u2pics/belt.webp",
        "clock": "img/u3pics/clock.webp",
        "flag": "img/u2pics/flag.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp",
        "cap": "img/u1pics/cap.webp",
        "sled": "img/u2pics/sled.webp"
       },
       "rounds": [
        {
         "answer": "coin",
         "say": [
          "audio/snd/oi.mp3"
         ],
         "choices": [
          "coin",
          "duck",
          "doll"
         ],
         "label": "/oi/"
        },
        {
         "answer": "boy",
         "say": [
          "audio/snd/oi.mp3"
         ],
         "choices": [
          "boy",
          "frog",
          "belt"
         ],
         "label": "/oi/"
        },
        {
         "answer": "toy",
         "say": [
          "audio/snd/oi.mp3"
         ],
         "choices": [
          "toy",
          "clock",
          "flag"
         ],
         "label": "/oi/"
        },
        {
         "answer": "boat",
         "say": [
          "audio/snd/oi.mp3"
         ],
         "choices": [
          "boat",
          "dress",
          "fish"
         ],
         "label": "/oi/"
        },
        {
         "answer": "soil",
         "say": [
          "audio/snd/oi.mp3"
         ],
         "choices": [
          "soil",
          "cap",
          "sled"
         ],
         "label": "/oi/"
        }
       ],
       "gap": 300
      }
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
      "spoil"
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
     "sortPrompt": "Read the word. Which team: oi or oy?",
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
      "joy": "img/u15pics/joy.webp",
      "cat": "img/u1pics/cat.webp",
      "bell": "img/u1pics/bell.webp",
      "tent": "img/u2pics/tent.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u15/u151/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u15/u151/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u15/u151/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u15/u151/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u15/u151/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u15/u151/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u15/u151/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u15/u151/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u15/u151/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u15/u151/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u15/u151/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u15/u151/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u15/u151/check"
      }
     ],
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
       "img": "img/u151_p01.webp",
       "audio": "audio/u151_s_1.mp3"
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
       "img": "img/u151_p02.webp",
       "audio": "audio/u151_s_2.mp3"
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
       "img": "img/u151_p03.webp",
       "audio": "audio/u151_s_3.mp3"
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
       "img": "img/u151_p04.webp",
       "audio": "audio/u151_s_4.mp3"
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
       "img": "img/u151_p05.webp",
       "audio": "audio/u151_s_5.mp3"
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
       "img": "img/u151_p06.webp",
       "audio": "audio/u151_s_6.mp3"
      }
     ]
    },
    {
     "key": "u152",
     "sentencePics": {
      "A big cloud hung in the south.": "img/u152_p01.webp",
      "Zip found a round pot.": "img/u152_p02.webp",
      "The mouse ran in the house.": "img/u152_p04.webp",
      "Frill sits on a couch.": "img/u152_p05.webp"
     },
     "n": "15.2",
     "unit": 15,
     "name": "ou (out)",
     "cardTitle": "ou (out)",
     "storyTitle": "The Loud Cloud",
     "blurb": "UFLI ou as in out and cloud. (Not the ow team yet.)",
     "routine": {
      "songName": "Sing and hear ou"
     },
     "stopNames": {
      "meet": "Meet ou"
     },
     "focus": [
      "ou"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "ou",
     "keyword": "out",
     "meet": [
      {
       "who": "zip",
       "audio": "u15g_p_u152_m1",
       "word": "out",
       "chips": [
        "at",
        "out"
       ],
       "sayWords": ["at", "out"],
       "cap": "At, out. The team o u says the sound in out.",
       "text": "In out, the letters o u are a team. They say the sound in out."
      },
      {
       "who": "frill",
       "audio": "u15g_p_u152_m2",
       "big": "ou",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "cloud",
        "house",
        "mouse",
        "shout"
       ],
       "sayWords": ["cloud", "house", "mouse", "shout"],
       "cap": "Drop your jaw, then round your lips.",
       "text": "Drop your jaw, then round your lips. The team o u says the sound in out. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u15g_p_u152_m3",
       "word": "found",
       "chips": [
        "found",
        "round",
        "sound",
        "loud"
       ],
       "sayWords": ["found", "round", "sound", "loud"],
       "cap": "o u says the sound in out.",
       "text": "The team o u says the sound in out. You can hear it in these words."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ow/?",
       "label": "/ow/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "cloud",
         "answer": "yes"
        },
        {
         "word": "clip",
         "answer": "no"
        },
        {
         "word": "house",
         "answer": "yes"
        },
        {
         "word": "pig",
         "answer": "no"
        },
        {
         "word": "mouse",
         "answer": "yes"
        },
        {
         "word": "mop",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/ow.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ow/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "cloud": "img/u15pics/cloud.webp",
        "house": "img/u15pics/house.webp",
        "mouse": "img/u15pics/mouse.webp",
        "couch": "img/u15pics/couch.webp",
        "pot": "img/u15pics/pot.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp",
        "plum": "img/u2pics/plum.webp",
        "tent": "img/u2pics/tent.webp",
        "bath": "img/u3pics/bath.webp",
        "mop": "img/u1pics/mop.webp",
        "crab": "img/u2pics/crab.webp"
       },
       "rounds": [
        {
         "answer": "cloud",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "cloud",
          "sock",
          "bell"
         ],
         "label": "/ow/"
        },
        {
         "answer": "house",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "house",
          "crib",
          "mask"
         ],
         "label": "/ow/"
        },
        {
         "answer": "mouse",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "mouse",
          "cat",
          "plum"
         ],
         "label": "/ow/"
        },
        {
         "answer": "couch",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "couch",
          "tent",
          "bath"
         ],
         "label": "/ow/"
        },
        {
         "answer": "pot",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "pot",
          "mop",
          "crab"
         ],
         "label": "/ow/"
        }
       ],
       "gap": 300
      }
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
      "sound"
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
     "sortPrompt": "Read the word. Which team: ou or oa?",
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
       "text": "Frill sits on a couch.",
       "words": ["Frill", "sits", "on", "a", "couch."]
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
      "pot": "img/u15pics/pot.webp",
      "clip": "img/u2pics/clip.webp",
      "pig": "img/u1pics/pig.webp",
      "mop": "img/u1pics/mop.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u15/u152/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u15/u152/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u15/u152/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u15/u152/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u15/u152/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u15/u152/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u15/u152/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u15/u152/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u15/u152/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u15/u152/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u15/u152/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u15/u152/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u15/u152/check"
      }
     ],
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
       "img": "img/u152_p01.webp",
       "audio": "audio/u152_s_1.mp3"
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
       "img": "img/u152_p02.webp",
       "audio": "audio/u152_s_2.mp3"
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
       "img": "img/u152_p03.webp",
       "audio": "audio/u152_s_3.mp3"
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
       "img": "img/u152_p04.webp",
       "audio": "audio/u152_s_4.mp3"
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
       "img": "img/u152_p05.webp",
       "audio": "audio/u152_s_5.mp3"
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
       "img": "img/u152_p06.webp",
       "audio": "audio/u152_s_6.mp3"
      }
     ]
    },
    {
     "key": "u153",
     "sentencePics": {
      "A brown cow came to town.": "img/u153_p01.webp",
      "An owl sat in a big oak.": "img/u153_p01.webp",
      "A clown in a crown ran down the street.": "img/u153_p03.webp",
      "Frill put a flower on the cow.": "img/u153_p04.webp"
     },
     "n": "15.3",
     "unit": 15,
     "name": "ow (cow)",
     "cardTitle": "ow (cow)",
     "storyTitle": "The Cow in Town",
     "blurb": "UFLI ow as in cow: cow, how, down, town, owl, clown.",
     "routine": {
      "songName": "Sing and hear ow"
     },
     "stopNames": {
      "meet": "Meet ow"
     },
     "focus": [
      "ow"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "ow",
     "keyword": "cow",
     "meet": [
      {
       "who": "zip",
       "audio": "u15g_p_u153_m1",
       "word": "cow",
       "chips": [
        "cap",
        "cow"
       ],
       "sayWords": ["cap", "cow"],
       "cap": "Cap, cow. The team o w can say the sound in cow.",
       "text": "In cow, the letters o w are a team. They can say the sound in cow."
      },
      {
       "who": "frill",
       "audio": "u15g_p_u153_m2",
       "big": "ow",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "how",
        "down",
        "owl",
        "clown"
       ],
       "sayWords": ["how", "down", "owl", "clown"],
       "cap": "The same sound as out, with o w.",
       "text": "The team o w can make the same sound as o u, like in out. Say these words with me."
      },
      {
       "who": "zip",
       "audio": "u15g_p_u153_m3",
       "word": "snow",
       "chips": [
        "snow",
        "cow",
        "show",
        "how"
       ],
       "sayWords": ["snow", "cow", "show", "how"],
       "cap": "o w has two sounds.",
       "text": "The team o w has two sounds. Try the sound in snow. If it is not a word, try the sound in cow."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ow/?",
       "label": "/ow/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "cow",
         "answer": "yes"
        },
        {
         "word": "cat",
         "answer": "no"
        },
        {
         "word": "owl",
         "answer": "yes"
        },
        {
         "word": "bell",
         "answer": "no"
        },
        {
         "word": "clown",
         "answer": "yes"
        },
        {
         "word": "flag",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/ow.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ow/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "cow": "img/u15pics/cow.webp",
        "owl": "img/u15pics/owl.webp",
        "clown": "img/u15pics/clown.webp",
        "crown": "img/u15pics/crown.webp",
        "flower": "img/u15pics/flower.webp",
        "clock": "img/u3pics/clock.webp",
        "flag": "img/u2pics/flag.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp",
        "cap": "img/u1pics/cap.webp",
        "sled": "img/u2pics/sled.webp",
        "lamp": "img/u2pics/lamp.webp",
        "shell": "img/u3pics/shell.webp",
        "pig": "img/u1pics/pig.webp",
        "drum": "img/u2pics/drum.webp"
       },
       "rounds": [
        {
         "answer": "cow",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "cow",
          "clock",
          "flag"
         ],
         "label": "/ow/"
        },
        {
         "answer": "owl",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "owl",
          "dress",
          "fish"
         ],
         "label": "/ow/"
        },
        {
         "answer": "clown",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "clown",
          "cap",
          "sled"
         ],
         "label": "/ow/"
        },
        {
         "answer": "crown",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "crown",
          "lamp",
          "shell"
         ],
         "label": "/ow/"
        },
        {
         "answer": "flower",
         "say": [
          "audio/snd/ow.mp3"
         ],
         "choices": [
          "flower",
          "pig",
          "drum"
         ],
         "label": "/ow/"
        }
       ],
       "gap": 300
      }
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
      "now"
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
     "sortPrompt": "Read the word. Is ow like cow or like snow?",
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
      "gown": "img/u15pics/gown.webp",
      "cat": "img/u1pics/cat.webp",
      "bell": "img/u1pics/bell.webp",
      "flag": "img/u2pics/flag.webp",
      "snow": "img/u12pics/snow.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u15/u153/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u15/u153/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u15/u153/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u15/u153/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u15/u153/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u15/u153/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u15/u153/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u15/u153/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u15/u153/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u15/u153/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u15/u153/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u15/u153/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u15/u153/check"
      }
     ],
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
       "img": "img/u153_p01.webp",
       "audio": "audio/u153_s_1.mp3"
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
       "img": "img/u153_p02.webp",
       "audio": "audio/u153_s_2.mp3"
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
       "img": "img/u153_p03.webp",
       "audio": "audio/u153_s_3.mp3"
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
       "img": "img/u153_p04.webp",
       "audio": "audio/u153_s_4.mp3"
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
       "img": "img/u153_p05.webp",
       "audio": "audio/u153_s_5.mp3"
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
       "img": "img/u153_p06.webp",
       "audio": "audio/u153_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "15": {
     "unit": 15,
     "name": "Sliding Vowels",
     "sounds": "oi · oy · ou · ow",
     "shape": "bell",
     "bellImg": "img/u15-bell.webp",
     "opening": "img/u15-cheer.webp",
     "wide": "img/u15-trail-wide.webp",
     "phone": "img/u15-trail-phone.webp",
     "cheer": "img/u15-cheer.webp",
     "cheerPhone": "img/u15-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#f2c21b"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the sliding vowels"
     },
     "intro": "Unit 15. Sliding Vowels. Tap a lesson.",
     "wideP": [
      [
       7,
       91
      ],
      [
       20,
       84
      ],
      [
       34,
       91
      ],
      [
       50,
       82
      ],
      [
       62,
       88
      ],
      [
       70,
       74
      ],
      [
       60,
       58
      ],
      [
       46,
       52
      ],
      [
       36,
       46
      ],
      [
       54,
       32
      ]
     ],
     "phoneP": [
      [
       10,
       93
      ],
      [
       28,
       90
      ],
      [
       48,
       92
      ],
      [
       70,
       88
      ],
      [
       86,
       78
      ],
      [
       78,
       62
      ],
      [
       58,
       54
      ],
      [
       36,
       58
      ],
      [
       22,
       46
      ],
      [
       48,
       32
      ]
     ],
     "frillPhone": [
      70,
      8,
      96,
      30
     ],
     "frillWide": [
      80,
      6,
      98,
      34
     ],
     "bell": "#f2c21b",
     "bellDark": "#b8860b",
     "bellSoft": "#fff4c8",
     "bellName": "yellow",
     "trail": "swoop",
     "openingAlt": "Zip and Frill cheer under two yellow bells at the top of a hillside playground slide, with a pond, a toy boat, soft clouds, and a brown cow near a small town in the golden afternoon light."
    }
   },
   "songs": {
    "u151": {
     "src": null,
     "cutEnd": null,
     "title": "Coin in the Soil",
     "cover": {
      "src": "img/u151-song-cover.jpg",
      "alt": "A shiny coin in the soil beside a boy holding a toy boat"
     },
     "letters": [],
     "pics": {
      "coin": {
       "src": "img/u15pics/coin.webp",
       "alt": "coin"
      },
      "boy": {
       "src": "img/u15pics/boy.webp",
       "alt": "boy"
      },
      "toy": {
       "src": "img/u15pics/toy.webp",
       "alt": "toy"
      },
      "boat": {
       "src": "img/u15pics/boat.webp",
       "alt": "boat"
      },
      "soil": {
       "src": "img/u15pics/soil.webp",
       "alt": "soil"
      },
      "joy": {
       "src": "img/u15pics/joy.webp",
       "alt": "joy"
      }
     },
     "lyrics": [
      {
       "text": "/oi/, /oi/, o-i, o-y! (/oi/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Coin, join, boy, toy! (/oi/!)",
       "at": 4,
       "pics": [
        "coin",
        "boy",
        "toy"
       ]
      },
      {
       "text": "I dropped my coin in the soil by the boy, (Plop!)",
       "at": 8,
       "pics": [
        "coin",
        "soil",
        "boy"
       ]
      },
      {
       "text": "He pointed his toy, then he jumped for joy, (Boing!)",
       "at": 12,
       "pics": [
        "toy",
        "joy"
       ]
      },
      {
       "text": "We joined in a noise that could spoil the day, (Honk!)",
       "at": 16,
       "pics": []
      },
      {
       "text": "But the toy boat floated and sailed away! (Yay!)",
       "at": 20,
       "pics": [
        "toy",
        "boat"
       ]
      },
      {
       "text": "/oi/, /oi/, o-i, o-y! (/oi/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Point, soil, joy, toy! (/oi/!)",
       "at": 28,
       "pics": [
        "soil",
        "joy",
        "toy"
       ]
      }
     ],
     marks: FM([
      "oi",
      "oy"
     ])
    },
    "u152": {
     "src": null,
     "cutEnd": null,
     "title": "Ouch, Said the Cloud",
     "cover": {
      "src": "img/u152-song-cover.jpg",
      "alt": "A loud gray cloud dripping a drop toward an open mouth, with a mouse running from a house"
     },
     "letters": [],
     "pics": {
      "cloud": {
       "src": "img/u15pics/cloud.webp",
       "alt": "cloud"
      },
      "house": {
       "src": "img/u15pics/house.webp",
       "alt": "house"
      },
      "mouse": {
       "src": "img/u15pics/mouse.webp",
       "alt": "mouse"
      },
      "couch": {
       "src": "img/u15pics/couch.webp",
       "alt": "couch"
      },
      "mouth": {
       "src": "img/u15pics/mouth.webp",
       "alt": "mouth"
      },
      "pot": {
       "src": "img/u15pics/pot.webp",
       "alt": "pot"
      }
     },
     "lyrics": [
      {
       "text": "/ow/, /ow/, o-u says /ow/! (/ow/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Out, shout, cloud, loud! (/ow/!)",
       "at": 4,
       "pics": [
        "cloud"
       ]
      },
      {
       "text": "A cloud came out and it made a loud sound, (Boom!)",
       "at": 8,
       "pics": [
        "cloud"
       ]
      },
      {
       "text": "I opened my mouth and a drop spun round, (Splash!)",
       "at": 12,
       "pics": [
        "mouth"
       ]
      },
      {
       "text": "I gave a big shout and a mouse left the house, (Squeak!)",
       "at": 16,
       "pics": [
        "mouse",
        "house"
       ]
      },
      {
       "text": "We found it at last on the arm of the couch! (Phew!)",
       "at": 20,
       "pics": [
        "couch"
       ]
      },
      {
       "text": "/ow/, /ow/, o-u says /ow/! (/ow/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Sound, mouth, found, house! (/ow/!)",
       "at": 28,
       "pics": [
        "mouth",
        "house"
       ]
      }
     ],
     marks: FM([
      "ou"
     ])
    },
    "u153": {
     "src": null,
     "cutEnd": null,
     "title": "How Now, Brown Cow",
     "cover": {
      "src": "img/u153-song-cover.jpg",
      "alt": "A brown cow sitting in a flower-print gown with a clown in a crown and an owl on a post"
     },
     "letters": [],
     "pics": {
      "cow": {
       "src": "img/u15pics/cow.webp",
       "alt": "cow"
      },
      "owl": {
       "src": "img/u15pics/owl.webp",
       "alt": "owl"
      },
      "clown": {
       "src": "img/u15pics/clown.webp",
       "alt": "clown"
      },
      "crown": {
       "src": "img/u15pics/crown.webp",
       "alt": "crown"
      },
      "flower": {
       "src": "img/u15pics/flower.webp",
       "alt": "flower"
      },
      "gown": {
       "src": "img/u15pics/gown.webp",
       "alt": "gown"
      }
     },
     "lyrics": [
      {
       "text": "/ow/, /ow/, o-w says /ow/! (/ow/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Cow, how, down, town! (/ow/!)",
       "at": 4,
       "pics": [
        "cow"
       ]
      },
      {
       "text": "A brown cow howled in the middle of town, (Moo!)",
       "at": 8,
       "pics": [
        "cow"
       ]
      },
      {
       "text": "An owl looked down from a post, looking down, (Hoot!)",
       "at": 12,
       "pics": [
        "owl"
       ]
      },
      {
       "text": "A clown in a crown spun around and around, (Spin!)",
       "at": 16,
       "pics": [
        "clown",
        "crown"
       ]
      },
      {
       "text": "And the cow sat down in a flower-print gown! (Sit!)",
       "at": 20,
       "pics": [
        "cow",
        "flower",
        "gown"
       ]
      },
      {
       "text": "/ow/, /ow/, o-w says /ow/! (/ow/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Howl, clown, flower, crown! (/ow/!)",
       "at": 28,
       "pics": [
        "clown",
        "flower",
        "crown"
       ]
      }
     ],
     marks: FM([
      "ow"
     ])
    }
   },
   "kind": {
    "u151": "ending",
    "u152": "ending",
    "u153": "ending"
   },
   "ask": {
    "u151": [
     {
      "q": "What did Zip have?",
      "line": "Zip had a coin. He ran to join Frill at the pond.",
      "choices": [
       "coin",
       "boat",
       "soil"
      ],
      "answer": "coin"
     },
     {
      "q": "What did the mud not do?",
      "line": "The mud did not spoil it. Good job, boat!",
      "choices": [
       "spoil",
       "point",
       "join"
      ],
      "answer": "spoil"
     }
    ],
    "u152": [
     {
      "q": "What hung in the south?",
      "line": "Zip and Frill went out of the house. A big cloud hung in the south.",
      "choices": [
       "cloud",
       "mouse",
       "pot"
      ],
      "answer": "cloud"
     },
     {
      "q": "Where did they find the mouse?",
      "line": "They found the mouse on the couch.",
      "choices": [
       "couch",
       "cloud",
       "pot"
      ],
      "answer": "couch"
     }
    ],
    "u153": [
     {
      "q": "Who howled?",
      "line": "Did you hear that howl? The owl did not howl. The cow did!",
      "choices": [
       "cow",
       "owl",
       "clown"
      ],
      "answer": "cow"
     },
     {
      "q": "What did the cow sit in?",
      "line": "The cow sat still in a flower-print gown.",
      "choices": [
       "gown",
       "crown",
       "oak"
      ],
      "answer": "gown"
     }
    ]
   },
   "review": "#/u15/review"
  });
})();
