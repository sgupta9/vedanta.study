/* ============================================================
   Bhagavad Gītā — Chapter 14 : Guṇatraya Vibhāga Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[14] = {
  n: 14,
  title: "The Yoga of Distinction of the Three Guṇas",
  devTitle: "गुणत्रयविभागयोगः",
  iastTitle: "Guṇatrayavibhāgayogaḥ",
  verseCount: 27,

  intro: [
    "The chapter sets out the three {{sk}}guṇas{{/sk}} in full — their nature, how each binds, where each leads at death, and how to transcend all three. [[hl]]Every human being is composed of all three, mixed in different proportions; that mixture is what makes one person differ from another.[[/hl]]",
    "The most striking philosophical move is one of grammar. Throughout the chapter [[hl]]rajas and tamas are given as *causes* producing effects — but the sequence deliberately trips when it comes to sattva[[/hl]]. Verse 16 says the fruit of good action *is* sattva, reversing cause and effect. The reason: [[hl]]pure sattva instantly transforms into trans-sattva, the absolute. Sattva does not produce anything — it is a state reached[[/hl]].",
    "The chapter's most useful practical teaching is at verses 18 and 23: [[hl]]what matters is the direction you take, not the level you are at[[/hl]]; and [[hl]]everyone functions helplessly according to their own guṇas[[/hl]] — which, once seen, ends a great deal of ordinary human friction."
  ],

  topics: [
    { t: "Realising Brahman, sages transcend creation and dissolution", r: "1–4" },
    { t: "Nature of sattva, rajas and tamas; how they bind beings", r: "5–13" },
    { t: "Consequential effects of sattva, rajas and tamas", r: "14–18" },
    { t: "Transcending guṇas the embodied becomes Brahman", r: "19–27" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Kṛṣṇa",
      dev: "परं भूयः प्रवक्ष्यामि ज्ञानानां ज्ञानमुत्तमम् ।\nयज्ज्ञात्वा मुनयः सर्वे परां सिद्धिमितो गताः ॥",
      iast: "paraṁ bhūyaḥ pravakṣyāmi jñānānāṁ jñānamuttamam\nyajjñātvā munayaḥ sarve parāṁ siddhimito gatāḥ",
      tr: "I will again declare the supreme Knowledge, the best of knowledges, which having known all sages have gone from here to ultimate perfection.",
      gist: "Give a man one direction and he can fix all the others. Self-knowledge works the same way.",
      points: [
        { k: "concept", t: "[[hl]]All knowledges of this world are *conditioned* knowledge, arising as an individual becomes conscious of something[[/hl]] — through the senses conscious of perception, through the mind of emotion, through the intellect of thought. [[hl]]Pure Consciousness is the substratum of all of them, and It is your own Self.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — one direction fixes all",
          t: "The claim that Self-knowledge makes you all-knowing baffles the human mind, yet it is true.\n\n[[hl]]A person is ignorant of directions. Give him one — point out east. Instantly he can fix west, north and south, north-east and south-west, north-west and south-east.[[/hl]] All possible directions, from one.\n\n[[hl]]Similarly, with the Knowledge-of-Self you become the Knowing-Principle, the basis of all knowledges.[[/hl]]"
        }
      ],
      terms: ["jñāna", "siddhi", "muni", "cit"],
      refs: ["Gītā 13.18"],
      tags: ["Knowledge & wisdom", "Consciousness", "Symbolism"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "इदं ज्ञानमुपाश्रित्य मम साधर्म्यमागताः ।\nसर्गेऽपि नोपजायन्ते प्रलये न व्यथन्ति च ॥",
      iast: "idaṁ jñānamupāśritya mama sādharmyamāgatāḥ\nsarge'pi nopajāyante pralaye na vyathanti ca",
      tr: "Having taken refuge in this knowledge and attained unity with Me, they are neither born even in creation nor disturbed in dissolution.",
      gist: "Waves begin and end; the ocean supporting them does not.",
      points: [
        { k: "concept", t: "[[hl]]His individuality merges with the infinite Being as a wave merges with the ocean. Waves have a beginning and an end; the ocean supporting them remains forever.[[/hl]]" },
        { k: "concept", t: "[[hl]]The same holds at the macrocosmic level: beings emerge at cosmic creation ({{sk}}sarga{{/sk}}) and dissolve at cosmic dissolution ({{sk}}pralaya{{/sk}}). Microcosm and macrocosm both go through the continuous chain — but the substratum holding them remains the eternal Reality.[[/hl]]" }
      ],
      terms: ["sādharmya", "sarga", "pralaya", "prabhava"],
      refs: ["Gītā 8.18", "Gītā 9.7"],
      tags: ["Liberation", "Cosmology", "Substratum", "Symbolism"]
    },
    {
      n: "3-4", topic: 1, speaker: "Kṛṣṇa",
      dev: "मम योनिर्महद्ब्रह्म तस्मिन्गर्भं दधाम्यहम् ।\nसम्भवः सर्वभूतानां ततो भवति भारत ॥\nसर्वयोनिषु कौन्तेय मूर्तयः सम्भवन्ति याः ।\nतासां ब्रह्म महद्योनिरहं बीजप्रदः पिता ॥",
      iast: "mama yonirmahadbrahma tasmingarbhaṁ dadhāmyaham\nsambhavaḥ sarvabhūtānāṁ tato bhavati bhārata\nsarvayoniṣu kaunteya mūrtayaḥ sambhavanti yāḥ\ntāsāṁ brahma mahadyonirahaṁ bījapradaḥ pitā",
      tr: "My womb is great Brahmā, in that I place the seed; thence arises birth of all beings, O Bhārata. Whatever forms are produced in all wombs O Kaunteya, great Brahmā is their womb, I the seed-giving Father.",
      gist: "The seed is non-apprehension — and Brahman admits responsibility for it, on impeccable logic.",
      points: [
        { k: "concept", t: "[[hl]]When Brahman is not recognised, the non-apprehension of Brahman produces misapprehensions. Ignorance-of-Brahman causes the colossal misunderstanding — the pluralistic phenomena that you experience.[[/hl]]" },
        { k: "concept", t: "[[hl]]Non-apprehension is the seed, the causal body of beings. It expresses as the subtle body which manifests through the gross body as a being.[[/hl]] [[hl]]The subtle body contains the mind, and your mind projects the world — where there is no mind there is no world, as in deep sleep.[[/hl]] The subtle body is thus the womb of creation, personified as Brahmā." },
        { k: "concept", t: "[[hl]]That Brahman 'places the seed' seems irreconcilable with Its desireless, actionless nature. But it is prima facie true: 'non-apprehension' of anything cannot arise without its existence.[[/hl]] [[hl]]The non-apprehension of a rope cannot arise without the existence of the rope. So Brahman holds Himself primarily responsible for non-apprehension, the seed of creation.[[/hl]]" },
        { k: "concept", t: "[[hl]]'Womb' means a conducive environment in which non-apprehension turns into *mis*apprehension.[[/hl]] Non-apprehension of Mr Banerjee does not by itself create misapprehension — but in certain conditions it produces the misapprehension that he is Mr Chatterjee or Mr Mukherjee. [[hl]]Thus several wombs produce manifold creatures, the seed in all of them being ignorance.[[/hl]]" },
        { k: "note", t: "[[hl]]Two names, two appeals: {{sk}}Bhārata{{/sk}} in verse 3 charges Arjuna intellectually with the spiritual glory of Bhārat; {{sk}}Kaunteya{{/sk}} in verse 4 appeals emotionally as son of Kuntī.[[/hl]]" }
      ],
      calls: [
        {
          k: "concept", label: "Dattātreya — why the Trinity is one form",
          t: "Brahmā, Viṣṇu and Maheśvara represent creation, maintenance and destruction — [[hl]]three fundamental powers which remain totally integrated and have no separate existence.[[/hl]]\n\n[[hl]]There can be no creation without destruction, no destruction without creation — and neither can manifest without maintenance.[[/hl]] Morning dies, noon is born; noon dies, evening is born; evening dies, night is born: the chain of birth and death is what maintains the day.\n\n[[hl]]The inseparable nature of the three powers is symbolised by the three gods combined in the one form of Lord Dattātreya.[[/hl]]"
        }
      ],
      terms: ["yoni", "garbha", "bījaprada", "adhyāsa", "kāraṇa śarīra", "dattātreya"],
      refs: ["Gītā 9.8", "Gītā 13.2"],
      tags: ["Māyā", "Cosmology", "Trinity", "Ignorance"]
    },

    {
      n: 5, topic: 2, speaker: "Kṛṣṇa",
      dev: "सत्त्वं रजस्तम इति गुणाः प्रकृतिसम्भवाः ।\nनिबध्नन्ति महाबाहो देहे देहिनमव्ययम् ॥",
      iast: "sattvaṁ rajastama iti guṇāḥ prakṛtisambhavāḥ\nnibadhnanti mahābāho dehe dehinamavyayam",
      tr: "Sattva, rajas, tamas — these guṇas qualities born of prakṛti matter bind the indestructible Embodied to the body, O Mahābāho.",
      gist: "The wood tied to the metal is drawn to the magnet — and stays unaffected throughout.",
      points: [
        { k: "concept", t: "[[hl]]Sattva is trans-active, rajas active, tamas inactive. Mixed in different proportions they constitute different individuals.[[/hl]] The guṇas form the material component; the Self is the spiritual core, referred to here as the indestructible Embodied." },
        { k: "concept", t: "[[hl]]The individual is influenced by heat and cold at the physical level, joy and sorrow at the mental, honour and dishonour at the intellectual. The Self remains immaculate — but by virtue of Its association with the guṇas It appears to be affected.[[/hl]]" },
        { k: "story", t: "[[hl]]A magnet attracts metal but not wood. Bind a piece of wood to a metal piece and the combination is attracted — yet the wooden piece per se remains unaffected.[[/hl]] The Self within is the wooden piece." },
        { k: "note", t: "[[hl]]{{sk}}Mahābāho{{/sk}} 'mighty-armed' — Kṛṣṇa deftly suggests that Arjuna use his might to liberate himself from the bondage of the guṇas.[[/hl]]" }
      ],
      terms: ["sattva", "rajas", "tamas", "guṇa", "dehin", "mahābāho"],
      refs: ["Gītā 6.7", "Gītā 13.21"],
      tags: ["Three guṇas", "Spirit & matter", "Symbolism", "Self / Ātman"]
    },
    {
      n: 6, topic: 2, speaker: "Kṛṣṇa",
      dev: "तत्र सत्त्वं निर्मलत्वात्प्रकाशकमनामयम् ।\nसुखसङ्गेन बध्नाति ज्ञानसङ्गेन चानघ ॥",
      iast: "tatra sattvaṁ nirmalatvātprakāśakamanāmayam\nsukhasaṅgena badhnāti jñānasaṅgena cānagha",
      tr: "Of these, sattva being stainless, is luminous and healthy; it binds through attachment to happiness and attachment to knowledge, O Anagha.",
      gist: "Even the best guṇa binds — and the last trace of it must drop off too.",
      points: [
        { k: "concept", t: "[[hl]]The presence of rajas and tamas contaminates the purity of sattva. Tamas expresses as ignorance at the intellectual level, rajas as agitation at the mental level; both mar the transparency of sattva.[[/hl]] [[hl]]Cleanse the personality of both and pure sattva beams forth — you become crystal clear in thinking, physically fit, mentally pure, intellectually mature.[[/hl]]" },
        { k: "concept", t: "[[hl]]But a {{sk}}sāttvika{{/sk}} person short of realisation remains bound to worldly knowledge and happiness. When the last trace of sattva drops off he reaches the trans-sāttvika State[[/hl]] of absolute knowledge and bliss transcending all terrestrial experience." },
        { k: "note", t: "[[hl]]{{sk}}Anagha{{/sk}} 'sinless one' — Kṛṣṇa points to the immaculate nature of Arjuna's Self: being that, he ought not to be attached to or affected by the play of guṇas.[[/hl]]" }
      ],
      terms: ["sattva", "nirmalatva", "anāmaya", "anagha", "sukhasaṅga"],
      refs: [],
      tags: ["Three guṇas", "Attachment", "Names as meaning", "Realisation"]
    },
    {
      n: 7, topic: 2, speaker: "Kṛṣṇa",
      dev: "रजो रागात्मकं विद्धि तृष्णासङ्गसमुद्भवम् ।\nतन्निबध्नाति कौन्तेय कर्मसङ्गेन देहिनम् ॥",
      iast: "rajo rāgātmakaṁ viddhi tṛṣṇāsaṅgasamudbhavam\ntannibadhnāti kaunteya karmasaṅgena dehinam",
      tr: "Know rajas to be of the nature of passion, the source of thirst and attachment; it binds fast O Kaunteya, the embodied by attachment to action.",
      gist: "Two passions — craving for what you lack, clinging to what you have — and both destroy peace.",
      points: [
        { k: "concept", t: "[[hl]]Rajas expresses as {{sk}}tṛṣṇā{{/sk}} thirst, longing, craving for what you do not possess, and as {{sk}}saṅga{{/sk}} attachment, possessiveness for what you do possess. These two destroy mental peace.[[/hl]]" },
        { k: "concept", t: "[[hl]]Your thirst for material possession never ends. Your mind's craving is as insatiable as fire — feed fire with tons of fuel and it consumes it all, ready for more.[[/hl]] The wealthiest longs for more wealth; the most powerful craves more power." },
        { k: "concept", t: "[[hl]]Attachment carries its own law: when you develop a clinging attachment to anything and become extremely possessive, you lose that very object. It ceases to be yours; or the person you are attached to leaves you.[[/hl]]" }
      ],
      terms: ["rajas", "rāga", "tṛṣṇā", "saṅga", "karmasaṅga"],
      refs: ["Gītā 3.39"],
      tags: ["Three guṇas", "Desire", "Attachment", "Stress"]
    },
    {
      n: 8, topic: 2, speaker: "Kṛṣṇa",
      dev: "तमस्त्वज्ञानजं विद्धि मोहनं सर्वदेहिनाम् ।\nप्रमादालस्यनिद्राभिस्तन्निबध्नाति भारत ॥",
      iast: "tamastvajñānajaṁ viddhi mohanaṁ sarvadehinām\npramādālasyanidrābhistannibadhnāti bhārata",
      tr: "But know tamas to be born of ignorance, the deluder of all embodied; it binds fast through heedlessness, indolence and sleep, O Bhārata.",
      gist: "Tamas is not merely laziness — it is the condition of not knowing why you exist.",
      points: [
        { k: "concept", t: "[[hl]]Tamas is an expression of ignorance and it deludes everyone. Beings live through their lives in delusion and confusion — none knows the purpose of one's existence, life before birth, after death.[[/hl]] [[hl]]The mystery of origin: chicken or egg, tree or seed, the primeval ancestor of the human race. Endless doubts drive beings into darkness.[[/hl]]" },
        { k: "concept", t: "[[hl]]Gross ignorance renders a person heedless of his state, his conduct and the consequences of his activities. A {{sk}}tāmasika{{/sk}} person lives through inertia, laziness and sleep — a dull, insipid life bereft of action.[[/hl]]" }
      ],
      terms: ["tamas", "ajñāna", "mohana", "pramāda", "ālasya", "nidrā"],
      refs: ["Gītā 10.3"],
      tags: ["Three guṇas", "Ignorance", "Human potential"]
    },
    {
      n: 9, topic: 2, speaker: "Kṛṣṇa",
      dev: "सत्त्वं सुखे सञ्जयति रजः कर्मणि भारत ।\nज्ञानमावृत्य तु तमः प्रमादे सञ्जयत्युत ॥",
      iast: "sattvaṁ sukhe sañjayati rajaḥ karmaṇi bhārata\njñānamāvṛtya tu tamaḥ pramāde sañjayatyuta",
      tr: "Sattva attaches to happiness, rajas to action O Bhārata, while tamas indeed, having veiled knowledge, attaches to heedlessness.",
      gist: "Three guṇas, three attachments — the agents by which each binds you to the world.",
      points: [
        { k: "concept", t: "[[hl]]Sattva expresses as happiness, which keeps sāttvika people engaged in the world. Such a person promotes peace and happiness for himself and those around, and does not rest content until he reaches supreme Bliss.[[/hl]]" },
        { k: "concept", t: "[[hl]]Rājasika persons become fully involved in worldly affairs, acting incessantly to fulfil manifold desires — and in the process generating more. Thus they engage in feverish activity.[[/hl]]" },
        { k: "concept", t: "[[hl]]Tāmasika persons, with wisdom shrouded, become heedless. Tamas binds them to a life of reckless indifference.[[/hl]]" },
        { k: "note", t: "[[hl]]Note that tamas is described as *veiling knowledge* before it attaches — the other two attach directly.[[/hl]] Tamas must first obscure before it can bind." }
      ],
      terms: ["sañjayati", "pramāda", "āvṛtya"],
      refs: ["Gītā 14.6", "Gītā 14.7", "Gītā 14.8"],
      tags: ["Three guṇas", "Attachment", "Ignorance"]
    },
    {
      n: "10-13", topic: 2, speaker: "Kṛṣṇa",
      dev: "रजस्तमश्चाभिभूय सत्त्वं भवति भारत ।\nरजः सत्त्वं तमश्चैव तमः सत्त्वं रजस्तथा ॥\nसर्वद्वारेषु देहेऽस्मिन्प्रकाश उपजायते ।\nज्ञानं यदा तदा विद्याद्विवृद्धं सत्त्वमित्युत ॥\nलोभः प्रवृत्तिरारम्भः कर्मणामशमः स्पृहा ।\nरजस्येतानि जायन्ते विवृद्धे भरतर्षभ ॥\nअप्रकाशोऽप्रवृत्तिश्च प्रमादो मोह एव च ।\nतमस्येतानि जायन्ते विवृद्धे कुरुनन्दन ॥",
      iast: "rajastamaścābhibhūya sattvaṁ bhavati bhārata\nrajaḥ sattvaṁ tamaścaiva tamaḥ sattvaṁ rajastathā\nsarvadvāreṣu dehe'sminprakāśa upajāyate\njñānaṁ yadā tadā vidyādvivṛddhaṁ sattvamityuta\nlobhaḥ pravṛttirārambhaḥ karmaṇāmaśamaḥ spṛhā\nrajasyetāni jāyante vivṛddhe bharatarṣabha\naprakāśo'pravṛttiśca pramādo moha eva ca\ntamasyetāni jāyante vivṛddhe kurunandana",
      tr: "Sattva arises having predominated over rajas and tamas O Bhārata, and rajas over sattva and tamas, even so tamas over sattva and rajas. When the light of wisdom streams forth through all the gates in this body, then it may be known that sattva indeed is predominant. Greed, activity, undertaking of works, unrest, longing — these arise when rajas predominates, O Bharatarṣabha. Darkness, inertness, heedlessness and also delusion — these arise when tamas predominates, O Kurunandana.",
      gist: "How to diagnose which guṇa is on top in you at any moment — a practical self-test.",
      points: [
        { k: "concept", t: "[[hl]]The three are in constant competition: each rises by predominating over the other two. No one of them is ever absent — only ascendant or subdued.[[/hl]]" },
        { k: "concept", t: "[[hl]]The signs of sattva: the light of wisdom streaming through *all the gates* — the sense organs no longer obscured, perception itself becoming clear.[[/hl]]" },
        { k: "concept", t: "[[hl]]The signs of rajas: {{sk}}lobha{{/sk}} greed, {{sk}}pravṛtti{{/sk}} activity, {{sk}}ārambha{{/sk}} the starting of works, {{sk}}aśama{{/sk}} unrest, {{sk}}spṛhā{{/sk}} longing.[[/hl]] Note that the list includes both restless activity *and* the mental unrest behind it." },
        { k: "concept", t: "[[hl]]The signs of tamas: {{sk}}aprakāśa{{/sk}} darkness, {{sk}}apravṛtti{{/sk}} inertness, {{sk}}pramāda{{/sk}} heedlessness, {{sk}}moha{{/sk}} delusion.[[/hl]] The exact negation of the rajas list, with delusion added." },
        { k: "note", t: "[[hl]]The sequence trips at sattva here as it does throughout the chapter.[[/hl]] Rajas and tamas *produce* their signs; sattva is *known by* its light — a state recognised rather than an effect generated." }
      ],
      terms: ["vivṛddha", "prakāśa", "lobha", "pravṛtti", "aśama", "spṛhā", "aprakāśa", "moha"],
      refs: ["Gītā 14.16"],
      tags: ["Three guṇas", "Self-examination", "Desire", "Ignorance"]
    },

    {
      n: "14-15", topic: 3, speaker: "Kṛṣṇa",
      dev: "यदा सत्त्वे प्रवृद्धे तु प्रलयं याति देहभृत् ।\nतदोत्तमविदां लोकानमलान्प्रतिपद्यते ॥\nरजसि प्रलयं गत्वा कर्मसङ्गिषु जायते ।\nतथा प्रलीनस्तमसि मूढयोनिषु जायते ॥",
      iast: "yadā sattve pravṛddhe tu pralayaṁ yāti dehabhṛt\ntadottamavidāṁ lokānamalānpratipadyate\nrajasi pralayaṁ gatvā karmasaṅgiṣu jāyate\ntathā pralīnastamasi mūḍhayoniṣu jāyate",
      tr: "When the embodied being indeed meets death in the predominance of sattva, then he attains to the spotless worlds of the knowers of the Supreme. Meeting death in rajas he is born among those attached to action; so also, dying in tamas he is born in the wombs of the senseless.",
      gist: "The guṇa predominant at death determines the next environment — pure, frenzied, or senseless.",
      points: [
        { k: "concept", t: "[[hl]]Dying with sattva predominant, a person reincarnates in a pure, clean world conducive to further spiritual development.[[/hl]]" },
        { k: "concept", t: "[[hl]]Dying in rajas he reincarnates in a world of frenzied action, among people involved in mundane activity. He develops greed for possessing and enjoying more and more — leading to endless sorrow. Such a person does not evolve; he remains caught in the cycle.[[/hl]]" },
        { k: "concept", t: "[[hl]]Dying in tamas he is born in a senseless world, and following the lowest of guṇas he devolves.[[/hl]]" },
        { k: "note", t: "[[hl]]As at 8.5–6, the guṇa predominant at death is not a lottery — it is the resultant of a lifetime.[[/hl]]" }
      ],
      terms: ["dehabhṛt", "pralaya", "karmasaṅgī", "mūḍhayoni"],
      refs: ["Gītā 8.5", "Gītā 8.6"],
      tags: ["Three guṇas", "Death", "Reincarnation"]
    },
    {
      n: 16, topic: 3, speaker: "Kṛṣṇa",
      dev: "कर्मणः सुकृतस्याहुः सात्त्विकं निर्मलं फलम् ।\nरजसस्तु फलं दुःखमज्ञानं तमसः फलम् ॥",
      iast: "karmaṇaḥ sukṛtasyāhuḥ sāttvikaṁ nirmalaṁ phalam\nrajasastu phalaṁ duḥkhamajñānaṁ tamasaḥ phalam",
      tr: "The fruit of good action they say is sāttvika, pure, while the fruit of rajas is sorrow; the fruit of tamas, ignorance.",
      gist: "The verse where the grammar deliberately breaks — and the break is the doctrine.",
      points: [
        { k: "concept", t: "[[hl]]The sequence of thought trips when it comes to sattva. Rajas produces sorrow, tamas produces ignorance — but the verse reverses the cause-effect relation to say the fruit of good *action* is sattva.[[/hl]]" },
        { k: "concept", t: "[[hl]]The reason: pure sattva instantly transforms into trans-sattva, the absolute — the transcendental State of vāsanā-lessness, causelessness. Cause and effect culminate in the ultimate state of sattva.[[/hl]]" },
        { k: "concept", t: "[[hl]]Sattva does not produce anything. It is a state reached through concerted effort in the right direction.[[/hl]] Contrasted with the absolute state of sattva, the states of rajas and tamas are limited, producing sorrow and ignorance respectively." }
      ],
      terms: ["sukṛta", "phala", "nirmala", "vāsanā"],
      refs: ["Gītā 14.11", "Gītā 14.17"],
      tags: ["Three guṇas", "Law of causation", "Method of teaching", "Realisation"]
    },
    {
      n: 17, topic: 3, speaker: "Kṛṣṇa",
      dev: "सत्त्वात्सञ्जायते ज्ञानं रजसो लोभ एव च ।\nप्रमादमोहौ तमसो भवतोऽज्ञानमेव च ॥",
      iast: "sattvātsañjāyate jñānaṁ rajaso lobha eva ca\npramādamohau tamaso bhavato'jñānameva ca",
      tr: "From sattva arises knowledge and from rajas greed, from tamas arises heedlessness and delusion and also ignorance.",
      gist: "The sun does not appear because the world turns — it was there, and the world moved into position.",
      points: [
        { k: "concept", t: "[[hl]]A seeker eradicates tamas and rajas and becomes established in sattva. In the transparent purity of sattva he realises his own Self.[[/hl]]" },
        { k: "story", t: "[[hl]]Like the sun emerging as the world revolves around it. The world does not *produce* the sun — the ever-present sun reveals itself when the world moves into that position.[[/hl]] Similarly, in the state of pure sattva the Self reveals Itself." },
        { k: "concept", t: "[[hl]]This verse seems to reintroduce direct cause-effect for sattva, at variance with verses 11 and 16.[[/hl]] It does not conflict, [[hl]]if 'knowledge' here means the sharp intellect and profound knowledge of the terrestrial world that a sāttvika nature creates — not Knowledge of Self.[[/hl]]" }
      ],
      terms: ["lobha", "pramāda", "moha", "ajñāna"],
      refs: ["Gītā 14.11", "Gītā 14.16"],
      tags: ["Three guṇas", "Knowledge & wisdom", "Symbolism", "Realisation"]
    },
    {
      n: 18, topic: 3, speaker: "Kṛṣṇa",
      dev: "ऊर्ध्वं गच्छन्ति सत्त्वस्था मध्ये तिष्ठन्ति राजसाः ।\nजघन्यगुणवृत्तिस्था अधो गच्छन्ति तामसाः ॥",
      iast: "ūrdhvaṁ gacchanti sattvasthā madhye tiṣṭhanti rājasāḥ\njaghanyaguṇavṛttisthā adho gacchanti tāmasāḥ",
      tr: "Those established in sattva move upwards, the rājasika remain in the middle, the tāmasika following the course of the lowest guṇa quality, go downwards.",
      gist: "The important thing is not where you stand but which way you are moving.",
      points: [
        { k: "concept", t: "[[hl]]Those established in sattva evolve to Self-realisation. The rājasika go through the mundane cycle, living a life of false contentment with no aim or aspiration for higher evolution. The tāmasika sink into the abyss of ignorance[[/hl]] — and dying with extreme tamas could be born even as animal or plant." },
        { k: "concept", t: "[[hl]]The important aspect of life is the direction you take. A person in a higher spiritual state could move downward, devolve; another at a lower state could move upward, evolve.[[/hl]] [[hl]]Regardless of your present status you must direct your efforts towards evolution. The direction of your energies makes or mars you.[[/hl]]" },
        { k: "note", t: "[[hl]]The same principle as 9.30 — what matters is that he has rightly resolved, not where the resolve found him.[[/hl]]" }
      ],
      terms: ["ūrdhva", "jaghanyaguṇa", "sattvastha"],
      refs: ["Gītā 9.30"],
      tags: ["Three guṇas", "Effort", "Ideal", "Gradual growth"]
    },

    {
      n: 19, topic: 4, speaker: "Kṛṣṇa",
      dev: "नान्यं गुणेभ्यः कर्तारं यदा द्रष्टानुपश्यति ।\nगुणेभ्यश्च परं वेत्ति मद्भावं सोऽधिगच्छति ॥",
      iast: "nānyaṁ guṇebhyaḥ kartāraṁ yadā draṣṭānupaśyati\nguṇebhyaśca paraṁ vetti madbhāvaṁ so'dhigacchati",
      tr: "When the seer perceives no agent other than the guṇas qualities and knows the Higher beyond the guṇas, he attains My being.",
      gist: "Two perceptions required — that only guṇas act, and that something lies beyond them.",
      points: [
        { k: "concept", t: "[[hl]]Brahman has no expression per se; through the guṇas It manifests as the pluralistic phenomena of the world. The ignorant remain caught in the display, having lost sight of the underlying Reality.[[/hl]]" },
        { k: "concept", t: "[[hl]]The same truth holds relatively as well as absolutely. As a seeker begins to identify with the Self he views the guṇas objectively — realising the Self merely enlivens them to manifest their natures. He remains relatively detached; when identification is complete he becomes the absolute Witness of this world.[[/hl]]" }
      ],
      terms: ["kartā", "draṣṭā", "madbhāva", "sākṣī"],
      refs: ["Gītā 13.30", "Gītā 3.27"],
      tags: ["Three guṇas", "Witness", "Actionlessness", "Realisation"]
    },
    {
      n: 20, topic: 4, speaker: "Kṛṣṇa",
      dev: "गुणानेतानतीत्य त्रीन्देही देहसमुद्भवान् ।\nजन्ममृत्युजरादुःखैर्विमुक्तोऽमृतमश्नुते ॥",
      iast: "guṇānetānatītya trīndehī dehasamudbhavān\njanmamṛtyujarāduḥkhairvimukto'mṛtamaśnute",
      tr: "Having crossed over these three guṇas qualities, the dweller in the body is completely freed from birth, death, old age and pain arising from the body and attains immortality.",
      gist: "Five metamorphic changes, each carrying pain — and all five belong to the guṇas, not to you.",
      points: [
        { k: "concept", t: "[[hl]]The individual is subject to five metamorphic changes — birth, growth, decay, disease and death. Each has inherently an element of pain in it, so an individual goes through suffering all his life.[[/hl]]" },
        { k: "concept", t: "[[hl]]A human being has the capacity to identify with either the guṇas or the Self. The ignorant identify with the guṇas and suffer the changes; the wise transcends them by focussing attention upon the inner Self.[[/hl]] [[hl]]The more he identifies with the Self, the less he suffers from the ever-changing guṇas.[[/hl]]" },
        { k: "concept", t: "[[hl]]Birth and death are two sides of a coin; together they effect change. Entangled with the guṇas an individual is caught in the web of change. Transcending them he becomes changeless.[[/hl]]" }
      ],
      terms: ["atītya", "dehin", "amṛta", "ṣaḍvikāra"],
      refs: ["Gītā 2.20"],
      tags: ["Liberation", "Three guṇas", "Self / Ātman", "Reincarnation"]
    },
    {
      n: 21, topic: 4, speaker: "Arjuna",
      dev: "कैर्लिङ्गैस्त्रीन्गुणानेतानतीतो भवति प्रभो ।\nकिमाचारः कथं चैतांस्त्रीन्गुणानतिवर्तते ॥",
      iast: "kairliṅgaistrīnguṇānetānatīto bhavati prabho\nkimācāraḥ kathaṁ caitāṁstrīnguṇānativartate",
      tr: "What marks has he who has crossed over these three guṇas qualities, O Lord? What is his conduct and how does he go beyond these three guṇas?",
      gist: "Three questions — the marks, the conduct, and the method.",
      points: [
        { k: "idea", t: "[[hl]]Kṛṣṇa's lucid presentation of the structure of the guṇas and That which lies beyond them has inspired Arjuna to want enlightenment for himself.[[/hl]] The question is no longer academic." },
        { k: "note", t: "[[hl]]Kṛṣṇa answers the *method* first (verses 22–24) and the *state* afterwards (verse 25)[[/hl]] — reversing Arjuna's order, since the practice matters more than the description." }
      ],
      terms: ["liṅga", "ācāra", "ativartate"],
      refs: ["Gītā 2.54"],
      tags: ["Teacher–student", "Three guṇas", "Sādhanā"]
    },
    {
      n: 22, topic: 4, speaker: "Kṛṣṇa",
      dev: "प्रकाशं च प्रवृत्तिं च मोहमेव च पाण्डव ।\nन द्वेष्टि सम्प्रवृत्तानि न निवृत्तानि काङ्क्षति ॥",
      iast: "prakāśaṁ ca pravṛttiṁ ca mohameva ca pāṇḍava\nna dveṣṭi sampravṛttāni na nivṛttāni kāṅkṣati",
      tr: "Light, activity and even delusion O Pāṇḍava, he hates not when present nor longs for them when absent.",
      gist: "The method is dissociation, and it proceeds in three stages across three verses.",
      points: [
        { k: "concept", t: "[[hl]]The way to transcend the guṇas is dissociation from them, and dissociation arises from gradual attunement to the Self within.[[/hl]]" },
        { k: "concept", t: "[[hl]]The three stages: this verse shows disinterest in the *presence or absence* of the guṇas; verse 23 shows unconcern with their *functions*; verse 24 shows detachment towards the *effects* they produce.[[/hl]]" },
        { k: "note", t: "[[hl]]Light, activity and delusion are sattva, rajas and tamas respectively.[[/hl]] Note that even light — sattva — is neither longed for nor hated." }
      ],
      terms: ["prakāśa", "pravṛtti", "moha", "kāṅkṣati"],
      refs: ["Gītā 14.23", "Gītā 14.24"],
      tags: ["Three guṇas", "Detachment", "Sādhanā", "Equanimity"]
    },
    {
      n: 23, topic: 4, speaker: "Kṛṣṇa",
      dev: "उदासीनवदासीनो गुणैर्यो न विचाल्यते ।\nगुणा वर्तन्त इत्येव योऽवतिष्ठति नेङ्गते ॥",
      iast: "udāsīnavadāsīno guṇairyo na vicālyate\nguṇā vartanta ityeva yo'vatiṣṭhati neṅgate",
      tr: "He who, seated like one unconcerned, is not moved by guṇas qualities; who, realising that only guṇas function, is firm and moves not.",
      gist: "The one insight in this chapter that most changes daily life.",
      points: [
        { k: "concept", t: "[[hl]]The wise one realises that the guṇas alone manifest themselves in the world in distinct ways. He objectively sees everyone functioning *helplessly* according to their own guṇas.[[/hl]] The ignorant become involved and are tossed about by fluctuating guṇas." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the husband and the wife",
          t: "[[hl]]A husband bitterly complains of a nagging wife. A wife condemns the rudeness of a hysterical husband.[[/hl]]\n\n[[hl]]Neither of them knows that the other acts helplessly according to his or her inherent guṇas.[[/hl]] But the wise understands that the guṇas perforce manifest in a person, and remains unaffected and unmoved by others' external behaviour.\n\n[[hl]]A seeker must develop this attitude of unconcern towards the world — remain firm within while the different guṇas play their roles, and direct his attention towards his own evolution.[[/hl]]"
        }
      ],
      terms: ["udāsīna", "vicālyate", "guṇa"],
      refs: ["Gītā 13.9", "Gītā 9.9"],
      tags: ["Three guṇas", "Equanimity", "Witness", "Forgiveness"]
    },
    {
      n: 24, topic: 4, speaker: "Kṛṣṇa",
      dev: "समदुःखसुखः स्वस्थः समलोष्टाश्मकाञ्चनः ।\nतुल्यप्रियाप्रियो धीरस्तुल्यनिन्दात्मसंस्तुतिः ॥",
      iast: "samaduḥkhasukhaḥ svasthaḥ samaloṣṭāśmakāñcanaḥ\ntulyapriyāpriyo dhīrastulyanindātmasaṁstutiḥ",
      tr: "He to whom joy and sorrow are same, rooted in Self, to whom a clod of earth, stone and gold are same, to whom pleasant and unpleasant are alike, the wise, to him much censure and praise are alike.",
      gist: "Four pairs, each belonging to a different level of the personality.",
      points: [
        { k: "concept", t: "[[hl]]The play of guṇas produces pleasantness and unpleasantness for the body, joy or sorrow for the mind, praise or censure for the intellect — and at the material level, earth, stone or gold.[[/hl]] [[hl]]Those three symbolise material possession ranging from the least to the most valuable.[[/hl]]" },
        { k: "concept", t: "[[hl]]The ignorant are affected at all three levels of their personality, and additionally suffer from dependence on material possession — affected by the alternation of wealth and poverty.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Svastha{{/sk}} literally 'established in oneself' — the seeker frees himself from the influence of possession, environment, emotional difference and intellectual vacillation, maintaining equanimity through all of it.[[/hl]]" }
      ],
      terms: ["svastha", "samaloṣṭāśmakāñcana", "dhīra", "nindā", "saṁstuti"],
      refs: ["Gītā 6.8", "Gītā 2.38"],
      tags: ["Equanimity", "Three guṇas", "Body–Mind–Intellect", "Detachment"]
    },
    {
      n: 25, topic: 4, speaker: "Kṛṣṇa",
      dev: "मानापमानयोस्तुल्यस्तुल्यो मित्रारिपक्षयोः ।\nसर्वारम्भपरित्यागी गुणातीतः स उच्यते ॥",
      iast: "mānāpamānayostulyastulyo mitrāripakṣayoḥ\nsarvārambhaparityāgī guṇātītaḥ sa ucyate",
      tr: "Alike in honour and dishonour, alike to friend and foe, relinquishing all undertakings, he is said to have crossed over the guṇas qualities.",
      gist: "Two pairs standing for the whole inner and outer world — and then the relinquishing of undertakings.",
      points: [
        { k: "concept", t: "[[hl]]Honour and dishonour symbolise the range of opposites that disturb one internally — the feelings and thoughts of the subtle body. Friend and foe symbolise the opposites of the external world[[/hl]] — wealth and poverty, heat and cold, health and disease that the gross body meets." },
        { k: "concept", t: "[[hl]]{{sk}}Sarvārambhaparityāgī{{/sk}} 'relinquishing all undertakings' — people undertake physical, mental or intellectual works only for personal pleasure, contentment and fulfilment. For the Enlightened person that exercise becomes futile, because he already revels in fulfilment.[[/hl]]" }
      ],
      terms: ["mānāpamāna", "guṇātīta", "sarvārambhaparityāgī"],
      refs: ["Gītā 12.18", "Gītā 3.17"],
      tags: ["Equanimity", "Pairs of opposites", "Realisation", "Renunciation"]
    },
    {
      n: 26, topic: 4, speaker: "Kṛṣṇa",
      dev: "मां च योऽव्यभिचारेण भक्तियोगेन सेवते ।\nस गुणान्समतीत्यैतान्ब्रह्मभूयाय कल्पते ॥",
      iast: "māṁ ca yo'vyabhicāreṇa bhaktiyogena sevate\nsa guṇānsamatītyaitānbrahmabhūyāya kalpate",
      tr: "And he who serves Me with unswerving yoga of devotion, he, having duly crossed these guṇas, is fit for becoming Brahman.",
      gist: "The means named at last — and it is devotion, not analysis.",
      points: [
        { k: "concept", t: "[[hl]]A seeker reaches that exalted state through unswerving yoga of devotion. He crosses the guṇas and reaches the Abode of the immortal, immutable Brahman.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Avyabhicāreṇa{{/sk}} 'unswerving' is the same qualifier used at 13.10 for devotion among the twenty qualities[[/hl]] — devotion that admits no other object, which is why it can displace attachment to the guṇas." }
      ],
      terms: ["avyabhicāra", "bhakti yoga", "brahmabhūya"],
      refs: ["Gītā 13.10", "Gītā 7.14"],
      tags: ["Devotion", "Liberation", "Three guṇas", "Sādhanā"]
    },
    {
      n: 27, topic: 4, speaker: "Kṛṣṇa",
      dev: "ब्रह्मणो हि प्रतिष्ठाहममृतस्याव्ययस्य च ।\nशाश्वतस्य च धर्मस्य सुखस्यैकान्तिकस्य च ॥",
      iast: "brahmaṇo hi pratiṣṭhāhamamṛtasyāvyayasya ca\nśāśvatasya ca dharmasya sukhasyaikāntikasya ca",
      tr: "For I am the abode of Brahman, immortal, immutable, eternal dharma Being and absolute bliss.",
      gist: "The chapter of the three guṇas closes by naming what has no guṇas at all.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Pratiṣṭhā{{/sk}} 'abode' or 'foundation' — the guṇas rest on this, as everything in the chapter has rested on it.[[/hl]] The whole analysis of sattva, rajas and tamas has been an analysis of what is superimposed." },
        { k: "concept", t: "[[hl]]Four terms: {{sk}}amṛta{{/sk}} immortal, {{sk}}avyaya{{/sk}} immutable, {{sk}}śāśvata dharma{{/sk}} eternal righteousness, {{sk}}aikāntika sukha{{/sk}} absolute bliss.[[/hl]] Each is the negation of something the guṇas produce — mortality, change, the shifting standards of conduct, and pleasure that turns to sorrow." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे गुणत्रयविभागयोगो नाम चतुर्दशोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the fourteenth chapter entitled 'The Yoga of Distinction of the Three Guṇas'."
        }
      ],
      terms: ["pratiṣṭhā", "amṛta", "avyaya", "śāśvata dharma", "aikāntika sukha"],
      refs: ["Upaniṣads"],
      tags: ["Brahman", "Substratum", "Liberation", "Happiness"]
    }
  ]
};
