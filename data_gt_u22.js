/* Unit 22 Big Endings (22.1 -tion, 22.2 -ture, 22.3 -ment) on the gem trail (Dec 2026). UFLI Foundations order after Prefixes, original content. Gold bells. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u22.js (#/u22/u221/hear ...). */
(function () {
  /* Songs: the lesson's spelling pattern (tch, dge, ar ...) is colored in each lyric word. */
  function FM(list) {
    /* '=word' entries (suffix and prefix units): color only those whole words, and only the suffix at the end (tower, holler stay plain). */
    const only = list.filter((f) => f[0] === '=').map((f) => f.slice(1));
    /* '<' marks a prefix unit (Unit 21): color only the prefix at the start (un in unlock, not in fun or uncle). */
    const pre = list.indexOf('<') >= 0;
    const L = list.filter((f) => f[0] !== '=' && f !== '<').sort((a, b) => b.length - a.length);
    return function (tok) {
      const s = String(tok).toLowerCase().replace(/[^a-z]/g, '');
      if (only.length && only.indexOf(s) < 0) return null;
      for (const f of L) {
        const i = only.length ? (pre ? (s.indexOf(f) === 0 ? 0 : -1) : (s.endsWith(f) ? s.length - f.length : -1)) : s.indexOf(f);
        if (i >= 0) { const o = {}; for (let k = 0; k < f.length; k++) o[i + k] = 1; return o; }
      }
      return null;
    };
  }
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
   "units": {
    "22": {
     "name": "Big Endings",
     "sounds": "-tion · -ture · -ment"
    }
   },
   "lessons": [
    {
     "key": "u221",
     "sentencePics": {
      "Frill set up a potion station.": "img/u221_p01.webp",
      "Try the motion potion!": "img/u221_p02.webp",
      "Frill has a lotion.": "img/sentpics/u221_lotion.webp",
      "He spun in every direction.": "img/u221_p04.webp"
     },
     "n": "22.1",
     "unit": 22,
     "name": "-tion",
     "cardTitle": "-tion",
     "storyTitle": "The Potion Station",
     "blurb": "The ending -tion says /shun/. Read the first part, then /shun/: act, action. Mo, motion. Sta, station.",
     "routine": {
      "songName": "Sing -tion"
     },
     "stopNames": {
      "meet": "Meet -tion"
     },
     "focus": [
      "tion"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "-tion",
     "keyword": "action",
     "meet": [
      {
       "who": "zip",
       "audio": "u22g_p_u221_m1",
       "word": "action",
       "chips": [
        "act",
        "action",
        "motion"
       ],
       "sayWords": ["act", "action", "motion"],
       "cap": "The ending -tion says /shun/.",
       "text": "The ending t, i, o, n says shun."
      },
      {
       "who": "frill",
       "audio": "u22g_p_u221_m2",
       "word": "station",
       "chips": [
        "station",
        "lotion",
        "potion"
       ],
       "sayWords": ["station", "lotion", "potion"],
       "cap": "Read the first part, then /shun/.",
       "text": "Read the first part, then finish with shun."
      },
      {
       "who": "zip",
       "audio": "u22g_p_u221_m3",
       "word": "motion",
       "chips": [
        "motion",
        "ocean",
        "lemon"
       ],
       "sayWords": ["motion", "ocean", "lemon"],
       "cap": "See t-i-o-n at the end? Say /shun/.",
       "text": "Motion ends in t, i, o, n, so it says shun. Ocean says shun too, but it is spelled another way. Lemon just ends with un. See t, i, o, n at the end? Say shun."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with /shun/?",
       "label": "potion",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like potion?",
       "items": [
        {
         "word": "potion",
         "answer": "yes"
        },
        {
         "word": "lemon",
         "answer": "no"
        },
        {
         "word": "station",
         "answer": "yes"
        },
        {
         "word": "kitten",
         "answer": "no"
        },
        {
         "word": "lotion",
         "answer": "yes"
        },
        {
         "word": "helmet",
         "answer": "no"
        }
       ],
       "pics": {
        "potion": "img/u22pics/potion.webp",
        "lemon": "img/u7pics/lemon.webp",
        "station": "img/u22pics/station.webp",
        "kitten": "img/u7pics/kitten.webp",
        "lotion": "img/u22pics/lotion.webp",
        "helmet": "img/u7pics/helmet.webp"
       }
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "station": "img/u22pics/station.webp",
        "lotion": "img/u22pics/lotion.webp",
        "potion": "img/u22pics/potion.webp",
        "vacation": "img/u22pics/vacation.webp",
        "direction": "img/u22pics/direction.webp",
        "invention": "img/u22pics/invention.webp"
       },
       "rounds": [
        {
         "answer": "station",
         "say": [
          "station"
         ],
         "choices": [
          "station",
          "lotion",
          "potion"
         ]
        },
        {
         "answer": "lotion",
         "say": [
          "lotion"
         ],
         "choices": [
          "lotion",
          "potion",
          "vacation"
         ]
        },
        {
         "answer": "potion",
         "say": [
          "potion"
         ],
         "choices": [
          "potion",
          "vacation",
          "direction"
         ]
        },
        {
         "answer": "vacation",
         "say": [
          "vacation"
         ],
         "choices": [
          "vacation",
          "direction",
          "invention"
         ]
        },
        {
         "answer": "direction",
         "say": [
          "direction"
         ],
         "choices": [
          "direction",
          "invention",
          "station"
         ]
        },
        {
         "answer": "invention",
         "say": [
          "invention"
         ],
         "choices": [
          "invention",
          "station",
          "lotion"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "action",
       "choices": [
        "action",
        "act",
        "fraction"
       ]
      },
      {
       "word": "motion",
       "choices": [
        "motion",
        "ocean",
        "lotion"
       ]
      },
      {
       "word": "station",
       "choices": [
        "station",
        "nation",
        "stash"
       ]
      },
      {
       "word": "lotion",
       "choices": [
        "lotion",
        "potion",
        "lemon"
       ]
      },
      {
       "word": "potion",
       "choices": [
        "potion",
        "motion",
        "pocket"
       ]
      }
     ],
     "bellWords": [
      "action",
      "motion",
      "station",
      "lotion",
      "potion",
      "fraction",
      "vacation",
      "direction",
      "collection",
      "invention",
      "reflection",
      "construction"
     ],
     "build": [
      {
       "word": "action",
       "a": "ac",
       "b": "tion",
       "altA": "ax",
       "altB": "shun"
      },
      {
       "word": "motion",
       "a": "mo",
       "b": "tion",
       "altA": "ma",
       "altB": "shun"
      },
      {
       "word": "station",
       "a": "sta",
       "b": "tion",
       "altA": "sto",
       "altB": "shun"
      },
      {
       "word": "lotion",
       "a": "lo",
       "b": "tion",
       "altA": "la",
       "altB": "shun"
      },
      {
       "word": "potion",
       "a": "po",
       "b": "tion",
       "altA": "pa",
       "altB": "shun"
      }
     ],
     "chains": [
      [
       "action",
       "fraction",
       "traction"
      ],
      [
       "motion",
       "lotion",
       "potion"
      ]
     ],
     "bins": [
      {
       "id": "tion",
       "label": "-tion"
      },
      {
       "id": "no",
       "label": "no ‑tion"
      }
     ],
     "sortPrompt": "Read the word. Does it end with -tion?",
     "sort": [
      {
       "word": "action",
       "bin": "tion"
      },
      {
       "word": "motion",
       "bin": "tion"
      },
      {
       "word": "station",
       "bin": "tion"
      },
      {
       "word": "lotion",
       "bin": "tion"
      },
      {
       "word": "ocean",
       "bin": "no"
      },
      {
       "word": "lemon",
       "bin": "no"
      },
      {
       "word": "button",
       "bin": "no"
      },
      {
       "word": "wagon",
       "bin": "no"
      }
     ],
     "fishLabel": "ends with -tion",
     "fishYes": [
      "action",
      "motion",
      "station",
      "lotion",
      "potion",
      "fraction"
     ],
     "fishNo": [
      "ocean",
      "lemon",
      "kitten",
      "button",
      "cotton",
      "wagon"
     ],
     "sentences": [
      {
       "text": "Frill set up a potion station.",
       "words": [
        "Frill",
        "set",
        "up",
        "a",
        "potion",
        "station."
       ]
      },
      {
       "text": "Try the motion potion!",
       "words": [
        "Try",
        "the",
        "motion",
        "potion!"
       ]
      },
      {
       "text": "Frill has a lotion.",
       "words": ["Frill", "has", "a", "lotion."]
      },
      {
       "text": "He spun in every direction.",
       "words": [
        "He",
        "spun",
        "in",
        "every",
        "direction."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "station": "img/u22pics/station.webp",
      "lotion": "img/u22pics/lotion.webp",
      "potion": "img/u22pics/potion.webp",
      "fraction": "img/u22pics/fraction.webp",
      "vacation": "img/u22pics/vacation.webp",
      "collection": "img/u22pics/collection.webp",
      "direction": "img/u22pics/direction.webp",
      "invention": "img/u22pics/invention.webp",
      "reflection": "img/u22pics/reflection.webp",
      "construction": "img/u22pics/construction.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u22/u221/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u22/u221/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u22/u221/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u22/u221/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u22/u221/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u22/u221/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u22/u221/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u22/u221/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u22/u221/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u22/u221/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u22/u221/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u22/u221/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u22/u221/check"
      }
     ],
     "story": [
      {
       "text": "Frill set up a potion station by the dock.",
       "words": [
        "Frill",
        "set",
        "up",
        "a",
        "potion",
        "station",
        "by",
        "the",
        "dock."
       ],
       "img": "img/u221_p01.webp",
       "audio": "audio/u221_s_1.mp3"
      },
      {
       "text": "\"Try the motion potion,\" said Frill. \"It is just lime juice.\"",
       "words": [
        "\"Try",
        "the",
        "motion",
        "potion,\"",
        "said",
        "Frill.",
        "\"It",
        "is",
        "just",
        "lime",
        "juice.\""
       ],
       "img": "img/u221_p02.webp",
       "audio": "audio/u221_s_2.mp3"
      },
      {
       "text": "Zip took one sip. Then his feet went into action!",
       "words": [
        "Zip",
        "took",
        "one",
        "sip.",
        "Then",
        "his",
        "feet",
        "went",
        "into",
        "action!"
       ],
       "img": "img/u221_p03.webp",
       "audio": "audio/u221_s_3.mp3"
      },
      {
       "text": "He spun in every direction and did a flip.",
       "words": [
        "He",
        "spun",
        "in",
        "every",
        "direction",
        "and",
        "did",
        "a",
        "flip."
       ],
       "img": "img/u221_p04.webp",
       "audio": "audio/u221_s_4.mp3"
      },
      {
       "text": "A crowd of crabs came to see the dance in motion.",
       "words": [
        "A",
        "crowd",
        "of",
        "crabs",
        "came",
        "to",
        "see",
        "the",
        "dance",
        "in",
        "motion."
       ],
       "img": "img/u221_p05.webp",
       "audio": "audio/u221_s_5.mp3"
      },
      {
       "text": "\"It is not magic,\" said Frill. \"Zip just likes to dance.\"",
       "words": [
        "\"It",
        "is",
        "not",
        "magic,\"",
        "said",
        "Frill.",
        "\"Zip",
        "just",
        "likes",
        "to",
        "dance.\""
       ],
       "img": "img/u221_p06.webp",
       "audio": "audio/u221_s_6.mp3"
      }
     ],
     "focusWords": [
      "action",
      "collection",
      "construction",
      "direction",
      "fraction",
      "invention",
      "location",
      "lotion",
      "motion",
      "nation",
      "potion",
      "reflection",
      "section",
      "station",
      "traction",
      "vacation"
     ]
    },
    {
     "key": "u222",
     "sentencePics": {
      "Zip wanted a picture of a sea creature.": "img/u222_p01.webp",
      "He set off on an adventure.": "img/u222_p02.webp",
      "Frill had a mixture of fruit and nuts.": "img/u222_p04.webp",
      "Zip got his picture after all.": "img/u222_p06.webp"
     },
     "n": "22.2",
     "unit": 22,
     "name": "-ture",
     "cardTitle": "-ture",
     "storyTitle": "The Picture Adventure",
     "blurb": "The ending -ture says /cher/. Read the first part, then /cher/: pic, picture. Na, nature. Ad, ven, adventure.",
     "routine": {
      "songName": "Sing -ture"
     },
     "stopNames": {
      "meet": "Meet -ture"
     },
     "focus": [
      "tion",
      "ture"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "-ture",
     "keyword": "picture",
     "meet": [
      {
       "who": "frill",
       "audio": "u22g_p_u222_m1",
       "word": "picture",
       "chips": [
        "picture",
        "nature",
        "capture"
       ],
       "sayWords": ["picture", "nature", "capture"],
       "cap": "The ending -ture says /cher/.",
       "text": "The ending t, u, r, e says cher. Read the first part, then cher."
      },
      {
       "who": "zip",
       "audio": "u22g_p_u222_m2",
       "word": "adventure",
       "chips": [
        "adventure",
        "creature",
        "furniture"
       ],
       "sayWords": ["adventure", "creature", "furniture"],
       "cap": "Read it part by part.",
       "text": "Read each part, and finish with cher."
      },
      {
       "who": "frill",
       "audio": "u22g_p_u222_m3",
       "word": "teacher",
       "chips": [
        "picture",
        "teacher",
        "catcher"
       ],
       "sayWords": ["picture", "teacher", "catcher"],
       "cap": "See t-u-r-e at the end? Say /cher/.",
       "text": "Picture ends in t, u, r, e, so it says cher. Teacher and catcher say cher too, but they are spelled another way. See t, u, r, e at the end? Say cher."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with /cher/?",
       "label": "picture",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like picture?",
       "items": [
        {
         "word": "picture",
         "answer": "yes"
        },
        {
         "word": "ladder",
         "answer": "no"
        },
        {
         "word": "creature",
         "answer": "yes"
        },
        {
         "word": "kitchen",
         "answer": "no"
        },
        {
         "word": "vulture",
         "answer": "yes"
        },
        {
         "word": "basket",
         "answer": "no"
        }
       ],
       "pics": {
        "picture": "img/u22pics/picture.webp",
        "ladder": "img/u9pics/ladder.webp",
        "creature": "img/u22pics/creature.webp",
        "kitchen": "img/u8pics/kitchen.webp",
        "vulture": "img/u22pics/vulture.webp",
        "basket": "img/u7pics/basket.webp"
       }
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "picture": "img/u22pics/picture.webp",
        "creature": "img/u22pics/creature.webp",
        "furniture": "img/u22pics/furniture.webp",
        "vulture": "img/u22pics/vulture.webp",
        "sculpture": "img/u22pics/sculpture.webp",
        "pasture": "img/u22pics/pasture.webp"
       },
       "rounds": [
        {
         "answer": "picture",
         "say": [
          "picture"
         ],
         "choices": [
          "picture",
          "creature",
          "furniture"
         ]
        },
        {
         "answer": "creature",
         "say": [
          "creature"
         ],
         "choices": [
          "creature",
          "furniture",
          "vulture"
         ]
        },
        {
         "answer": "furniture",
         "say": [
          "furniture"
         ],
         "choices": [
          "furniture",
          "vulture",
          "sculpture"
         ]
        },
        {
         "answer": "vulture",
         "say": [
          "vulture"
         ],
         "choices": [
          "vulture",
          "sculpture",
          "pasture"
         ]
        },
        {
         "answer": "sculpture",
         "say": [
          "sculpture"
         ],
         "choices": [
          "sculpture",
          "pasture",
          "picture"
         ]
        },
        {
         "answer": "pasture",
         "say": [
          "pasture"
         ],
         "choices": [
          "pasture",
          "picture",
          "creature"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "picture",
       "choices": [
        "picture",
        "pitcher",
        "mixture"
       ]
      },
      {
       "word": "nature",
       "choices": [
        "nature",
        "native",
        "capture"
       ]
      },
      {
       "word": "creature",
       "choices": [
        "creature",
        "creek",
        "feature"
       ]
      },
      {
       "word": "capture",
       "choices": [
        "capture",
        "captain",
        "pasture"
       ]
      },
      {
       "word": "mixture",
       "choices": [
        "mixture",
        "mixer",
        "picture"
       ]
      }
     ],
     "bellWords": [
      "picture",
      "nature",
      "creature",
      "capture",
      "mixture",
      "vulture",
      "furniture",
      "sculpture",
      "pasture",
      "puncture",
      "adventure",
      "fixture"
     ],
     "build": [
      {
       "word": "picture",
       "a": "pic",
       "b": "ture",
       "altA": "pac",
       "altB": "cher"
      },
      {
       "word": "nature",
       "a": "na",
       "b": "ture",
       "altA": "ne",
       "altB": "cher"
      },
      {
       "word": "capture",
       "a": "cap",
       "b": "ture",
       "altA": "cup",
       "altB": "cher"
      },
      {
       "word": "mixture",
       "a": "mix",
       "b": "ture",
       "altA": "max",
       "altB": "cher"
      },
      {
       "word": "pasture",
       "a": "pas",
       "b": "ture",
       "altA": "pos",
       "altB": "cher"
      }
     ],
     "chains": [
      [
       "picture",
       "mixture",
       "fixture"
      ],
      [
       "capture",
       "pasture",
       "posture"
      ]
     ],
     "bins": [
      {
       "id": "ture",
       "label": "-ture"
      },
      {
       "id": "tion",
       "label": "-tion"
      }
     ],
     "sortPrompt": "Read the word. Does it end with -ture or -tion?",
     "sort": [
      {
       "word": "picture",
       "bin": "ture"
      },
      {
       "word": "nature",
       "bin": "ture"
      },
      {
       "word": "capture",
       "bin": "ture"
      },
      {
       "word": "mixture",
       "bin": "ture"
      },
      {
       "word": "action",
       "bin": "tion"
      },
      {
       "word": "motion",
       "bin": "tion"
      },
      {
       "word": "station",
       "bin": "tion"
      },
      {
       "word": "lotion",
       "bin": "tion"
      }
     ],
     "fishLabel": "ends with -ture",
     "fishYes": [
      "picture",
      "nature",
      "capture",
      "mixture",
      "creature",
      "vulture"
     ],
     "fishNo": [
      "teacher",
      "catcher",
      "pitcher",
      "kitchen",
      "ladder",
      "winter"
     ],
     "sentences": [
      {
       "text": "Zip wanted a picture of a sea creature.",
       "words": [
        "Zip",
        "wanted",
        "a",
        "picture",
        "of",
        "a",
        "sea",
        "creature."
       ]
      },
      {
       "text": "He set off on an adventure.",
       "words": [
        "He",
        "set",
        "off",
        "on",
        "an",
        "adventure."
       ]
      },
      {
       "text": "Frill had a mixture of fruit and nuts.",
       "words": [
        "Frill",
        "had",
        "a",
        "mixture",
        "of",
        "fruit",
        "and",
        "nuts."
       ]
      },
      {
       "text": "Zip got his picture after all.",
       "words": [
        "Zip",
        "got",
        "his",
        "picture",
        "after",
        "all."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "picture": "img/u22pics/picture.webp",
      "creature": "img/u22pics/creature.webp",
      "furniture": "img/u22pics/furniture.webp",
      "mixture": "img/u22pics/mixture.webp",
      "sculpture": "img/u22pics/sculpture.webp",
      "vulture": "img/u22pics/vulture.webp",
      "pasture": "img/u22pics/pasture.webp",
      "puncture": "img/u22pics/puncture.webp",
      "capture": "img/u22pics/capture.webp",
      "adventure": "img/u22pics/adventure.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u22/u222/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u22/u222/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u22/u222/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u22/u222/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u22/u222/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u22/u222/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u22/u222/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u22/u222/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u22/u222/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u22/u222/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u22/u222/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u22/u222/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u22/u222/check"
      }
     ],
     "story": [
      {
       "text": "Zip wanted to take a picture of a rare sea creature.",
       "words": [
        "Zip",
        "wanted",
        "to",
        "take",
        "a",
        "picture",
        "of",
        "a",
        "rare",
        "sea",
        "creature."
       ],
       "img": "img/u222_p01.webp",
       "audio": "audio/u222_s_1.mp3"
      },
      {
       "text": "He packed a map and set off on an adventure.",
       "words": [
        "He",
        "packed",
        "a",
        "map",
        "and",
        "set",
        "off",
        "on",
        "an",
        "adventure."
       ],
       "img": "img/u222_p02.webp",
       "audio": "audio/u222_s_2.mp3"
      },
      {
       "text": "He waited in the reeds all day, but the creature did not come.",
       "words": [
        "He",
        "waited",
        "in",
        "the",
        "reeds",
        "all",
        "day,",
        "but",
        "the",
        "creature",
        "did",
        "not",
        "come."
       ],
       "img": "img/u222_p03.webp",
       "audio": "audio/u222_s_3.mp3"
      },
      {
       "text": "Then Frill came by with a mixture of fruit and nuts.",
       "words": [
        "Then",
        "Frill",
        "came",
        "by",
        "with",
        "a",
        "mixture",
        "of",
        "fruit",
        "and",
        "nuts."
       ],
       "img": "img/u222_p04.webp",
       "audio": "audio/u222_s_4.mp3"
      },
      {
       "text": "Pop! The creature came up. It wanted the snack, not a picture.",
       "words": [
        "Pop!",
        "The",
        "creature",
        "came",
        "up.",
        "It",
        "wanted",
        "the",
        "snack,",
        "not",
        "a",
        "picture."
       ],
       "img": "img/u222_p05.webp",
       "audio": "audio/u222_s_5.mp3"
      },
      {
       "text": "Zip got his picture after all: a happy creature with its mouth full.",
       "words": [
        "Zip",
        "got",
        "his",
        "picture",
        "after",
        "all:",
        "a",
        "happy",
        "creature",
        "with",
        "its",
        "mouth",
        "full."
       ],
       "img": "img/u222_p06.webp",
       "audio": "audio/u222_s_6.mp3"
      }
     ],
     "focusWords": [
      "action",
      "adventure",
      "capture",
      "creature",
      "culture",
      "denture",
      "direction",
      "feature",
      "fixture",
      "furniture",
      "lotion",
      "mixture",
      "motion",
      "nature",
      "pasture",
      "picture",
      "posture",
      "puncture",
      "sculpture",
      "station",
      "vacation",
      "vulture"
     ]
    },
    {
     "key": "u223",
     "sentencePics": {
      "Zip and Frill found band equipment.": "img/u223_p01.webp",
      "It was in the basement.": "img/u223_p01.webp",
      "The house shook with excitement.": "img/u223_p03.webp",
      "The crabs dance on the pavement.": "img/u223_p06.webp"
     },
     "n": "22.3",
     "unit": 22,
     "name": "-ment",
     "cardTitle": "-ment",
     "storyTitle": "The Basement Band",
     "blurb": "The ending -ment goes on a base word: pay, payment. Move, movement. Cover -ment and a real word is left.",
     "routine": {
      "songName": "Sing -ment"
     },
     "stopNames": {
      "meet": "Meet -ment"
     },
     "focus": [
      "ment",
      "tion",
      "ture"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "-ment",
     "keyword": "payment",
     "meet": [
      {
       "who": "zip",
       "audio": "u22g_p_u223_m1",
       "word": "payment",
       "chips": [
        "pay",
        "payment",
        "ship",
        "shipment"
       ],
       "sayWords": ["pay", "payment", "ship", "shipment"],
       "cap": "The ending -ment goes on a base word.",
       "text": "The ending m, e, n, t goes at the end of a base word. Read the base word, then ment."
      },
      {
       "who": "frill",
       "audio": "u22g_p_u223_m2",
       "word": "excitement",
       "chips": [
        "excite",
        "excitement",
        "move",
        "movement"
       ],
       "sayWords": ["excite", "excitement", "move", "movement"],
       "cap": "Keep the e, then add -ment.",
       "text": "The base word keeps its silent e. Then add ment."
      },
      {
       "who": "zip",
       "audio": "u22g_p_u223_m3",
       "word": "moment",
       "chips": [
        "payment",
        "moment",
        "cement"
       ],
       "sayWords": ["payment", "moment", "cement"],
       "cap": "Cover it. Is a real word left?",
       "text": "Cover ment, and pay is left. That is a real word. Moment: cover ment, and mo is left. Not a word, so moment is not a base word plus ment. Cement is the same."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with /ment/?",
       "label": "payment",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like payment?",
       "items": [
        {
         "word": "payment",
         "answer": "yes"
        },
        {
         "word": "magnet",
         "answer": "no"
        },
        {
         "word": "basement",
         "answer": "yes"
        },
        {
         "word": "helmet",
         "answer": "no"
        },
        {
         "word": "pavement",
         "answer": "yes"
        },
        {
         "word": "basket",
         "answer": "no"
        }
       ],
       "pics": {
        "payment": "img/u22pics/payment.webp",
        "magnet": "img/u7pics/magnet.webp",
        "basement": "img/u22pics/basement.webp",
        "helmet": "img/u7pics/helmet.webp",
        "pavement": "img/u22pics/pavement.webp",
        "basket": "img/u7pics/basket.webp"
       }
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "payment": "img/u22pics/payment.webp",
        "pavement": "img/u22pics/pavement.webp",
        "shipment": "img/u22pics/shipment.webp",
        "basement": "img/u22pics/basement.webp",
        "equipment": "img/u22pics/equipment.webp",
        "treatment": "img/u22pics/treatment.webp"
       },
       "rounds": [
        {
         "answer": "payment",
         "say": [
          "payment"
         ],
         "choices": [
          "payment",
          "pavement",
          "shipment"
         ]
        },
        {
         "answer": "pavement",
         "say": [
          "pavement"
         ],
         "choices": [
          "pavement",
          "shipment",
          "basement"
         ]
        },
        {
         "answer": "shipment",
         "say": [
          "shipment"
         ],
         "choices": [
          "shipment",
          "basement",
          "equipment"
         ]
        },
        {
         "answer": "basement",
         "say": [
          "basement"
         ],
         "choices": [
          "basement",
          "equipment",
          "treatment"
         ]
        },
        {
         "answer": "equipment",
         "say": [
          "equipment"
         ],
         "choices": [
          "equipment",
          "treatment",
          "payment"
         ]
        },
        {
         "answer": "treatment",
         "say": [
          "treatment"
         ],
         "choices": [
          "treatment",
          "payment",
          "pavement"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "payment",
       "choices": [
        "payment",
        "pavement",
        "pay"
       ]
      },
      {
       "word": "shipment",
       "choices": [
        "shipment",
        "ship",
        "equipment"
       ]
      },
      {
       "word": "movement",
       "choices": [
        "movement",
        "move",
        "moment"
       ]
      },
      {
       "word": "pavement",
       "choices": [
        "pavement",
        "pave",
        "payment"
       ]
      },
      {
       "word": "basement",
       "choices": [
        "basement",
        "base",
        "placement"
       ]
      }
     ],
     "bellWords": [
      "payment",
      "shipment",
      "movement",
      "pavement",
      "basement",
      "treatment",
      "excitement",
      "agreement",
      "amazement",
      "equipment",
      "pay",
      "ship"
     ],
     "build": [
      {
       "word": "payment",
       "a": "pay",
       "b": "ment",
       "altA": "play",
       "altB": "mint"
      },
      {
       "word": "shipment",
       "a": "ship",
       "b": "ment",
       "altA": "shop",
       "altB": "mint"
      },
      {
       "word": "movement",
       "a": "move",
       "b": "ment",
       "altA": "mov",
       "altB": "mint"
      },
      {
       "word": "pavement",
       "a": "pave",
       "b": "ment",
       "altA": "pav",
       "altB": "mint"
      },
      {
       "word": "basement",
       "a": "base",
       "b": "ment",
       "altA": "bas",
       "altB": "mint"
      }
     ],
     "chains": [
      [
       "pay",
       "payment",
       "pavement"
      ],
      [
       "ship",
       "shipment",
       "equipment"
      ]
     ],
     "bins": [
      {
       "id": "ment",
       "label": "base word"
      },
      {
       "id": "no",
       "label": "no base word"
      }
     ],
     "sortPrompt": "Read the word. Cover the ending. Is a real base word left?",
     "sort": [
      {
       "word": "payment",
       "bin": "ment"
      },
      {
       "word": "movement",
       "bin": "ment"
      },
      {
       "word": "basement",
       "bin": "ment"
      },
      {
       "word": "shipment",
       "bin": "ment"
      },
      {
       "word": "moment",
       "bin": "no"
      },
      {
       "word": "cement",
       "bin": "no"
      },
      {
       "word": "comment",
       "bin": "no"
      },
      {
       "word": "helmet",
       "bin": "no"
      }
     ],
     "fishLabel": "base word + -ment",
     "fishYes": [
      "payment",
      "shipment",
      "movement",
      "pavement",
      "basement",
      "treatment"
     ],
     "fishNo": [
      "moment",
      "cement",
      "helmet",
      "magnet",
      "comet",
      "basket"
     ],
     "sentences": [
      {
       "text": "Zip and Frill found band equipment.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "found",
        "band",
        "equipment."
       ]
      },
      {
       "text": "It was in the basement.",
       "words": [
        "It",
        "was",
        "in",
        "the",
        "basement."
       ]
      },
      {
       "text": "The house shook with excitement.",
       "words": [
        "The",
        "house",
        "shook",
        "with",
        "excitement."
       ]
      },
      {
       "text": "The crabs dance on the pavement.",
       "words": [
        "The",
        "crabs",
        "dance",
        "on",
        "the",
        "pavement."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "payment": "img/u22pics/payment.webp",
      "pavement": "img/u22pics/pavement.webp",
      "shipment": "img/u22pics/shipment.webp",
      "basement": "img/u22pics/basement.webp",
      "excitement": "img/u22pics/excitement.webp",
      "amazement": "img/u22pics/amazement.webp",
      "movement": "img/u22pics/movement.webp",
      "agreement": "img/u22pics/agreement.webp",
      "equipment": "img/u22pics/equipment.webp",
      "treatment": "img/u22pics/treatment.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u22/u223/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u22/u223/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u22/u223/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u22/u223/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u22/u223/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u22/u223/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u22/u223/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u22/u223/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u22/u223/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u22/u223/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u22/u223/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u22/u223/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u22/u223/check"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill found old band equipment in the basement.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "found",
        "old",
        "band",
        "equipment",
        "in",
        "the",
        "basement."
       ],
       "img": "img/u223_p01.webp",
       "audio": "audio/u223_s_1.mp3"
      },
      {
       "text": "Zip got a drum. Frill got a horn.",
       "words": [
        "Zip",
        "got",
        "a",
        "drum.",
        "Frill",
        "got",
        "a",
        "horn."
       ],
       "img": "img/u223_p02.webp",
       "audio": "audio/u223_s_2.mp3"
      },
      {
       "text": "They played, and the whole house shook with excitement.",
       "words": [
        "They",
        "played,",
        "and",
        "the",
        "whole",
        "house",
        "shook",
        "with",
        "excitement."
       ],
       "img": "img/u223_p03.webp",
       "audio": "audio/u223_s_3.mp3"
      },
      {
       "text": "The neighbors came to the door in amazement.",
       "words": [
        "The",
        "neighbors",
        "came",
        "to",
        "the",
        "door",
        "in",
        "amazement."
       ],
       "img": "img/u223_p04.webp",
       "audio": "audio/u223_s_4.mp3"
      },
      {
       "text": "\"Can we join?\" they asked. \"Yes, and no payment needed!\" said Zip.",
       "words": [
        "\"Can",
        "we",
        "join?\"",
        "they",
        "asked.",
        "\"Yes,",
        "and",
        "no",
        "payment",
        "needed!\"",
        "said",
        "Zip."
       ],
       "img": "img/u223_p05.webp",
       "audio": "audio/u223_s_5.mp3"
      },
      {
       "text": "Now the basement band plays each Sunday, and crabs dance on the pavement.",
       "words": [
        "Now",
        "the",
        "basement",
        "band",
        "plays",
        "each",
        "Sunday,",
        "and",
        "crabs",
        "dance",
        "on",
        "the",
        "pavement."
       ],
       "img": "img/u223_p06.webp",
       "audio": "audio/u223_s_6.mp3"
      }
     ],
     "focusWords": [
      "action",
      "adventure",
      "agreement",
      "amazement",
      "basement",
      "employment",
      "enjoyment",
      "equipment",
      "excitement",
      "improvement",
      "motion",
      "movement",
      "nature",
      "pavement",
      "payment",
      "picture",
      "placement",
      "shipment",
      "statement",
      "station",
      "treatment",
      "vacation"
     ]
    }
   ],
   "themes": {
    "22": {
     "unit": 22,
     "name": "Big Endings",
     "sounds": "-tion · -ture · -ment",
     "shape": "bell",
     "bellImg": "img/u22-bell.webp",
     "opening": "img/u22-cheer.webp",
     "wide": "img/u22-trail-wide.webp",
     "phone": "img/u22-trail-phone.webp",
     "cheer": "img/u22-cheer.webp",
     "cheerPhone": "img/u22-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#d4a017"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the ending"
     },
     "intro": "Unit 22. Big Endings. Tap a lesson.",
     "wideP": [
      [
       40,
       80
      ],
      [
       24,
       89
      ],
      [
       9,
       79
      ],
      [
       8,
       60
      ],
      [
       38,
       57
      ],
      [
       60,
       80
      ],
      [
       78,
       89
      ],
      [
       93,
       70
      ],
      [
       80,
       52
      ],
      [
       73,
       40
      ]
     ],
     "phoneP": [
      [
       30,
       64
      ],
      [
       11,
       76
      ],
      [
       26,
       90
      ],
      [
       50,
       93
      ],
      [
       75,
       90
      ],
      [
       91,
       76
      ],
      [
       70,
       64
      ],
      [
       26,
       53
      ],
      [
       16,
       46
      ],
      [
       50,
       35
      ]
     ],
     "frillPhone": [
      63,
      10,
      91,
      36
     ],
     "frillWide": [
      35,
      4,
      50,
      47
     ],
     "bell": "#d4a017",
     "bellDark": "#8a6508",
     "bellSoft": "#f8ecc4",
     "bellName": "gold",
     "trail": "infinity",
     "openingAlt": "Zip and Frill wave beside two gold bells on a wooden arch. A sandy path makes a big figure eight around a pond and a flower bed.",
     "zipWide": [
      17,
      4,
      35,
      48
     ],
     "zipPhone": [
      10,
      9,
      40,
      36
     ]
    }
   },
   "songs": {
    "u221": {
     "src": null,
     "cutEnd": null,
     "title": "Motion Potion",
     "cover": {
      "src": "img/u221-song-cover.jpg",
      "alt": "Zip spins in a happy dance on the dock while Frill claps beside her juice stand"
     },
     "letters": [],
     "pics": {
      "potion": {
       "src": "img/u22pics/potion.webp",
       "alt": "potion"
      },
      "direction": {
       "src": "img/u22pics/direction.webp",
       "alt": "direction"
      },
      "station": {
       "src": "img/u22pics/station.webp",
       "alt": "station"
      },
      "lotion": {
       "src": "img/u22pics/lotion.webp",
       "alt": "lotion"
      },
      "vacation": {
       "src": "img/u22pics/vacation.webp",
       "alt": "vacation"
      }
     },
     "lyrics": [
      {
       "text": "Motion, potion, action! Dance in every direction! (Hey!)",
       "at": 0,
       "pics": [
        "potion",
        "direction"
       ]
      },
      {
       "text": "When you see /tion/ at the end, it says /shun/! (/shun/!)",
       "at": 5,
       "pics": []
      },
      {
       "text": "Frill set up a potion station by the dock, (Sip!)",
       "at": 10,
       "pics": [
        "station"
       ]
      },
      {
       "text": "One sip, and my feet went into action round the clock! (Cha cha!)",
       "at": 15,
       "pics": []
      },
      {
       "text": "Motion, potion, action! Dance in every direction! (Hey!)",
       "at": 20,
       "pics": [
        "potion",
        "direction"
       ]
      },
      {
       "text": "When you see /tion/ at the end, it says /shun/! (/shun/!)",
       "at": 25,
       "pics": []
      }
     ],
     marks: FM([
      "tion",
      "=action",
      "=collection",
      "=construction",
      "=direction",
      "=fraction",
      "=invention",
      "=location",
      "=lotion",
      "=motion",
      "=nation",
      "=potion",
      "=reflection",
      "=section",
      "=station",
      "=traction",
      "=vacation"
     ])
    },
    "u222": {
     "src": null,
     "cutEnd": null,
     "title": "Picture This",
     "cover": {
      "src": "img/u222-song-cover.jpg",
      "alt": "A round spotted sea creature pops out of the water for a bowl of snacks while Frill laughs and Zip grabs his camera"
     },
     "letters": [],
     "pics": {
      "picture": {
       "src": "img/u22pics/picture.webp",
       "alt": "picture"
      },
      "creature": {
       "src": "img/u22pics/creature.webp",
       "alt": "creature"
      },
      "adventure": {
       "src": "img/u22pics/adventure.webp",
       "alt": "adventure"
      },
      "mixture": {
       "src": "img/u22pics/mixture.webp",
       "alt": "mixture"
      },
      "capture": {
       "src": "img/u22pics/capture.webp",
       "alt": "capture"
      }
     },
     "lyrics": [
      {
       "text": "Picture, nature, creature, capture, off on an adventure! (Woo!)",
       "at": 0,
       "pics": [
        "picture",
        "creature",
        "adventure"
       ]
      },
      {
       "text": "When /ture/ is at the end, it says /cher/! (/cher/!)",
       "at": 5,
       "pics": []
      },
      {
       "text": "I sat in the reeds all day for a picture of a creature, (Shh!)",
       "at": 10,
       "pics": [
        "picture"
       ]
      },
      {
       "text": "It came up for the snack mixture. Snacks are the main feature! (Crunch!)",
       "at": 15,
       "pics": [
        "mixture"
       ]
      },
      {
       "text": "Picture, nature, creature, capture, off on an adventure! (Woo!)",
       "at": 20,
       "pics": [
        "picture",
        "creature",
        "adventure"
       ]
      },
      {
       "text": "When /ture/ is at the end, it says /cher/! (/cher/!)",
       "at": 25,
       "pics": []
      }
     ],
     marks: FM([
      "tion",
      "ture",
      "=action",
      "=adventure",
      "=capture",
      "=creature",
      "=culture",
      "=denture",
      "=direction",
      "=feature",
      "=fixture",
      "=furniture",
      "=lotion",
      "=mixture",
      "=motion",
      "=nature",
      "=pasture",
      "=picture",
      "=posture",
      "=puncture",
      "=sculpture",
      "=station",
      "=vacation",
      "=vulture"
     ])
    },
    "u223": {
     "src": null,
     "cutEnd": null,
     "title": "Basement Band",
     "cover": {
      "src": "img/u223-song-cover.jpg",
      "alt": "Zip bangs a big drum and Frill blows a horn in a basement full of flying music notes"
     },
     "letters": [],
     "pics": {
      "payment": {
       "src": "img/u22pics/payment.webp",
       "alt": "payment"
      },
      "excitement": {
       "src": "img/u22pics/excitement.webp",
       "alt": "excitement"
      },
      "equipment": {
       "src": "img/u22pics/equipment.webp",
       "alt": "equipment"
      },
      "basement": {
       "src": "img/u22pics/basement.webp",
       "alt": "basement"
      },
      "amazement": {
       "src": "img/u22pics/amazement.webp",
       "alt": "amazement"
      }
     },
     "lyrics": [
      {
       "text": "Payment? No payment! Just movement and excitement! (Oh yeah!)",
       "at": 0,
       "pics": [
        "payment",
        "excitement"
       ]
      },
      {
       "text": "Put /ment/ on a base word, and the house will shake! (Shake!)",
       "at": 5,
       "pics": []
      },
      {
       "text": "We found some old equipment way down in the basement, (Down low!)",
       "at": 10,
       "pics": [
        "equipment",
        "basement"
       ]
      },
      {
       "text": "The neighbors came in amazement. Now they dance on the pavement! (Clap, clap!)",
       "at": 15,
       "pics": [
        "amazement"
       ]
      },
      {
       "text": "Payment? No payment! Just movement and excitement! (Oh yeah!)",
       "at": 20,
       "pics": [
        "payment",
        "excitement"
       ]
      },
      {
       "text": "Put /ment/ on a base word, and the house will shake! (Shake!)",
       "at": 25,
       "pics": []
      }
     ],
     marks: FM([
      "ment",
      "tion",
      "ture",
      "=action",
      "=adventure",
      "=agreement",
      "=amazement",
      "=basement",
      "=employment",
      "=enjoyment",
      "=equipment",
      "=excitement",
      "=improvement",
      "=motion",
      "=movement",
      "=nature",
      "=pavement",
      "=payment",
      "=picture",
      "=placement",
      "=shipment",
      "=statement",
      "=station",
      "=treatment",
      "=vacation"
     ])
    }
   },
   "kind": {
    "u221": "suffix",
    "u222": "suffix",
    "u223": "suffix"
   },
   "ask": {
    "u221": [
     {
      "q": "What was in the motion potion?",
      "line": "\"Try the motion potion,\" said Frill. \"It is just lime juice.\"",
      "choices": [
       "lime juice",
       "magic",
       "sea water"
      ],
      "answer": "lime juice"
     },
     {
      "q": "Why did Zip dance?",
      "line": "\"It is not magic,\" said Frill. \"Zip just likes to dance.\"",
      "choices": [
       "He likes to dance",
       "It was magic",
       "A crab told him to"
      ],
      "answer": "He likes to dance"
     }
    ],
    "u222": [
     {
      "q": "What did Zip want a picture of?",
      "line": "Zip wanted to take a picture of a rare sea creature.",
      "choices": [
       "a sea creature",
       "a crab",
       "a boat"
      ],
      "answer": "a sea creature"
     },
     {
      "q": "What made the creature come up?",
      "line": "Pop! The creature came up. It wanted the snack, not a picture.",
      "choices": [
       "the snack",
       "the map",
       "the picture"
      ],
      "answer": "the snack"
     }
    ],
    "u223": [
     {
      "q": "Where did they find the band equipment?",
      "line": "Zip and Frill found old band equipment in the basement.",
      "choices": [
       "in the basement",
       "on the beach",
       "in a boat"
      ],
      "answer": "in the basement"
     },
     {
      "q": "What did Zip say about payment?",
      "line": "\"Can we join?\" they asked. \"Yes, and no payment needed!\" said Zip.",
      "choices": [
       "No payment needed",
       "Pay ten shells",
       "Pay at the door"
      ],
      "answer": "No payment needed"
     }
    ]
   },
   "review": "#/u22/review"
  });
})();
