// Vocabulary chosen from Nietzsche's Human, All Too Human and Dostoevsky's
// The Brothers Karamazov. Counts and passages come from the public-domain
// English translations: Helen Zimmern (Human, All Too Human I, 1909),
// Paul V. Cohn (Assorted Opinions and Maxims; The Wanderer and his Shadow,
// 1913) and Constance Garnett (The Brothers Karamazov, 1912). Aphorism
// numbers and Book numbers match other translations, including the
// Cambridge edition; exact wording differs between translations.
// Regenerate rather than hand-edit counts.

export const LEXICON_BOOKS = [
  { id: 'nietzsche', label: 'Human, All Too Human', author: 'Nietzsche' },
  { id: 'karamazov', label: 'The Brothers Karamazov', author: 'Dostoevsky' },
]

export const LEXICON_CATEGORIES = [
  { id: 'prose', label: 'Reading the prose' },
  { id: 'mind', label: 'Intellect & knowledge' },
  { id: 'morality', label: 'Morality & motives' },
  { id: 'faith', label: 'Faith & the monastery' },
  { id: 'passion', label: 'Passion & excess' },
  { id: 'character', label: 'Character & society' },
  { id: 'manner', label: 'Speech & gesture' },
  { id: 'judgment', label: 'Crime & judgment' },
]

