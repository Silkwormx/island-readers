/* Unit 18 Silent Letters (18.1 kn, wr, 18.2 mb, gn, gh) on the gem trail (Dec 2026). UFLI Foundations order after Soft c and g, original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u18.js (#/u18/u181/hear ...). */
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
    "18": {
     "name": "Silent Letters",
     "sounds": "kn · wr · mb · gn · gh"
    }
   },
   "lessons": [
    {
     "key": "u181",
     "sentencePics": {
      "Zip had a crate to wrap.": "img/u181_p01.webp",
      "He tied a knot, but the knot was wrong!": "img/u181_p02.webp",
      "Frill has a watch on her wrist.": "img/sentpics/u181_wrist.webp",
      "A wren wrecked the wrap.": "img/u181_p05.webp"
     },
     "n": "18.1",
     "unit": 18,
     "name": "kn, wr",
     "cardTitle": "kn, wr",
     "storyTitle": "The Wrong Knot",
     "blurb": "Some letters stay quiet at the start of a word. kn says /n/, as in knot and knee. wr says /r/, as in wrap and write.",
     "routine": {
      "songName": "Sing and hear kn and wr"
     },
     "stopNames": {
      "meet": "Meet kn and wr"
     },
     "focus": [
      "kn",
      "wr"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "kn and wr",
     "keyword": "knot",
     "meet": [
      {
       "who": "zip",
       "audio": "u18g_p_u181_m1",
       "word": "knot",
       "chips": [
        "not",
        "knot"
       ],
       "sayWords": ["not", "knot"],
       "cap": "Not, knot. The k is silent in knot. kn says /n/.",
       "text": "In knot, the k is silent. kn says the /n/ sound, as in knot."
      },
      {
       "who": "frill",
       "audio": "u18g_p_u181_m2",
       "big": "kn",
       "mouth": "foundation/img/mouths/mouth_n.jpg",
       "chips": [
        "knot",
        "knock",
        "knee",
        "knife"
       ],
       "sayWords": ["knot", "knock", "knee", "knife"],
       "cap": "k is silent in kn. kn says /n/.",
       "text": "When a word starts with kn, the k is silent. kn says the /n/ sound. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u18g_p_u181_m3",
       "word": "wrap",
       "chips": [
        "wrap",
        "write",
        "wrong",
        "wreck"
       ],
       "sayWords": ["wrap", "write", "wrong", "wreck"],
       "cap": "w is silent in wr. wr says /r/.",
       "text": "The w is silent. wr says the /r/ sound, as in these words."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Has a silent k or w at the start?",
       "label": "knot",
       "pre": "Does it sound like ",
       "post": "?",
       "line": "Does it sound like knot?",
       "items": [
        {
         "word": "knot",
         "answer": "yes"
        },
        {
         "word": "not",
         "answer": "no"
        },
        {
         "word": "wrap",
         "answer": "yes"
        },
        {
         "word": "song",
         "answer": "no"
        },
        {
         "word": "knock",
         "answer": "yes"
        },
        {
         "word": "lock",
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
        "knot": "img/u18pics/knot.webp",
        "knock": "img/u18pics/knock.webp",
        "knee": "img/u18pics/knee.webp",
        "wrap": "img/u18pics/wrap.webp",
        "write": "img/u18pics/write.webp",
        "wrong": "img/u18pics/wrong.webp"
       },
       "rounds": [
        {
         "answer": "knot",
         "say": [
          "knot"
         ],
         "choices": [
          "knot",
          "knock",
          "knee"
         ]
        },
        {
         "answer": "knock",
         "say": [
          "knock"
         ],
         "choices": [
          "knock",
          "knee",
          "wrap"
         ]
        },
        {
         "answer": "knee",
         "say": [
          "knee"
         ],
         "choices": [
          "knee",
          "wrap",
          "write"
         ]
        },
        {
         "answer": "wrap",
         "say": [
          "wrap"
         ],
         "choices": [
          "wrap",
          "write",
          "wrong"
         ]
        },
        {
         "answer": "write",
         "say": [
          "write"
         ],
         "choices": [
          "write",
          "wrong",
          "knot"
         ]
        },
        {
         "answer": "wrong",
         "say": [
          "wrong"
         ],
         "choices": [
          "wrong",
          "knot",
          "knock"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "knot",
       "choices": [
        "knot",
        "not",
        "net"
       ]
      },
      {
       "word": "knock",
       "choices": [
        "knock",
        "lock",
        "neck"
       ]
      },
      {
       "word": "knee",
       "choices": [
        "knee",
        "key",
        "need"
       ]
      },
      {
       "word": "knife",
       "choices": [
        "knife",
        "life",
        "nine"
       ]
      },
      {
       "word": "wrap",
       "choices": [
        "wrap",
        "rap",
        "rip"
       ]
      }
     ],
     "bellWords": [
      "knot",
      "knock",
      "knee",
      "knife",
      "wrap",
      "write",
      "wrong",
      "wreck",
      "know",
      "wrist",
      "wren",
      "knew"
     ],
     "build": [
      {
       "word": "knot",
       "a": "kn",
       "b": "ot",
       "altA": "n",
       "altB": "et"
      },
      {
       "word": "knock",
       "a": "kn",
       "b": "ock",
       "altA": "l",
       "altB": "ock"
      },
      {
       "word": "knee",
       "a": "kn",
       "b": "ee",
       "altA": "k",
       "altB": "ey"
      },
      {
       "word": "wrap",
       "a": "wr",
       "b": "ap",
       "altA": "r",
       "altB": "ip"
      },
      {
       "word": "write",
       "a": "wr",
       "b": "ite",
       "altA": "r",
       "altB": "ite"
      }
     ],
     "chains": [
      [
       "knot",
       "knock",
       "know"
      ],
      [
       "wrap",
       "write",
       "wrong"
      ]
     ],
     "bins": [
      {
       "id": "kn",
       "label": "kn  /n/"
      },
      {
       "id": "wr",
       "label": "wr  /r/"
      }
     ],
     "sortPrompt": "Read the word. Does it start with kn or wr?",
     "sort": [
      {
       "word": "knot",
       "bin": "kn"
      },
      {
       "word": "knock",
       "bin": "kn"
      },
      {
       "word": "knee",
       "bin": "kn"
      },
      {
       "word": "knife",
       "bin": "kn"
      },
      {
       "word": "wrap",
       "bin": "wr"
      },
      {
       "word": "write",
       "bin": "wr"
      },
      {
       "word": "wrong",
       "bin": "wr"
      },
      {
       "word": "wreck",
       "bin": "wr"
      }
     ],
     "fishLabel": "has a silent k or w",
     "fishYes": [
      "knot",
      "knock",
      "knee",
      "knife",
      "know",
      "wrap",
      "write",
      "wrong",
      "wreck",
      "wrist"
     ],
     "fishNo": [
      "not",
      "lock",
      "key",
      "life",
      "rap",
      "song"
     ],
     "sentences": [
      {
       "text": "Zip had a crate to wrap.",
       "words": [
        "Zip",
        "had",
        "a",
        "crate",
        "to",
        "wrap."
       ]
      },
      {
       "text": "He tied a knot, but the knot was wrong!",
       "words": [
        "He",
        "tied",
        "a",
        "knot,",
        "but",
        "the",
        "knot",
        "was",
        "wrong!"
       ]
      },
      {
       "text": "Frill has a watch on her wrist.",
       "words": ["Frill", "has", "a", "watch", "on", "her", "wrist."]
      },
      {
       "text": "A wren wrecked the wrap.",
       "words": [
        "A",
        "wren",
        "wrecked",
        "the",
        "wrap."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "knot": "img/u18pics/knot.webp",
      "knock": "img/u18pics/knock.webp",
      "knee": "img/u18pics/knee.webp",
      "knife": "img/u18pics/knife.webp",
      "wrap": "img/u18pics/wrap.webp",
      "write": "img/u18pics/write.webp",
      "wrong": "img/u18pics/wrong.webp",
      "wreck": "img/u18pics/wreck.webp",
      "wrist": "img/u18pics/wrist.webp",
      "wren": "img/u18pics/wren.webp",
      "know": "img/u18pics/know.webp",
      "not": "img/u18pics/not.webp",
      "song": "img/u18pics/song.webp",
      "lock": "img/u18pics/lock.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u18/u181/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u18/u181/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u18/u181/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u18/u181/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u18/u181/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u18/u181/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u18/u181/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u18/u181/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u18/u181/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u18/u181/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u18/u181/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u18/u181/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u18/u181/check"
      }
     ],
     "story": [
      {
       "text": "Zip had a crate to wrap.",
       "words": [
        "Zip",
        "had",
        "a",
        "crate",
        "to",
        "wrap."
       ],
       "img": "img/u181_p01.webp",
       "audio": "audio/u181_s_1.mp3"
      },
      {
       "text": "He tied a knot, but the knot was wrong!",
       "words": [
        "He",
        "tied",
        "a",
        "knot,",
        "but",
        "the",
        "knot",
        "was",
        "wrong!"
       ],
       "img": "img/u181_p02.webp",
       "audio": "audio/u181_s_2.mp3"
      },
      {
       "text": "Zip knocked on the crate. Knock, knock!",
       "words": [
        "Zip",
        "knocked",
        "on",
        "the",
        "crate.",
        "Knock,",
        "knock!"
       ],
       "img": "img/u181_p03.webp",
       "audio": "audio/u181_s_3.mp3"
      },
      {
       "text": "Frill wrote a note: \"Try a new knot.\"",
       "words": [
        "Frill",
        "wrote",
        "a",
        "note:",
        "\"Try",
        "a",
        "new",
        "knot.\""
       ],
       "img": "img/u181_p04.webp",
       "audio": "audio/u181_s_4.mp3"
      },
      {
       "text": "A wren flew down and wrecked the wrap.",
       "words": [
        "A",
        "wren",
        "flew",
        "down",
        "and",
        "wrecked",
        "the",
        "wrap."
       ],
       "img": "img/u181_p05.webp",
       "audio": "audio/u181_s_5.mp3"
      },
      {
       "text": "Zip tied the knot the right way, and the wrap held tight.",
       "words": [
        "Zip",
        "tied",
        "the",
        "knot",
        "the",
        "right",
        "way,",
        "and",
        "the",
        "wrap",
        "held",
        "tight."
       ],
       "img": "img/u181_p06.webp",
       "audio": "audio/u181_s_6.mp3"
      }
     ]
    },
    {
     "key": "u182",
     "sentencePics": {
      "A lamb had to climb to the sign.": "img/u182_p01.webp",
      "A gnome left a crumb and a comb by the sign.": "img/u182_p02.webp",
      "Zip saw a ghost by the gate.": "img/u182_p03.webp",
      "Frill held up her thumb.": "img/u182_p04.webp"
     },
     "n": "18.2",
     "unit": 18,
     "name": "mb, gn, gh",
     "cardTitle": "mb, gn, gh",
     "storyTitle": "The Climbing Lamb",
     "blurb": "Some letters stay quiet at the end of a word, or in a team. mb says /m/, as in lamb. gn says /n/, as in sign. gh can say /g/, as in ghost.",
     "routine": {
      "songName": "Sing and hear mb, gn, and gh"
     },
     "stopNames": {
      "meet": "Meet mb, gn, and gh"
     },
     "focus": [
      "mb",
      "gn",
      "gh"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "mb, gn, and gh",
     "keyword": "lamb",
     "meet": [
      {
       "who": "zip",
       "audio": "u18g_p_u182_m1",
       "word": "lamb",
       "chips": [
        "lamp",
        "lamb"
       ],
       "sayWords": ["lamp", "lamb"],
       "cap": "Lamp, lamb. The b is silent in lamb. mb says /m/.",
       "text": "In lamb, the b is silent. mb says the /m/ sound, as in lamb."
      },
      {
       "who": "frill",
       "audio": "u18g_p_u182_m2",
       "big": "mb",
       "mouth": "foundation/img/mouths/mouth_m.jpg",
       "chips": [
        "lamb",
        "comb",
        "thumb",
        "climb"
       ],
       "sayWords": ["lamb", "comb", "thumb", "climb"],
       "cap": "b is silent in mb. mb says /m/.",
       "text": "When a word ends with mb, the b is silent. mb says the /m/ sound. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u18g_p_u182_m3",
       "word": "ghost",
       "chips": [
        "sign",
        "gnome",
        "ghost",
        "climb"
       ],
       "sayWords": ["sign", "gnome", "ghost", "climb"],
       "cap": "gn says /n/. gh can say /g/, as in ghost.",
       "text": "The g is silent, and gn says /n/. The h is silent, and gh says /g/."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Has a silent b, g, or h?",
       "label": "lamb",
       "pre": "Does it sound like ",
       "post": "?",
       "line": "Does it sound like lamb?",
       "items": [
        {
         "word": "lamb",
         "answer": "yes"
        },
        {
         "word": "lamp",
         "answer": "no"
        },
        {
         "word": "sign",
         "answer": "yes"
        },
        {
         "word": "sun",
         "answer": "no"
        },
        {
         "word": "ghost",
         "answer": "yes"
        },
        {
         "word": "goat",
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
        "lamb": "img/u18pics/lamb.webp",
        "comb": "img/u18pics/comb.webp",
        "thumb": "img/u18pics/thumb.webp",
        "climb": "img/u18pics/climb.webp",
        "sign": "img/u18pics/sign.webp",
        "ghost": "img/u18pics/ghost.webp"
       },
       "rounds": [
        {
         "answer": "lamb",
         "say": [
          "lamb"
         ],
         "choices": [
          "lamb",
          "comb",
          "thumb"
         ]
        },
        {
         "answer": "comb",
         "say": [
          "comb"
         ],
         "choices": [
          "comb",
          "thumb",
          "climb"
         ]
        },
        {
         "answer": "thumb",
         "say": [
          "thumb"
         ],
         "choices": [
          "thumb",
          "climb",
          "sign"
         ]
        },
        {
         "answer": "climb",
         "say": [
          "climb"
         ],
         "choices": [
          "climb",
          "sign",
          "ghost"
         ]
        },
        {
         "answer": "sign",
         "say": [
          "sign"
         ],
         "choices": [
          "sign",
          "ghost",
          "lamb"
         ]
        },
        {
         "answer": "ghost",
         "say": [
          "ghost"
         ],
         "choices": [
          "ghost",
          "lamb",
          "comb"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "lamb",
       "choices": [
        "lamb",
        "lamp",
        "lab"
       ]
      },
      {
       "word": "comb",
       "choices": [
        "comb",
        "come",
        "cone"
       ]
      },
      {
       "word": "thumb",
       "choices": [
        "thumb",
        "thump",
        "tub"
       ]
      },
      {
       "word": "climb",
       "choices": [
        "climb",
        "clam",
        "clip"
       ]
      },
      {
       "word": "sign",
       "choices": [
        "sign",
        "sine",
        "sun"
       ]
      }
     ],
     "bellWords": [
      "lamb",
      "comb",
      "thumb",
      "climb",
      "sign",
      "gnat",
      "gnome",
      "ghost",
      "crumb",
      "gnaw",
      "limb",
      "numb"
     ],
     "build": [
      {
       "word": "lamb",
       "a": "la",
       "b": "mb",
       "altA": "la",
       "altB": "mp"
      },
      {
       "word": "comb",
       "a": "co",
       "b": "mb",
       "altA": "co",
       "altB": "me"
      },
      {
       "word": "thumb",
       "a": "thu",
       "b": "mb",
       "altA": "thu",
       "altB": "mp"
      },
      {
       "word": "climb",
       "a": "cli",
       "b": "mb",
       "altA": "cli",
       "altB": "p"
      },
      {
       "word": "sign",
       "a": "si",
       "b": "gn",
       "altA": "si",
       "altB": "ne"
      }
     ],
     "chains": [
      [
       "lamb",
       "comb",
       "climb"
      ],
      [
       "sign",
       "gnat",
       "gnome"
      ]
     ],
     "bins": [
      {
       "id": "mb",
       "label": "mb  /m/"
      },
      {
       "id": "gn",
       "label": "gn  /n/"
      },
      {
       "id": "gh",
       "label": "gh  /g/"
      }
     ],
     "sortPrompt": "Read the word. Is the silent team mb, gn, or gh?",
     "sort": [
      {
       "word": "lamb",
       "bin": "mb"
      },
      {
       "word": "comb",
       "bin": "mb"
      },
      {
       "word": "thumb",
       "bin": "mb"
      },
      {
       "word": "climb",
       "bin": "mb"
      },
      {
       "word": "sign",
       "bin": "gn"
      },
      {
       "word": "gnat",
       "bin": "gn"
      },
      {
       "word": "gnome",
       "bin": "gn"
      },
      {
       "word": "ghost",
       "bin": "gh"
      }
     ],
     "fishLabel": "has a silent b, g, or h",
     "fishYes": [
      "lamb",
      "comb",
      "thumb",
      "climb",
      "crumb",
      "sign",
      "gnat",
      "gnome",
      "ghost"
     ],
     "fishNo": [
      "lamp",
      "lab",
      "come",
      "sun",
      "goat",
      "gate"
     ],
     "sentences": [
      {
       "text": "A lamb had to climb to the sign.",
       "words": [
        "A",
        "lamb",
        "had",
        "to",
        "climb",
        "to",
        "the",
        "sign."
       ]
      },
      {
       "text": "A gnome left a crumb and a comb by the sign.",
       "words": [
        "A",
        "gnome",
        "left",
        "a",
        "crumb",
        "and",
        "a",
        "comb",
        "by",
        "the",
        "sign."
       ]
      },
      {
       "text": "Zip saw a ghost by the gate.",
       "words": [
        "Zip",
        "saw",
        "a",
        "ghost",
        "by",
        "the",
        "gate."
       ]
      },
      {
       "text": "Frill held up her thumb.",
       "words": [
        "Frill",
        "held",
        "up",
        "her",
        "thumb."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "lamb": "img/u18pics/lamb.webp",
      "comb": "img/u18pics/comb.webp",
      "thumb": "img/u18pics/thumb.webp",
      "climb": "img/u18pics/climb.webp",
      "crumb": "img/u18pics/crumb.webp",
      "sign": "img/u18pics/sign.webp",
      "gnat": "img/u18pics/gnat.webp",
      "gnome": "img/u18pics/gnome.webp",
      "ghost": "img/u18pics/ghost.webp",
      "gnaw": "img/u18pics/gnaw.webp",
      "lamp": "img/u18pics/lamp.webp",
      "sun": "img/u18pics/sun.webp",
      "goat": "img/u18pics/goat.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u18/u182/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u18/u182/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u18/u182/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u18/u182/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u18/u182/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u18/u182/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u18/u182/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u18/u182/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u18/u182/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u18/u182/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u18/u182/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u18/u182/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u18/u182/check"
      }
     ],
     "story": [
      {
       "text": "A lamb had to climb to the sign.",
       "words": [
        "A",
        "lamb",
        "had",
        "to",
        "climb",
        "to",
        "the",
        "sign."
       ],
       "img": "img/u182_p01.webp",
       "audio": "audio/u182_s_1.mp3"
      },
      {
       "text": "A gnome left a crumb and a comb by the sign.",
       "words": [
        "A",
        "gnome",
        "left",
        "a",
        "crumb",
        "and",
        "a",
        "comb",
        "by",
        "the",
        "sign."
       ],
       "img": "img/u182_p02.webp",
       "audio": "audio/u182_s_2.mp3"
      },
      {
       "text": "Zip saw a ghost by the gate.",
       "words": [
        "Zip",
        "saw",
        "a",
        "ghost",
        "by",
        "the",
        "gate."
       ],
       "img": "img/u182_p03.webp",
       "audio": "audio/u182_s_3.mp3"
      },
      {
       "text": "\"Climb!\" said Frill, and she held up her thumb.",
       "words": [
        "\"Climb!\"",
        "said",
        "Frill,",
        "and",
        "she",
        "held",
        "up",
        "her",
        "thumb."
       ],
       "img": "img/u182_p04.webp",
       "audio": "audio/u182_s_4.mp3"
      },
      {
       "text": "The lamb did climb all the way to the sign.",
       "words": [
        "The",
        "lamb",
        "did",
        "climb",
        "all",
        "the",
        "way",
        "to",
        "the",
        "sign."
       ],
       "img": "img/u182_p05.webp",
       "audio": "audio/u182_s_5.mp3"
      },
      {
       "text": "The gnome, the lamb, and the ghost had a snack of crumbs.",
       "words": [
        "The",
        "gnome,",
        "the",
        "lamb,",
        "and",
        "the",
        "ghost",
        "had",
        "a",
        "snack",
        "of",
        "crumbs."
       ],
       "img": "img/u182_p06.webp",
       "audio": "audio/u182_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "18": {
     "unit": 18,
     "name": "Silent Letters",
     "sounds": "kn · wr · mb · gn · gh",
     "shape": "bell",
     "bellImg": "img/u18-bell.webp",
     "opening": "img/u18-cheer.webp",
     "wide": "img/u18-trail-wide.webp",
     "phone": "img/u18-trail-phone.webp",
     "cheer": "img/u18-cheer.webp",
     "cheerPhone": "img/u18-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#1f3f8f"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet silent letters"
     },
     "intro": "Unit 18. Silent Letters. Tap a lesson.",
     "wideP": [
      [
       50,
       90
      ],
      [
       63,
       88
      ],
      [
       74,
       80
      ],
      [
       77,
       66
      ],
      [
       72,
       52
      ],
      [
       65,
       40
      ],
      [
       61,
       28
      ],
      [
       63,
       15
      ],
      [
       72,
       9
      ],
      [
       82,
       14
      ]
     ],
     "phoneP": [
      [
       44,
       90
      ],
      [
       60,
       84
      ],
      [
       74,
       74
      ],
      [
       78,
       62
      ],
      [
       66,
       50
      ],
      [
       55,
       41
      ],
      [
       48,
       30
      ],
      [
       54,
       19
      ],
      [
       68,
       14
      ],
      [
       84,
       19
      ]
     ],
     "frillPhone": [
      4,
      37,
      32,
      61
     ],
     "frillWide": [
      8,
      40,
      40,
      90
     ],
     "bell": "#1f3f8f",
     "bellDark": "#162c63",
     "bellSoft": "#d5def0",
     "bellName": "dark blue",
     "trail": "hook",
     "openingAlt": "Zip and Frill cheer under two dark-blue bells at the tip of a left-opening fishhook trail, with a knotted rope, a wooden sign, and a lamb on a sunlit island path.",
     "zipPhone": [
      3,
      59,
      33,
      92
     ],
     "zipWide": [
      2,
      42,
      22,
      99
     ]
    }
   },
   "songs": {
    "u181": {
     "src": null,
     "cutEnd": null,
     "title": "The Wrong Knot",
     "cover": {
      "src": "img/u181-song-cover.jpg",
      "alt": "Zip tying a funny wrong knot on a wrapped crate, Frill writing a note on her wrist, a small wren tugging the wrap, dark-blue island bells"
     },
     "letters": [],
     "pics": {
      "knot": {
       "src": "img/u18pics/knot.webp",
       "alt": "knot"
      },
      "knock": {
       "src": "img/u18pics/knock.webp",
       "alt": "knock"
      },
      "knee": {
       "src": "img/u18pics/knee.webp",
       "alt": "knee"
      },
      "wrap": {
       "src": "img/u18pics/wrap.webp",
       "alt": "wrap"
      },
      "write": {
       "src": "img/u18pics/write.webp",
       "alt": "write"
      },
      "wren": {
       "src": "img/u18pics/wren.webp",
       "alt": "wren"
      }
     },
     "lyrics": [
      {
       "text": "/n/, /n/, but it starts with kn! (Silent k!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Knee, knot, knock, know! (/n/!)",
       "at": 4,
       "pics": [
        "knee",
        "knot",
        "knock"
       ]
      },
      {
       "text": "Zip wrapped a crate with a knot, (Knot!)",
       "at": 8,
       "pics": [
        "knot"
       ]
      },
      {
       "text": "The knot was wrong, so he knocked a lot! (Knock!)",
       "at": 12,
       "pics": [
        "knot",
        "knock"
       ]
      },
      {
       "text": "Frill wrote a note on her wrist, (Wrote!)",
       "at": 16,
       "pics": [
        "wrist"
       ]
      },
      {
       "text": "A wren wrecked the wrap. What a twist! (Wren!)",
       "at": 20,
       "pics": [
        "wren",
        "wrap"
       ]
      },
      {
       "text": "K is silent in kn, W is silent in wr! (Silent!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Knee, write, knock, wrap! (/n/! /r/!)",
       "at": 28,
       "pics": [
        "knee",
        "write",
        "knock",
        "wrap"
       ]
      }
     ],
     marks: FM([
      "kn",
      "wr"
     ])
    },
    "u182": {
     "src": null,
     "cutEnd": null,
     "title": "The Climbing Lamb",
     "cover": {
      "src": "img/u182-song-cover.jpg",
      "alt": "A lamb climbing toward a wooden sign, a garden gnome with a crumb and a comb, a friendly ghost by a gate, Frill with a thumbs up"
     },
     "letters": [],
     "pics": {
      "lamb": {
       "src": "img/u18pics/lamb.webp",
       "alt": "lamb"
      },
      "comb": {
       "src": "img/u18pics/comb.webp",
       "alt": "comb"
      },
      "thumb": {
       "src": "img/u18pics/thumb.webp",
       "alt": "thumb"
      },
      "climb": {
       "src": "img/u18pics/climb.webp",
       "alt": "climb"
      },
      "sign": {
       "src": "img/u18pics/sign.webp",
       "alt": "sign"
      },
      "ghost": {
       "src": "img/u18pics/ghost.webp",
       "alt": "ghost"
      }
     },
     "lyrics": [
      {
       "text": "/m/, /m/, but it ends with mb! (Silent b!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Lamb, comb, thumb, climb! (/m/!)",
       "at": 4,
       "pics": [
        "lamb",
        "comb",
        "thumb",
        "climb"
       ]
      },
      {
       "text": "A lamb had to climb to the sign, (Climb!)",
       "at": 8,
       "pics": [
        "lamb",
        "climb",
        "sign"
       ]
      },
      {
       "text": "A gnome left a crumb and a comb in a line! (Gnome!)",
       "at": 12,
       "pics": [
        "gnome",
        "comb"
       ]
      },
      {
       "text": "Zip saw a ghost by the gate, (Ghost!)",
       "at": 16,
       "pics": [
        "ghost"
       ]
      },
      {
       "text": "Frill gave a thumbs up. That was great! (Thumb!)",
       "at": 20,
       "pics": [
        "thumb"
       ]
      },
      {
       "text": "B is silent in mb, G is silent in gn, H is silent in gh! (Silent!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Lamb, sign, ghost, climb! (/m/! /n/! /g/!)",
       "at": 28,
       "pics": [
        "lamb",
        "sign",
        "ghost",
        "climb"
       ]
      }
     ],
     marks: FM([
      "mb",
      "gn",
      "gh"
     ])
    }
   },
   "kind": {
    "u181": "pattern",
    "u182": "pattern"
   },
   "ask": {
    "u181": [
     {
      "q": "What was wrong?",
      "line": "He tied a knot, but the knot was wrong!",
      "choices": [
       "knot",
       "note",
       "knife"
      ],
      "answer": "knot"
     },
     {
      "q": "Who wrecked the wrap?",
      "line": "A wren flew down and wrecked the wrap.",
      "choices": [
       "wren",
       "Zip",
       "Frill"
      ],
      "answer": "wren"
     }
    ],
    "u182": [
     {
      "q": "What did the lamb have to climb to?",
      "line": "A lamb had to climb to the sign.",
      "choices": [
       "sign",
       "gate",
       "comb"
      ],
      "answer": "sign"
     },
     {
      "q": "Who did Zip see by the gate?",
      "line": "Zip saw a ghost by the gate.",
      "choices": [
       "ghost",
       "gnome",
       "lamb"
      ],
      "answer": "ghost"
     }
    ]
   },
   "review": "#/u18/review"
  });
})();
