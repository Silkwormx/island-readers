/* Unit 19 Suffixes (19.1 -er, -est, 19.2 -ly, -ful) on the gem trail (Dec 2026). UFLI Foundations order after Silent Letters, original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u19.js (#/u19/u191/hear ...). */
(function () {
  /* Songs: the lesson's spelling pattern (tch, dge, ar ...) is colored in each lyric word. */
  function FM(list) {
    /* '=word' entries (suffix units): color only those whole words, and only the suffix at the end (tower, holler stay plain). */
    const only = list.filter((f) => f[0] === '=').map((f) => f.slice(1));
    const L = list.filter((f) => f[0] !== '=').sort((a, b) => b.length - a.length);
    return function (tok) {
      const s = String(tok).toLowerCase().replace(/[^a-z]/g, '');
      if (only.length && only.indexOf(s) < 0) return null;
      for (const f of L) {
        const i = only.length ? (s.endsWith(f) ? s.length - f.length : -1) : s.indexOf(f);
        if (i >= 0) { const o = {}; for (let k = 0; k < f.length; k++) o[i + k] = 1; return o; }
      }
      return null;
    };
  }
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
   "units": {
    "19": {
     "name": "Suffixes",
     "sounds": "-er · -est · -ly · -ful"
    }
   },
   "lessons": [
    {
     "key": "u191",
     "n": "19.1",
     "unit": 19,
     "name": "-er, -est",
     "cardTitle": "-er, -est",
     "storyTitle": "The Tallest Tower",
     "blurb": "A suffix is a word part at the end of a word. -er compares two things, as in taller. -est compares three or more, as in tallest.",
     "routine": {
      "songName": "Sing and hear -er and -est"
     },
     "stopNames": {
      "meet": "Meet -er and -est",
      "sort": "Finish the sentence"
     },
     "focus": [
      "est",
      "er"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "-er and -est",
     "keyword": "taller",
     "meet": [
      {
       "who": "zip",
       "audio": "u19g_p_u191_m1",
       "word": "taller",
       "chips": [
        "tall",
        "taller"
       ],
       "sayWords": ["tall", "taller"],
       "cap": "Tall, taller. -er compares two things.",
       "text": "Add the suffix -er to compare two things. My tower is taller than yours."
      },
      {
       "who": "frill",
       "audio": "u19g_p_u191_m2",
       "big": "-est",
       "chips": [
        "tall",
        "taller",
        "tallest"
       ],
       "sayWords": ["tall", "taller", "tallest"],
       "cap": "-est compares three or more.",
       "text": "Add the suffix -est, as in tallest, to compare three or more things. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u19g_p_u191_m3",
       "word": "fastest",
       "chips": [
        "fast",
        "faster",
        "fastest"
       ],
       "sayWords": ["fast", "faster", "fastest"],
       "cap": "Read the base word, then the suffix.",
       "text": "Read the base word first, then the suffix."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with -est?",
       "label": "-est",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like tallest?",
       "items": [
        {
         "word": "tallest",
         "answer": "yes"
        },
        {
         "word": "taller",
         "answer": "no"
        },
        {
         "word": "fastest",
         "answer": "yes"
        },
        {
         "word": "faster",
         "answer": "no"
        },
        {
         "word": "longest",
         "answer": "yes"
        },
        {
         "word": "longer",
         "answer": "no"
        }
       ]
      },
      {
       "type": "pick",
       "answer": "word",
       "title": "Pick the word",
       "prompt": "Look at the picture. Tap the word that matches.",
       "line": "Look at the picture. Tap the word that matches.",
       "pics": {
        "taller": "img/u19pics/taller.webp",
        "tallest": "img/u19pics/tallest.webp",
        "longer": "img/u19pics/longer.webp",
        "longest": "img/u19pics/longest.webp",
        "smaller": "img/u19pics/smaller.webp",
        "smallest": "img/u19pics/smallest.webp",
        "tall": "img/u19pics/taller.webp",
        "long": "img/u19pics/longer.webp",
        "small": "img/u19pics/smaller.webp"
       },
       "rounds": [
        {
         "answer": "taller",
         "choices": [
          "tall",
          "taller",
          "tallest"
         ]
        },
        {
         "answer": "tallest",
         "choices": [
          "tall",
          "taller",
          "tallest"
         ]
        },
        {
         "answer": "longer",
         "choices": [
          "long",
          "longer",
          "longest"
         ]
        },
        {
         "answer": "longest",
         "choices": [
          "long",
          "longer",
          "longest"
         ]
        },
        {
         "answer": "smaller",
         "choices": [
          "small",
          "smaller",
          "smallest"
         ]
        },
        {
         "answer": "smallest",
         "choices": [
          "small",
          "smaller",
          "smallest"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "taller",
       "choices": [
        "taller",
        "tallest",
        "tall"
       ]
      },
      {
       "word": "faster",
       "choices": [
        "faster",
        "fastest",
        "fast"
       ]
      },
      {
       "word": "longest",
       "choices": [
        "longest",
        "longer",
        "long"
       ]
      },
      {
       "word": "smaller",
       "choices": [
        "smaller",
        "smallest",
        "small"
       ]
      },
      {
       "word": "louder",
       "choices": [
        "louder",
        "loudest",
        "loud"
       ]
      }
     ],
     "bellWords": [
      "taller",
      "faster",
      "longest",
      "smaller",
      "louder",
      "coldest",
      "darker",
      "softest",
      "tallest",
      "fastest",
      "longer",
      "smallest"
     ],
     "build": [
      {
       "word": "taller",
       "a": "tall",
       "b": "er",
       "altA": "tell",
       "altB": "est"
      },
      {
       "word": "fastest",
       "a": "fast",
       "b": "est",
       "altA": "fist",
       "altB": "er"
      },
      {
       "word": "longer",
       "a": "long",
       "b": "er",
       "altA": "lung",
       "altB": "est"
      },
      {
       "word": "smallest",
       "a": "small",
       "b": "est",
       "altA": "smell",
       "altB": "er"
      },
      {
       "word": "louder",
       "a": "loud",
       "b": "er",
       "altA": "lid",
       "altB": "est"
      }
     ],
     "chains": [
      [
       "tall",
       "taller",
       "tallest"
      ],
      [
       "fast",
       "faster",
       "fastest"
      ]
     ],
     "finish": {
      "title": "Finish the sentence",
      "prompt": "Read the sentence. Tap the word that fits.",
      "items": [
       {
        "text": "The dog is ___ than the cat.",
        "answer": "faster",
        "choices": [
         "faster",
         "fastest"
        ]
       },
       {
        "text": "Frill is the ___ of the three crabs.",
        "answer": "fastest",
        "choices": [
         "faster",
         "fastest"
        ]
       },
       {
        "text": "My tower is ___ than yours.",
        "answer": "taller",
        "choices": [
         "taller",
         "tallest"
        ]
       },
       {
        "text": "That is the ___ tower of all.",
        "answer": "tallest",
        "choices": [
         "taller",
         "tallest"
        ]
       },
       {
        "text": "This scarf is ___ than that scarf.",
        "answer": "longer",
        "choices": [
         "longer",
         "longest"
        ]
       },
       {
        "text": "This is the ___ scarf of the three.",
        "answer": "longest",
        "choices": [
         "longer",
         "longest"
        ]
       },
       {
        "text": "This shell is ___ than that shell.",
        "answer": "smaller",
        "choices": [
         "smaller",
         "smallest"
        ]
       },
       {
        "text": "This is the ___ shell of all.",
        "answer": "smallest",
        "choices": [
         "smaller",
         "smallest"
        ]
       }
      ]
     },
     "bins": [
      {
       "id": "er",
       "label": "-er  two"
      },
      {
       "id": "est",
       "label": "-est  three or more"
      }
     ],
     "sortPrompt": "Read the word. Does it end with -er or -est?",
     "sort": [
      {
       "word": "taller",
       "bin": "er"
      },
      {
       "word": "faster",
       "bin": "er"
      },
      {
       "word": "longer",
       "bin": "er"
      },
      {
       "word": "louder",
       "bin": "er"
      },
      {
       "word": "tallest",
       "bin": "est"
      },
      {
       "word": "fastest",
       "bin": "est"
      },
      {
       "word": "longest",
       "bin": "est"
      },
      {
       "word": "coldest",
       "bin": "est"
      }
     ],
     "fishLabel": "ends with -er or -est",
     "fishYes": [
      "taller",
      "tallest",
      "faster",
      "fastest",
      "longer",
      "longest",
      "smaller",
      "smallest",
      "louder",
      "coldest"
     ],
     "fishNo": [
      "tall",
      "fast",
      "long",
      "small",
      "loud",
      "cold"
     ],
     "sentences": [
      {
       "text": "Zip built a tall sand tower.",
       "words": [
        "Zip",
        "built",
        "a",
        "tall",
        "sand",
        "tower."
       ]
      },
      {
       "text": "Frill built a taller one.",
       "img": "img/u191_p02.webp",
       "words": [
        "Frill",
        "built",
        "a",
        "taller",
        "one."
       ]
      },
      {
       "text": "A crab built the tallest tower of all.",
       "img": "img/u191_p03.webp",
       "words": [
        "A",
        "crab",
        "built",
        "the",
        "tallest",
        "tower",
        "of",
        "all."
       ]
      },
      {
       "text": "The crab has the loudest laugh.",
       "img": "img/u191_p06.webp",
       "words": [
        "The",
        "crab",
        "has",
        "the",
        "loudest",
        "laugh."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "taller": "img/u19pics/taller.webp",
      "tallest": "img/u19pics/tallest.webp",
      "faster": "img/u19pics/faster.webp",
      "fastest": "img/u19pics/fastest.webp",
      "longer": "img/u19pics/longer.webp",
      "longest": "img/u19pics/longest.webp",
      "smaller": "img/u19pics/smaller.webp",
      "smallest": "img/u19pics/smallest.webp",
      "louder": "img/u19pics/louder.webp",
      "coldest": "img/u19pics/coldest.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u19/u191/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u19/u191/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u19/u191/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u19/u191/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u19/u191/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u19/u191/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u19/u191/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u19/u191/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u19/u191/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u19/u191/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u19/u191/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u19/u191/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u19/u191/check"
      }
     ],
     "story": [
      {
       "text": "Zip built a tall sand tower.",
       "words": [
        "Zip",
        "built",
        "a",
        "tall",
        "sand",
        "tower."
       ],
       "img": "img/u191_p01.webp",
       "audio": "audio/u191_s_1.mp3"
      },
      {
       "text": "Frill built a taller one, with shells on top.",
       "words": [
        "Frill",
        "built",
        "a",
        "taller",
        "one,",
        "with",
        "shells",
        "on",
        "top."
       ],
       "img": "img/u191_p02.webp",
       "audio": "audio/u191_s_2.mp3"
      },
      {
       "text": "Then a crab built the tallest tower of all!",
       "words": [
        "Then",
        "a",
        "crab",
        "built",
        "the",
        "tallest",
        "tower",
        "of",
        "all!"
       ],
       "img": "img/u191_p03.webp",
       "audio": "audio/u191_s_3.mp3"
      },
      {
       "text": "\"That is the fastest crab on the beach,\" said Zip.",
       "words": [
        "\"That",
        "is",
        "the",
        "fastest",
        "crab",
        "on",
        "the",
        "beach,\"",
        "said",
        "Zip."
       ],
       "img": "img/u191_p04.webp",
       "audio": "audio/u191_s_4.mp3"
      },
      {
       "text": "The wind got stronger, and the towers got smaller.",
       "words": [
        "The",
        "wind",
        "got",
        "stronger,",
        "and",
        "the",
        "towers",
        "got",
        "smaller."
       ],
       "img": "img/u191_p05.webp",
       "audio": "audio/u191_s_5.mp3"
      },
      {
       "text": "Now the crab has the smallest tower and the loudest laugh.",
       "words": [
        "Now",
        "the",
        "crab",
        "has",
        "the",
        "smallest",
        "tower",
        "and",
        "the",
        "loudest",
        "laugh."
       ],
       "img": "img/u191_p06.webp",
       "audio": "audio/u191_s_6.mp3"
      }
     ],
     "focusWords": [
      "taller",
      "tallest",
      "faster",
      "fastest",
      "longer",
      "longest",
      "smaller",
      "smallest",
      "louder",
      "loudest",
      "colder",
      "coldest",
      "darker",
      "darkest",
      "softer",
      "softest",
      "stronger",
      "strongest",
      "quicker",
      "quickest",
      "prouder"
     ]
    },
    {
     "key": "u192",
     "n": "19.2",
     "unit": 19,
     "name": "-ly, -ful",
     "cardTitle": "-ly, -ful",
     "storyTitle": "The Helpful Gull",
     "blurb": "-ly tells how something is done, as in slowly and softly. -ful means full of, as in helpful and careful.",
     "routine": {
      "songName": "Sing and hear -ly and -ful"
     },
     "stopNames": {
      "meet": "Meet -ly and -ful",
      "sort": "Finish the sentence"
     },
     "focus": [
      "ful",
      "ly"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "-ly and -ful",
     "keyword": "helpful",
     "meet": [
      {
       "who": "zip",
       "audio": "u19g_p_u192_m1",
       "word": "slowly",
       "chips": [
        "slow",
        "slowly"
       ],
       "sayWords": ["slow", "slowly"],
       "cap": "Slow, slowly. -ly tells how.",
       "text": "Add the suffix -ly to tell how something is done. The turtle walks slowly."
      },
      {
       "who": "frill",
       "audio": "u19g_p_u192_m2",
       "big": "-ful",
       "chips": [
        "help",
        "helpful",
        "care",
        "careful"
       ],
       "sayWords": ["help", "helpful", "care", "careful"],
       "cap": "-ful means full of.",
       "text": "The suffix -ful means full of. A helpful friend is full of help. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u19g_p_u192_m3",
       "word": "quickly",
       "chips": [
        "quickly",
        "playful",
        "loudly",
        "thankful"
       ],
       "sayWords": ["quickly", "playful", "loudly", "thankful"],
       "cap": "Read the base word, then the suffix.",
       "text": "Read the base word first, then the suffix."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with -ful?",
       "label": "-ful",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like helpful?",
       "items": [
        {
         "word": "helpful",
         "answer": "yes"
        },
        {
         "word": "slowly",
         "answer": "no"
        },
        {
         "word": "careful",
         "answer": "yes"
        },
        {
         "word": "quickly",
         "answer": "no"
        },
        {
         "word": "playful",
         "answer": "yes"
        },
        {
         "word": "loudly",
         "answer": "no"
        }
       ]
      },
      {
       "type": "pick",
       "answer": "word",
       "title": "Pick the word",
       "prompt": "Look at the picture. Tap the word that matches.",
       "line": "Look at the picture. Tap the word that matches.",
       "pics": {
        "slowly": "img/u19pics/slowly.webp",
        "quickly": "img/u19pics/quickly.webp",
        "softly": "img/u19pics/softly.webp",
        "loudly": "img/u19pics/loudly.webp",
        "sadly": "img/u19pics/sadly.webp",
        "helpful": "img/u19pics/helpful.webp",
        "slow": "img/u19pics/slowly.webp",
        "quick": "img/u19pics/quickly.webp",
        "soft": "img/u19pics/softly.webp",
        "loud": "img/u19pics/loudly.webp",
        "sad": "img/u19pics/sadly.webp",
        "help": "img/u19pics/helpful.webp"
       },
       "rounds": [
        {
         "answer": "slowly",
         "choices": [
          "slow",
          "slowly"
         ]
        },
        {
         "answer": "quickly",
         "choices": [
          "quick",
          "quickly"
         ]
        },
        {
         "answer": "softly",
         "choices": [
          "soft",
          "softly"
         ]
        },
        {
         "answer": "loudly",
         "choices": [
          "loud",
          "loudly"
         ]
        },
        {
         "answer": "sadly",
         "choices": [
          "sad",
          "sadly"
         ]
        },
        {
         "answer": "helpful",
         "choices": [
          "help",
          "helpful"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "slowly",
       "choices": [
        "slowly",
        "slow",
        "slower"
       ]
      },
      {
       "word": "quickly",
       "choices": [
        "quickly",
        "quick",
        "quicker"
       ]
      },
      {
       "word": "softly",
       "choices": [
        "softly",
        "soft",
        "softer"
       ]
      },
      {
       "word": "loudly",
       "choices": [
        "loudly",
        "loud",
        "louder"
       ]
      },
      {
       "word": "helpful",
       "choices": [
        "helpful",
        "help",
        "helper"
       ]
      }
     ],
     "bellWords": [
      "slowly",
      "quickly",
      "softly",
      "loudly",
      "helpful",
      "careful",
      "playful",
      "thankful",
      "sadly",
      "cheerful",
      "slow",
      "help"
     ],
     "build": [
      {
       "word": "slowly",
       "a": "slow",
       "b": "ly",
       "altA": "slew",
       "altB": "ful"
      },
      {
       "word": "helpful",
       "a": "help",
       "b": "ful",
       "altA": "held",
       "altB": "ly"
      },
      {
       "word": "quickly",
       "a": "quick",
       "b": "ly",
       "altA": "quack",
       "altB": "ful"
      },
      {
       "word": "careful",
       "a": "care",
       "b": "ful",
       "altA": "core",
       "altB": "ly"
      },
      {
       "word": "playful",
       "a": "play",
       "b": "ful",
       "altA": "plan",
       "altB": "ly"
      }
     ],
     "chains": [
      [
       "slow",
       "slowly",
       "quickly"
      ],
      [
       "help",
       "helpful",
       "careful"
      ]
     ],
     "finish": {
      "title": "Finish the sentence",
      "prompt": "Read the sentence. Tap the word that fits.",
      "items": [
       {
        "text": "The turtle walks ___.",
        "answer": "slowly",
        "choices": [
         "slow",
         "slowly"
        ]
       },
       {
        "text": "The boy runs ___.",
        "answer": "quickly",
        "choices": [
         "quick",
         "quickly"
        ]
       },
       {
        "text": "The mom sings ___ to the baby.",
        "answer": "softly",
        "choices": [
         "soft",
         "softly"
        ]
       },
       {
        "text": "The boy yells ___.",
        "answer": "loudly",
        "choices": [
         "loud",
         "loudly"
        ]
       },
       {
        "text": "The boy is sad, so he walks ___.",
        "answer": "sadly",
        "choices": [
         "sad",
         "sadly"
        ]
       },
       {
        "text": "The boy is ___ to the man.",
        "answer": "helpful",
        "choices": [
         "help",
         "helpful"
        ]
       },
       {
        "text": "The boy is ___ with the cups.",
        "answer": "careful",
        "choices": [
         "care",
         "careful"
        ]
       },
       {
        "text": "The dog is ___.",
        "answer": "playful",
        "choices": [
         "play",
         "playful"
        ]
       }
      ]
     },
     "bins": [
      {
       "id": "ly",
       "label": "-ly  how"
      },
      {
       "id": "ful",
       "label": "-ful  full of"
      }
     ],
     "sortPrompt": "Read the word. Does it end with -ly or -ful?",
     "sort": [
      {
       "word": "slowly",
       "bin": "ly"
      },
      {
       "word": "quickly",
       "bin": "ly"
      },
      {
       "word": "softly",
       "bin": "ly"
      },
      {
       "word": "loudly",
       "bin": "ly"
      },
      {
       "word": "helpful",
       "bin": "ful"
      },
      {
       "word": "careful",
       "bin": "ful"
      },
      {
       "word": "playful",
       "bin": "ful"
      },
      {
       "word": "thankful",
       "bin": "ful"
      }
     ],
     "fishLabel": "ends with -ly or -ful",
     "fishYes": [
      "slowly",
      "quickly",
      "softly",
      "loudly",
      "sadly",
      "helpful",
      "careful",
      "playful",
      "cheerful",
      "thankful"
     ],
     "fishNo": [
      "slow",
      "quick",
      "help",
      "care",
      "play",
      "thank"
     ],
     "sentences": [
      {
       "text": "A gull flew slowly over the dock.",
       "img": "img/u192_p01.webp",
       "words": [
        "A",
        "gull",
        "flew",
        "slowly",
        "over",
        "the",
        "dock."
       ]
      },
      {
       "text": "It was a helpful gull.",
       "img": "img/u192_p02.webp",
       "words": [
        "It",
        "was",
        "a",
        "helpful",
        "gull."
       ]
      },
      {
       "text": "Zip quickly hid his hat.",
       "img": "img/u192_p06.webp",
       "words": [
        "Zip",
        "quickly",
        "hid",
        "his",
        "hat."
       ]
      },
      {
       "text": "Frill was careful on the dock.",
       "img": "img/u19pics/careful_dock.webp",
       "words": [
        "Frill",
        "was",
        "careful",
        "on",
        "the",
        "dock."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "slowly": "img/u19pics/slowly.webp",
      "quickly": "img/u19pics/quickly.webp",
      "softly": "img/u19pics/softly.webp",
      "loudly": "img/u19pics/loudly.webp",
      "sadly": "img/u19pics/sadly.webp",
      "helpful": "img/u19pics/helpful.webp",
      "careful": "img/u19pics/careful.webp",
      "playful": "img/u19pics/playful.webp",
      "cheerful": "img/u19pics/cheerful.webp",
      "thankful": "img/u19pics/thankful.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u19/u192/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u19/u192/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u19/u192/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u19/u192/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u19/u192/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u19/u192/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u19/u192/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u19/u192/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u19/u192/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u19/u192/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u19/u192/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u19/u192/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u19/u192/check"
      }
     ],
     "story": [
      {
       "text": "A gull flew slowly over the dock.",
       "words": [
        "A",
        "gull",
        "flew",
        "slowly",
        "over",
        "the",
        "dock."
       ],
       "img": "img/u192_p01.webp",
       "audio": "audio/u192_s_1.mp3"
      },
      {
       "text": "It was a helpful gull, but not a careful one.",
       "words": [
        "It",
        "was",
        "a",
        "helpful",
        "gull,",
        "but",
        "not",
        "a",
        "careful",
        "one."
       ],
       "img": "img/u192_p02.webp",
       "audio": "audio/u192_s_2.mp3"
      },
      {
       "text": "It dropped a fish, and the fish landed softly on Zip's hat.",
       "words": [
        "It",
        "dropped",
        "a",
        "fish,",
        "and",
        "the",
        "fish",
        "landed",
        "softly",
        "on",
        "Zip's",
        "hat."
       ],
       "img": "img/u192_p03.webp",
       "audio": "audio/u192_s_3.mp3"
      },
      {
       "text": "\"How thankful you must be,\" said Frill with a grin.",
       "words": [
        "\"How",
        "thankful",
        "you",
        "must",
        "be,\"",
        "said",
        "Frill",
        "with",
        "a",
        "grin."
       ],
       "img": "img/u192_p04.webp",
       "audio": "audio/u192_s_4.mp3"
      },
      {
       "text": "Zip thanked the gull kindly.",
       "words": [
        "Zip",
        "thanked",
        "the",
        "gull",
        "kindly."
       ],
       "img": "img/u192_p05.webp",
       "audio": "audio/u192_s_5.mp3"
      },
      {
       "text": "Then he quickly hid his hat in a bucket.",
       "words": [
        "Then",
        "he",
        "quickly",
        "hid",
        "his",
        "hat",
        "in",
        "a",
        "bucket."
       ],
       "img": "img/u192_p06.webp",
       "audio": "audio/u192_s_6.mp3"
      }
     ],
     "focusWords": [
      "slowly",
      "quickly",
      "softly",
      "loudly",
      "sadly",
      "kindly",
      "neatly",
      "proudly",
      "helpful",
      "careful",
      "playful",
      "cheerful",
      "thankful",
      "hopeful",
      "useful"
     ]
    }
   ],
   "themes": {
    "19": {
     "unit": 19,
     "name": "Suffixes",
     "sounds": "-er · -est · -ly · -ful",
     "shape": "bell",
     "bellImg": "img/u19-bell.webp",
     "opening": "img/u19-cheer.webp",
     "wide": "img/u19-trail-wide.webp",
     "phone": "img/u19-trail-phone.webp",
     "cheer": "img/u19-cheer.webp",
     "cheerPhone": "img/u19-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#8e3fc9"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the suffixes"
     },
     "intro": "Unit 19. Suffixes. Tap a lesson.",
     "wideP": [
      [
       22,
       88
      ],
      [
       40,
       86
      ],
      [
       52,
       76
      ],
      [
       58,
       68
      ],
      [
       66,
       60
      ],
      [
       72,
       52
      ],
      [
       78,
       44
      ],
      [
       84,
       35
      ],
      [
       88,
       26
      ],
      [
       91,
       16
      ]
     ],
     "phoneP": [
      [
       18,
       84
      ],
      [
       25,
       75
      ],
      [
       30,
       66
      ],
      [
       48,
       57
      ],
      [
       60,
       50
      ],
      [
       68,
       43
      ],
      [
       62,
       35
      ],
      [
       64,
       28
      ],
      [
       72,
       22
      ],
      [
       78,
       15
      ]
     ],
     "frillPhone": [
      68,
      64,
      98,
      96
     ],
     "frillWide": [
      14,
      14,
      27,
      52
     ],
     "bell": "#8e3fc9",
     "bellDark": "#6a2c99",
     "bellSoft": "#eadcf6",
     "bellName": "purple",
     "trail": "stairs",
     "openingAlt": "Zip and Frill cheer at the top of a sandstone staircase under two purple bells, with kites over a turquoise bay.",
     "zipPhone": [
      40,
      65,
      72,
      96
     ],
     "zipWide": [
      1,
      17,
      17,
      54
     ]
    }
   },
   "songs": {
    "u191": {
     "src": null,
     "cutEnd": null,
     "title": "Tall, Taller, Tallest",
     "cover": {
      "src": "img/u191-song-cover.jpg",
      "alt": "Zip and Frill beside three sand towers, small, taller, and tallest, with a proud crab on top and purple island bells"
     },
     "letters": [],
     "pics": {
      "taller": {
       "src": "img/u19pics/taller.webp",
       "alt": "taller"
      },
      "tallest": {
       "src": "img/u19pics/tallest.webp",
       "alt": "tallest"
      },
      "faster": {
       "src": "img/u19pics/faster.webp",
       "alt": "faster"
      },
      "fastest": {
       "src": "img/u19pics/fastest.webp",
       "alt": "fastest"
      },
      "longer": {
       "src": "img/u19pics/longer.webp",
       "alt": "longer"
      },
      "smallest": {
       "src": "img/u19pics/smallest.webp",
       "alt": "smallest"
      }
     },
     "lyrics": [
      {
       "text": "Add /er/ for two, add /est/ for more! (Heave ho!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Tall, taller, tallest, on the shore! (Tallest!)",
       "at": 4,
       "pics": [
        "taller",
        "tallest"
       ]
      },
      {
       "text": "Zip built a tower, Frill built one taller, (Taller!)",
       "at": 8,
       "pics": [
        "taller"
       ]
      },
      {
       "text": "A crab built the tallest and started to holler! (Tallest!)",
       "at": 12,
       "pics": [
        "tallest"
       ]
      },
      {
       "text": "Fast, faster, fastest, the crab ran by, (Fastest!)",
       "at": 16,
       "pics": [
        "faster",
        "fastest"
       ]
      },
      {
       "text": "Long, longer, longest, a wave rolled high! (Longest!)",
       "at": 20,
       "pics": [
        "longer"
       ]
      },
      {
       "text": "Two things? /er/! Three or more? /est/! (Heave ho!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "The crab has the smallest tower, but the loudest laugh! (Ha!)",
       "at": 28,
       "pics": [
        "smallest"
       ]
      }
     ],
     marks: FM([
      "est",
      "er",
      "=taller",
      "=tallest",
      "=faster",
      "=fastest",
      "=longer",
      "=longest",
      "=smaller",
      "=smallest",
      "=louder",
      "=loudest",
      "=colder",
      "=coldest",
      "=darker",
      "=darkest",
      "=softer",
      "=softest",
      "=stronger",
      "=strongest",
      "=quicker",
      "=quickest",
      "=prouder"
     ])
    },
    "u192": {
     "src": null,
     "cutEnd": null,
     "title": "The Helpful Gull",
     "cover": {
      "src": "img/u192-song-cover.jpg",
      "alt": "A seagull dropping a fish onto Zip's hat on a dock while Frill grins, purple island bells"
     },
     "letters": [],
     "pics": {
      "slowly": {
       "src": "img/u19pics/slowly.webp",
       "alt": "slowly"
      },
      "helpful": {
       "src": "img/u19pics/helpful.webp",
       "alt": "helpful"
      },
      "careful": {
       "src": "img/u19pics/careful.webp",
       "alt": "careful"
      },
      "softly": {
       "src": "img/u19pics/softly.webp",
       "alt": "softly"
      },
      "thankful": {
       "src": "img/u19pics/thankful.webp",
       "alt": "thankful"
      },
      "quickly": {
       "src": "img/u19pics/quickly.webp",
       "alt": "quickly"
      }
     },
     "lyrics": [
      {
       "text": "/ly/ tells how, /ful/ is full of! (Full of!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Slowly, softly, helpful, careful! (Yeah!)",
       "at": 4,
       "pics": [
        "slowly",
        "softly",
        "helpful",
        "careful"
       ]
      },
      {
       "text": "A gull flew slowly over the dock, (Slowly!)",
       "at": 8,
       "pics": [
        "slowly"
       ]
      },
      {
       "text": "So helpful, but not careful, it dropped a fish. Shock! (Oops!)",
       "at": 12,
       "pics": [
        "helpful",
        "careful"
       ]
      },
      {
       "text": "The fish landed softly on Zip's hat, (Softly!)",
       "at": 16,
       "pics": [
        "softly"
       ]
      },
      {
       "text": "Zip said, \"Thank you,\" kindly, then he quickly hid that! (Quickly!)",
       "at": 20,
       "pics": [
        "quickly"
       ]
      },
      {
       "text": "/ly/ tells how, /ful/ is full of! (Full of!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Thankful, playful, cheerful, done! (Done!)",
       "at": 28,
       "pics": [
        "thankful"
       ]
      }
     ],
     marks: FM([
      "ful",
      "ly",
      "=slowly",
      "=quickly",
      "=softly",
      "=loudly",
      "=sadly",
      "=kindly",
      "=neatly",
      "=proudly",
      "=helpful",
      "=careful",
      "=playful",
      "=cheerful",
      "=thankful",
      "=hopeful",
      "=useful"
     ])
    }
   },
   "kind": {
    "u191": "suffix",
    "u192": "suffix"
   },
   "ask": {
    "u191": [
     {
      "q": "Who built the tallest tower?",
      "line": "Then a crab built the tallest tower of all!",
      "choices": [
       "crab",
       "Zip",
       "Frill"
      ],
      "answer": "crab"
     },
     {
      "q": "What got stronger?",
      "line": "The wind got stronger, and the towers got smaller.",
      "choices": [
       "wind",
       "crab",
       "tower"
      ],
      "answer": "wind"
     }
    ],
    "u192": [
     {
      "q": "How did the gull fly?",
      "line": "A gull flew slowly over the dock.",
      "choices": [
       "slowly",
       "loudly",
       "quickly"
      ],
      "answer": "slowly"
     },
     {
      "q": "Where did the fish land?",
      "line": "It dropped a fish, and the fish landed softly on Zip's hat.",
      "choices": [
       "hat",
       "dock",
       "bucket"
      ],
      "answer": "hat"
     }
    ]
   },
   "review": "#/u19/review"
  });
})();