export const LEXICON_WORDS = [
  {
    "id": "thereby",
    "word": "Thereby",
    "partOfSpeech": "Adverb",
    "definition": "By that means; as a result of that.",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 70,
        "ref": "Human, All Too Human I §77",
        "passage": "Thereby we multiply the valuation of things which are thus loved, or for which we sacrifice ourselves, although perhaps they are not worth much in themselves."
      }
    ]
  },
  {
    "id": "positively",
    "word": "Positively",
    "partOfSpeech": "Adverb",
    "definition": "Absolutely, really (used for emphasis in Garnett’s Karamazov).",
    "forms": [
      "positive"
    ],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 5,
        "ref": "Assorted Opinions and Maxims §5",
        "passage": "According to the description generally given of this All-One-Will, this is much as if one should positively try to have the stupid Devil for one’s God."
      },
      {
        "book": "karamazov",
        "count": 64,
        "ref": "Book II, ch. V “So Be It! So Be It!”",
        "passage": "“Hitherto at least I have stood in the front ranks of all that is progressive in Europe, and here the new generation positively ignores us,” he thought."
      }
    ]
  },
  {
    "id": "accordingly",
    "word": "Accordingly",
    "partOfSpeech": "Adverb",
    "definition": "Therefore; or, in a way that fits the circumstances.",
    "forms": [
      "accordance"
    ],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 58,
        "ref": "Assorted Opinions and Maxims §7",
        "passage": "To their wish to be of some consequence, and accordingly their concealment from the world of what they are?"
      },
      {
        "book": "karamazov",
        "count": 9,
        "ref": "Book I, ch. I “Fyodor Pavlovitch Karamazov”",
        "passage": "The marriage accordingly showed itself in its true colors with extraordinary rapidity."
      }
    ]
  },
  {
    "id": "scarcely",
    "word": "Scarcely",
    "partOfSpeech": "Adverb",
    "definition": "Only just; almost not.",
    "forms": [
      "scarce"
    ],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 8,
        "ref": "The Wanderer and his Shadow §14",
        "passage": "Even to the eye of the most unbiassed astronomer a lifeless world can scarcely appear otherwise than as a shining and swinging star wherein man lies buried."
      },
      {
        "book": "karamazov",
        "count": 51,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "In general he seemed scarcely to know the value of money, not, of course, in a literal sense."
      }
    ]
  },
  {
    "id": "hitherto",
    "word": "Hitherto",
    "partOfSpeech": "Adverb",
    "definition": "Until now; up to this point in time.",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 41,
        "ref": "Assorted Opinions and Maxims §170",
        "passage": "He discovered a class of hearers which had hitherto never been taken into consideration: among the callow German youth of both sexes."
      },
      {
        "book": "karamazov",
        "count": 13,
        "ref": "Book II, ch. V “So Be It! So Be It!”",
        "passage": "“Hitherto at least I have stood in the front ranks of all that is progressive in Europe, and here the new generation positively ignores us,” he thought."
      }
    ]
  },
  {
    "id": "evidently",
    "word": "Evidently",
    "partOfSpeech": "Adverb",
    "definition": "Clearly; as can be seen.",
    "forms": [
      "evident"
    ],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 2,
        "ref": "Human, All Too Human I §196",
        "passage": "It happens far too frequently that they give an evidently false explanation of their own heroes and their actions,—of this there is no doubt, however improbable the thing may appear."
      },
      {
        "book": "karamazov",
        "count": 44,
        "ref": "Book II, ch. IV “A Lady Of Little Faith”",
        "passage": "He was evidently a monk of the humblest, that is of the peasant, class, of a narrow outlook, but a true believer, and, in his own way, a stubborn one."
      }
    ]
  },
  {
    "id": "beforehand",
    "word": "Beforehand",
    "partOfSpeech": "Adverb",
    "definition": "In advance; before something else happens.",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 3,
        "ref": "Human, All Too Human I §106",
        "passage": "So it is also with human actions; one would have to be able to calculate every single action beforehand if one were all-knowing; equally so all progress of knowledge, every error, all malice."
      },
      {
        "book": "karamazov",
        "count": 42,
        "ref": "Book II, ch. VI “Why Is Such A Man Alive?”",
        "passage": "He had evidently considered it beforehand, and made this bow in all seriousness, thinking it his duty to show his respect and good intentions."
      }
    ]
  },
  {
    "id": "inasmuch",
    "word": "Inasmuch",
    "partOfSpeech": "Adverb",
    "definition": "Used in “inasmuch as”: to the extent that; because.",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 33,
        "ref": "Human, All Too Human I §224",
        "passage": "The great aim of State-craft should be duration, which out-weighs all else, inasmuch as it is more valuable than liberty."
      }
    ]
  },
  {
    "id": "whence",
    "word": "Whence",
    "partOfSpeech": "Adverb",
    "definition": "From where; from what source.",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 23,
        "ref": "Human, All Too Human I §103",
        "passage": "All pleasure per se is neither good nor evil; whence should come the decision that in order to have pleasure ourselves we may not cause displeasure to others?"
      },
      {
        "book": "karamazov",
        "count": 2,
        "ref": "Book VIII, ch. VI ““I Am Coming, Too!””",
        "passage": "Then he stealthily led Mitya in, and put him in a corner in the dark, whence he could freely watch the company without being seen."
      }
    ]
  },
  {
    "id": "whilst",
    "word": "Whilst",
    "partOfSpeech": "Conjunction",
    "definition": "While (older British form).",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 22,
        "ref": "Human, All Too Human I §215",
        "passage": "People who are backward in musical development can appreciate a piece of harmony merely as execution, whilst those who are advanced will comprehend it symbolically."
      }
    ]
  },
  {
    "id": "endeavour",
    "word": "Endeavour",
    "partOfSpeech": "Noun / Verb",
    "definition": "An attempt; to try hard to do something.",
    "forms": [
      "endeavours",
      "endeavoured",
      "endeavor"
    ],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 21,
        "ref": "Human, All Too Human I §150",
        "passage": "Everywhere where human endeavour wears a loftier, gloomier aspect, it may be assumed that the fear of spirits, incense, and church-shadows have remained attached to it."
      }
    ]
  },
  {
    "id": "henceforth",
    "word": "Henceforth",
    "partOfSpeech": "Adverb",
    "definition": "From this time on.",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 17,
        "ref": "Human, All Too Human I §2",
        "passage": "Therefore, historical philosophising is henceforth necessary, and with it the virtue of diffidence."
      },
      {
        "book": "karamazov",
        "count": 2,
        "ref": "Book XII, ch. XIII “A Corrupter Of Thought”",
        "passage": "He will be horror-stricken; he will be crushed by remorse and the vast obligation laid upon him henceforth."
      }
    ]
  },
  {
    "id": "aphorism",
    "word": "Aphorism",
    "partOfSpeech": "Noun",
    "definition": "A short, pointed statement of a general truth — the form of Human, All Too Human.",
    "forms": [
      "aphorisms",
      "aphoristic"
    ],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 14,
        "ref": "Assorted Opinions and Maxims §165",
        "passage": "SUCCESS OF APHORISMS.—The inexperienced, when an aphorism at once illuminates their minds with its naked truth, always think that it is old and well known."
      }
    ]
  },
  {
    "id": "assuredly",
    "word": "Assuredly",
    "partOfSpeech": "Adverb",
    "definition": "Certainly; without doubt.",
    "forms": [
      "assured"
    ],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 13,
        "ref": "Human, All Too Human I §54",
        "passage": "FALSEHOOD.—Why do people mostly speak the truth in daily life?—Assuredly not because a god has forbidden falsehood."
      }
    ]
  },
  {
    "id": "wherein",
    "word": "Wherein",
    "partOfSpeech": "Adverb",
    "definition": "In which; in what way.",
    "forms": [],
    "category": "prose",
    "sources": [
      {
        "book": "nietzsche",
        "count": 11,
        "ref": "Human, All Too Human I §34",
        "passage": "The joy of this condition he imparts willingly, and he has perhaps nothing else to impart,—wherein, to be sure, there is more privation and renunciation."
      }
    ]
  },
  {
    "id": "intellect",
    "word": "Intellect",
    "partOfSpeech": "Noun",
    "definition": "The power of reasoning and understanding.",
    "forms": [
      "intellectual",
      "intellects"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 176,
        "ref": "Human, All Too Human I §104",
        "passage": "Whether the individual so fights this fight that men call him good, or so that they call him evil, is determined by the measure and the constitution of his intellect."
      },
      {
        "book": "karamazov",
        "count": 25,
        "ref": "Book V, ch. III “The Brothers Make Friends”",
        "passage": "It’s not a matter of intellect or logic, it’s loving with one’s inside, with one’s stomach."
      }
    ]
  },
  {
    "id": "conviction",
    "word": "Conviction",
    "partOfSpeech": "Noun",
    "definition": "A firmly held belief; in law, a verdict of guilty.",
    "forms": [
      "convictions",
      "convinced"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 57,
        "ref": "Human, All Too Human I §70",
        "passage": "It is the coldness of the judges, the painful preparations, the conviction that a human being is here being used as a warning to scare others."
      },
      {
        "book": "karamazov",
        "count": 79,
        "ref": "Book II, ch. VI “Why Is Such A Man Alive?”",
        "passage": "“Is that really your conviction as to the consequences of the disappearance of the faith in immortality?” the elder asked Ivan suddenly."
      }
    ]
  },
  {
    "id": "metaphysical",
    "word": "Metaphysical",
    "partOfSpeech": "Adjective",
    "definition": "Concerning a supposed reality beyond the physical world.",
    "forms": [
      "metaphysics",
      "metaphysician"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 72,
        "ref": "Human, All Too Human I §9",
        "passage": "THE METAPHYSICAL WORLD.—It is true that there might be a metaphysical world; the absolute possibility of it is hardly to be disputed."
      }
    ]
  },
  {
    "id": "enlightenment",
    "word": "Enlightenment",
    "partOfSpeech": "Noun",
    "definition": "Freedom from ignorance; also the 18th-century Age of Reason.",
    "forms": [
      "enlightened",
      "enlighten"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 26,
        "ref": "Human, All Too Human I §463",
        "passage": "Owing to this the Spirit of enlightenment and progressive development has been long scared away; let us see—each of us individually—if it is not possible to recall it!"
      },
      {
        "book": "karamazov",
        "count": 9,
        "ref": "Book XI, ch. IV “A Hymn And A Secret”",
        "passage": "‘Anyway it’s better than your Pushkin’s poetry,’ he said, ‘for I’ve managed to advocate enlightenment even in that."
      }
    ]
  },
  {
    "id": "contemplation",
    "word": "Contemplation",
    "partOfSpeech": "Noun",
    "definition": "Long, quiet, thoughtful attention.",
    "forms": [
      "contemplate",
      "contemplative"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 24,
        "ref": "Assorted Opinions and Maxims §207",
        "passage": "In the end the picture is completely veiled and covered by the offerings, and thenceforth is more an object of faith than of contemplation."
      },
      {
        "book": "karamazov",
        "count": 10,
        "ref": "Book III, ch. VI “Smerdyakov”",
        "passage": "A physiognomist studying his face would have said that there was no thought in it, no reflection, but only a sort of contemplation."
      }
    ]
  },
  {
    "id": "hypothesis",
    "word": "Hypothesis",
    "partOfSpeech": "Noun",
    "definition": "A proposed explanation that has not yet been proven.",
    "forms": [
      "hypotheses",
      "hypothetical"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 25,
        "ref": "Human, All Too Human I §635",
        "passage": "It is enough for them to find any kind of hypothesis on a subject, they are then all on fire for it, and imagine the matter is thereby settled."
      },
      {
        "book": "karamazov",
        "count": 7,
        "ref": "Book X, ch. II “Children”",
        "passage": "“Or, I tell you what,” Nastya interrupted impulsively, completely rejecting and forgetting her first hypothesis."
      }
    ]
  },
  {
    "id": "fettered",
    "word": "Fettered",
    "partOfSpeech": "Adjective",
    "definition": "Chained; restricted. Nietzsche contrasts the “fettered spirit” with the free spirit.",
    "forms": [
      "fetter",
      "fetters"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 32,
        "ref": "Human, All Too Human I §225",
        "passage": "For this reason, however, the tenets to which they attain in this manner might be truer and more reliable than those of the fettered spirits."
      }
    ]
  },
  {
    "id": "superstition",
    "word": "Superstition",
    "partOfSpeech": "Noun",
    "definition": "A belief based on fear or magic rather than reason.",
    "forms": [
      "superstitious",
      "superstitions"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 24,
        "ref": "The Wanderer and his Shadow §57",
        "passage": "Thus arises a foundation of moral judgments and sentiments, but the greatest contribution is made by superstition."
      },
      {
        "book": "karamazov",
        "count": 5,
        "ref": "Book VII, ch. II “A Critical Moment”",
        "passage": "“But,” reasonable people will exclaim perhaps, “every young man cannot believe in such a superstition and your hero is no model for others."
      }
    ]
  },
  {
    "id": "insight",
    "word": "Insight",
    "partOfSpeech": "Noun",
    "definition": "A deep, clear understanding of something.",
    "forms": [
      "insights"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 16,
        "ref": "Human, All Too Human I §200",
        "passage": "He thinks no longer of himself, but of the author and his public; he desires insight into things; but not for his own use."
      },
      {
        "book": "karamazov",
        "count": 8,
        "ref": "Book VII, ch. I “The Breath Of Corruption”",
        "passage": "He was not shaken by it, but awaited what would come next without fear, watching with penetration and insight for the outcome of the general excitement."
      }
    ]
  },
  {
    "id": "presumption",
    "word": "Presumption",
    "partOfSpeech": "Noun",
    "definition": "An assumption; or arrogant, overconfident behaviour.",
    "forms": [
      "presume",
      "presumptuous"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 21,
        "ref": "Human, All Too Human I §316",
        "passage": "INTERCOURSE AND PRETENSION.—We forget our pretensions when we are always conscious of being amongst meritorious people; being alone implants presumption in us."
      },
      {
        "book": "karamazov",
        "count": 3,
        "ref": "Book IV, ch. I “Father Ferapont”",
        "passage": "…with him, of such gravity that he dare not defer it for a moment, and humbly begs forgiveness for his presumption."
      }
    ]
  },
  {
    "id": "arbitrary",
    "word": "Arbitrary",
    "partOfSpeech": "Adjective",
    "definition": "Based on chance or personal whim rather than reason.",
    "forms": [
      "arbitrarily",
      "arbitrariness"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 14,
        "ref": "Human, All Too Human I §459",
        "passage": "ARBITRARY LAW NECESSARY.—Jurists dispute whether the most perfectly thought-out law or that which is most easily understood should prevail in a nation."
      }
    ]
  },
  {
    "id": "sceptical",
    "word": "Sceptical",
    "partOfSpeech": "Adjective",
    "definition": "Doubting; not easily convinced.",
    "forms": [
      "sceptic",
      "scepticism",
      "skeptical"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 13,
        "ref": "Assorted Opinions and Maxims §32",
        "passage": "They make use of all doubts about the limits of knowledge, of all sceptical excesses, in order to spread over everything the rumpled veil of uncertainty."
      }
    ]
  },
  {
    "id": "illogical",
    "word": "Illogical",
    "partOfSpeech": "Adjective",
    "definition": "Not following reason or logic.",
    "forms": [
      "illogicality"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 9,
        "ref": "Human, All Too Human I §31",
        "passage": "Even the most rational man has need of nature again from time to time, i.e. his illogical fundamental attitude towards all things."
      },
      {
        "book": "karamazov",
        "count": 2,
        "ref": "Book III, ch. I “In The Servants’ Quarters”",
        "passage": "He was firm and determined and went blindly and obstinately for his object, if once he had been brought by any reasons (and they were often very illogical ones) to believe that it was immutably right."
      }
    ]
  },
  {
    "id": "erroneous",
    "word": "Erroneous",
    "partOfSpeech": "Adjective",
    "definition": "Wrong; based on a mistake.",
    "forms": [
      "error",
      "errors"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 11,
        "ref": "Human, All Too Human I §41",
        "passage": "The shortness of human life misleads us into forming many erroneous ideas about the qualities of man."
      }
    ]
  },
  {
    "id": "self-deception",
    "word": "Self-deception",
    "partOfSpeech": "Noun",
    "definition": "The act of misleading oneself about the truth.",
    "forms": [
      "self-deceived"
    ],
    "category": "mind",
    "sources": [
      {
        "book": "nietzsche",
        "count": 8,
        "ref": "Human, All Too Human I §58",
        "passage": "One promises, therefore, the continuation of the semblance of love, when, without self-deception, one speaks vows of eternal love."
      }
    ]
  },
  {
    "id": "sentiment",
    "word": "Sentiment",
    "partOfSpeech": "Noun",
    "definition": "A feeling or attitude; often a moral feeling.",
    "forms": [
      "sentiments",
      "sentimental",
      "sentimentality"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 72,
        "ref": "Assorted Opinions and Maxims §252",
        "passage": "SILENTIUM.—We must not speak about our friends, or we renounce the sentiment of friendship."
      },
      {
        "book": "karamazov",
        "count": 30,
        "ref": "Book VII, ch. I “The Breath Of Corruption”",
        "passage": "The first to give utterance to this sentiment was a layman, an elderly official from the town, known to be a man of great piety."
      }
    ]
  },
  {
    "id": "vanity",
    "word": "Vanity",
    "partOfSpeech": "Noun",
    "definition": "Excessive pride in oneself and desire for others’ admiration.",
    "forms": [
      "vain"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 81,
        "ref": "Human, All Too Human I §74",
        "passage": "THE EVERY-DAY STANDARD.—One will seldom go wrong if one attributes extreme actions to vanity, average ones to habit, and petty ones to fear."
      },
      {
        "book": "karamazov",
        "count": 15,
        "ref": "Book II, ch. VIII “The Scandalous Scene”",
        "passage": "Yes, I am the soul of honor, while in Pyotr Alexandrovitch there is wounded vanity and nothing else."
      }
    ]
  },
  {
    "id": "impulse",
    "word": "Impulse",
    "partOfSpeech": "Noun",
    "definition": "A sudden strong urge to act.",
    "forms": [
      "impulses",
      "impulsive",
      "impulsively"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 45,
        "ref": "Human, All Too Human I §225",
        "passage": "In the knowledge of truth, what really matters is the possession of it, not the impulse under which it was sought, the way in which it was found."
      },
      {
        "book": "karamazov",
        "count": 41,
        "ref": "Book III, ch. XI “Another Reputation Ruined”",
        "passage": "That’s just like Katya, who was not afraid to face a coarse, unmannerly officer and risk a deadly insult on a generous impulse to save her father!"
      }
    ]
  },
  {
    "id": "malice",
    "word": "Malice",
    "partOfSpeech": "Noun",
    "definition": "The wish to harm others.",
    "forms": [
      "malicious",
      "maliciously"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 28,
        "ref": "Human, All Too Human I §45",
        "passage": "The signs of goodness, helpfulness, pity, are looked upon with fear as spite, the prelude to a terrible result, stupefaction and out-witting,—in short, as refined malice."
      },
      {
        "book": "karamazov",
        "count": 25,
        "ref": "Book I, ch. II “He Gets Rid Of His Eldest Son”",
        "passage": "He completely abandoned the child of his marriage with Adelaïda Ivanovna, not from malice, nor because of his matrimonial grievances, but simply because he forgot him."
      }
    ]
  },
  {
    "id": "compulsion",
    "word": "Compulsion",
    "partOfSpeech": "Noun",
    "definition": "Being forced to do something; an irresistible urge.",
    "forms": [
      "compel",
      "compelled"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 36,
        "ref": "Human, All Too Human I §23",
        "passage": "For whom is there still an absolute compulsion to bind himself and his descendants to one place?"
      }
    ]
  },
  {
    "id": "egoism",
    "word": "Egoism",
    "partOfSpeech": "Noun",
    "definition": "Acting chiefly from self-interest.",
    "forms": [
      "egoistic",
      "egoist",
      "un-egoistic"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 27,
        "ref": "Human, All Too Human I §42",
        "passage": "THE ORDER OF POSSESSIONS AND MORALITY.—The once-accepted hierarchy of possessions, according as this or the other is coveted by a lower, higher, or highest egoism, now decides what is moral or immoral."
      },
      {
        "book": "karamazov",
        "count": 5,
        "ref": "Book VII, ch. III “An Onion”",
        "passage": "But though Rakitin was very sensitive about everything that concerned himself, he was very obtuse as regards the feelings and sensations of others—partly from his youth and inexperience, partly from his intense egoism."
      }
    ]
  },
  {
    "id": "cunning",
    "word": "Cunning",
    "partOfSpeech": "Adjective / Noun",
    "definition": "Clever in a deceitful way; skill in deceiving.",
    "forms": [
      "cunningly"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 18,
        "ref": "Assorted Opinions and Maxims §296",
        "passage": "THE BEST CONCEALERS.—All regularly successful men are profoundly cunning in making their faults and weaknesses look like manifestations of strength."
      },
      {
        "book": "karamazov",
        "count": 14,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "He was half drunk, and suddenly he grinned his slow half-drunken grin, which was not without a certain cunning and tipsy slyness."
      }
    ]
  },
  {
    "id": "moderation",
    "word": "Moderation",
    "partOfSpeech": "Noun",
    "definition": "Avoiding extremes; self-restraint.",
    "forms": [
      "moderate"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 29,
        "ref": "Assorted Opinions and Maxims §230",
        "passage": "MEASURE AND MODERATION.—Of two quite lofty things, measure and moderation, it is best never to speak."
      },
      {
        "book": "karamazov",
        "count": 2,
        "ref": "Book XI, ch. IX “The Devil. Ivan’s Nightmare”",
        "passage": "“I repeat, moderate your expectations, don’t demand of me ‘everything great and noble’ and you’ll see how well we shall get on,” said the gentleman impressively."
      }
    ]
  },
  {
    "id": "disposition",
    "word": "Disposition",
    "partOfSpeech": "Noun",
    "definition": "A person’s natural character or tendency.",
    "forms": [
      "dispositions",
      "disposed"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 26,
        "ref": "Human, All Too Human I §356",
        "passage": "Such a disposition is far more frequent in women than in men, also far more pardonable (for historical reasons)."
      },
      {
        "book": "karamazov",
        "count": 4,
        "ref": "Book XII, ch. XIII “A Corrupter Of Thought”",
        "passage": "Who is responsible for his having received such an unseemly bringing up, in spite of his excellent disposition and his grateful and sensitive heart?"
      }
    ]
  },
  {
    "id": "utility",
    "word": "Utility",
    "partOfSpeech": "Noun",
    "definition": "Usefulness; the value of something for a purpose.",
    "forms": [
      "utilitarian"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 27,
        "ref": "Human, All Too Human I §629",
        "passage": "I fear the answer must be, \"because every one takes for granted that such a change is caused only by motives of more general utility or of personal trouble."
      }
    ]
  },
  {
    "id": "temperament",
    "word": "Temperament",
    "partOfSpeech": "Noun",
    "definition": "A person’s basic emotional nature.",
    "forms": [
      "temperaments"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 24,
        "ref": "Human, All Too Human I §138",
        "passage": "In reality it is a question of the confusion of one idea with another, while the temperament maintains an equal height, an equal level."
      },
      {
        "book": "karamazov",
        "count": 3,
        "ref": "Book VI, ch. I “Father Zossima And His Visitors”",
        "passage": "He was eight years older than I was, of hasty irritable temperament, but kind-hearted and never ironical."
      }
    ]
  },
  {
    "id": "arrogance",
    "word": "Arrogance",
    "partOfSpeech": "Noun",
    "definition": "An attitude of superiority and self-importance.",
    "forms": [
      "arrogant"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 26,
        "ref": "Human, All Too Human I §373",
        "passage": "For in social intercourse there is no greater folly than to acquire a reputation for arrogance; it is still worse than not having learnt to deceive politely."
      }
    ]
  },
  {
    "id": "inclination",
    "word": "Inclination",
    "partOfSpeech": "Noun",
    "definition": "A natural tendency or liking.",
    "forms": [
      "inclinations",
      "inclined"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 16,
        "ref": "Human, All Too Human I §34",
        "passage": "They also contain errors (for, as already said, inclination and aversion, and their very incorrect determinations, practically regulate our pleasure and pain)."
      },
      {
        "book": "karamazov",
        "count": 6,
        "ref": "Book IX, ch. IV “The Second Ordeal”",
        "passage": "He had, in fact, an awful inclination to get up and declare that he wouldn’t say another word, “not if you hang me for it."
      }
    ]
  },
  {
    "id": "valuation",
    "word": "Valuation",
    "partOfSpeech": "Noun",
    "definition": "The judgement of how much something is worth.",
    "forms": [
      "valuations",
      "value"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 18,
        "ref": "Human, All Too Human I §77",
        "passage": "Thereby we multiply the valuation of things which are thus loved, or for which we sacrifice ourselves, although perhaps they are not worth much in themselves."
      }
    ]
  },
  {
    "id": "irresponsibility",
    "word": "Irresponsibility",
    "partOfSpeech": "Noun",
    "definition": "Not being answerable for one’s actions — Nietzsche argues no one is truly responsible for them.",
    "forms": [
      "irresponsible"
    ],
    "category": "morality",
    "sources": [
      {
        "book": "nietzsche",
        "count": 15,
        "ref": "Human, All Too Human I §39",
        "passage": "From the esse, the sphere of freedom and responsibility, there results, in his opinion, the operari, the sphere of strict causality, necessity, and irresponsibility."
      },
      {
        "book": "karamazov",
        "count": 2,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "Of late, too, he looked somehow bloated and seemed more irresponsible, more uneven, had sunk into a sort of incoherence, used to begin one thing and go on with another, as though he were letting himself go altogether."
      }
    ]
  },
  {
    "id": "elder",
    "word": "Elder",
    "partOfSpeech": "Noun",
    "definition": "In Karamazov, a revered monk who guides others’ souls (Russian “starets”), like Father Zossima.",
    "forms": [
      "elders"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "karamazov",
        "count": 228,
        "ref": "Book I, ch. V “Elders”",
        "passage": "What was such an elder? An elder was one who took your soul, your will, into his soul and his will."
      }
    ]
  },
  {
    "id": "miraculous",
    "word": "Miraculous",
    "partOfSpeech": "Adjective",
    "definition": "Like a miracle; supernatural.",
    "forms": [
      "miracle",
      "miracles"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 23,
        "ref": "Human, All Too Human I §143",
        "passage": "The belief in him supported the belief in the divine and miraculous, in a religious meaning of all existence, in an impending day of judgment."
      },
      {
        "book": "karamazov",
        "count": 73,
        "ref": "Book I, ch. V “Elders”",
        "passage": "If the realist once believes, then he is bound by his very realism to admit the miraculous also."
      }
    ]
  },
  {
    "id": "reverence",
    "word": "Reverence",
    "partOfSpeech": "Noun",
    "definition": "Deep respect, often religious.",
    "forms": [
      "revere",
      "reverent"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 24,
        "ref": "Human, All Too Human I §637",
        "passage": "We reverence her as the veiled Isis of our life; with shame we offer her our pain as penance and sacrifice when the fire threatens to burn and consume us."
      },
      {
        "book": "karamazov",
        "count": 23,
        "ref": "Book I, ch. V “Elders”",
        "passage": "“Nevertheless I would rather bite out my tongue than be lacking in respect to the sainted man whom you reverence so highly,” he wrote in conclusion."
      }
    ]
  },
  {
    "id": "renunciation",
    "word": "Renunciation",
    "partOfSpeech": "Noun",
    "definition": "Giving up something, especially a pleasure or right.",
    "forms": [
      "renounce",
      "renounced"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 23,
        "ref": "Human, All Too Human I §34",
        "passage": "The joy of this condition he imparts willingly, and he has perhaps nothing else to impart,—wherein, to be sure, there is more privation and renunciation."
      },
      {
        "book": "karamazov",
        "count": 16,
        "ref": "Book I, ch. V “Elders”",
        "passage": "When you choose an elder, you renounce your own will and yield it to him in complete submission, complete self-abnegation."
      }
    ]
  },
  {
    "id": "hermitage",
    "word": "Hermitage",
    "partOfSpeech": "Noun",
    "definition": "A secluded dwelling for monks or a hermit, apart from the main monastery.",
    "forms": [
      "hermit"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "karamazov",
        "count": 35,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "The old man knew that the elder Zossima, who was living in the monastery hermitage, had made a special impression upon his “gentle boy."
      }
    ]
  },
  {
    "id": "immortality",
    "word": "Immortality",
    "partOfSpeech": "Noun",
    "definition": "Unending life; in Karamazov, life of the soul after death.",
    "forms": [
      "immortal"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 12,
        "ref": "The Wanderer and his Shadow §144",
        "passage": "THE STYLE OF IMMORTALITY.—Thucydides and Tacitus both imagined immortal life for their works when they executed them."
      },
      {
        "book": "karamazov",
        "count": 22,
        "ref": "Book I, ch. V “Elders”",
        "passage": "In the same way, if he had decided that God and immortality did not exist, he would at once have become an atheist and a socialist."
      }
    ]
  },
  {
    "id": "consolation",
    "word": "Consolation",
    "partOfSpeech": "Noun",
    "definition": "Comfort received after loss or disappointment.",
    "forms": [
      "console",
      "consolations"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 22,
        "ref": "Human, All Too Human I §61",
        "passage": "On the contrary, it is something very commonly human; Ajax might allow himself that consolation."
      },
      {
        "book": "karamazov",
        "count": 8,
        "ref": "Book X, ch. II “Children”",
        "passage": "Had it not been for her friendship with Madame Krassotkin, which was some consolation to the forsaken lady, she would certainly have completely dissolved away in tears."
      }
    ]
  },
  {
    "id": "obedience",
    "word": "Obedience",
    "partOfSpeech": "Noun",
    "definition": "Doing what one is told by an authority.",
    "forms": [
      "obedient",
      "obey"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 9,
        "ref": "Human, All Too Human I §139",
        "passage": "When we remember the present relation of man to the State, we find that, even here, unconditional obedience is more convenient than conditional."
      },
      {
        "book": "karamazov",
        "count": 17,
        "ref": "Book I, ch. V “Elders”",
        "passage": "The obligations due to an elder are not the ordinary “obedience” which has always existed in our Russian monasteries."
      }
    ]
  },
  {
    "id": "asceticism",
    "word": "Asceticism",
    "partOfSpeech": "Noun",
    "definition": "Severe self-discipline and avoidance of pleasure.",
    "forms": [
      "ascetic",
      "ascetics"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 12,
        "ref": "Human, All Too Human I §137",
        "passage": "There is a defiance of self, to the sublimest manifestation of which belong many forms of asceticism."
      },
      {
        "book": "karamazov",
        "count": 8,
        "ref": "Book I, ch. V “Elders”",
        "passage": "It was revived among us towards the end of last century by one of the great “ascetics,” as they called him, Païssy Velitchkovsky, and his disciples."
      }
    ]
  },
  {
    "id": "worldly",
    "word": "Worldly",
    "partOfSpeech": "Adjective",
    "definition": "Concerned with material life rather than spiritual matters.",
    "forms": [
      "worldliness"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 9,
        "ref": "The Wanderer and his Shadow §81",
        "passage": "WORLDLY JUSTICE.—It is possible to unhinge worldly justice with the doctrine of the complete non-responsibility and innocence of every man."
      },
      {
        "book": "karamazov",
        "count": 10,
        "ref": "Book I, ch. I “Fyodor Pavlovitch Karamazov”",
        "passage": "But he was one of those senseless persons who are very well capable of looking after their worldly affairs, and, apparently, after nothing else."
      }
    ]
  },
  {
    "id": "novice",
    "word": "Novice",
    "partOfSpeech": "Noun",
    "definition": "A person who has entered a religious order but not yet taken vows; a beginner.",
    "forms": [
      "novices"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 2,
        "ref": "Assorted Opinions and Maxims §127",
        "passage": "The reader, however, who is a novice in this field and has never considered the case in point, sees something embryonic in all brief dicta, not without…"
      },
      {
        "book": "karamazov",
        "count": 16,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "Not long after visiting his mother’s grave Alyosha suddenly announced that he wanted to enter the monastery, and that the monks were willing to receive him as a novice."
      }
    ]
  },
  {
    "id": "sacrament",
    "word": "Sacrament",
    "partOfSpeech": "Noun",
    "definition": "A sacred Christian rite, such as communion.",
    "forms": [
      "sacraments"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "karamazov",
        "count": 17,
        "ref": "Book II, ch. III “Peasant Women Who Have Faith”",
        "passage": "But when the sacrament was carried in and they were led up to it, at once the “possession” ceased, and the sick women were always soothed for a time."
      }
    ]
  },
  {
    "id": "humility",
    "word": "Humility",
    "partOfSpeech": "Noun",
    "definition": "A modest view of one’s own importance.",
    "forms": [
      "humble"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 6,
        "ref": "Human, All Too Human I §141",
        "passage": "The rising and falling of the scales of pride and humility sustained their brooding minds as well as the alternations of desire and peace of soul."
      },
      {
        "book": "karamazov",
        "count": 11,
        "ref": "Book III, ch. IV “The Confession Of A Passionate Heart—In Anecdote”",
        "passage": "She and her aunt lived in her father’s house with a sort of voluntary humility, not putting themselves on an equality with other people."
      }
    ]
  },
  {
    "id": "besought",
    "word": "Besought",
    "partOfSpeech": "Verb",
    "definition": "Past tense of “beseech”: begged urgently.",
    "forms": [
      "beseech",
      "beseeching"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "karamazov",
        "count": 16,
        "ref": "Book I, ch. V “Elders”",
        "passage": "The monk, overwhelmed with sorrow, went to the Œcumenical Patriarch at Constantinople and besought him to release him from his obedience."
      }
    ]
  },
  {
    "id": "holiness",
    "word": "Holiness",
    "partOfSpeech": "Noun",
    "definition": "The state of being holy or sacred.",
    "forms": [
      "holy"
    ],
    "category": "faith",
    "sources": [
      {
        "book": "nietzsche",
        "count": 9,
        "ref": "Human, All Too Human I §136",
        "passage": "OF CHRISTIAN ASCETICISM AND HOLINESS.—As greatly as isolated thinkers have endeavoured to depict as a miracle the rare manifestations of morality…"
      },
      {
        "book": "karamazov",
        "count": 3,
        "ref": "Book III, ch. VIII “Over The Brandy”",
        "passage": "As he’s an honorable person there’s a hidden indignation boiling within him at having to pretend and affect holiness."
      }
    ]
  },
  {
    "id": "longing",
    "word": "Longing",
    "partOfSpeech": "Noun",
    "definition": "A strong, persistent desire.",
    "forms": [
      "long",
      "longed"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 15,
        "ref": "Human, All Too Human I §606",
        "passage": "DESIRE FOR SORE AFFLICTION.—When passion is over it leaves behind an obscure longing for it, and even in disappearing it casts a seductive glance at us."
      },
      {
        "book": "karamazov",
        "count": 37,
        "ref": "Book V, ch. III “The Brothers Make Friends”",
        "passage": "You said that so well and I am awfully glad that you have such a longing for life,” cried Alyosha."
      }
    ]
  },
  {
    "id": "hysterical",
    "word": "Hysterical",
    "partOfSpeech": "Adjective",
    "definition": "Wildly emotional and out of control.",
    "forms": [
      "hysterics",
      "hysteria"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "karamazov",
        "count": 47,
        "ref": "Book III, ch. XI “Another Reputation Ruined”",
        "passage": "So she didn’t kiss it; so she ran away!” he kept exclaiming with hysterical delight; insolent delight it might have been called, if it had not been so spontaneous."
      }
    ]
  },
  {
    "id": "sensualist",
    "word": "Sensualist",
    "partOfSpeech": "Noun",
    "definition": "A person devoted to physical pleasure — Book III of Karamazov is “The Sensualists”.",
    "forms": [
      "sensual",
      "sensuality"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 16,
        "ref": "Human, All Too Human I §141",
        "passage": "It is well known that sensual imagination is moderated, indeed almost dispelled, by regular sexual intercourse, whereas, on the contrary, it is rendered unfettered and wild by abstinence or irregularity."
      },
      {
        "book": "karamazov",
        "count": 23,
        "ref": "Book II, ch. VII “A Young Man Bent On A Career”",
        "passage": "Let me tell you; he may be honest, our Mitya (he is stupid, but honest), but he’s—a sensualist."
      }
    ]
  },
  {
    "id": "ecstasy",
    "word": "Ecstasy",
    "partOfSpeech": "Noun",
    "definition": "An overwhelming feeling of joy or religious rapture.",
    "forms": [
      "ecstatic"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 8,
        "ref": "The Wanderer and his Shadow §170",
        "passage": "By this means they overpower the exhausted man and stimulate him for one night to an over-lively condition, to an ecstasy of terror and delight."
      },
      {
        "book": "karamazov",
        "count": 27,
        "ref": "Book III, ch. X “Both Together”",
        "passage": "Besides all this, he noticed at her first words that she was in great excitement, an excitement perhaps quite exceptional and almost approaching ecstasy."
      }
    ]
  },
  {
    "id": "frenzy",
    "word": "Frenzy",
    "partOfSpeech": "Noun",
    "definition": "A state of wild, uncontrolled excitement.",
    "forms": [
      "frenzied"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 2,
        "ref": "Assorted Opinions and Maxims §80",
        "passage": "MISTRUST.—Self-mistrust does not always proceed uncertainly and shyly, but sometimes in a furious rage, having worked itself into a frenzy in order not to tremble."
      },
      {
        "book": "karamazov",
        "count": 32,
        "ref": "Book IV, ch. V “A Laceration In The Drawing-Room”",
        "passage": "I will insist on his knowing me and confiding entirely in me, without reserve,” she cried, in a sort of frenzy."
      }
    ]
  },
  {
    "id": "frantic",
    "word": "Frantic",
    "partOfSpeech": "Adjective",
    "definition": "Wild with fear, anxiety or emotion.",
    "forms": [
      "frantically"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "karamazov",
        "count": 28,
        "ref": "Book V, ch. IV “Rebellion”",
        "passage": "The frantic beast tugs and draws the load, trembling all over, gasping for breath, moving sideways, with a sort of unnatural spasmodic action—it’s awful in Nekrassov."
      }
    ]
  },
  {
    "id": "delirium",
    "word": "Delirium",
    "partOfSpeech": "Noun",
    "definition": "A disturbed state of mind with confusion and hallucination.",
    "forms": [
      "delirious"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "karamazov",
        "count": 26,
        "ref": "Book III, ch. V “The Confession Of A Passionate Heart—“Heels Up””",
        "passage": "“Do you know, you innocent boy, that this is all delirium, senseless delirium, for there’s a tragedy here."
      }
    ]
  },
  {
    "id": "spiteful",
    "word": "Spiteful",
    "partOfSpeech": "Adjective",
    "definition": "Wanting to hurt or annoy others.",
    "forms": [
      "spite"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "karamazov",
        "count": 24,
        "ref": "Book IV, ch. III “A Meeting With The Schoolboys”",
        "passage": "He too will be harder than yesterday, he too must be spiteful and angry, and he too, no doubt, has made some plan."
      }
    ]
  },
  {
    "id": "rapture",
    "word": "Rapture",
    "partOfSpeech": "Noun",
    "definition": "Intense delight.",
    "forms": [
      "rapturous",
      "raptures"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 5,
        "ref": "The Wanderer and his Shadow §160",
        "passage": "CHOPIN’S BARCAROLLE.—Almost all states and modes of life have a moment of rapture, and good artists know how to discover that moment."
      },
      {
        "book": "karamazov",
        "count": 15,
        "ref": "Book III, ch. X “Both Together”",
        "passage": "And three times she kissed the certainly charming, though rather fat, hand of Grushenka in a sort of rapture."
      }
    ]
  },
  {
    "id": "resentment",
    "word": "Resentment",
    "partOfSpeech": "Noun",
    "definition": "Bitterness at being treated unfairly.",
    "forms": [
      "resent",
      "resentful"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 3,
        "ref": "Human, All Too Human I §103",
        "passage": "…consequences, for possible displeasure, when the injured one or the replacing State gives the expectation of resentment and revenge: this only can have been the original reason for denying ourselves such actions."
      },
      {
        "book": "karamazov",
        "count": 17,
        "ref": "Book IV, ch. VII “And In The Open Air”",
        "passage": "I heard that he was standing up against all the class alone and defying them all, that his heart was full of resentment, of bitterness—I was alarmed about him."
      }
    ]
  },
  {
    "id": "degradation",
    "word": "Degradation",
    "partOfSpeech": "Noun",
    "definition": "The state of being humiliated or morally lowered.",
    "forms": [
      "degrade",
      "degraded"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "karamazov",
        "count": 19,
        "ref": "Book III, ch. III “The Confession Of A Passionate Heart—In Verse”",
        "passage": "And whenever I’ve happened to sink into the vilest degradation (and it’s always been happening) I always read that poem about Ceres and man."
      }
    ]
  },
  {
    "id": "remorse",
    "word": "Remorse",
    "partOfSpeech": "Noun",
    "definition": "Deep regret for a wrong one has done.",
    "forms": [
      "remorseful"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 5,
        "ref": "Human, All Too Human I §39",
        "passage": "Therefore, it is only because man believes himself to be free, not because he is free, that he experiences remorse and pricks of conscience."
      },
      {
        "book": "karamazov",
        "count": 12,
        "ref": "Book IV, ch. V “A Laceration In The Drawing-Room”",
        "passage": "I am horribly to blame,” Alyosha repeated unconsoled, hiding his face in his hands in an agony of remorse for his indiscretion."
      }
    ]
  },
  {
    "id": "shameless",
    "word": "Shameless",
    "partOfSpeech": "Adjective",
    "definition": "Showing no shame.",
    "forms": [
      "shamelessness"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "nietzsche",
        "count": 3,
        "ref": "Assorted Opinions and Maxims §222",
        "passage": "The inner eye is far bolder and more shameless than the outer (whence the well-known difficulty and, to some extent, impossibility, of working epic material into dramatic form)."
      },
      {
        "book": "karamazov",
        "count": 13,
        "ref": "Book VI, ch. III “Conversations And Exhortations Of Father Zossima”",
        "passage": "Educated people point to these: “You are idlers, useless members of society, you live on the labor of others, you are shameless beggars."
      }
    ]
  },
  {
    "id": "vindictive",
    "word": "Vindictive",
    "partOfSpeech": "Adjective",
    "definition": "Having a strong desire for revenge.",
    "forms": [
      "vindictiveness"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "karamazov",
        "count": 13,
        "ref": "Book IV, ch. III “A Meeting With The Schoolboys”",
        "passage": "“Let me alone!” the boy cried irritably; but he did not move, as though he were expecting something, and again there was a vindictive light in his eyes."
      }
    ]
  },
  {
    "id": "laceration",
    "word": "Laceration",
    "partOfSpeech": "Noun",
    "definition": "A tearing wound; in Karamazov (Book IV), self-tormenting emotional strain.",
    "forms": [
      "lacerations",
      "lacerate"
    ],
    "category": "passion",
    "sources": [
      {
        "book": "karamazov",
        "count": 7,
        "ref": "Book IV, ch. V “A Laceration In The Drawing-Room”",
        "passage": "But what could he understand even in this “laceration”?"
      }
    ]
  },
  {
    "id": "coarse",
    "word": "Coarse",
    "partOfSpeech": "Adjective",
    "definition": "Rough; crude or vulgar.",
    "forms": [
      "coarser",
      "coarseness"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 24,
        "ref": "Human, All Too Human I §330",
        "passage": "THANKS.—A refined nature is vexed by knowing that some one owes it thanks, a coarse nature by knowing that it owes thanks to some one."
      },
      {
        "book": "karamazov",
        "count": 21,
        "ref": "Book III, ch. II “Lizaveta”",
        "passage": "Her coarse, almost black hair curled like lamb’s wool, and formed a sort of huge cap on her head."
      }
    ]
  },
  {
    "id": "betrothed",
    "word": "Betrothed",
    "partOfSpeech": "Adjective / Noun",
    "definition": "Engaged to be married; one’s fiancé(e).",
    "forms": [
      "betrothal"
    ],
    "category": "character",
    "sources": [
      {
        "book": "karamazov",
        "count": 42,
        "ref": "Book II, ch. VI “Why Is Such A Man Alive?”",
        "passage": "And you, Dmitri Fyodorovitch, have abandoned your betrothed for that ‘creature,’ so you must yourself have thought that your betrothed couldn’t hold a candle to her."
      }
    ]
  },
  {
    "id": "solitude",
    "word": "Solitude",
    "partOfSpeech": "Noun",
    "definition": "The state of being alone.",
    "forms": [
      "solitary"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 13,
        "ref": "Assorted Opinions and Maxims §348",
        "passage": "FROM CANNIBAL COUNTRY.—In solitude the lonely man is eaten up by himself, among crowds by the many."
      },
      {
        "book": "karamazov",
        "count": 23,
        "ref": "Book III, ch. VI “Smerdyakov”",
        "passage": "There is a forest in winter, and on a roadway through the forest, in absolute solitude, stands a peasant in a torn kaftan and bark shoes."
      }
    ]
  },
  {
    "id": "buffoon",
    "word": "Buffoon",
    "partOfSpeech": "Noun",
    "definition": "A person who acts the fool — Fyodor Pavlovitch plays one at the monastery.",
    "forms": [
      "buffoonery"
    ],
    "category": "character",
    "sources": [
      {
        "book": "karamazov",
        "count": 32,
        "ref": "Book II, ch. II “The Old Buffoon”",
        "passage": "Your reverence,” he cried, with sudden pathos, “you behold before you a buffoon in earnest!"
      }
    ]
  },
  {
    "id": "refined",
    "word": "Refined",
    "partOfSpeech": "Adjective",
    "definition": "Elegant and cultured; made more subtle.",
    "forms": [
      "refinement"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 26,
        "ref": "Human, All Too Human I §330",
        "passage": "THANKS.—A refined nature is vexed by knowing that some one owes it thanks, a coarse nature by knowing that it owes thanks to some one."
      },
      {
        "book": "karamazov",
        "count": 5,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "There is no moral depravity, no real corrupt inner cynicism in it, but there is the appearance of it, and it is often looked upon among them as something refined, subtle, daring, and worthy of imitation."
      }
    ]
  },
  {
    "id": "frivolous",
    "word": "Frivolous",
    "partOfSpeech": "Adjective",
    "definition": "Not serious; silly or light-minded.",
    "forms": [
      "frivolity"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 6,
        "ref": "Assorted Opinions and Maxims §382",
        "passage": "FINAL TEACHING OF HISTORY.—“Oh that I had but lived in those times!” is the exclamation of foolish and frivolous men."
      },
      {
        "book": "karamazov",
        "count": 24,
        "ref": "Book I, ch. V “Elders”",
        "passage": "A Liberal of the forties and fifties, a freethinker and atheist, he may have been led on by boredom or the hope of frivolous diversion."
      }
    ]
  },
  {
    "id": "wretch",
    "word": "Wretch",
    "partOfSpeech": "Noun",
    "definition": "An unfortunate or despicable person.",
    "forms": [
      "wretched"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 2,
        "ref": "The Wanderer and his Shadow §154",
        "passage": "At last we feel as if this music were penetrating to a prison where a poor wretch cannot sleep for home-sickness."
      },
      {
        "book": "karamazov",
        "count": 25,
        "ref": "Book IV, ch. VI “A Laceration In The Cottage”",
        "passage": "If I die, who will care for them, and while I live who but they will care for a wretch like me?"
      }
    ]
  },
  {
    "id": "tyranny",
    "word": "Tyranny",
    "partOfSpeech": "Noun",
    "definition": "Cruel and unjust use of power.",
    "forms": [
      "tyrant",
      "tyrants"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 22,
        "ref": "Human, All Too Human I §261",
        "passage": "Perhaps Solon alone is an exception; he tells in his poems how he disdained personal tyranny."
      },
      {
        "book": "karamazov",
        "count": 2,
        "ref": "Book VI, ch. III “Conversations And Exhortations Of Father Zossima”",
        "passage": "Which is most capable of conceiving a great idea and serving it—the rich man in his isolation or the man who has freed himself from the tyranny of material things and habits?"
      }
    ]
  },
  {
    "id": "unseemly",
    "word": "Unseemly",
    "partOfSpeech": "Adjective",
    "definition": "Not proper or suitable behaviour.",
    "forms": [],
    "category": "character",
    "sources": [
      {
        "book": "karamazov",
        "count": 23,
        "ref": "Book VII, ch. I “The Breath Of Corruption”",
        "passage": "“Such immediate expectation of something extraordinary,” he said, “shows a levity, possible to worldly people but unseemly in us."
      }
    ]
  },
  {
    "id": "benefactor",
    "word": "Benefactor",
    "partOfSpeech": "Noun",
    "definition": "A person who gives help or money to others.",
    "forms": [
      "benefactress"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 4,
        "ref": "The Wanderer and his Shadow §323",
        "passage": "Every malefactor who is punished has a right to consider himself a benefactor to mankind."
      },
      {
        "book": "karamazov",
        "count": 19,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "The journey was not an expensive one, and the ladies would not let him pawn his watch, a parting present from his benefactor’s family."
      }
    ]
  },
  {
    "id": "antiquity",
    "word": "Antiquity",
    "partOfSpeech": "Noun",
    "definition": "The ancient past, especially Greece and Rome.",
    "forms": [
      "antique"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 18,
        "ref": "Human, All Too Human I §113",
        "passage": "CHRISTIANITY AS ANTIQUITY.—When on a Sunday morning we hear the old bells ring out, we ask ourselves, \"Is it possible!"
      }
    ]
  },
  {
    "id": "mediocre",
    "word": "Mediocre",
    "partOfSpeech": "Adjective",
    "definition": "Only average; not very good.",
    "forms": [
      "mediocrity"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 17,
        "ref": "Human, All Too Human I §467",
        "passage": "PUBLIC EDUCATION.—In large States public education will always be extremely mediocre, for the same reason that in large kitchens the cooking is at best only mediocre."
      }
    ]
  },
  {
    "id": "superfluous",
    "word": "Superfluous",
    "partOfSpeech": "Adjective",
    "definition": "More than is needed; unnecessary.",
    "forms": [],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 14,
        "ref": "Human, All Too Human I §252",
        "passage": "Everything human deserves ironical consideration with respect to its origin,—therefore irony is so superfluous in the world."
      },
      {
        "book": "karamazov",
        "count": 2,
        "ref": "Book VI, ch. III “Conversations And Exhortations Of Father Zossima”",
        "passage": "I cut off my superfluous and unnecessary desires, I subdue my proud and wanton will and chastise it with obedience, and with God’s help I attain freedom of spirit and with it spiritual joy."
      }
    ]
  },
  {
    "id": "partisan",
    "word": "Partisan",
    "partOfSpeech": "Noun / Adjective",
    "definition": "A strong, often uncritical supporter of a party or cause.",
    "forms": [
      "partisans"
    ],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 12,
        "ref": "Human, All Too Human I §298",
        "passage": "THE MOST DANGEROUS PARTISAN.—In every party there is one who, by his far too dogmatic expression of the party-principles, excites defection among the others."
      }
    ]
  },
  {
    "id": "posterity",
    "word": "Posterity",
    "partOfSpeech": "Noun",
    "definition": "All future generations.",
    "forms": [],
    "category": "character",
    "sources": [
      {
        "book": "nietzsche",
        "count": 12,
        "ref": "Assorted Opinions and Maxims §167",
        "passage": "SIBI SCRIBERE.—The sensible author writes for no other posterity than his own—that is, for his age—so as to be able even then to take pleasure in himself."
      }
    ]
  },
  {
    "id": "exclaimed",
    "word": "Exclaimed",
    "partOfSpeech": "Verb",
    "definition": "Cried out suddenly, from strong emotion.",
    "forms": [
      "exclaim",
      "exclamation"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "nietzsche",
        "count": 6,
        "ref": "Assorted Opinions and Maxims §324",
        "passage": "“For the Faust-Devil,” he finally exclaimed, “by whom cultured Germans were so much plagued, was exorcised by Bismarck; but now the Devil has entered into the swine, and is worse than ever!”"
      },
      {
        "book": "karamazov",
        "count": 84,
        "ref": "Book IV, ch. I “Father Ferapont”",
        "passage": "And “Would you believe it?” exclaimed Madame Hohlakov enthusiastically, “the prophecy has been fulfilled literally indeed, and more than that."
      }
    ]
  },
  {
    "id": "muttered",
    "word": "Muttered",
    "partOfSpeech": "Verb",
    "definition": "Spoke quietly and unclearly, often in annoyance.",
    "forms": [
      "mutter",
      "muttering"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 74,
        "ref": "Book II, ch. VII “A Young Man Bent On A Career”",
        "passage": "I’ve not exactly thought it,” muttered Alyosha, “but directly you began speaking so strangely, I fancied I had thought of it myself."
      }
    ]
  },
  {
    "id": "uttered",
    "word": "Uttered",
    "partOfSpeech": "Verb",
    "definition": "Said aloud; made a sound with the voice.",
    "forms": [
      "utter",
      "utterance"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "nietzsche",
        "count": 7,
        "ref": "The Wanderer and his Shadow §75",
        "passage": "A HOLY LIE.—The lie that was on Arria’s lips when she died (Paete, non dolet) obscures all the truths that have ever been uttered by the dying."
      },
      {
        "book": "karamazov",
        "count": 42,
        "ref": "Book II, ch. VIII “The Scandalous Scene”",
        "passage": "As he uttered the last word of his tirade, Miüsov completely recovered his self-complacency, and all traces of his former irritation disappeared."
      }
    ]
  },
  {
    "id": "reproach",
    "word": "Reproach",
    "partOfSpeech": "Noun / Verb",
    "definition": "Blame or disappointment; to express it.",
    "forms": [
      "reproached",
      "reproachfully"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "nietzsche",
        "count": 8,
        "ref": "Assorted Opinions and Maxims §258",
        "passage": "THE OPPONENT OF GRACE.—The impatient and arrogant man does not care for grace, feeling it to be a corporeal, visible reproach against himself."
      },
      {
        "book": "karamazov",
        "count": 31,
        "ref": "Book II, ch. VI “Why Is Such A Man Alive?”",
        "passage": "Now you reproach me for having a weakness for that lady when you yourself incited her to captivate me!"
      }
    ]
  },
  {
    "id": "involuntarily",
    "word": "Involuntarily",
    "partOfSpeech": "Adverb",
    "definition": "Without meaning to; automatically.",
    "forms": [
      "involuntary"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "nietzsche",
        "count": 13,
        "ref": "Human, All Too Human I §266",
        "passage": "Even if the pupils only hear, their intellect is involuntarily trained to a scientific mode of regarding things."
      },
      {
        "book": "karamazov",
        "count": 18,
        "ref": "Book VII, ch. III “An Onion”",
        "passage": "And, crushed as he was by his own sorrow, his eyes involuntarily rested on her with attention."
      }
    ]
  },
  {
    "id": "intently",
    "word": "Intently",
    "partOfSpeech": "Adverb",
    "definition": "With close, focused attention.",
    "forms": [
      "intent"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 26,
        "ref": "Book II, ch. V “So Be It! So Be It!”",
        "passage": "“I’m sorry I have not read your article, but I’ve heard of it,” said the elder, looking keenly and intently at Ivan."
      }
    ]
  },
  {
    "id": "faltered",
    "word": "Faltered",
    "partOfSpeech": "Verb",
    "definition": "Spoke hesitantly; lost strength or courage.",
    "forms": [
      "falter",
      "faltering"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 23,
        "ref": "Book VIII, ch. VII “The First And Rightful Lover”",
        "passage": "I’ve got it at home in the town,” faltered Mitya, his spirit sinking at every word he uttered."
      }
    ]
  },
  {
    "id": "flushed",
    "word": "Flushed",
    "partOfSpeech": "Verb / Adjective",
    "definition": "Turned red in the face from emotion.",
    "forms": [
      "flush"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 22,
        "ref": "Book III, ch. V “The Confession Of A Passionate Heart—“Heels Up””",
        "passage": "He laughed, but a minute later his eyes gleamed, he flushed crimson and struck the table violently with his fist."
      }
    ]
  },
  {
    "id": "timidly",
    "word": "Timidly",
    "partOfSpeech": "Adverb",
    "definition": "Shyly and nervously.",
    "forms": [
      "timid",
      "timidity"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "nietzsche",
        "count": 2,
        "ref": "Assorted Opinions and Maxims §126",
        "passage": "We honour the great artists less by that barren timidity that allows every word, every note to remain intact than by energetic endeavours to aid them continually to a…"
      },
      {
        "book": "karamazov",
        "count": 18,
        "ref": "Book VII, ch. II “A Critical Moment”",
        "passage": "“Alyosha, do you know where we had better go?” he brought out at last timidly, and insinuatingly."
      }
    ]
  },
  {
    "id": "sternly",
    "word": "Sternly",
    "partOfSpeech": "Adverb",
    "definition": "In a serious, strict, disapproving way.",
    "forms": [
      "stern"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 18,
        "ref": "Book IV, ch. I “Father Ferapont”",
        "passage": "To which Father Zossima had answered sternly, forbidding her to do so, and saying that to pray for the living as though they were dead was a kind of sorcery."
      }
    ]
  },
  {
    "id": "sarcastic",
    "word": "Sarcastic",
    "partOfSpeech": "Adjective",
    "definition": "Mocking by saying the opposite of what one means.",
    "forms": [
      "sarcasm",
      "sarcastically"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "nietzsche",
        "count": 1,
        "ref": "Human, All Too Human I §372",
        "passage": "Moreover, the habit of irony, like that of sarcasm, spoils the character; it gradually fosters the quality of a malicious superiority."
      },
      {
        "book": "karamazov",
        "count": 17,
        "ref": "Book VI, ch. II “The Duel”",
        "passage": "And he would go away seeming comforted, but next day he would come again, bitter, pale, sarcastic."
      }
    ]
  },
  {
    "id": "composure",
    "word": "Composure",
    "partOfSpeech": "Noun",
    "definition": "Calmness and self-control.",
    "forms": [
      "composed"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 16,
        "ref": "Book III, ch. VII “The Controversy”",
        "passage": "“As for being a rascal, wait a little, Grigory Vassilyevitch,” answered Smerdyakov with perfect composure."
      }
    ]
  },
  {
    "id": "countenance",
    "word": "Countenance",
    "partOfSpeech": "Noun",
    "definition": "A person’s face or facial expression.",
    "forms": [
      "countenances"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "nietzsche",
        "count": 3,
        "ref": "Human, All Too Human I §396",
        "passage": "In the same manner those who become converts to Christianity for their advantage exert themselves to become genuinely pious; because the religious cast of countenance then becomes easier to them."
      },
      {
        "book": "karamazov",
        "count": 11,
        "ref": "Book I, ch. IV “The Third Son, Alyosha”",
        "passage": "His countenance at this time bore traces of something that testified unmistakably to the life he had led."
      }
    ]
  },
  {
    "id": "gravely",
    "word": "Gravely",
    "partOfSpeech": "Adverb",
    "definition": "Seriously and solemnly.",
    "forms": [
      "grave"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 13,
        "ref": "Book VIII, ch. II “Lyagavy”",
        "passage": "Mitya fussed about the drunken peasant for half an hour, wetting his head, and gravely resolved not to sleep all night."
      }
    ]
  },
  {
    "id": "disconcerted",
    "word": "Disconcerted",
    "partOfSpeech": "Adjective",
    "definition": "Unsettled; confused and embarrassed.",
    "forms": [
      "disconcerting"
    ],
    "category": "manner",
    "sources": [
      {
        "book": "karamazov",
        "count": 10,
        "ref": "Book V, ch. VI “For Awhile A Very Obscure One”",
        "passage": "“From Tchermashnya, too ... you could be sent for,” Smerdyakov muttered, almost in a whisper, looking disconcerted, but gazing intently into Ivan’s eyes."
      }
    ]
  },
  {
    "id": "prosecutor",
    "word": "Prosecutor",
    "partOfSpeech": "Noun",
    "definition": "The lawyer who argues the case against the accused.",
    "forms": [
      "prosecution"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "karamazov",
        "count": 200,
        "ref": "Book VIII, ch. VIII “Delirium”",
        "passage": "And that “consumptive-looking” trim dandy, “who always has such polished boots”—that was the deputy prosecutor."
      }
    ]
  },
  {
    "id": "contempt",
    "word": "Contempt",
    "partOfSpeech": "Noun",
    "definition": "The feeling that someone is worthless or beneath consideration.",
    "forms": [
      "contemptuous",
      "contemptuously"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 20,
        "ref": "Human, All Too Human I §524",
        "passage": "CONTEMPT FOR MEN.—The most unequivocal sign of contempt for man is to regard everybody merely as a means to one's own ends, or of no account whatever."
      },
      {
        "book": "karamazov",
        "count": 72,
        "ref": "Book I, ch. I “Fyodor Pavlovitch Karamazov”",
        "passage": "Immediately after the elopement Adelaïda Ivanovna discerned in a flash that she had no feeling for her husband but contempt."
      }
    ]
  },
  {
    "id": "despise",
    "word": "Despise",
    "partOfSpeech": "Verb",
    "definition": "To feel contempt for.",
    "forms": [
      "despised",
      "despicable"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 23,
        "ref": "Human, All Too Human I §292",
        "passage": "Do not despise the fact of having been religious; consider fully how you have had a genuine access to art."
      },
      {
        "book": "karamazov",
        "count": 49,
        "ref": "Book III, ch. XI “Another Reputation Ruined”",
        "passage": "Alyosha, don’t despise me, and if I’ve done something very horrid and wounded you, forgive me."
      }
    ]
  },
  {
    "id": "punishment",
    "word": "Punishment",
    "partOfSpeech": "Noun",
    "definition": "A penalty for wrongdoing.",
    "forms": [
      "punish",
      "punished"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 37,
        "ref": "Human, All Too Human I §105",
        "passage": "Neither punishment nor reward is anything that comes to one as one's own; they are given from motives of usefulness, without one having a right to claim them."
      },
      {
        "book": "karamazov",
        "count": 23,
        "ref": "Book III, ch. VI “Smerdyakov”",
        "passage": "Fyodor Pavlovitch strictly forbade Grigory to use corporal punishment to the boy, and began allowing him to come upstairs to him."
      }
    ]
  },
  {
    "id": "injustice",
    "word": "Injustice",
    "partOfSpeech": "Noun",
    "definition": "Lack of fairness; an unjust act.",
    "forms": [
      "unjust",
      "unjustly"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 42,
        "ref": "Human, All Too Human I §32",
        "passage": "INJUSTICE NECESSARY.—All judgments on the value of life are illogically developed, and therefore unjust."
      },
      {
        "book": "karamazov",
        "count": 13,
        "ref": "Book I, ch. V “Elders”",
        "passage": "That he did not finish his studies is true, but to say that he was stupid or dull would be a great injustice."
      }
    ]
  },
  {
    "id": "indignation",
    "word": "Indignation",
    "partOfSpeech": "Noun",
    "definition": "Anger at something unjust.",
    "forms": [
      "indignant",
      "indignantly"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 10,
        "ref": "Human, All Too Human I §72",
        "passage": "No one knows to what he may be driven by circumstances, pity, or indignation; he does not know the degree of his own inflammability."
      },
      {
        "book": "karamazov",
        "count": 39,
        "ref": "Book III, ch. VIII “Over The Brandy”",
        "passage": "As he’s an honorable person there’s a hidden indignation boiling within him at having to pretend and affect holiness."
      }
    ]
  },
  {
    "id": "reckoning",
    "word": "Reckoning",
    "partOfSpeech": "Noun",
    "definition": "Calculation; or punishment and judgment for one’s actions.",
    "forms": [
      "reckon",
      "reckoned"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 10,
        "ref": "Human, All Too Human I §37",
        "passage": "NEVERTHELESS.—However it may be with reckoning and counter-reckoning, in the present condition of philosophy the awakening of moral observation is necessary."
      },
      {
        "book": "karamazov",
        "count": 30,
        "ref": "Book II, ch. V “So Be It! So Be It!”",
        "passage": "And what in human reckoning seems still afar off, may by the Divine ordinance be close at hand, on the eve of its appearance."
      }
    ]
  },
  {
    "id": "acquitted",
    "word": "Acquitted",
    "partOfSpeech": "Verb",
    "definition": "Declared not guilty by a court.",
    "forms": [
      "acquit",
      "acquittal"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 2,
        "ref": "Human, All Too Human I §227",
        "passage": "It is exactly as if an accused person in a court of law were to say, \"My counsel speaks the whole truth, for only see what is the result of his speech: I shall be acquitted."
      },
      {
        "book": "karamazov",
        "count": 24,
        "ref": "Book XI, ch. II “The Injured Foot”",
        "passage": "And if he is acquitted, make him come straight from the law courts to dinner with me, and I’ll have a party of friends, and we’ll drink to the reformed law courts."
      }
    ]
  },
  {
    "id": "verdict",
    "word": "Verdict",
    "partOfSpeech": "Noun",
    "definition": "The decision of a jury or judge on guilt or innocence.",
    "forms": [
      "verdicts"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 11,
        "ref": "Assorted Opinions and Maxims §244",
        "passage": "THE HAZE OF DISTANCE.—A child throughout life—that sounds very touching, but is only the verdict from the distance."
      },
      {
        "book": "karamazov",
        "count": 10,
        "ref": "Book X, ch. II “Children”",
        "passage": "If Kostya did not agree with her, he almost always appealed to Kolya Krassotkin, and his verdict was regarded as infallible by both of them."
      }
    ]
  },
  {
    "id": "aberration",
    "word": "Aberration",
    "partOfSpeech": "Noun",
    "definition": "A departure from what is normal; in the trial, temporary mental derangement.",
    "forms": [
      "aberrations"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "karamazov",
        "count": 20,
        "ref": "Book XI, ch. II “The Injured Foot”",
        "passage": "When he recovered from the blow Dmitri Fyodorovitch gave him on the head, he was suffering from aberration; he went and committed the murder."
      }
    ]
  },
  {
    "id": "parricide",
    "word": "Parricide",
    "partOfSpeech": "Noun",
    "definition": "The killing of one’s father or close relative; the person who does it.",
    "forms": [],
    "category": "judgment",
    "sources": [
      {
        "book": "karamazov",
        "count": 18,
        "ref": "Book II, ch. VI “Why Is Such A Man Alive?”",
        "passage": "“Listen, listen, monks, to the parricide!” cried Fyodor Pavlovitch, rushing up to Father Iosif."
      }
    ]
  },
  {
    "id": "epileptic",
    "word": "Epileptic",
    "partOfSpeech": "Adjective / Noun",
    "definition": "Having epilepsy, a disorder causing fits — Smerdyakov is epileptic.",
    "forms": [
      "epilepsy"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "karamazov",
        "count": 18,
        "ref": "Book V, ch. VII ““It’s Always Worth While Speaking To A Clever Man””",
        "passage": "She did not see the fall, but heard his scream—the strange, peculiar scream, long familiar to her—the scream of the epileptic falling in a fit."
      }
    ]
  },
  {
    "id": "presentiment",
    "word": "Presentiment",
    "partOfSpeech": "Noun",
    "definition": "A feeling that something (usually bad) is about to happen.",
    "forms": [
      "presentiments"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 3,
        "ref": "The Wanderer and his Shadow §179",
        "passage": "Then there are moments as in the lives of the great maritime discoverers—knowledge, presentiment, and power raise each other higher and higher, until a new shore first dawns upon the eye in the far distance."
      },
      {
        "book": "karamazov",
        "count": 14,
        "ref": "Book IV, ch. VI “A Laceration In The Cottage”",
        "passage": "Alyosha decided to go to him in any case before going to the captain, though he had a presentiment that he would not find his brother."
      }
    ]
  },
  {
    "id": "accursed",
    "word": "Accursed",
    "partOfSpeech": "Adjective",
    "definition": "Under a curse; hateful.",
    "forms": [],
    "category": "judgment",
    "sources": [
      {
        "book": "karamazov",
        "count": 12,
        "ref": "Book III, ch. VII “The Controversy”",
        "passage": "For at the very moment I become accursed, at that same highest moment, I become exactly like a heathen, and my christening is taken off me and becomes of no avail."
      }
    ]
  },
  {
    "id": "testimony",
    "word": "Testimony",
    "partOfSpeech": "Noun",
    "definition": "A formal statement given as evidence in court.",
    "forms": [
      "testify",
      "testified"
    ],
    "category": "judgment",
    "sources": [
      {
        "book": "nietzsche",
        "count": 2,
        "ref": "Human, All Too Human I §2",
        "passage": "But everything that the philosopher says about man is really nothing more than testimony about the man of a very limited space of time."
      },
      {
        "book": "karamazov",
        "count": 10,
        "ref": "Book XII, ch. III “The Medical Experts And A Pound Of Nuts”",
        "passage": "The young doctor concluded his “modest” testimony with some heat."
      }
    ]
  }
]

