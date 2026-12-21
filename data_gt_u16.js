/* Unit 16 Tricky Teams (16.1 ei/eigh, 16.2 ew, 16.3 ough) on the gem trail (Dec 2026). UFLI Foundations order after sliding vowels (94-95), original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u16.js (#/u16/u161/hear ...). */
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
    "16": {
     "name": "Tricky Teams",
     "sounds": "ei · eigh · ew · ough"
    }
   },
   "lessons": [
    {
     "key": "u161",
     "sentencePics": {
      "Zip had to weigh the crate.": "img/u161_p01.webp",
      "The freight sat on the sleigh.": "img/u161_p03.webp",
      "A horse gave a neigh.": "img/u161_p04.webp",
      "Frill had a veil in the sun.": "img/u161_p05.webp"
     },
     "n": "16.1",
     "unit": 16,
     "name": "ei, eigh",
     "cardTitle": "ei, eigh",
     "storyTitle": "The Freight on the Sleigh",
     "blurb": "UFLI ei and eigh: the long A sound in vein and eight.",
     "routine": {
      "songName": "Sing and hear ei, eigh"
     },
     "stopNames": {
      "meet": "Meet ei, eigh"
     },
     "focus": [
      "eigh",
      "ei"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "ei, eigh",
     "keyword": "eight",
     "meet": [
      {
       "who": "zip",
       "audio": "u16g_p_u161_m1",
       "word": "eight",
       "chips": [
        "eat",
        "eight"
       ],
       "sayWords": ["eat", "eight"],
       "cap": "Eat, eight. The team e i g h says the long A sound in eight.",
       "text": "In eight, the letters e i g h are a team. They say the long A sound, as in eight."
      },
      {
       "who": "frill",
       "audio": "u16g_p_u161_m2",
       "big": "ei eigh",
       "mouth": "foundation/img/mouths/mouth_a.jpg",
       "chips": [
        "vein",
        "veil",
        "weigh",
        "sleigh"
       ],
       "sayWords": ["vein", "veil", "weigh", "sleigh"],
       "cap": "Make a long A. Your mouth is a little smile.",
       "text": "Make a long A. Your mouth is a little smile. The letter teams e i and e i g h can both say the long A sound. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u16g_p_u161_m3",
       "word": "sleigh",
       "chips": [
        "eight",
        "vein",
        "sleigh",
        "veil"
       ],
       "sayWords": ["eight", "vein", "sleigh", "veil"],
       "cap": "e i and e i g h can say the same long A sound.",
       "text": "The team e i and the team e i g h can say the same long A sound. You can hear it in eight and in vein."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Sounds like eight?",
       "label": "eight",
       "pre": "Does it sound like ",
       "post": "?",
       "line": "Does it sound like eight?",
       "items": [
        {
         "word": "eight",
         "answer": "yes"
        },
        {
         "word": "cat",
         "answer": "no"
        },
        {
         "word": "sleigh",
         "answer": "yes"
        },
        {
         "word": "bell",
         "answer": "no"
        },
        {
         "word": "veil",
         "answer": "yes"
        },
        {
         "word": "tent",
         "answer": "no"
        }
       ]
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "eight": "img/u16pics/eight.webp",
        "sleigh": "img/u16pics/sleigh.webp",
        "veil": "img/u16pics/veil.webp",
        "freight": "img/u16pics/freight.webp",
        "vein": "img/u16pics/vein.webp"
       },
       "rounds": [
        {
         "answer": "eight",
         "say": [
          "eight"
         ],
         "choices": [
          "eight",
          "sleigh",
          "veil"
         ]
        },
        {
         "answer": "sleigh",
         "say": [
          "sleigh"
         ],
         "choices": [
          "sleigh",
          "veil",
          "freight"
         ]
        },
        {
         "answer": "veil",
         "say": [
          "veil"
         ],
         "choices": [
          "veil",
          "freight",
          "vein"
         ]
        },
        {
         "answer": "freight",
         "say": [
          "freight"
         ],
         "choices": [
          "freight",
          "vein",
          "eight"
         ]
        },
        {
         "answer": "vein",
         "say": [
          "vein"
         ],
         "choices": [
          "vein",
          "eight",
          "sleigh"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "eight",
       "choices": [
        "eight",
        "eat",
        "it"
       ]
      },
      {
       "word": "weigh",
       "choices": [
        "weigh",
        "way",
        "wee"
       ]
      },
      {
       "word": "sleigh",
       "choices": [
        "sleigh",
        "slay",
        "sly"
       ]
      },
      {
       "word": "freight",
       "choices": [
        "freight",
        "fruit",
        "fit"
       ]
      },
      {
       "word": "vein",
       "choices": [
        "vein",
        "van",
        "vine"
       ]
      }
     ],
     "bellWords": [
      "eight",
      "weigh",
      "sleigh",
      "freight",
      "vein",
      "veil",
      "neigh",
      "weight",
      "eat",
      "van",
      "eighty",
      "way"
     ],
     "build": [
      {
       "word": "eight",
       "a": "eigh",
       "b": "t",
       "altA": "ai",
       "altB": "t"
      },
      {
       "word": "weigh",
       "a": "w",
       "b": "eigh",
       "altA": "w",
       "altB": "ay"
      },
      {
       "word": "sleigh",
       "a": "sl",
       "b": "eigh",
       "altA": "sl",
       "altB": "ay"
      },
      {
       "word": "freight",
       "a": "fr",
       "b": "eight",
       "altA": "fr",
       "altB": "uit"
      },
      {
       "word": "vein",
       "a": "v",
       "b": "ein",
       "altA": "v",
       "altB": "an"
      }
     ],
     "chains": [
      [
       "weigh",
       "sleigh",
       "eight"
      ],
      [
       "vein",
       "veil"
      ]
     ],
     "bins": [
      {
       "id": "eigh",
       "label": "eigh"
      },
      {
       "id": "ei",
       "label": "ei"
      }
     ],
     "sortPrompt": "Read the word. Which team: ei or eigh?",
     "sort": [
      {
       "word": "eight",
       "bin": "eigh"
      },
      {
       "word": "vein",
       "bin": "ei"
      },
      {
       "word": "weigh",
       "bin": "eigh"
      },
      {
       "word": "veil",
       "bin": "ei"
      },
      {
       "word": "sleigh",
       "bin": "eigh"
      },
      {
       "word": "freight",
       "bin": "eigh"
      },
      {
       "word": "neigh",
       "bin": "eigh"
      },
      {
       "word": "weight",
       "bin": "eigh"
      }
     ],
     "fishLabel": "has the long A sound in eight",
     "fishYes": [
      "eight",
      "weigh",
      "sleigh",
      "freight",
      "vein",
      "veil"
     ],
     "fishNo": [
      "eat",
      "van",
      "fruit",
      "wet",
      "it",
      "new"
     ],
     "sentences": [
      {
       "text": "Zip had to weigh the crate.",
       "words": [
        "Zip",
        "had",
        "to",
        "weigh",
        "the",
        "crate."
       ]
      },
      {
       "text": "The freight sat on the sleigh.",
       "words": [
        "The",
        "freight",
        "sat",
        "on",
        "the",
        "sleigh."
       ]
      },
      {
       "text": "A horse gave a neigh.",
       "words": [
        "A",
        "horse",
        "gave",
        "a",
        "neigh."
       ]
      },
      {
       "text": "Frill had a veil in the sun.",
       "words": [
        "Frill",
        "had",
        "a",
        "veil",
        "in",
        "the",
        "sun."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "eight": "img/u16pics/eight.webp",
      "sleigh": "img/u16pics/sleigh.webp",
      "veil": "img/u16pics/veil.webp",
      "vein": "img/u16pics/vein.webp",
      "freight": "img/u16pics/freight.webp",
      "weight": "img/u16pics/weight.webp",
      "weigh": "img/u16pics/weigh.webp",
      "neigh": "img/u16pics/neigh.webp",
      "cat": "img/u1pics/cat.webp",
      "bell": "img/u1pics/bell.webp",
      "tent": "img/u2pics/tent.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u16/u161/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u16/u161/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u16/u161/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u16/u161/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u16/u161/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u16/u161/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u16/u161/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u16/u161/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u16/u161/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u16/u161/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u16/u161/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u16/u161/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u16/u161/check"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill had to weigh a crate.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "had",
        "to",
        "weigh",
        "a",
        "crate."
       ],
       "img": "img/u161_p01.webp",
       "audio": "audio/u161_s_1.mp3"
      },
      {
       "text": "\"It has a weight of eight,\" said Zip.",
       "words": [
        "\"It",
        "has",
        "a",
        "weight",
        "of",
        "eight,\"",
        "said",
        "Zip."
       ],
       "img": "img/u161_p02.webp",
       "audio": "audio/u161_s_2.mp3"
      },
      {
       "text": "They set the freight on a sleigh.",
       "words": [
        "They",
        "set",
        "the",
        "freight",
        "on",
        "a",
        "sleigh."
       ],
       "img": "img/u161_p03.webp",
       "audio": "audio/u161_s_3.mp3"
      },
      {
       "text": "A horse gave a neigh.",
       "words": [
        "A",
        "horse",
        "gave",
        "a",
        "neigh."
       ],
       "img": "img/u161_p04.webp",
       "audio": "audio/u161_s_4.mp3"
      },
      {
       "text": "Frill had a veil in the sun.",
       "words": [
        "Frill",
        "had",
        "a",
        "veil",
        "in",
        "the",
        "sun."
       ],
       "img": "img/u161_p05.webp",
       "audio": "audio/u161_s_5.mp3"
      },
      {
       "text": "\"I can see a vein on the map,\" said Zip. \"The sleigh can go that way!\"",
       "words": [
        "\"I",
        "can",
        "see",
        "a",
        "vein",
        "on",
        "the",
        "map,\"",
        "said",
        "Zip.",
        "\"The",
        "sleigh",
        "can",
        "go",
        "that",
        "way!\""
       ],
       "img": "img/u161_p06.webp",
       "audio": "audio/u161_s_6.mp3"
      }
     ]
    },
    {
     "key": "u162",
     "sentencePics": {
      "Frill blew on a pot of stew.": "img/u162_p01.webp",
      "Dew was on the plants.": "img/u162_p03.webp",
      "A bird flew by.": "img/u162_p04.webp",
      "This new stew is the best!": "img/u162_p06.webp"
     },
     "n": "16.2",
     "unit": 16,
     "name": "ew",
     "cardTitle": "ew",
     "storyTitle": "The New Stew",
     "blurb": "UFLI ew: a tricky team that can say the sound in new and the sound in few.",
     "routine": {
      "songName": "Sing and hear ew"
     },
     "stopNames": {
      "meet": "Meet ew"
     },
     "focus": [
      "ew"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "ew",
     "keyword": "new",
     "meet": [
      {
       "who": "zip",
       "audio": "u16g_p_u162_m1",
       "word": "new",
       "chips": [
        "now",
        "new"
       ],
       "sayWords": ["now", "new"],
       "cap": "Now, new. The team e w can say the sound in new.",
       "text": "In new, the letters e w are a team. They can say the sound in new."
      },
      {
       "who": "frill",
       "audio": "u16g_p_u162_m2",
       "big": "ew",
       "mouth": "foundation/img/mouths/mouth_u.jpg",
       "chips": [
        "few",
        "dew",
        "stew",
        "chew"
       ],
       "sayWords": ["few", "dew", "stew", "chew"],
       "cap": "e w can say the sound in few too.",
       "text": "The team e w can also say the sound in few. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u16g_p_u162_m3",
       "word": "stew",
       "chips": [
        "new",
        "few",
        "stew",
        "chew"
       ],
       "sayWords": ["new", "few", "stew", "chew"],
       "cap": "e w is a tricky team.",
       "text": "The team e w can say the sound in new, or the sound in few. It is a tricky team. You can hear it in these words."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Has the team ew?",
       "label": "new",
       "pre": "Does it sound like ",
       "post": "?",
       "line": "Does it sound like new?",
       "items": [
        {
         "word": "stew",
         "answer": "yes"
        },
        {
         "word": "cat",
         "answer": "no"
        },
        {
         "word": "flew",
         "answer": "yes"
        },
        {
         "word": "bell",
         "answer": "no"
        },
        {
         "word": "chew",
         "answer": "yes"
        },
        {
         "word": "tent",
         "answer": "no"
        }
       ]
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "stew": "img/u16pics/stew.webp",
        "dew": "img/u16pics/dew.webp",
        "chew": "img/u16pics/chew.webp",
        "flew": "img/u16pics/flew.webp",
        "pot": "img/u16pics/pot.webp"
       },
       "rounds": [
        {
         "answer": "stew",
         "say": [
          "stew"
         ],
         "choices": [
          "stew",
          "dew",
          "chew"
         ]
        },
        {
         "answer": "dew",
         "say": [
          "dew"
         ],
         "choices": [
          "dew",
          "chew",
          "flew"
         ]
        },
        {
         "answer": "chew",
         "say": [
          "chew"
         ],
         "choices": [
          "chew",
          "flew",
          "pot"
         ]
        },
        {
         "answer": "flew",
         "say": [
          "flew"
         ],
         "choices": [
          "flew",
          "pot",
          "stew"
         ]
        },
        {
         "answer": "pot",
         "say": [
          "pot"
         ],
         "choices": [
          "pot",
          "stew",
          "dew"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "new",
       "choices": [
        "new",
        "now",
        "no"
       ]
      },
      {
       "word": "blew",
       "choices": [
        "blew",
        "blow",
        "blue"
       ]
      },
      {
       "word": "drew",
       "choices": [
        "drew",
        "draw",
        "dry"
       ]
      },
      {
       "word": "flew",
       "choices": [
        "flew",
        "flow",
        "fly"
       ]
      },
      {
       "word": "few",
       "choices": [
        "few",
        "foe",
        "fee"
       ]
      }
     ],
     "bellWords": [
      "new",
      "blew",
      "drew",
      "flew",
      "few",
      "dew",
      "stew",
      "chew",
      "pot",
      "now",
      "fly",
      "threw"
     ],
     "build": [
      {
       "word": "new",
       "a": "n",
       "b": "ew",
       "altA": "n",
       "altB": "ow"
      },
      {
       "word": "blew",
       "a": "bl",
       "b": "ew",
       "altA": "bl",
       "altB": "ow"
      },
      {
       "word": "flew",
       "a": "fl",
       "b": "ew",
       "altA": "fl",
       "altB": "y"
      },
      {
       "word": "few",
       "a": "f",
       "b": "ew",
       "altA": "f",
       "altB": "oe"
      },
      {
       "word": "stew",
       "a": "st",
       "b": "ew",
       "altA": "st",
       "altB": "ay"
      }
     ],
     "chains": [
      [
       "new",
       "dew",
       "drew"
      ],
      [
       "few",
       "stew"
      ]
     ],
     "bins": [
      {
       "id": "ew",
       "label": "ew"
      }
     ],
     "sortPrompt": "Read the word. Does it have the team ew?",
     "sort": [
      {
       "word": "new",
       "bin": "ew"
      },
      {
       "word": "few",
       "bin": "ew"
      },
      {
       "word": "blew",
       "bin": "ew"
      },
      {
       "word": "stew",
       "bin": "ew"
      },
      {
       "word": "flew",
       "bin": "ew"
      },
      {
       "word": "chew",
       "bin": "ew"
      },
      {
       "word": "dew",
       "bin": "ew"
      },
      {
       "word": "drew",
       "bin": "ew"
      }
     ],
     "fishLabel": "has the team ew",
     "fishYes": [
      "new",
      "blew",
      "flew",
      "few",
      "stew",
      "chew"
     ],
     "fishNo": [
      "now",
      "blow",
      "fly",
      "day",
      "chop",
      "stay"
     ],
     "sentences": [
      {
       "text": "Frill blew on a pot of stew.",
       "words": [
        "Frill",
        "blew",
        "on",
        "a",
        "pot",
        "of",
        "stew."
       ]
      },
      {
       "text": "Dew was on the plants.",
       "words": [
        "Dew",
        "was",
        "on",
        "the",
        "plants."
       ]
      },
      {
       "text": "A bird flew by.",
       "words": [
        "A",
        "bird",
        "flew",
        "by."
       ]
      },
      {
       "text": "This new stew is the best!",
       "words": [
        "This",
        "new",
        "stew",
        "is",
        "the",
        "best!"
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "stew": "img/u16pics/stew.webp",
      "dew": "img/u16pics/dew.webp",
      "chew": "img/u16pics/chew.webp",
      "flew": "img/u16pics/flew.webp",
      "pot": "img/u16pics/pot.webp",
      "new": "img/u16pics/new.webp",
      "cat": "img/u1pics/cat.webp",
      "bell": "img/u1pics/bell.webp",
      "tent": "img/u2pics/tent.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u16/u162/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u16/u162/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u16/u162/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u16/u162/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u16/u162/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u16/u162/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u16/u162/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u16/u162/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u16/u162/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u16/u162/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u16/u162/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u16/u162/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u16/u162/check"
      }
     ],
     "story": [
      {
       "text": "Frill blew on a pot of stew.",
       "words": [
        "Frill",
        "blew",
        "on",
        "a",
        "pot",
        "of",
        "stew."
       ],
       "img": "img/u162_p01.webp",
       "audio": "audio/u162_s_1.mp3"
      },
      {
       "text": "\"I drew a few new plants,\" said Zip.",
       "words": [
        "\"I",
        "drew",
        "a",
        "few",
        "new",
        "plants,\"",
        "said",
        "Zip."
       ],
       "img": "img/u162_p02.webp",
       "audio": "audio/u162_s_2.mp3"
      },
      {
       "text": "Dew was on the plants.",
       "words": [
        "Dew",
        "was",
        "on",
        "the",
        "plants."
       ],
       "img": "img/u162_p03.webp",
       "audio": "audio/u162_s_3.mp3"
      },
      {
       "text": "A bird flew by and grew still.",
       "words": [
        "A",
        "bird",
        "flew",
        "by",
        "and",
        "grew",
        "still."
       ],
       "img": "img/u162_p04.webp",
       "audio": "audio/u162_s_4.mp3"
      },
      {
       "text": "Zip threw in a pinch. Frill took a chew.",
       "words": [
        "Zip",
        "threw",
        "in",
        "a",
        "pinch.",
        "Frill",
        "took",
        "a",
        "chew."
       ],
       "img": "img/u162_p05.webp",
       "audio": "audio/u162_s_5.mp3"
      },
      {
       "text": "\"This new stew is the best!\" she said.",
       "words": [
        "\"This",
        "new",
        "stew",
        "is",
        "the",
        "best!\"",
        "she",
        "said."
       ],
       "img": "img/u162_p06.webp",
       "audio": "audio/u162_s_6.mp3"
      }
     ]
    },
    {
     "key": "u163",
     "sentencePics": {
      "Zip thought the dough was tough.": "img/u163_p01.webp",
      "Zip gave a cough.": "img/u163_p04.webp",
      "A bough hung over the path.": "img/sentpics/u163_bough.webp",
      "Frill bought more dough.": "img/u163_p06.webp"
     },
     "n": "16.3",
     "unit": 16,
     "name": "ough",
     "cardTitle": "ough",
     "storyTitle": "The Tough Dough",
     "blurb": "UFLI ough: a very tricky team that can say many sounds you already know.",
     "routine": {
      "songName": "Sing and hear ough"
     },
     "stopNames": {
      "meet": "Meet ough"
     },
     "focus": [
      "ough"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "ough",
     "keyword": "though",
     "meet": [
      {
       "who": "zip",
       "audio": "u16g_p_u163_m1",
       "word": "though",
       "chips": [
        "thaw",
        "though"
       ],
       "sayWords": ["thaw", "though"],
       "cap": "Thaw, though. The team o u g h can say the sound in though.",
       "text": "In though, the letters o u g h are a team. They can say the sound in though."
      },
      {
       "who": "frill",
       "audio": "u16g_p_u163_m2",
       "big": "ough",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "thought",
        "tough",
        "cough",
        "dough"
       ],
       "sayWords": ["thought", "tough", "cough", "dough"],
       "cap": "o u g h can say many sounds you already know.",
       "text": "The team o u g h can say many sounds you already know. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u16g_p_u163_m3",
       "word": "dough",
       "chips": [
        "though",
        "tough",
        "cough",
        "dough"
       ],
       "sayWords": ["though", "tough", "cough", "dough"],
       "cap": "o u g h is a very tricky team.",
       "text": "The team o u g h is a very tricky team. It can say the sound in these words."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Has the team ough?",
       "label": "though",
       "pre": "Does it sound like ",
       "post": "?",
       "line": "Does it sound like though?",
       "items": [
        {
         "word": "dough",
         "answer": "yes"
        },
        {
         "word": "cat",
         "answer": "no"
        },
        {
         "word": "cough",
         "answer": "yes"
        },
        {
         "word": "bell",
         "answer": "no"
        },
        {
         "word": "bough",
         "answer": "yes"
        },
        {
         "word": "tent",
         "answer": "no"
        }
       ]
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "dough": "img/u16pics/dough.webp",
        "cough": "img/u16pics/cough.webp",
        "bough": "img/u16pics/bough.webp",
        "pot": "img/u16pics/pot.webp",
        "thought": "img/u16pics/thought.webp"
       },
       "rounds": [
        {
         "answer": "dough",
         "say": [
          "dough"
         ],
         "choices": [
          "dough",
          "cough",
          "bough"
         ]
        },
        {
         "answer": "cough",
         "say": [
          "cough"
         ],
         "choices": [
          "cough",
          "bough",
          "pot"
         ]
        },
        {
         "answer": "bough",
         "say": [
          "bough"
         ],
         "choices": [
          "bough",
          "pot",
          "thought"
         ]
        },
        {
         "answer": "pot",
         "say": [
          "pot"
         ],
         "choices": [
          "pot",
          "thought",
          "dough"
         ]
        },
        {
         "answer": "thought",
         "say": [
          "thought"
         ],
         "choices": [
          "thought",
          "dough",
          "cough"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "though",
       "choices": [
        "though",
        "thaw",
        "thud"
       ]
      },
      {
       "word": "dough",
       "choices": [
        "dough",
        "doe",
        "do"
       ]
      },
      {
       "word": "thought",
       "choices": [
        "thought",
        "taught",
        "that"
       ]
      },
      {
       "word": "bought",
       "choices": [
        "bought",
        "boat",
        "bat"
       ]
      },
      {
       "word": "tough",
       "choices": [
        "tough",
        "tug",
        "toes"
       ]
      }
     ],
     "bellWords": [
      "though",
      "dough",
      "thought",
      "bought",
      "tough",
      "rough",
      "enough",
      "cough",
      "bough",
      "pot",
      "boat",
      "brought"
     ],
     "build": [
      {
       "word": "though",
       "a": "th",
       "b": "ough",
       "altA": "th",
       "altB": "aw"
      },
      {
       "word": "dough",
       "a": "d",
       "b": "ough",
       "altA": "d",
       "altB": "oe"
      },
      {
       "word": "thought",
       "a": "th",
       "b": "ought",
       "altA": "t",
       "altB": "aught"
      },
      {
       "word": "bought",
       "a": "b",
       "b": "ought",
       "altA": "b",
       "altB": "oat"
      },
      {
       "word": "tough",
       "a": "t",
       "b": "ough",
       "altA": "t",
       "altB": "ug"
      }
     ],
     "chains": [
      [
       "though",
       "dough",
       "tough"
      ],
      [
       "bought",
       "thought"
      ]
     ],
     "bins": [
      {
       "id": "ough",
       "label": "ough"
      }
     ],
     "sortPrompt": "Read the word. Does it have the team ough?",
     "sort": [
      {
       "word": "though",
       "bin": "ough"
      },
      {
       "word": "dough",
       "bin": "ough"
      },
      {
       "word": "thought",
       "bin": "ough"
      },
      {
       "word": "bought",
       "bin": "ough"
      },
      {
       "word": "tough",
       "bin": "ough"
      },
      {
       "word": "rough",
       "bin": "ough"
      },
      {
       "word": "enough",
       "bin": "ough"
      },
      {
       "word": "cough",
       "bin": "ough"
      },
      {
       "word": "bough",
       "bin": "ough"
      }
     ],
     "fishLabel": "has the team ough",
     "fishYes": [
      "though",
      "dough",
      "thought",
      "bought",
      "tough",
      "cough"
     ],
     "fishNo": [
      "thaw",
      "doe",
      "boat",
      "tug",
      "rug",
      "calf"
     ],
     "sentences": [
      {
       "text": "Zip thought the dough was tough.",
       "words": [
        "Zip",
        "thought",
        "the",
        "dough",
        "was",
        "tough."
       ]
      },
      {
       "text": "Zip gave a cough.",
       "words": [
        "Zip",
        "gave",
        "a",
        "cough."
       ]
      },
      {
       "text": "A bough hung over the path.",
       "words": ["A", "bough", "hung", "over", "the", "path."]
      },
      {
       "text": "Frill bought more dough.",
       "words": [
        "Frill",
        "bought",
        "more",
        "dough."
       ]
      }
     ],
     "heart": [
      "through"
     ],
     "newWords": [],
     "pics": {
      "dough": "img/u16pics/dough.webp",
      "cough": "img/u16pics/cough.webp",
      "bough": "img/u16pics/bough.webp",
      "pot": "img/u16pics/pot.webp",
      "thought": "img/u16pics/thought.webp",
      "cat": "img/u1pics/cat.webp",
      "bell": "img/u1pics/bell.webp",
      "tent": "img/u2pics/tent.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u16/u163/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u16/u163/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u16/u163/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u16/u163/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u16/u163/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u16/u163/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u16/u163/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u16/u163/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u16/u163/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u16/u163/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u16/u163/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u16/u163/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u16/u163/check"
      }
     ],
     "story": [
      {
       "text": "Zip thought the dough was tough.",
       "words": [
        "Zip",
        "thought",
        "the",
        "dough",
        "was",
        "tough."
       ],
       "img": "img/u163_p01.webp",
       "audio": "audio/u163_s_1.mp3"
      },
      {
       "text": "\"I brought it through the mill,\" said Frill.",
       "words": [
        "\"I",
        "brought",
        "it",
        "through",
        "the",
        "mill,\"",
        "said",
        "Frill."
       ],
       "img": "img/u163_p02.webp",
       "audio": "audio/u163_s_2.mp3"
      },
      {
       "text": "They fought to roll it, though it was rough.",
       "words": [
        "They",
        "fought",
        "to",
        "roll",
        "it,",
        "though",
        "it",
        "was",
        "rough."
       ],
       "img": "img/u163_p03.webp",
       "audio": "audio/u163_s_3.mp3"
      },
      {
       "text": "Zip gave a cough. \"This is not enough!\"",
       "words": [
        "Zip",
        "gave",
        "a",
        "cough.",
        "\"This",
        "is",
        "not",
        "enough!\""
       ],
       "img": "img/u163_p04.webp",
       "audio": "audio/u163_s_4.mp3"
      },
      {
       "text": "A bough hung over the pot.",
       "words": [
        "A",
        "bough",
        "hung",
        "over",
        "the",
        "pot."
       ],
       "img": "img/u163_p05.webp",
       "audio": "audio/u163_s_5.mp3"
      },
      {
       "text": "\"I bought more dough,\" said Frill. \"That is enough.\"",
       "words": [
        "\"I",
        "bought",
        "more",
        "dough,\"",
        "said",
        "Frill.",
        "\"That",
        "is",
        "enough.\""
       ],
       "img": "img/u163_p06.webp",
       "audio": "audio/u163_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "16": {
     "unit": 16,
     "name": "Tricky Teams",
     "sounds": "ei · eigh · ew · ough",
     "shape": "bell",
     "bellImg": "img/u16-bell.webp",
     "opening": "img/u16-cheer.webp",
     "wide": "img/u16-trail-wide.webp",
     "phone": "img/u16-trail-phone.webp",
     "cheer": "img/u16-cheer.webp",
     "cheerPhone": "img/u16-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#2fa84f"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the tricky teams"
     },
     "intro": "Unit 16. Tricky Teams. Tap a lesson.",
     "wideP": [
      [
       12,
       90
      ],
      [
       40,
       86
      ],
      [
       68,
       90
      ],
      [
       82,
       76
      ],
      [
       60,
       64
      ],
      [
       32,
       68
      ],
      [
       18,
       54
      ],
      [
       42,
       46
      ],
      [
       70,
       42
      ],
      [
       56,
       28
      ]
     ],
     "phoneP": [
      [
       12,
       94
      ],
      [
       34,
       90
      ],
      [
       58,
       92
      ],
      [
       80,
       84
      ],
      [
       60,
       74
      ],
      [
       32,
       68
      ],
      [
       50,
       60
      ],
      [
       74,
       52
      ],
      [
       48,
       40
      ],
      [
       58,
       28
      ]
     ],
     "frillPhone": [
      68,
      6,
      96,
      28
     ],
     "frillWide": [
      78,
      4,
      98,
      32
     ],
     "bell": "#2fa84f",
     "bellDark": "#1c6e32",
     "bellSoft": "#d9f3e1",
     "bellName": "green",
     "trail": "ridge",
     "openingAlt": "Zip and Frill cheer under two green bells at the top of a mountain ridge switchback, with a sleigh on a lower path, a stew pot at a camp, and dough on a board in the golden-green late afternoon light."
    }
   },
   "songs": {
    "u161": {
     "src": null,
     "cutEnd": null,
     "title": "Eight on the Sleigh",
     "cover": {
      "src": "img/u161-song-cover.jpg",
      "alt": "A wooden sleigh loaded with a crate marked as freight, a horse nearby, golden hill light"
     },
     "letters": [],
     "pics": {
      "eight": {
       "src": "img/u16pics/eight.webp",
       "alt": "eight"
      },
      "sleigh": {
       "src": "img/u16pics/sleigh.webp",
       "alt": "sleigh"
      },
      "freight": {
       "src": "img/u16pics/freight.webp",
       "alt": "freight"
      },
      "veil": {
       "src": "img/u16pics/veil.webp",
       "alt": "veil"
      },
      "vein": {
       "src": "img/u16pics/vein.webp",
       "alt": "vein"
      },
      "neigh": {
       "src": "img/u16pics/neigh.webp",
       "alt": "neigh"
      }
     },
     "lyrics": [
      {
       "text": "/ā/, /ā/, e-i, e-i-g-h! (/ā/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Eight, weigh, sleigh, neigh! (/ā/!)",
       "at": 4,
       "pics": [
        "eight",
        "sleigh",
        "neigh"
       ]
      },
      {
       "text": "We weighed the freight, it came to eight, (Eight!)",
       "at": 8,
       "pics": [
        "freight",
        "eight"
       ]
      },
      {
       "text": "And a horse said neigh by the garden gate! (Neigh!)",
       "at": 12,
       "pics": [
        "neigh"
       ]
      },
      {
       "text": "A veil on the sleigh, and we rolled away, (Hey!)",
       "at": 16,
       "pics": [
        "veil",
        "sleigh"
       ]
      },
      {
       "text": "I spotted a vein on the map today! (Look!)",
       "at": 20,
       "pics": [
        "vein"
       ]
      },
      {
       "text": "/ā/, /ā/, e-i-g-h says /ā/! (/ā/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Veil, vein, freight, sleigh! (/ā/!)",
       "at": 28,
       "pics": [
        "veil",
        "vein",
        "freight",
        "sleigh"
       ]
      }
     ],
     marks: FM([
      "eigh",
      "ei"
     ])
    },
    "u162": {
     "src": null,
     "cutEnd": null,
     "title": "The New Stew",
     "cover": {
      "src": "img/u162-song-cover.jpg",
      "alt": "A steaming pot of stew at a mountain camp, dew on plants, a bird flying past"
     },
     "letters": [],
     "pics": {
      "stew": {
       "src": "img/u16pics/stew.webp",
       "alt": "stew"
      },
      "dew": {
       "src": "img/u16pics/dew.webp",
       "alt": "dew"
      },
      "chew": {
       "src": "img/u16pics/chew.webp",
       "alt": "chew"
      },
      "flew": {
       "src": "img/u16pics/flew.webp",
       "alt": "flew"
      },
      "pot": {
       "src": "img/u16pics/pot.webp",
       "alt": "pot"
      },
      "new": {
       "src": "img/u16pics/new.webp",
       "alt": "new"
      }
     },
     "lyrics": [
      {
       "text": "/oo/, /yoo/, e-w! (E-w!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "New, stew, chew, flew! (E-w!)",
       "at": 4,
       "pics": [
        "new",
        "stew",
        "chew",
        "flew"
       ]
      },
      {
       "text": "Frill blew on a pot of new hot stew, (Blow!)",
       "at": 8,
       "pics": [
        "stew",
        "pot",
        "new"
       ]
      },
      {
       "text": "Zip threw in a few, then took a chew! (Chew!)",
       "at": 12,
       "pics": [
        "chew"
       ]
      },
      {
       "text": "Dew on the plants, and a bird that flew, (Flew!)",
       "at": 16,
       "pics": [
        "dew",
        "flew"
       ]
      },
      {
       "text": "The new stew bubbled. \"Want some too?\" (Yes!)",
       "at": 20,
       "pics": [
        "new",
        "stew"
       ]
      },
      {
       "text": "E-w, e-w, in new and few! (E-w!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Stew, dew, chew, flew! (E-w!)",
       "at": 28,
       "pics": [
        "stew",
        "dew",
        "chew",
        "flew"
       ]
      }
     ],
     marks: FM([
      "ew"
     ])
    },
    "u163": {
     "src": null,
     "cutEnd": null,
     "title": "The Tough Dough",
     "cover": {
      "src": "img/u163-song-cover.jpg",
      "alt": "A stubborn ball of dough on a board, a steaming pot, a tree bough hanging over a mountain camp"
     },
     "letters": [],
     "pics": {
      "dough": {
       "src": "img/u16pics/dough.webp",
       "alt": "dough"
      },
      "cough": {
       "src": "img/u16pics/cough.webp",
       "alt": "cough"
      },
      "bough": {
       "src": "img/u16pics/bough.webp",
       "alt": "bough"
      },
      "pot": {
       "src": "img/u16pics/pot.webp",
       "alt": "pot"
      },
      "thought": {
       "src": "img/u16pics/thought.webp",
       "alt": "thought"
      }
     },
     "lyrics": [
      {
       "text": "O-u-g-h, what a tough team! (Tough!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Though, dough, cough, in between! (Cough!)",
       "at": 4,
       "pics": [
        "dough",
        "cough"
       ]
      },
      {
       "text": "Zip thought the dough was rough and tough, (Uff!)",
       "at": 8,
       "pics": [
        "thought",
        "dough"
       ]
      },
      {
       "text": "Frill bought more. \"That is enough!\" (Enough!)",
       "at": 12,
       "pics": [
        "dough"
       ]
      },
      {
       "text": "A bough hung over the bubbling pot, (Boil!)",
       "at": 16,
       "pics": [
        "bough",
        "pot"
       ]
      },
      {
       "text": "Zip gave a cough. They used the lot! (Cough!)",
       "at": 20,
       "pics": [
        "cough"
       ]
      },
      {
       "text": "O-u-g-h can say so many things! (Wow!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Though, thought, bough, cough: what a trick it brings! (Ha!)",
       "at": 28,
       "pics": [
        "thought",
        "bough",
        "cough"
       ]
      }
     ],
     marks: FM([
      "ough"
     ])
    }
   },
   "kind": {
    "u161": "ending",
    "u162": "ending",
    "u163": "ending"
   },
   "ask": {
    "u161": [
     {
      "q": "What was the weight?",
      "line": "It has a weight of eight, said Zip.",
      "choices": [
       "eight",
       "veil",
       "map"
      ],
      "answer": "eight"
     },
     {
      "q": "Where did they set the freight?",
      "line": "They set the freight on a sleigh.",
      "choices": [
       "sleigh",
       "crate",
       "map"
      ],
      "answer": "sleigh"
     }
    ],
    "u162": [
     {
      "q": "What did Frill blow on?",
      "line": "Frill blew on a pot of stew.",
      "choices": [
       "stew",
       "dew",
       "bird"
      ],
      "answer": "stew"
     },
     {
      "q": "What did Zip throw in?",
      "line": "Zip threw in a pinch. Frill took a chew.",
      "choices": [
       "pinch",
       "dew",
       "bird"
      ],
      "answer": "pinch"
     }
    ],
    "u163": [
     {
      "q": "What did Zip think was tough?",
      "line": "Zip thought the dough was tough.",
      "choices": [
       "dough",
       "bough",
       "pot"
      ],
      "answer": "dough"
     },
     {
      "q": "What did Frill buy?",
      "line": "I bought more dough, said Frill. That is enough.",
      "choices": [
       "dough",
       "bough",
       "mill"
      ],
      "answer": "dough"
     }
    ]
   },
   "review": "#/u16/review"
  });
})();
