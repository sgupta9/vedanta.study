/* ============================================================
   Bhagavad Gītā — Chapter 7 : Jñāna Vijñāna Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[7] = {
  n: 7,
  title: "The Yoga of Knowledge and Wisdom",
  devTitle: "ज्ञानविज्ञानयोगः",
  iastTitle: "Jñānavijñānayogaḥ",
  verseCount: 30,

  intro: [
    "The register changes here. [[hl]]Throughout this chapter Kṛṣṇa uses the first person singular 'Me' to mean the supreme Reality, Brahman[[/hl]] — and the subject is no longer the seeker's practice but the nature of what is sought: the immanence and transcendence of Brahman, Its lower and higher natures.",
    "The chapter's most useful practical passage is verses 16–19, [[hl]]the four kinds of virtuous people who worship God[[/hl]]. Three of them approach God for limited ends — the {{sk}}ārta{{/sk}} for solace, the {{sk}}arthārthī{{/sk}} for wealth, the {{sk}}jijñāsu{{/sk}} for intellectual satisfaction. Only the {{sk}}jñānī{{/sk}} worships without any worldly reward in view.",
    "Two ideas recur and are worth watching for. [[hl]]The world is an illusion projected by the three guṇas acting like a prism on colourless light[[/hl]] — remove the prism and the colours return to their source. And [[hl]]the coiled spring[[/hl]]: having lost your original infinite stature, a built-in pressure develops to regain it, and that pressure is what manifests as every desire you have."
  ],

  topics: [
    { t: "Two aspects of Brahman (God)", r: "1–6" },
    { t: "How Brahman manifests Itself", r: "7–11" },
    { t: "The vicious do not know or seek Brahman", r: "12–15" },
    { t: "The four virtuous types who worship God", r: "16–19" },
    { t: "The deluded seek and gain finite fruit", r: "20–25" },
    { t: "The wise seek and gain Brahman", r: "26–30" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Kṛṣṇa",
      dev: "मय्यासक्तमनाः पार्थ योगं युञ्जन्मदाश्रयः ।\nअसंशयं समग्रं मां यथा ज्ञास्यसि तच्छृणु ॥",
      iast: "mayyāsaktamanāḥ pārtha yogaṁ yuñjanmadāśrayaḥ\nasaṁśayaṁ samagraṁ māṁ yathā jñāsyasi tacchṛṇu",
      tr: "O Pārtha, with the mind attached to Me, practising yoga, taking refuge in Me, how you shall without doubt know Me fully, that you do hear.",
      gist: "The mission stated plainly: you are born in this world only to regain the Self you have strayed from.",
      points: [
        { k: "concept", t: "[[hl]]The mind becomes enmeshed in the world through its constant pursuit of objects and beings.[[/hl]] The remedy is not to abolish attachment but to redirect it — shift the focus from the external world to the Self within." },
        { k: "concept", t: "[[hl]]Your mission in life is to discover your real Self. You have strayed away from it. You are born in this world only to regain the lost Self.[[/hl]]" },
        { k: "note", t: "Kṛṣṇa opens with encouragement rather than doctrine: [[hl]]listen to what I teach and you will undoubtedly reach Me[[/hl]]." }
      ],
      terms: ["āsaktamanas", "madāśraya", "yoga", "yuj"],
      refs: [],
      tags: ["Devotion", "Self / Ātman", "Ideal"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "ज्ञानं तेऽहं सविज्ञानमिदं वक्ष्याम्यशेषतः ।\nयज्ज्ञात्वा नेह भूयोऽन्यज्ज्ञातव्यमवशिष्यते ॥",
      iast: "jñānaṁ te'haṁ savijñānamidaṁ vakṣyāmyaśeṣataḥ\nyajjñātvā neha bhūyo'nyajjñātavyamavaśiṣyate",
      tr: "I will declare to you in full this knowledge together with wisdom which having known nothing more here remains to be known.",
      gist: "A guru can give knowledge, not wisdom — so how can Kṛṣṇa promise wisdom? The answer is in how the text is built.",
      points: [
        { k: "concept", t: "[[hl]]Knowledge is obtained objectively from an external source; wisdom is gained subjectively within yourself. Knowledge through sight and tuition; wisdom through insight and intuition.[[/hl]]" },
        { k: "concept", t: "The three deficiencies of ignorance and their three remedies: [[hl]]lack of knowledge, removed by {{sk}}śravaṇa{{/sk}} — listening to masters and studying scripture. Lack of understanding, removed by {{sk}}manana{{/sk}} — your own independent reflection on what you have heard. Lack of experience, removed by {{sk}}nididhyāsana{{/sk}} — meditation.[[/hl]]" },
        { k: "concept", t: "So how can wisdom be imparted? [[hl]]By the structure of the text itself. Kṛṣṇa deals with the Self so thoroughly, approaching it from so many angles, that the reader is automatically drawn to reflect and meditate upon it.[[/hl]] That ingenious method of education is how the promise is kept." }
      ],
      terms: ["jñāna", "vijñāna", "śravaṇa", "manana", "nididhyāsana"],
      refs: [],
      tags: ["Knowledge & wisdom", "Sādhanā", "Method of teaching"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "मनुष्याणां सहस्रेषु कश्चिद्यतति सिद्धये ।\nयततामपि सिद्धानां कश्चिन्मां वेत्ति तत्त्वतः ॥",
      iast: "manuṣyāṇāṁ sahasreṣu kaścidyatati siddhaye\nyatatāmapi siddhānāṁ kaścinmāṁ vetti tattvataḥ",
      tr: "Among thousands of men scarce one strives for perfection; of those who strive and succeed, scarce one knows Me in essence.",
      gist: "Read as encouragement, not discouragement — it places the striver on a high pedestal.",
      points: [
        { k: "concept", t: "[[hl]]A human being is the chef d'œuvre of creation, a masterpiece among creatures, blessed with infinite potentiality. And yet hardly anyone strives for self-development, much less Self-realisation.[[/hl]]" },
        { k: "concept", t: "The reason is temperamental, not intellectual: [[hl]]people run after the enchantments of the world because they provide instant pleasure. They lack the patience and perseverance to strive and wait indefinitely for long-term benefit.[[/hl]]" },
        { k: "concept", t: "[[hl]]So the one who strives for perfection belongs to a highly privileged class, and the one who strives to realise the Self is unique.[[/hl]] Seekers should derive satisfaction and encouragement from this verse rather than despair." }
      ],
      terms: ["siddhi", "tattvataḥ"],
      refs: [],
      tags: ["Effort", "Human potential", "Sādhanā"]
    },
    {
      n: 4, topic: 1, speaker: "Kṛṣṇa",
      dev: "भूमिरापोऽनलो वायुः खं मनो बुद्धिरेव च ।\nअहङ्कार इतीयं मे भिन्ना प्रकृतिरष्टधा ॥",
      iast: "bhūmirāpo'nalo vāyuḥ khaṁ mano buddhireva ca\nahaṅkāra itīyaṁ me bhinnā prakṛtiraṣṭadhā",
      tr: "Earth, water, fire, air, space, mind, intellect and also ego — such is the eightfold division of My prakṛti (nature).",
      gist: "The lower nature of Brahman, in eight parts — and the eighth, ego, is what stitches the other seven to you.",
      points: [
        { k: "concept", t: "[[hl]]The five rudimentary elements — space, air, fire, water, earth — are the {{sk}}mahābhūtas{{/sk}}. In their pure nascent form they combine to mould subtle matter[[/hl]]: the material of mind, intellect and ego. [[hl]]Grossified through {{sk}}pañcīkaraṇa{{/sk}}, they combine to mould gross matter[[/hl]] — the physical body." },
        { k: "concept", t: "[[hl]]The physical body houses the five {{sk}}jñāna indriyas{{/sk}} organs of perception and five {{sk}}karma indriyas{{/sk}} organs of action. The mind consists of passions and emotions, feelings and impulses, likes and dislikes, doubts and indecision. The intellect thinks, reasons, discriminates, judges and decides.[[/hl]]" },
        { k: "concept", t: "[[hl]]The ego ({{sk}}ahaṅkāra{{/sk}}) is the third factor, which connects the impulses of the mind and the decisions of the intellect as one's *own*[[/hl]] — the feeling that both the doubts and the decisions are 'mine'. [[hl]]That idea of possessiveness is the ego.[[/hl]]" }
      ],
      terms: ["prakṛti", "mahābhūta", "pañcīkaraṇa", "ahaṅkāra", "manas", "buddhi", "jñāna indriya", "karma indriya"],
      refs: [],
      tags: ["Spirit & matter", "Body–Mind–Intellect", "Ego", "Five elements"]
    },
    {
      n: 5, topic: 1, speaker: "Kṛṣṇa",
      dev: "अपरेयमितस्त्वन्यां प्रकृतिं विद्धि मे पराम् ।\nजीवभूतां महाबाहो ययेदं धार्यते जगत् ॥",
      iast: "apareyamitastvanyāṁ prakṛtiṁ viddhi me parām\njīvabhūtāṁ mahābāho yayedaṁ dhāryate jagat",
      tr: "This is the lower. But different from it, O Mahābāho, know my higher prakṛti (nature), the life-element by which this universe is supported.",
      gist: "Matter is inert, and so is Spirit. Life is what happens when they meet.",
      points: [
        { k: "concept", t: "[[hl]]The lower nature, comprising mere matter, has no life in itself. The higher nature is the life-element which enlivens matter.[[/hl]] Brahman as Spirit and matter combines to bring about the expression of life." },
        { k: "concept", t: "[[hl]]The equipments are inert and insentient in themselves. But on contacting the Self they become sentient.[[/hl]] The Self is the sentient principle, the life-giving power." },
        { k: "story", t: "The relation is that of [[hl]]electricity to a bulb. A bulb in itself has no light. Nor does electricity. But when electricity contacts a bulb there is a brilliant expression of light.[[/hl]] Similarly body and mind-intellect-ego have no life inherent in them, nor does the Self — but combined, there is a scintillating expression of life." },
        { k: "note", t: "{{sk}}Mahābāho{{/sk}} 'mighty-armed' — [[hl]]a subtle suggestion that Arjuna use his mighty arms to conquer the higher aspect of Brahman, the supreme Self within[[/hl]]." }
      ],
      terms: ["parā prakṛti", "aparā prakṛti", "jīvabhūta", "mahābāho"],
      refs: ["Gītā 2.12"],
      tags: ["Spirit & matter", "Self / Ātman", "Symbolism"]
    },
    {
      n: 6, topic: 1, speaker: "Kṛṣṇa",
      dev: "एतद्योनीनि भूतानि सर्वाणीत्युपधारय ।\nअहं कृत्स्नस्य जगतः प्रभवः प्रलयस्तथा ॥",
      iast: "etadyonīni bhūtāni sarvāṇītyupadhāraya\nahaṁ kṛtsnasya jagataḥ prabhavaḥ pralayastathā",
      tr: "Know this to be the womb of all beings. I am the origin and dissolution of the whole universe.",
      gist: "The higher and lower natures are the warp and woof of creation.",
      points: [
        { k: "concept", t: "[[hl]]The higher and lower parts of Brahman act as the warp and the woof of creation.[[/hl]] Their combination is what this verse calls the womb — the cause of the universe of living beings." },
        { k: "story", t: "[[hl]]Brahman is the substratum, like an ocean supporting waves on its surface. Waves emerge from the ocean, exist for a while in the ocean and merge back into the ocean.[[/hl]] So the ocean is the origin ({{sk}}prabhava{{/sk}}) and the dissolution ({{sk}}pralaya{{/sk}}) of all waves." }
      ],
      terms: ["prabhava", "pralaya", "yoni"],
      refs: [],
      tags: ["Brahman", "Substratum", "Cosmology"]
    },

    {
      n: 7, topic: 2, speaker: "Kṛṣṇa",
      dev: "मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय ।\nमयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ॥",
      iast: "mattaḥ parataraṁ nānyatkiñcidasti dhanañjaya\nmayi sarvamidaṁ protaṁ sūtre maṇigaṇā iva",
      tr: "There is naught higher than Me O Dhanañjaya; all this is strung on Me as rows of gems on a string.",
      gist: "The string holding the gems — and the proof is the 'I' that survives even deep sleep.",
      points: [
        { k: "concept", t: "[[hl]]Brahman pervades all three states of consciousness.[[/hl]] In waking you say 'I see', 'I know', 'I am a child', 'I am an old man'. In dream you say 'I' with equal conviction, though you are a different person entirely — Gupta awake, Thomas in the dream." },
        { k: "concept", t: "The decisive case is deep sleep. [[hl]]You say 'I slept so soundly' — you affirm the experience, yet you experienced nothing, a void. If there was absolutely nothing there, who carried the report? Who brought the evidence on waking?[[/hl]]" },
        { k: "concept", t: "[[hl]]There must be something in you which is awake even in deep sleep. That something never sleeps.[[/hl]] It extends to waking, dream and deep sleep and beyond, exists in past, present and future — [[hl]]and that 'I' is your own Self, the absolute Consciousness, the string on which everything is strung[[/hl]]." }
      ],
      terms: ["sūtra", "maṇigaṇa", "dhanañjaya"],
      refs: ["Gītā 2.12"],
      tags: ["Three states of consciousness", "Consciousness", "Brahman", "Symbolism"]
    },
    {
      n: 8, topic: 2, speaker: "Kṛṣṇa",
      dev: "रसोऽहमप्सु कौन्तेय प्रभास्मि शशिसूर्ययोः ।\nप्रणवः सर्ववेदेषु शब्दः खे पौरुषं नृषु ॥",
      iast: "raso'hamapsu kaunteya prabhāsmi śaśisūryayoḥ\npraṇavaḥ sarvavedeṣu śabdaḥ khe pauruṣaṁ nṛṣu",
      tr: "O Kaunteya, I am the sapidity in waters, radiance in sun and moon, praṇava (syllable Om) in all the Vedas, sound in space, manhood in men.",
      gist: "Electricity can rightfully say: I am light in bulbs, movement in fans, heat in heaters.",
      points: [
        { k: "concept", t: "[[hl]]Water is the base of all tastes. Water itself has no taste — but without water there can be no taste.[[/hl]] Similarly Brahman is devoid of every attribute including taste, yet lends water the capacity for it." },
        { k: "concept", t: "[[hl]]Sun and moon represent direct and indirect light, thereby covering all sources of light.[[/hl]] Brahman is the essential principle illumining every one of them." },
        { k: "concept", t: "[[hl]]{{sk}}Om{{/sk}} is the most powerful mantra of Brahman because it covers both articulate and inarticulate sound.[[/hl]] The articulate aspect carries a deep philosophical meaning appealing to your reason; the inarticulate makes an intonational effect upon your feelings. [[hl]]With both effects together, Om brings a seeker into perfect attunement with Brahman.[[/hl]]" }
      ],
      terms: ["rasa", "praṇava", "om", "śabda", "pauruṣa"],
      refs: ["Vedas"],
      tags: ["Brahman", "Om", "Symbolism", "Immanence"]
    },
    {
      n: 9, topic: 2, speaker: "Kṛṣṇa",
      dev: "पुण्यो गन्धः पृथिव्यां च तेजश्चास्मि विभावसौ ।\nजीवनं सर्वभूतेषु तपश्चास्मि तपस्विषु ॥",
      iast: "puṇyo gandhaḥ pṛthivyāṁ ca tejaścāsmi vibhāvasau\njīvanaṁ sarvabhūteṣu tapaścāsmi tapasviṣu",
      tr: "I am the sweet fragrance in earth and the brilliance in fire, I am the life in all beings and the austerity in ascetics.",
      gist: "Each item is chosen as the *essential* attribute of its class, not an incidental one.",
      points: [
        { k: "concept", t: "[[hl]]Of the five elements, only earth has odour as its particular attribute[[/hl]] — the other four do not. And the qualification 'sweet' matters: [[hl]]an unpleasant smell agitates the mind while a pleasant fragrance soothes it, and a calm mind leads one to Brahman.[[/hl]]" },
        { k: "concept", t: "[[hl]]Brilliance is the intrinsic nature of fire[[/hl]], so Brahman is its integral core." },
        { k: "concept", t: "[[hl]]Austerity is the sap that nourishes the life of an ascetic; all other details are non-essentials of his personality.[[/hl]] Hence the sharp observation: [[hl]]modern 'ascetics' in ochre robes and matted locks, without genuine austerity, make a mockery of themselves.[[/hl]]" }
      ],
      terms: ["gandha", "tejas", "tapas", "tapasvī"],
      refs: [],
      tags: ["Brahman", "Immanence", "Austerity", "Five elements"]
    },
    {
      n: 10, topic: 2, speaker: "Kṛṣṇa",
      dev: "बीजं मां सर्वभूतानां विद्धि पार्थ सनातनम् ।\nबुद्धिर्बुद्धिमतामस्मि तेजस्तेजस्विनामहम् ॥",
      iast: "bījaṁ māṁ sarvabhūtānāṁ viddhi pārtha sanātanam\nbuddhirbuddhimatāmasmi tejastejasvināmaham",
      tr: "O Pārtha, know Me as the eternal seed of all beings. I am the intelligence of the intelligent, the splendour of the splendid.",
      gist: "Three expressions, and they map onto the causal, subtle and gross bodies in turn.",
      points: [
        { k: "concept", t: "[[hl]]'Eternal seed of all beings' — the causal body.[[/hl]] As the ocean is the eternal seed of endless waves, Brahman is the substratum and support of all beings." },
        { k: "concept", t: "[[hl]]'Intelligence of the intelligent' — the subtle body.[[/hl]] Brahman enables the mind to feel emotions and the intellect to comprehend thought; that faculty is what renders beings intelligent." },
        { k: "concept", t: "[[hl]]'Splendour of the splendid' — the gross body.[[/hl]] As a person evolves, Ātman emerges out of his material layers like light emerging from a shade, and his face begins to glow with spiritual radiance." }
      ],
      terms: ["bīja", "sanātana", "tejas", "buddhi"],
      refs: [],
      tags: ["Three bodies", "Brahman", "Immanence"]
    },
    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "बलं बलवतां चाहं कामरागविवर्जितम् ।\nधर्माविरुद्धो भूतेषु कामोऽस्मि भरतर्षभ ॥",
      iast: "balaṁ balavatāṁ cāhaṁ kāmarāgavivarjitam\ndharmāviruddho bhūteṣu kāmo'smi bharatarṣabha",
      tr: "I am the strength of the strong devoid of desire and attachment, in beings I am desire which is not contrary to dharma (order of the Vedas), O Bharatarṣabha.",
      gist: "The one desire God may be located in — your own ardent desire for the Supreme.",
      points: [
        { k: "concept", t: "[[hl]]Strength is inversely related to self-centredness.[[/hl]] Attachments pertain to your past and breed worry; desires relate to your future and breed anxiety. [[hl]]Both sap your energy.[[/hl]]" },
        { k: "concept", t: "[[hl]]Compare an adult to a child. A child effervesces with energy all the time; the adult slouches with fatigue.[[/hl]] The child has neither worries from the past nor anxieties for the future — the adult's mind is infested with both, and that weakness drains his strength." },
        { k: "concept", t: "[[hl]]The desire not contrary to dharma is the desire for Self-realisation.[[/hl]] All other desires are secular, pursuing wealth and sensual enjoyment in a direction opposed to the Vedic order. [[hl]]The desire for Brahman ultimately merges with Brahman — which the verse expresses poetically as Brahman being that divine desire itself.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the bull among the Bhāratas",
          t: "{{sk}}Bharatarṣabha{{/sk}} means 'bull among the Bhāratas', and [[hl]]the bull epitomises the very culture of India[[/hl]].\n\n[[hl]]A bull ploughs the field all day, cultivating grain for human consumption. In return for its hard labour it gets only some hay for its sustenance. It functions on the principle 'maximum work and minimum profit'.[[/hl]] No ego or egocentric desire pollutes its work — no {{sk}}kartṛtva{{/sk}} the doer-attitude, no {{sk}}bhoktṛtva{{/sk}} the enjoyer-attitude. Its work rests on service and sacrifice.\n\n[[hl]]Modern educated people the world over follow the opposite principle: minimum work and maximum profit.[[/hl]] They need to graft the bull's principle into their lives."
        }
      ],
      terms: ["bala", "kāma", "rāga", "dharma", "kartṛtva", "bhoktṛtva", "bharatarṣabha"],
      refs: ["Vedas"],
      tags: ["Desire", "Work & vocation", "Names as meaning", "Service"]
    },

    {
      n: 12, topic: 3, speaker: "Kṛṣṇa",
      dev: "ये चैव सात्त्विका भावा राजसास्तामसाश्च ये ।\nमत्त एवेति तान्विद्धि न त्वहं तेषु ते मयि ॥",
      iast: "ye caiva sāttvikā bhāvā rājasāstāmasāśca ye\nmatta eveti tānviddhi na tvahaṁ teṣu te mayi",
      tr: "And whatever natures are sāttvika, rājasika and tāmasika — these know as from Me alone; I am not in them but they are in Me.",
      gist: "The guṇas come from Brahman; Brahman has no guṇas. The asymmetry is the point.",
      points: [
        { k: "concept", t: "[[hl]]The three guṇas emanate from Brahman, but Brahman has no guṇas.[[/hl]] They merely project an illusion upon It." },
        { k: "concept", t: "[[hl]]'I am not in them but they are in Me' — the relation runs one way only.[[/hl]] The substratum supports the projection; the projection does not condition the substratum. The same asymmetry as the cinema screen at 5.15." }
      ],
      terms: ["sāttvika", "rājasika", "tāmasika", "guṇa", "bhāva"],
      refs: ["Gītā 5.15"],
      tags: ["Three guṇas", "Brahman", "Substratum", "Māyā"]
    },
    {
      n: 13, topic: 3, speaker: "Kṛṣṇa",
      dev: "त्रिभिर्गुणमयैर्भावैरेभिः सर्वमिदं जगत् ।\nमोहितं नाभिजानाति मामेभ्यः परमव्ययम् ॥",
      iast: "tribhirguṇamayairbhāvairebhiḥ sarvamidaṁ jagat\nmohitaṁ nābhijānāti māmebhyaḥ paramavyayam",
      tr: "Deluded by these natures composed of the three guṇas (qualities), all this world does not know Me, as above them and immutable.",
      gist: "The whole world, not a few unfortunates — the delusion is the ordinary condition.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Sarvam idaṁ jagat{{/sk}} — 'all this world'. The delusion is universal, not the failing of a minority.[[/hl]] The guṇas are the medium through which everyone perceives, so almost nobody perceives past them." },
        { k: "concept", t: "[[hl]]Brahman is described as {{sk}}param{{/sk}} above them and {{sk}}avyaya{{/sk}} immutable.[[/hl]] The guṇas change constantly, one predominating and then another; what is beyond them does not." }
      ],
      terms: ["guṇamaya", "mohita", "avyaya"],
      refs: ["Gītā 14.5"],
      tags: ["Three guṇas", "Māyā", "Ignorance", "Brahman"]
    },
    {
      n: 14, topic: 3, speaker: "Kṛṣṇa",
      dev: "दैवी ह्येषा गुणमयी मम माया दुरत्यया ।\nमामेव ये प्रपद्यन्ते मायामेतां तरन्ति ते ॥",
      iast: "daivī hyeṣā guṇamayī mama māyā duratyayā\nmāmeva ye prapadyante māyāmetāṁ taranti te",
      tr: "Verily, this divine illusion of Mine, made of guṇas (qualities), is difficult to cross over; those who seek Me alone cross over this illusion.",
      gist: "The illusion is called divine — and there is exactly one way across it.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Duratyayā{{/sk}} 'difficult to cross' is an honest admission, not a discouragement.[[/hl]] Māyā is not a flimsy error to be argued away; it is the medium of all ordinary experience." },
        { k: "concept", t: "[[hl]]The single exit named is {{sk}}mām eva prapadyante{{/sk}} — those who take refuge in Me alone.[[/hl]] Not those who study the illusion, or resist it, or withdraw from it, but those who turn to what lies beyond it." }
      ],
      terms: ["māyā", "daivī", "duratyayā", "prapadyante"],
      refs: [],
      tags: ["Māyā", "Three guṇas", "Surrender", "Liberation"]
    },
    {
      n: 15, topic: 3, speaker: "Kṛṣṇa",
      dev: "न मां दुष्कृतिनो मूढाः प्रपद्यन्ते नराधमाः ।\nमाययापहृतज्ञाना आसुरं भावमाश्रिताः ॥",
      iast: "na māṁ duṣkṛtino mūḍhāḥ prapadyante narādhamāḥ\nmāyayāpahṛtajñānā āsuraṁ bhāvamāśritāḥ",
      tr: "The evil-doers, the deluded, the lowest of men do not seek Me; they whose wisdom is destroyed by illusion follow the way of the demons.",
      gist: "The mechanism is stated, not just the condemnation: illusion destroys the wisdom that would let them see.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Māyayā apahṛtajñānāḥ{{/sk}} — their knowledge is *carried away* by illusion.[[/hl]] The demoniac way of life is described as a consequence of that loss, not as a free choice made in full sight." },
        { k: "note", t: "[[hl]]The {{sk}}āsura{{/sk}} nature is developed fully in Chapter 16[[/hl]], where its whole psychology is set out." }
      ],
      terms: ["duṣkṛtī", "narādhama", "āsura", "māyā"],
      refs: ["Gītā 16.7"],
      tags: ["Māyā", "Ignorance", "Good & evil"]
    },

    {
      n: 16, topic: 4, speaker: "Kṛṣṇa",
      dev: "चतुर्विधा भजन्ते मां जनाः सुकृतिनोऽर्जुन ।\nआर्तो जिज्ञासुरर्थार्थी ज्ञानी च भरतर्षभ ॥",
      iast: "caturvidhā bhajante māṁ janāḥ sukṛtino'rjuna\nārto jijñāsurarthārthī jñānī ca bharatarṣabha",
      tr: "O Arjuna, four kinds of virtuous people worship Me — the ārta (distressed), the jijñāsu (seeker of knowledge), the arthārthī (seeker of wealth) and the jñānī (wise), O Bharatarṣabha.",
      gist: "Four kinds of worship, and three of them are asking for something.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Ārta{{/sk}} the distressed — resorts to prayer to find solace for a troubled mind. {{sk}}Arthārthī{{/sk}} the seeker of wealth — asks God's blessings to enhance his material prosperity. {{sk}}Jijñāsu{{/sk}} the seeker of knowledge — explores spiritual fields to satisfy his intellectual curiosity.[[/hl]] All three approach God for limited ends." },
        { k: "concept", t: "[[hl]]The {{sk}}jñānī{{/sk}} stands apart with a self-oblivious, non-utilitarian worship. He has no desire for any worldly reward.[[/hl]] His worship is wholly directed to the Self." },
        { k: "note", t: "[[hl]]The three correspond to the three levels: the ārta's is emotional, the arthārthī's physical and material, the jijñāsu's intellectual.[[/hl]] The jñānī's is spiritual." }
      ],
      terms: ["ārta", "arthārthī", "jijñāsu", "jñānī", "sukṛtī"],
      refs: [],
      tags: ["Devotion", "Worship", "Four devotees", "Body–Mind–Intellect"]
    },
    {
      n: 17, topic: 4, speaker: "Kṛṣṇa",
      dev: "तेषां ज्ञानी नित्ययुक्त एकभक्तिर्विशिष्यते ।\nप्रियो हि ज्ञानिनोऽत्यर्थमहं स च मम प्रियः ॥",
      iast: "teṣāṁ jñānī nityayukta ekabhaktirviśiṣyate\npriyo hi jñānino'tyarthamahaṁ sa ca mama priyaḥ",
      tr: "Of them, the jñānī (the wise), ever steadfast with single-pointed devotion excels; for, I am extremely dear to the jñānī (the wise) and he is dear to Me.",
      gist: "Two qualities distinguish him: nityayukta and ekabhakti — ever steadfast, single-pointed.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Nityayukta{{/sk}} ever steadfast and {{sk}}ekabhakti{{/sk}} single-pointed devotion.[[/hl]] The other three worship intermittently and for particular ends; his devotion has neither intermission nor an object other than the Self." },
        { k: "concept", t: "[[hl]]The mutual 'dearness' is not favouritism.[[/hl]] Attachment here signifies spiritual evolution — [[hl]]the affectionate language only indicates the jñānī's *closeness* to the Self[[/hl]], and conveys the importance of tuning both mind and intellect towards It." }
      ],
      terms: ["nityayukta", "ekabhakti", "priya"],
      refs: [],
      tags: ["Devotion", "Four devotees", "Realisation"]
    },
    {
      n: 18, topic: 4, speaker: "Kṛṣṇa",
      dev: "उदाराः सर्व एवैते ज्ञानी त्वात्मैव मे मतम् ।\nआस्थितः स हि युक्तात्मा मामेवानुत्तमां गतिम् ॥",
      iast: "udārāḥ sarva evaite jñānī tvātmaiva me matam\nāsthitaḥ sa hi yuktātmā māmevānuttamāṁ gatim",
      tr: "Noble indeed are all these but the jñānī (the wise) I deem as verily Myself; for, steadfast in mind, he is established in Me alone as the supreme Goal.",
      gist: "All four are noble because all four seek God — but only one has become what he seeks.",
      points: [
        { k: "concept", t: "[[hl]]All four are deemed noble because all of them seek God. The rest of humanity is not, because their interest lies wholly in the material world.[[/hl]]" },
        { k: "concept", t: "[[hl]]The jñānī is deemed to be Kṛṣṇa Himself because focussing the mind steadfastly on the Self, he merges with it.[[/hl]] When the mind fully attunes to the Self he *becomes* the Self — like a river merging with the ocean." }
      ],
      calls: [
        {
          k: "story", label: "The four stages of happiness — the son returning home",
          t: "Happiness comes in four ascending stages, each greater than the last.\n\n[[hl]]{{sk}}Sālokyam{{/sk}} — inhabiting the same world.[[/hl]] A father in Pune whose son arrives at Mumbai airport after years abroad feels a thrill of joy merely at the thought of his son being in the same land.\n\n[[hl]]{{sk}}Sāmīpyam{{/sk}} — gaining vicinity.[[/hl]] The boy boards a local flight; as the plane approaches Pune the father's joy increases at the closeness.\n\n[[hl]]{{sk}}Sārūpyam{{/sk}} — seeing the form.[[/hl]] Actually seeing the son alight from the aircraft sends a far greater thrill.\n\n[[hl]]{{sk}}Sāyujyam{{/sk}} — merging with the other.[[/hl]] The embrace. The actual merger, one uniting with the other — the consummation of happiness.\n\n[[hl]]The jñānī, through meditation, gains this complete merger with the supreme Being.[[/hl]]"
        }
      ],
      terms: ["udāra", "yuktātmā", "sālokya", "sāmīpya", "sārūpya", "sāyujya"],
      refs: [],
      tags: ["Devotion", "Happiness", "Realisation", "Four devotees"]
    },
    {
      n: 19, topic: 4, speaker: "Kṛṣṇa",
      dev: "बहूनां जन्मनामन्ते ज्ञानवान्मां प्रपद्यते ।\nवासुदेवः सर्वमिति स महात्मा सुदुर्लभः ॥",
      iast: "bahūnāṁ janmanāmante jñānavānmāṁ prapadyate\nvāsudevaḥ sarvamiti sa mahātmā sudurlabhaḥ",
      tr: "At the end of many births, the man of wisdom reaches Me realising that all is Vāsudeva (Reality). Such a great soul is very difficult to find.",
      gist: "'Many births' again — and again the caution is against misreading it as impossibility.",
      points: [
        { k: "concept", t: "[[hl]]The concept of manifold births appears throughout the śāstras and has turned seekers cynical — every seeker today firmly believes Self-realisation lies far out of reach, and Enlightenment has become myth rather than reality. This distorts the message.[[/hl]]" },
        { k: "concept", t: "[[hl]]The śāstras only caution seekers about the enormous effort required. The fact that a seeker makes a genuine attempt at all itself indicates his spiritual advancement[[/hl]] — many past lives may have built his present status, and [[hl]]his present life could be taken as the *end* rather than the beginning of the many births referred to.[[/hl]]" },
        { k: "concept", t: "[[hl]]'All is Vāsudeva' — when the wise acquire knowledge of the Self the illusion vanishes, and the entire pluralistic phenomenon of this world folds back to reveal the one supreme Reality.[[/hl]]" },
        { k: "note", t: "The rarity is set out by proportion: [[hl]]among all living beings the proportion of humans is infinitesimal; among humans the vast majority is extrovert; among the spiritual, three of the four types seek mundane fruits; and among the rare fourth, an exceptional soul emerges to gain the ultimate experience.[[/hl]]" }
      ],
      terms: ["vāsudeva", "mahātmā", "sudurlabha", "śāstra"],
      refs: ["Gītā 6.45"],
      tags: ["Effort", "Reincarnation", "Realisation", "Oneness"]
    },

    {
      n: 20, topic: 5, speaker: "Kṛṣṇa",
      dev: "कामैस्तैस्तैर्हृतज्ञानाः प्रपद्यन्तेऽन्यदेवताः ।\nतं तं नियममास्थाय प्रकृत्या नियताः स्वया ॥",
      iast: "kāmaistaistairhṛtajñānāḥ prapadyante'nyadevatāḥ\ntaṁ taṁ niyamamāsthāya prakṛtyā niyatāḥ svayā",
      tr: "Those deprived of wisdom approach other gods through various desires resorting to corresponding rites led by their own nature.",
      gist: "The sages' plan: since the mind will chase the world anyway, divinise what it chases.",
      points: [
        { k: "concept", t: "[[hl]]Not knowing his infinite nature, a person feels a sense of incompleteness, an emptiness, a void within. Thoughts run to the world hoping to fill it — and that stream of thought flowing towards an object is desire.[[/hl]]" },
        { k: "concept", t: "[[hl]]The search for fulfilment never ceases; he runs in all directions and remains ever agitated — and an agitated mind cannot concentrate, much less meditate.[[/hl]]" },
        { k: "concept", t: "[[hl]]To circumvent this the sages devised an ingenious plan: they divinised the desires themselves, personifying the objects of desire as gods and goddesses[[/hl]] — success as Lord Gaṇeśa, and so on. [[hl]]They superimposed Divinity upon material pursuits, rendering the mind introvert even while it pursued the world.[[/hl]]" }
      ],
      terms: ["devatā", "hṛtajñāna", "niyama", "gaṇeśa"],
      refs: ["Gītā 3.11"],
      tags: ["Worship", "Desire", "Symbolism", "Ignorance"]
    },
    {
      n: 21, topic: 5, speaker: "Kṛṣṇa",
      dev: "यो यो यां यां तनुं भक्तः श्रद्धयार्चितुमिच्छति ।\nतस्य तस्याचलां श्रद्धां तामेव विदधाम्यहम् ॥",
      iast: "yo yo yāṁ yāṁ tanuṁ bhaktaḥ śraddhayārcitumicchati\ntasya tasyācalāṁ śraddhāṁ tāmeva vidadhāmyaham",
      tr: "Whatever form a devotee seeks to worship with śraddhā (faith) I make that śraddhā (faith) of his unswerving.",
      gist: "Read devotionally it is about faith in a chosen form; read philosophically it explains why nobody ever gives up their pursuit.",
      points: [
        { k: "concept", t: "[[hl]]The devotional reading: the mind becomes attached to whatever it contacts, so a devotee's faith in his chosen form becomes unswerving.[[/hl]]" },
        { k: "concept", t: "[[hl]]The deeper reading: whatever the level of a seeker's approach — material, emotional, intellectual or spiritual — the Self makes his pursuit unswerving and steadfast.[[/hl]] Those who cling to God for material wealth continue perennially in material pursuits; emotional and intellectual seekers likewise; and the seeker of Truth continues until Enlightenment." },
        { k: "concept", t: "[[hl]]Why this must be so: your original Self is infinite. Being of infinite stature, your pursuits can never find fulfilment until they take you to the infinite.[[/hl]] So the consistency of purpose is maintained by the Self itself, whether the pursuit is secular or sacred." }
      ],
      terms: ["śraddhā", "tanu", "bhakta", "acalā"],
      refs: ["Gītā 7.16"],
      tags: ["Śraddhā", "Worship", "Desire", "Devotion"]
    },
    {
      n: 22, topic: 5, speaker: "Kṛṣṇa",
      dev: "स तया श्रद्धया युक्तस्तस्याराधनमीहते ।\nलभते च ततः कामान्मयैव विहितान्हि तान् ॥",
      iast: "sa tayā śraddhayā yuktastasyārādhanamīhate\nlabhate ca tataḥ kāmānmayaiva vihitānhi tān",
      tr: "Endowed with that śraddhā (faith) he seeks the worship of that (form) and from it he fulfils his desires, these being verily ordained by Me alone.",
      gist: "The coiled spring — the single best explanation in the chapter of why your appetites are insatiable.",
      points: [
        { k: "concept", t: "[[hl]]Human pursuits can never find fulfilment until they reach the infinite state of Brahman. This is why your physical, emotional and intellectual appetites are insatiable.[[/hl]] The spiritual seeker alone finds absolute fulfilment, by regaining his supreme Self." },
        { k: "concept", t: "The pressure manifests at four levels: [[hl]]some use the body to gain wealth and indulge in pleasure; others use the mind to find peace and solace; others the intellect to acquire knowledge. Rare indeed is one who uses all three to realise the Self.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the coiled spring",
          t: "Take a four-foot coiled spring and stand it on a table. [[hl]]Depress it to one foot with your palm and you feel it pushing back hard. Release it to two feet — less pressure. Three feet — less still. At four feet the pressure ceases entirely, because the spring has regained its original nature.[[/hl]]\n\nThis is a natural law: [[hl]]when an object or being loses its original state, a built-in pressure works to retrieve it, and the pressure lasts until the original state is regained.[[/hl]]\n\n[[hl]]Every human being is infinite, but has strayed from the Self and lost that infinite stature. So a pressure has developed within everyone to regain it — and that pressure is what manifests as desire[[/hl]] at the physical, mental, intellectual and spiritual levels."
        }
      ],
      terms: ["ārādhana", "śraddhā", "kāma"],
      refs: [],
      tags: ["Desire", "Human potential", "Worship", "Symbolism"]
    },
    {
      n: 23, topic: 5, speaker: "Kṛṣṇa",
      dev: "अन्तवत्तु फलं तेषां तद्भवत्यल्पमेधसाम् ।\nदेवान्देवयजो यान्ति मद्भक्ता यान्ति मामपि ॥",
      iast: "antavattu phalaṁ teṣāṁ tadbhavatyalpamedhasām\ndevāndevayajo yānti madbhaktā yānti māmapi",
      tr: "Finite indeed is the fruit (accruing) to those who are of small intelligence. The worshippers of the gods go to the gods, likewise My devotees reach Me.",
      gist: "'Gods' plural and 'Me' singular — two distinct destinations named by a change of number.",
      points: [
        { k: "concept", t: "[[hl]]The gods in the plural symbolise mundane goals; 'Me' in the singular is the supreme Self.[[/hl]] The first class of worshippers follow the spiritual path to gain wealth, solace or intellectual satisfaction; their interests pertain to the terrestrial world and their goals are finite." },
        { k: "concept", t: "[[hl]]{{sk}}Alpamedhasām{{/sk}} 'of small intelligence' — their intellects cannot conceive, much less pursue, anything beyond the periphery of this world.[[/hl]] The limitation is one of vision, not of morality." },
        { k: "concept", t: "[[hl]]Only the seekers of the Self qualify as true seekers of God[[/hl]] — 'My devotees' — and they ultimately merge with Brahman." }
      ],
      terms: ["alpamedhas", "devayaj", "madbhakta"],
      refs: ["Gītā 7.16"],
      tags: ["Worship", "Devotion", "Four devotees", "Ideal"]
    },
    {
      n: 24, topic: 5, speaker: "Kṛṣṇa",
      dev: "अव्यक्तं व्यक्तिमापन्नं मन्यन्ते मामबुद्धयः ।\nपरं भावमजानन्तो ममाव्ययमनुत्तमम् ॥",
      iast: "avyaktaṁ vyaktimāpannaṁ manyante māmabuddhayaḥ\nparaṁ bhāvamajānanto mamāvyayamanuttamam",
      tr: "The foolish think of Me, the Unmanifest, as having manifestation, not knowing My supreme nature, immutable, unsurpassed.",
      gist: "God is the subject, never the object — which is why those who claim to have perceived Him are mistaken.",
      points: [
        { k: "concept", t: "[[hl]]Manifestation means evidence by perception, feeling or thought.[[/hl]] A thing manifests as an object seen, heard, smelt, tasted or touched, or as an emotion felt by the mind or a thought conceived by the intellect." },
        { k: "concept", t: "[[hl]]But Brahman takes the place of the *subject* — in the body, enabling it to perceive; in the mind, enabling it to feel; in the intellect, enabling it to comprehend.[[/hl]] The limited equipments therefore cannot reach the infinite Brahman physically, mentally or intellectually. [[hl]]Those who claim to have done so remain in delusion.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Avyaya{{/sk}} immutable — change comes about through a process of birth and death, as the year changes through the birth and death of seasons. Brahman has neither, so it does not change. {{sk}}Anuttama{{/sk}} unsurpassed — there exists nothing beyond the infinite Being.[[/hl]]" }
      ],
      calls: [
        {
          k: "ref", label: "Reference — Bhulesha",
          t: "The Muslim sage Bhulesha put it this way: [[hl]]to think the Illimitable has fallen into limitation is like binding a huge tiger with hair[[/hl]].\n\nIf man understood this, all he need do is roar [[hl]]'{{sk}}Aham Brahmāsmi{{/sk}} — I am Brahman'[[/hl]] and all the bonds must snap, restoring him to his original stature."
        }
      ],
      terms: ["avyakta", "vyakti", "avyaya", "anuttama", "aham brahmāsmi"],
      refs: ["Bhulesha", "Mahāvākyas"],
      tags: ["Brahman", "Ignorance", "Transcendence", "Comparative religion"]
    },
    {
      n: 25, topic: 5, speaker: "Kṛṣṇa",
      dev: "नाहं प्रकाशः सर्वस्य योगमायासमावृतः ।\nमूढोऽयं नाभिजानाति लोको मामजमव्ययम् ॥",
      iast: "nāhaṁ prakāśaḥ sarvasya yogamāyāsamāvṛtaḥ\nmūḍho'yaṁ nābhijānāti loko māmajamavyayam",
      tr: "Veiled by yogamāyā (illusion born of the union of the three guṇas — qualities), I am not manifest to all. This deluded world knows Me not, the Unborn, the Imperishable.",
      gist: "The prism — three guṇas refracting colourless light into a world of colours.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Māyā{{/sk}} literally means 'that which is not' — that which does not exist.[[/hl]] The world you experience is superimposed upon the immaculate Brahman." },
        { k: "concept", t: "[[hl]]{{sk}}Aja{{/sk}} unborn — Brahman is like the ocean supporting waves that rise and fall.[[/hl]] Waves are born, exist a while, and die; the ocean does not. [[hl]]{{sk}}Avyaya{{/sk}} imperishable — if worldly objects are gold ornaments, Brahman is the gold in them; if cotton garments, Brahman is the cotton.[[/hl]]" },
        { k: "note", t: "Note the word is {{sk}}yogamāyā{{/sk}} — [[hl]]illusion born of the *union* of the three guṇas[[/hl]], not of any one of them." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the prism",
          t: "[[hl]]The three guṇas act like the three sides of a glass prism refracting colourless light into the vibgyoric colours.[[/hl]] Sattva, rajas and tamas combine and project this world of endless variety.\n\n[[hl]]Remove the intervening prism and the colours return to their colourless state. Similarly, transcend the three guṇas and the pluralistic phenomenon of this world folds back into its original, eternal, imperishable State — Brahman.[[/hl]]"
        }
      ],
      terms: ["yogamāyā", "māyā", "aja", "avyaya", "guṇa"],
      refs: [],
      tags: ["Māyā", "Three guṇas", "Brahman", "Symbolism"]
    },

    {
      n: 26, topic: 6, speaker: "Kṛṣṇa",
      dev: "वेदाहं समतीतानि वर्तमानानि चार्जुन ।\nभविष्याणि च भूतानि मां तु वेद न कश्चन ॥",
      iast: "vedāhaṁ samatītāni vartamānāni cārjuna\nbhaviṣyāṇi ca bhūtāni māṁ tu veda na kaścana",
      tr: "O Arjuna, I know the beings of the past, present and future but no one knows Me.",
      gist: "The 'I' knew the past, knows the present, will know the future — because it is the base of all experience.",
      points: [
        { k: "concept", t: "[[hl]]Beings at any period of time cannot actually experience their preceding or succeeding worlds.[[/hl]] All experience is confined to the perceptions, emotions and thoughts of one's own world." },
        { k: "concept", t: "[[hl]]But pure Consciousness is the base of all experience in all periods of time. It enabled past beings to experience what they did, enables present beings now, and will enable future beings then.[[/hl]] That Consciousness takes the form of 'I'." },
        { k: "concept", t: "[[hl]]Every individual is Consciousness *conditioned* by his material equipments — and the conditioning is precisely what separates him from the Consciousness.[[/hl]] So the Consciousness knows every being at all times, but no being knows It." }
      ],
      terms: ["samatīta", "vartamāna", "bhaviṣya", "cit"],
      refs: ["Gītā 4.5"],
      tags: ["Consciousness", "Time & space", "Brahman"]
    },
    {
      n: 27, topic: 6, speaker: "Kṛṣṇa",
      dev: "इच्छाद्वेषसमुत्थेन द्वन्द्वमोहेन भारत ।\nसर्वभूतानि सम्मोहं सर्गे यान्ति परन्तप ॥",
      iast: "icchādveṣasamutthena dvandvamohena bhārata\nsarvabhūtāni sammohaṁ sarge yānti parantapa",
      tr: "O Bhārata, by the delusion of the pairs of opposites arising from desire and aversion, all beings are subject to illusion at birth O Parantapa.",
      gist: "The delusion is dated from birth — it is not acquired later by bad choices.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Icchā{{/sk}} desire and {{sk}}dveṣa{{/sk}} aversion generate the pairs of opposites, and the pairs of opposites generate the delusion.[[/hl]] The chain runs from a preference to a whole distorted world." },
        { k: "concept", t: "[[hl]]{{sk}}Sarge{{/sk}} 'at birth' — beings enter the delusion at the very outset[[/hl]], carrying the vāsanās that produce likes and dislikes with them. It is the starting condition, not a later corruption." }
      ],
      terms: ["icchā", "dveṣa", "dvandva", "sammoha", "sarga"],
      refs: ["Gītā 2.14", "Gītā 3.34"],
      tags: ["Pairs of opposites", "Likes & dislikes", "Ignorance", "Māyā"]
    },
    {
      n: 28, topic: 6, speaker: "Kṛṣṇa",
      dev: "येषां त्वन्तगतं पापं जनानां पुण्यकर्मणाम् ।\nते द्वन्द्वमोहनिर्मुक्ता भजन्ते मां दृढव्रताः ॥",
      iast: "yeṣāṁ tvantagataṁ pāpaṁ janānāṁ puṇyakarmaṇām\nte dvandvamohanirmuktā bhajante māṁ dṛḍhavratāḥ",
      tr: "But those men of virtuous deeds whose sins have come to an end, they, freed from the delusion of pairs of opposites, worship Me with firm resolve.",
      gist: "The exit from verse 27 — and the order matters: virtuous action first, then freedom, then worship.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Puṇyakarmaṇām{{/sk}} 'of virtuous deeds' comes first in the sequence.[[/hl]] It is action performed in the spirit of yajña that exhausts the vāsanās whose residue is 'sin' — the agitation that keeps the pairs of opposites in force." },
        { k: "concept", t: "[[hl]]{{sk}}Dṛḍhavrata{{/sk}} 'of firm resolve' — the same consistency of purpose that verse 21 said the Self itself maintains[[/hl]], now directed to the one goal that can fulfil it." }
      ],
      terms: ["puṇyakarma", "dvandvamoha", "dṛḍhavrata", "pāpa"],
      refs: ["Gītā 7.27", "Gītā 7.21"],
      tags: ["Pairs of opposites", "Devotion", "Vāsanā", "Effort"]
    },
    {
      n: 29, topic: 6, speaker: "Kṛṣṇa",
      dev: "जरामरणमोक्षाय मामाश्रित्य यतन्ति ये ।\nते ब्रह्म तद्विदुः कृत्स्नमध्यात्मं कर्म चाखिलम् ॥",
      iast: "jarāmaraṇamokṣāya māmāśritya yatanti ye\nte brahma tadviduḥ kṛtsnamadhyātmaṁ karma cākhilam",
      tr: "Those who strive for liberation from old age and death, taking refuge in Me, they realise the whole — Brahman, Adhyātma (individual Self) and all karma (action).",
      gist: "Three terms are introduced here that Chapter 8 will open by asking about.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Brahman{{/sk}} the supreme Reality, {{sk}}adhyātma{{/sk}} the individual Self, and {{sk}}karma{{/sk}} action — the whole, seen at once.[[/hl]] Not three separate realisations but one, in which the relation between the universal, the individual and activity becomes clear." },
        { k: "note", t: "[[hl]]These terms, with those of the next verse, are exactly what Arjuna will ask Kṛṣṇa to define in the opening verses of Chapter 8.[[/hl]] The two chapters are deliberately hinged here." }
      ],
      terms: ["adhyātma", "brahman", "karma", "jarāmaraṇa", "mokṣa"],
      refs: ["Gītā 8.1"],
      tags: ["Liberation", "Brahman", "Self / Ātman"]
    },
    {
      n: 30, topic: 6, speaker: "Kṛṣṇa",
      dev: "साधिभूताधिदैवं मां साधियज्ञं च ये विदुः ।\nप्रयाणकालेऽपि च मां ते विदुर्युक्तचेतसः ॥",
      iast: "sādhibhūtādhidaivaṁ māṁ sādhiyajñaṁ ca ye viduḥ\nprayāṇakāle'pi ca māṁ te viduryuktacetasaḥ",
      tr: "Those who know Me with adhibhūta (above elements), adhidaiva (above gods) and adhiyajña (above sacrifice) even at the time of death, they, steadfast in mind, know Me.",
      gist: "The chapter ends by naming three more terms and introducing the time of death — both taken up immediately.",
      points: [
        { k: "concept", t: "[[hl]]Three further terms: {{sk}}adhibhūta{{/sk}}, {{sk}}adhidaiva{{/sk}} and {{sk}}adhiyajña{{/sk}}[[/hl]] — completing the set that Chapter 8 will define one by one at verses 3 and 4." },
        { k: "concept", t: "[[hl]]{{sk}}Prayāṇakāle{{/sk}} 'at the time of death' introduces the theme that dominates the next chapter[[/hl]] — that the last thought determines the destination, and that it can only be what a lifetime of thought has made it." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे ज्ञानविज्ञानयोगो नाम सप्तमोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the seventh chapter entitled 'The Yoga of Knowledge and Wisdom'."
        }
      ],
      terms: ["adhibhūta", "adhidaiva", "adhiyajña", "prayāṇakāla", "yuktacetas"],
      refs: ["Gītā 8.3", "Gītā 8.4", "Upaniṣads"],
      tags: ["Brahman", "Death", "Realisation"]
    }
  ]
};
