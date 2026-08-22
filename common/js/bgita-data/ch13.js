/* ============================================================
   Bhagavad Gītā — Chapter 13 : Kṣetra Kṣetrajña Vibhāga Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[13] = {
  n: 13,
  title: "The Yoga of the Distinction between Field and Knower of Field",
  devTitle: "क्षेत्रक्षेत्रज्ञविभागयोगः",
  iastTitle: "Kṣetrakṣetrajñavibhāgayogaḥ",
  verseCount: 35,

  intro: [
    "Arjuna opens by asking for six terms to be defined — {{sk}}prakṛti{{/sk}} and {{sk}}Puruṣa{{/sk}}, {{sk}}kṣetra{{/sk}} and {{sk}}Kṣetrajña{{/sk}}, {{sk}}Jñāna{{/sk}} and {{sk}}Jñeya{{/sk}} — and the whole chapter is Kṛṣṇa taking them one at a time. [[hl]]{{sk}}Kṣetra{{/sk}} is the field, the body; {{sk}}Kṣetrajña{{/sk}} the Knowing-Principle functioning in it. Matter and Spirit. Their combination produces a living being.[[/hl]]",
    "The chapter's major contribution is verses 8–12, [[hl]]the twenty qualities of a {{sk}}jñānī{{/sk}}[[/hl]], parallel to the thirty-five qualities of the {{sk}}bhakta{{/sk}} in Chapter 12. And the conclusion drawn from them at verse 12 is remarkable: [[hl]]these qualities *are* knowledge; what is opposed to them is ignorance[[/hl]]. Not that a knowledgeable person has these traits — that having them constitutes the knowledge.",
    "Swamiji adds a practical note for anyone daunted by the list: [[hl]]you need not master all twenty. They are interrelated. Practise the few that inspire you and the others follow.[[/hl]] Verse 23 then gives the chapter's other great passage — [[hl]]the six roles the Self appears to play, in ascending order, as a person evolves from criminal to realised soul[[/hl]]."
  ],

  topics: [
    { t: "Kṣetra field and Kṣetrajña Knower of field", r: "1–7" },
    { t: "Twenty qualities of a jñānī, enlightened person", r: "8–12" },
    { t: "Jñeya, That which is to be known", r: "13–19" },
    { t: "Prakṛti matter and Puruṣa Spirit", r: "20–24" },
    { t: "Way to realise the Self", r: "25–31" },
    { t: "With the Eye of Wisdom liberate yourself", r: "32–35" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Arjuna",
      dev: "प्रकृतिं पुरुषं चैव क्षेत्रं क्षेत्रज्ञमेव च ।\nएतद्वेदितुमिच्छामि ज्ञानं ज्ञेयं च केशव ॥",
      iast: "prakṛtiṁ puruṣaṁ caiva kṣetraṁ kṣetrajñameva ca\netadveditumicchāmi jñānaṁ jñeyaṁ ca keśava",
      tr: "Prakṛti matter and Puruṣa Spirit, also kṣetra field and Kṣetrajña Knower of field and also Knowledge and That which ought to be known — these I wish to learn O Keśava.",
      gist: "Six terms, asked for by name — and some editions omit this verse entirely.",
      points: [
        { k: "note", t: "[[hl]]Many editions of the Gītā do not have this verse[[/hl]], since it contains only Arjuna's question. Its inclusion is appropriate because it specifies the terms the whole chapter then elaborates." },
        { k: "concept", t: "[[hl]]{{sk}}Prakṛti{{/sk}} is matter. {{sk}}Puruṣa{{/sk}} is the Conscious-Principle, the supreme Self, Ātman, that transforms matter into a living being.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Kṣetra{{/sk}} refers to matter, body, the field in which {{sk}}Kṣetrajña{{/sk}}, the Knowing-Principle, functions. Their combination creates the individual.[[/hl]] {{sk}}Jñeya{{/sk}} denotes the culmination of all knowledges — absolute Knowledge, Brahman." },
        { k: "idea", t: "These terms must have been in common use in Arjuna's time. He now finds an opportunity to have them clarified directly." }
      ],
      terms: ["prakṛti", "puruṣa", "kṣetra", "kṣetrajña", "jñāna", "jñeya"],
      refs: [],
      tags: ["Spirit & matter", "Teacher–student", "Knowledge & wisdom"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "इदं शरीरं कौन्तेय क्षेत्रमित्यभिधीयते ।\nएतद्यो वेत्ति तं प्राहुः क्षेत्रज्ञ इति तद्विदः ॥",
      iast: "idaṁ śarīraṁ kaunteya kṣetramityabhidhīyate\netadyo vetti taṁ prāhuḥ kṣetrajña iti tadvidaḥ",
      tr: "This body, O Kaunteya is called kṣetra field; he who knows this is called Kṣetrajña Knower of field by those who know of That.",
      gist: "'Body' here means all three bodies, not only the physical.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Kṣetra{{/sk}} is the material body in which the {{sk}}Kṣetrajña{{/sk}} resides. Kṣetrajña is the Knowing-Principle, pure Consciousness, the supreme Self that enlivens the body into an animate being.[[/hl]] Kṣetra is matter; Kṣetrajña is Spirit; they combine to form an individual." },
        { k: "concept", t: "[[hl]]In the broad sense {{sk}}kṣetra{{/sk}} means all three bodies — gross, subtle and causal — that envelop the Self. The Self functioning in these becomes the knower and experiencer of the world.[[/hl]]" }
      ],
      terms: ["kṣetra", "kṣetrajña", "śarīra", "sthūla śarīra", "sūkṣma śarīra", "kāraṇa śarīra"],
      refs: ["Gītā 2.22"],
      tags: ["Spirit & matter", "Three bodies", "Consciousness"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "क्षेत्रज्ञं चापि मां विद्धि सर्वक्षेत्रेषु भारत ।\nक्षेत्रक्षेत्रज्ञयोर्ज्ञानं यत्तज्ज्ञानं मतं मम ॥",
      iast: "kṣetrajñaṁ cāpi māṁ viddhi sarvakṣetreṣu bhārata\nkṣetrakṣetrajñayorjñānaṁ yattajjñānaṁ mataṁ mama",
      tr: "And O Bhārata, also know Me as the Kṣetrajña Knower in all kṣetras fields; the knowledge of kṣetra and Kṣetrajña that is considered by Me to be Knowledge.",
      gist: "The one sun above, and the reflected suns below — conditioned and unconditioned Consciousness.",
      points: [
        { k: "concept", t: "[[hl]]When the pure, unconditioned Consciousness functions in a body it becomes the conditioned consciousness — the knower, experiencer, individual.[[/hl]]" },
        { k: "story", t: "[[hl]]Just as all-pervading sunlight falling on a reflecting surface becomes a reflected image of the sun. The image is sun conditioned by the reflecting medium, while the sun above remains unconditioned.[[/hl]]" },
        { k: "concept", t: "[[hl]]The verse distinguishes and separates Self from the material layers — helping a seeker identify with Kṣetrajña, the pure Consciousness, rather than with the kṣetra, the body.[[/hl]] The individual otherwise loses himself under the impact of perception, emotion and thought." }
      ],
      terms: ["kṣetrajña", "cit", "upādhi"],
      refs: ["Gītā 2.22"],
      tags: ["Consciousness", "Self / Ātman", "Symbolism", "Spirit & matter"]
    },
    {
      n: "4-5", topic: 1, speaker: "Kṛṣṇa",
      dev: "तत्क्षेत्रं यच्च यादृक्च यद्विकारि यतश्च यत् ।\nस च यो यत्प्रभावश्च तत्समासेन मे शृणु ॥\nऋषिभिर्बहुधा गीतं छन्दोभिर्विविधैः पृथक् ।\nब्रह्मसूत्रपदैश्चैव हेतुमद्भिर्विनिश्चितैः ॥",
      iast: "tatkṣetraṁ yacca yādṛkca yadvikāri yataśca yat\nsa ca yo yatprabhāvaśca tatsamāsena me śṛṇu\nṛṣibhirbahudhā gītaṁ chandobhirvividhaiḥ pṛthak\nbrahmasūtrapadaiścaiva hetumadbhirviniścitaiḥ",
      tr: "What that kṣetra field is and what it is like, what are its modifications and whence it is and also what He is and what His power is — that hear from Me in brief. Sung by sages in many ways, in various hymns as also in distinctive precepts indicating Brahman, full of reason and certainty.",
      gist: "The saw of reason and the oil of devotion — two instruments for cutting the steel of ignorance.",
      points: [
        { k: "concept", t: "[[hl]]Kṣetra being gross can be described and comprehended. Kṣetrajña, the Supreme, is beyond description — so the scriptures can only give pointers.[[/hl]] You cannot contact Brahman physically, feel It emotionally, or conceive It rationally. [[hl]]You can only become Brahman, as a river merges with the ocean.[[/hl]]" },
        { k: "concept", t: "[[hl]]Anything unknown can be reached only through known factors. Knowledge proceeds from the known to the unknown.[[/hl]] The two accepted methods of communication are [[hl]]articulate sound, which is alphabetical and conveys knowledge through the intellect, and inarticulate sound, which is intonational and conveys feeling through the mind.[[/hl]]" },
        { k: "concept", t: "[[hl]]Hence the sages gave both: distinctive precepts full of logic, and the divine music of chants. You need the saw of reason and the oil of devotion to cut through the steel of ignorance.[[/hl]]" }
      ],
      terms: ["vikāra", "prabhāva", "chandas", "brahmasūtra"],
      refs: ["Gītā 11.40", "Gītā 7.8"],
      tags: ["Method of teaching", "Limits of knowledge", "Scripture", "Devotion"]
    },
    {
      n: "6-7", topic: 1, speaker: "Kṛṣṇa",
      dev: "महाभूतान्यहङ्कारो बुद्धिरव्यक्तमेव च ।\nइन्द्रियाणि दशैकं च पञ्च चेन्द्रियगोचराः ॥\nइच्छा द्वेषः सुखं दुःखं संघातश्चेतना धृतिः ।\nएतत्क्षेत्रं समासेन सविकारमुदाहृतम् ॥",
      iast: "mahābhūtānyahaṅkāro buddhiravyaktameva ca\nindriyāṇi daśaikaṁ ca pañca cendriyagocarāḥ\nicchā dveṣaḥ sukhaṁ duḥkhaṁ saṁghātaścetanā dhṛtiḥ\netatkṣetraṁ samāsena savikāramudāhṛtam",
      tr: "The great elements, ego, intellect and also the unmanifest, the ten senses and the one (mind) and the five objects of the senses. Desire, hatred, pleasure, pain, assemblage (body), intelligence, firmness; this is kṣetra briefly described with its modifications.",
      gist: "Thirty-one constituents of the field, inventoried — and every one of them inert without the Knower.",
      points: [
        { k: "concept", t: "[[hl]]Verse 6 gives twenty-four constituents; verse 7 adds seven more, bringing the total to thirty-one.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Mahābhūtāni{{/sk}} the five fundamental elements. {{sk}}Indriyagocarāḥ{{/sk}} the five sense objects — sight, sound, smell, taste, touch. {{sk}}Daśa indriyāṇi{{/sk}} the ten senses: five {{sk}}jñāna indriyas{{/sk}} of perception and five {{sk}}karma indriyas{{/sk}} of action.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Ekam{{/sk}} 'the one' is the mind, which receives diverse stimuli and produces impulses and emotions. {{sk}}Buddhi{{/sk}} thinks, reasons, judges, decides. {{sk}}Ahaṅkāra{{/sk}} arrogates feelings and thoughts to oneself. {{sk}}Avyakta{{/sk}} the unmanifest refers to vāsanās, the causal body, the seed of individuality.[[/hl]]" },
        { k: "concept", t: "[[hl]]The seven modifications: {{sk}}icchā{{/sk}} desire, springing from ignorance of Self; {{sk}}dveṣa{{/sk}} hatred, a modification of desire arising when desire is interrupted; {{sk}}sukha{{/sk}} pleasure, when a desire is fulfilled; {{sk}}duḥkha{{/sk}} pain, when it remains unfulfilled; {{sk}}saṁghāta{{/sk}} the assemblage; {{sk}}cetanā{{/sk}} intelligence, the storage of knowledge in the mind; {{sk}}dhṛti{{/sk}} firmness, intellectual discipline in maintaining consistency.[[/hl]]" },
        { k: "concept", t: "[[hl]]All these are inert in themselves. The Kṣetrajña functioning in them makes them sentient. A desire assumes its true form only when pure Consciousness enlivens it; without It the field is dead.[[/hl]]" }
      ],
      terms: ["mahābhūta", "ahaṅkāra", "buddhi", "avyakta", "indriyagocara", "icchā", "dveṣa", "saṁghāta", "cetanā", "dhṛti"],
      refs: ["Gītā 7.4"],
      tags: ["Spirit & matter", "Body–Mind–Intellect", "Vāsanā", "Desire"]
    },

    {
      n: "8-9", topic: 2, speaker: "Kṛṣṇa",
      dev: "अमानित्वमदम्भित्वमहिंसा क्षान्तिरार्जवम् ।\nआचार्योपासनं शौचं स्थैर्यमात्मविनिग्रहः ॥\nइन्द्रियार्थेषु वैराग्यमनहङ्कार एव च ।\nजन्ममृत्युजराव्याधिदुःखदोषानुदर्शनम् ॥",
      iast: "amānitvamadambhitvamahiṁsā kṣāntirārjavam\nācāryopāsanaṁ śaucaṁ sthairyamātmavinigrahaḥ\nindriyārtheṣu vairāgyamanahaṅkāra eva ca\njanmamṛtyujarāvyādhiduḥkhadoṣānudarśanam",
      tr: "Humility, unpretentiousness, harmlessness, forgiveness, uprightness, service of the preceptor, purity, steadfastness, self-control. Dispassion towards sense-objects and also absence of egoism, perception of pain and evil of birth, disease, old age and death.",
      gist: "The first nine of the twenty — and each is defined in a way that corrects the obvious reading.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Amānitvam{{/sk}} Humility — pride arises out of ignorance of the higher values of life. In ignorance you court wealth, name, fame, power and status, and develop vanity in these possessions.[[/hl]] [[hl]]As you gain true knowledge you realise the divine scheme of nature and that you are here to play your role — and humility follows.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Adambhitvam{{/sk}} Unpretentiousness — pretentiousness springs from relying on others' opinion. You are more concerned about what society thinks of you than what you really are; more interested in people *praising* your personality than in raising it yourself.[[/hl]] [[hl]]The cure is self-evaluation: none can know you as well as you do. Learn to be just yourself — no more, no less.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Ahiṁsā{{/sk}} Harmlessness — does not necessarily mean refraining from causing pain. Hindus, not understanding this, concern themselves more with 'acts' of kindness than with actually bestowing kindness.[[/hl]] [[hl]]An act of kindness may result in cruelty; an apparently cruel action may be intended as kind — like injecting a screaming child with a vaccine.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Kṣānti{{/sk}} Forgiveness — beings act according to their inherent nature. The tiger is destructive, the deer meek, dogs affectionate; none can live apart from its own vāsanās.[[/hl]] [[hl]]Knowing this you begin to look at human beings as helpless expressions of their vāsanās, and you forgive them.[[/hl]] Lacking that knowledge you develop intolerance and suffer for others' iniquity." },
        { k: "concept", t: "[[hl]]{{sk}}Ārjavam{{/sk}} Uprightness — being true to your conscience and conviction. The conscience is the voice of the subtle intellect, acting like a mariner's compass with the needle always pointing north.[[/hl]] In evildoers it is drowned in the torrent of desires — hardly audible, but still there." },
        { k: "concept", t: "[[hl]]{{sk}}Ācāryopāsanam{{/sk}} Service of the preceptor — the guru, being above want, can receive nothing in return for the priceless knowledge he gives. The disciple contents himself by rendering whatever service he can[[/hl]] — a gesture of gratitude which calms his mind and makes him more receptive." }
      ],
      calls: [
        {
          k: "note", label: "Note — a caution on forgiveness",
          t: "[[hl]]As you develop this vision you must exercise caution not to slip into an egoistic feeling of superiority. There is a thin dividing line between that feeling and forgiveness.[[/hl]]\n\n[[hl]]You tend to become a custodian of others' conscience. Who forgives whom?[[/hl]] By developing an air of forgiveness you may place yourself on a higher pedestal than others. Be careful in exercising this great quality."
        },
        {
          k: "ref", label: "Reference — Shakespeare on uprightness",
          t: "Polonius in *Hamlet* sums up the trait:\n\n[[hl]]To thine own self be true, / And it must follow, as the night the day, / Thou canst not then be false to any man.[[/hl]]"
        }
      ],
      terms: ["amānitva", "adambhitva", "ahiṁsā", "kṣānti", "ārjava", "ācāryopāsana", "śauca", "sthairya", "ātmavinigraha", "vairāgya"],
      refs: ["Shakespeare"],
      tags: ["Values", "Conscience", "Vāsanā", "Teacher–student"]
    },
    {
      n: "10-11", topic: 2, speaker: "Kṛṣṇa",
      dev: "असक्तिरनभिष्वङ्गः पुत्रदारगृहादिषु ।\nनित्यं च समचित्तत्वमिष्टानिष्टोपपत्तिषु ॥\nमयि चानन्ययोगेन भक्तिरव्यभिचारिणी ।\nविविक्तदेशसेवित्वमरतिर्जनसंसदि ॥",
      iast: "asaktiranabhiṣvaṅgaḥ putradāragṛhādiṣu\nnityaṁ ca samacittatvamiṣṭāniṣṭopapattiṣu\nmayi cānanyayogena bhaktiravyabhicāriṇī\nviviktadeśasevitvamaratirjanasaṁsadi",
      tr: "Non-attachment, non-infatuation with son, wife or home and constant balance of mind in desirable and undesirable happenings. Unswerving devotion to Me by steadfast yoga, resorting to solitary place and distaste for crowd of people.",
      gist: "Two words for attachment — and the second is the stronger, more dangerous one.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Asakti{{/sk}} non-attachment and {{sk}}anabhiṣvaṅga{{/sk}} non-infatuation are distinguished. The second is the deeper, obsessive clinging[[/hl]] — and it is named specifically in relation to son, wife and home, the closest ties." },
        { k: "concept", t: "[[hl]]{{sk}}Viviktadeśasevitvam{{/sk}} resorting to solitude and {{sk}}aratir janasaṁsadi{{/sk}} distaste for crowds — the same conditions as 6.10, {{sk}}rahasi{{/sk}} and {{sk}}ekākī{{/sk}}.[[/hl]] These are not misanthropy but the practical preconditions for an introverted mind." },
        { k: "note", t: "[[hl]]{{sk}}Samacittatvam{{/sk}} balance of mind in desirable and undesirable happenings is the {{sk}}titikṣā{{/sk}} of 2.14 established as a permanent trait[[/hl]] rather than an exercise." }
      ],
      terms: ["asakti", "anabhiṣvaṅga", "samacittatva", "avyabhicāriṇī bhakti", "viviktadeśa"],
      refs: ["Gītā 6.10", "Gītā 2.14"],
      tags: ["Detachment", "Equanimity", "Devotion", "Solitude"]
    },
    {
      n: 12, topic: 2, speaker: "Kṛṣṇa",
      dev: "अध्यात्मज्ञाननित्यत्वं तत्त्वज्ञानार्थदर्शनम् ।\nएतज्ज्ञानमिति प्रोक्तमज्ञानं यदतोऽन्यथा ॥",
      iast: "adhyātmajñānanityatvaṁ tattvajñānārthadarśanam\netajjñānamiti proktamajñānaṁ yadato'nyathā",
      tr: "Constancy in Self-knowledge, perception of the end of true knowledge. This is declared to be knowledge, what is opposed to this is ignorance.",
      gist: "The declaration that reframes the whole list: these qualities do not accompany knowledge — they are knowledge.",
      points: [
        { k: "concept", t: "[[hl]]Spiritual knowledge does not mean mere erudition and scholarship. One may be well-versed in spiritual literature and not be spiritual. Spiritual growth is commensurate with the development of these twenty qualities.[[/hl]]" },
        { k: "concept", t: "[[hl]]The mechanism is exact: these qualities render the mind calm and serene, and when the mind becomes absolutely equanimous one gains the Knowledge of the supreme Self. Conversely, the opposed qualities agitate the mind — and an agitated mind veils the Self.[[/hl]]" },
        { k: "concept", t: "[[hl]]On studying the twenty closely you may feel it impractical to master them all in a lifetime and become diffident. You need not — they are all interrelated.[[/hl]] [[hl]]You will find at least a few of them particularly inspiring. Practise those, then gradually relate to the others, and thus cover them all.[[/hl]]" }
      ],
      terms: ["adhyātmajñāna", "tattvajñāna", "ajñāna"],
      refs: ["Gītā 12.13"],
      tags: ["Knowledge & wisdom", "Values", "Sādhanā", "Equanimity"]
    },

    {
      n: 13, topic: 3, speaker: "Kṛṣṇa",
      dev: "ज्ञेयं यत्तत्प्रवक्ष्यामि यज्ज्ञात्वामृतमश्नुते ।\nअनादिमत्परं ब्रह्म न सत्तन्नासदुच्यते ॥",
      iast: "jñeyaṁ yattatpravakṣyāmi yajjñātvāmṛtamaśnute\nanādimatparaṁ brahma na sattannāsaducyate",
      tr: "I will declare That which has to be known, which having known one enjoys Immortality; beginningless is the supreme Brahman. That is called neither sat existent nor asat non-existent.",
      gist: "The language of contradiction begins — neither existent nor non-existent.",
      points: [
        { k: "concept", t: "[[hl]]Following a traditional approach the Lord uses the language of contradiction to describe the supreme Brahman.[[/hl]] Verses 13–18 proceed by pairs of apparent opposites, and the contradiction is the method." },
        { k: "concept", t: "[[hl]]'Neither {{sk}}sat{{/sk}} nor {{sk}}asat{{/sk}}' — Brahman does not exist as objects exist, and does not fail to exist as the horns of a man fail to exist.[[/hl]] It falls outside the categories in which existence is ordinarily asserted or denied, as 2.16 established of the world in reverse." }
      ],
      terms: ["jñeya", "amṛta", "sat", "asat", "anādi"],
      refs: ["Gītā 2.16"],
      tags: ["Brahman", "Real & unreal", "Method of teaching", "Limits of knowledge"]
    },
    {
      n: 14, topic: 3, speaker: "Kṛṣṇa",
      dev: "सर्वतः पाणिपादं तत्सर्वतोऽक्षिशिरोमुखम् ।\nसर्वतः श्रुतिमल्लोके सर्वमावृत्य तिष्ठति ॥",
      iast: "sarvataḥ pāṇipādaṁ tatsarvato'kṣiśiromukham\nsarvataḥ śrutimalloke sarvamāvṛtya tiṣṭhati",
      tr: "With hands and feet everywhere, with eyes, heads and mouths everywhere, with ears everywhere That exists in the world enveloping all.",
      gist: "The six body-parts named are not decoration — they map the entire cycle of activity.",
      points: [
        { k: "concept", t: "[[hl]]Hands symbolise movement while the body remains stationary; feet symbolise movement from place to place. Together they represent all movement — the entire expressions of Brahman[[/hl]], which acts as the prime mover, as petrol is in vehicles." },
        { k: "concept", t: "[[hl]]'Eyes and ears' represent the organs of perception, receiving all stimuli. 'Head' represents the mind-intellect which reacts with the stimuli. 'Mouth' represents the organs of action which send the response back into the world.[[/hl]]" },
        { k: "concept", t: "[[hl]]The choice of these words therefore covers the full cycle of activity — perception, reaction, response — and subtly indicates that all expression in the world emanates from Brahman.[[/hl]]" },
        { k: "story", t: "Brahman is the substratum of the world and exists beyond it as well — [[hl]]like the waker's mind with reference to a dream: it is the base of the dream world, envelops the entire dream, and also exists beyond it.[[/hl]]" }
      ],
      terms: ["pāṇipāda", "akṣiśiromukha", "śrutimat"],
      refs: ["Gītā 4.11"],
      tags: ["Symbolism", "Immanence", "Brahman", "Three states of consciousness"]
    },
    {
      n: 15, topic: 3, speaker: "Kṛṣṇa",
      dev: "सर्वेन्द्रियगुणाभासं सर्वेन्द्रियविवर्जितम् ।\nअसक्तं सर्वभृच्चैव निर्गुणं गुणभोक्तृ च ॥",
      iast: "sarvendriyaguṇābhāsaṁ sarvendriyavivarjitam\nasaktaṁ sarvabhṛccaiva nirguṇaṁ guṇabhoktṛ ca",
      tr: "Shining by the functions of all the senses without any senses, unattached yet supporting all, devoid of guṇas qualities and enjoying the guṇas.",
      gist: "Three contradictions in one verse — and each resolves the same way.",
      points: [
        { k: "concept", t: "[[hl]]Brahman has no senses; It merely enlivens them. Brahman has no eyes but enables the eyes to see; no ears but enables hearing; no hands or feet but enables them to function.[[/hl]] The organs are inert in themselves — [[hl]]as a bulb has no light in itself, but produces light when electricity passes through it.[[/hl]]" },
        { k: "concept", t: "[[hl]]Brahman supports the world as the ocean supports waves, gold supports ornaments, cotton supports garments — and remains unattached, unaffected, immaculate.[[/hl]] The ocean is unchanged by the rise and fall of waves; gold remains gold whatever ornaments are made of it." },
        { k: "concept", t: "[[hl]]Brahman does not have the three guṇas; It merely enlivens them. Sattva manifests as purity because of the underlying Brahman supporting it; rajas and tamas likewise manifest as action and inertness only with Its support.[[/hl]] Brahman therefore appears as though the enjoyer of the guṇas." }
      ],
      terms: ["nirguṇa", "guṇabhoktṛ", "sarvabhṛt", "asakta"],
      refs: ["Gītā 7.12"],
      tags: ["Brahman", "Three guṇas", "Substratum", "Symbolism"]
    },
    {
      n: 16, topic: 3, speaker: "Kṛṣṇa",
      dev: "बहिरन्तश्च भूतानामचरं चरमेव च ।\nसूक्ष्मत्वात्तदविज्ञेयं दूरस्थं चान्तिके च तत् ॥",
      iast: "bahirantaśca bhūtānāmacaraṁ carameva ca\nsūkṣmatvāttadavijñeyaṁ dūrasthaṁ cāntike ca tat",
      tr: "Without and within beings, the unmoving and also the moving; That is incomprehensible due to subtlety and That is far and near.",
      gist: "Far and near at once — a scriptural way of saying 'everywhere'.",
      points: [
        { k: "concept", t: "[[hl]]The śāstra uses 'far and near' to indicate all-pervasiveness. It is nearest and farthest; It is everywhere.[[/hl]]" },
        { k: "concept", t: "[[hl]]Though existing everywhere, Brahman is indicated as being *within* so that a seeker may discover It as his own Self — like a government located at the capital though spread all over the country.[[/hl]]" },
        { k: "concept", t: "[[hl]]Being all-pervading It cannot move. Yet It is said to move when functioning through matter — remaining immovable in Itself, Brahman appears as though moving in beings.[[/hl]] [[hl]]Just as electricity does not move by itself but moves in appliances.[[/hl]]" },
        { k: "concept", t: "[[hl]]The intellect can conceive only perception, emotion and thought. Brahman is far subtler than any perceptible object, emotional feeling or conceptual thought — so even the intellect, the subtlest human equipment, cannot conceive It.[[/hl]]" }
      ],
      terms: ["sūkṣmatva", "avijñeya", "dūrastha", "antike"],
      refs: ["Gītā 2.24"],
      tags: ["Brahman", "Limits of knowledge", "Symbolism", "Subtle & gross"]
    },
    {
      n: 17, topic: 3, speaker: "Kṛṣṇa",
      dev: "अविभक्तं च भूतेषु विभक्तमिव च स्थितम् ।\nभूतभर्तृ च तज्ज्ञेयं ग्रसिष्णु प्रभविष्णु च ॥",
      iast: "avibhaktaṁ ca bhūteṣu vibhaktamiva ca sthitam\nbhūtabhartṛ ca tajjñeyaṁ grasiṣṇu prabhaviṣṇu ca",
      tr: "Undivided and yet existing as if divided in beings and That which is to be known is the sustainer of beings, destroyer and creator.",
      gist: "The word doing the work is 'iva' — as if divided.",
      points: [
        { k: "concept", t: "[[hl]]Brahman is one, undivided, homogeneous. Yet It seems as though divided in the pluralistic world — like the sun above appearing divided in countless reflected images below.[[/hl]] The unmanifest is one; Its manifestations are many." },
        { k: "concept", t: "[[hl]]It also appears to lose its changeless nature in this changing world. Morning dies, noon is born; noon dies, evening born; evening dies, night born — this chain of birth and death maintains the day.[[/hl]] A similar chain maintains a human being through childhood, boyhood, youth, manhood and old age." },
        { k: "note", t: "[[hl]]Sustainer, destroyer and creator in one line — the three functions of the trinity attributed to the single Reality behind them.[[/hl]]" }
      ],
      terms: ["avibhakta", "vibhakta", "bhūtabhartṛ", "grasiṣṇu", "prabhaviṣṇu"],
      refs: ["Gītā 11.13"],
      tags: ["Brahman", "Oneness", "Trinity", "Symbolism"]
    },
    {
      n: 18, topic: 3, speaker: "Kṛṣṇa",
      dev: "ज्योतिषामपि तज्ज्योतिस्तमसः परमुच्यते ।\nज्ञानं ज्ञेयं ज्ञानगम्यं हृदि सर्वस्य विष्ठितम् ॥",
      iast: "jyotiṣāmapi tajjyotistamasaḥ paramucyate\njñānaṁ jñeyaṁ jñānagamyaṁ hṛdi sarvasya viṣṭhitam",
      tr: "The Light even of lights, That is said to be beyond darkness; Knowledge, That which is to be known, Goal of knowledge, seated in the hearts of all.",
      gist: "You are equally conscious of what you know and of what you do not know — and that shows what Consciousness is.",
      points: [
        { k: "concept", t: "[[hl]]Brahman illumines both light and darkness. What makes you conscious of sunshine is what makes you conscious of darkness as well.[[/hl]] Figuratively, light and darkness mean knowledge and ignorance — [[hl]]just as you are conscious of all that you know, you are equally conscious of all that you do not know.[[/hl]]" },
        { k: "concept", t: "[[hl]]'Light even of lights' — any light, sunlight or candlelight, needs no other light to illumine it. But one needs the support of Consciousness to become conscious of anything, including light.[[/hl]]" },
        { k: "concept", t: "[[hl]]All knowledges known to mankind are *conditioned* knowledge — your knowledge is always of something. Brahman is pure, objectless Knowledge with which you know any object of knowledge.[[/hl]]" },
        { k: "concept", t: "[[hl]]The search for knowledge in this world is never-ending; the horizon keeps receding as you approach it. But Vedānta ({{sk}}veda{{/sk}} = knowledge, {{sk}}anta{{/sk}} = end) takes you to the supreme Reality — the Knowledge of your real Self, which is the end of knowledge.[[/hl]]" }
      ],
      terms: ["jyotiṣāṁ jyotiḥ", "jñānagamya", "vedānta", "hṛd"],
      refs: [],
      tags: ["Consciousness", "Knowledge & wisdom", "Brahman", "Limits of knowledge"]
    },
    {
      n: 19, topic: 3, speaker: "Kṛṣṇa",
      dev: "इति क्षेत्रं तथा ज्ञानं ज्ञेयं चोक्तं समासतः ।\nमद्भक्त एतद्विज्ञाय मद्भावायोपपद्यते ॥",
      iast: "iti kṣetraṁ tathā jñānaṁ jñeyaṁ coktaṁ samāsataḥ\nmadbhakta etadvijñāya madbhāvāyopapadyate",
      tr: "Thus the kṣetra field as well as Knowledge and That which has to be known have been briefly stated; knowing this, My devotee attains My being.",
      gist: "Three of the six terms answered — and the chapter marks the point.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Kṣetra{{/sk}} was described in verses 6–7 as thirty-one gross and subtle elements. {{sk}}Jñāna{{/sk}} was covered in verses 8–12 as the twenty qualities. {{sk}}Jñeya{{/sk}} has been the subject of verses 13–19.[[/hl]] Three of Arjuna's six terms are now answered; prakṛti and Puruṣa follow in the next topic." },
        { k: "note", t: "[[hl]]{{sk}}Vijñāya{{/sk}} 'having fully known' — not merely heard, but understood and assimilated[[/hl]], which is the distinction between jñāna and vijñāna made at 7.2." }
      ],
      terms: ["kṣetra", "jñāna", "jñeya", "madbhāva"],
      refs: ["Gītā 13.6", "Gītā 13.8", "Gītā 7.2"],
      tags: ["Knowledge & wisdom", "Devotion", "Realisation"]
    },

    {
      n: 20, topic: 4, speaker: "Kṛṣṇa",
      dev: "प्रकृतिं पुरुषं चैव विद्ध्यनादी उभावपि ।\nविकारांश्च गुणांश्चैव विद्धि प्रकृतिसम्भवान् ॥",
      iast: "prakṛtiṁ puruṣaṁ caiva viddhyanādī ubhāvapi\nvikārāṁśca guṇāṁścaiva viddhi prakṛtisambhavān",
      tr: "Know that prakṛti matter and Puruṣa Spirit are both beginningless and know also that modifications and guṇas qualities are born of prakṛti.",
      gist: "Why matter too is beginningless — because time, space and causation all are.",
      points: [
        { k: "concept", t: "[[hl]]The world is constituted of time, space and causation. Remove them and the entire world vanishes.[[/hl]] And [[hl]]these ingredients themselves appear infinite: time goes endlessly into past and future; space has no boundaries; causation stretches indefinitely both ways — chicken and egg, tree and seed.[[/hl]]" },
        { k: "concept", t: "[[hl]]Prakṛti, being constituted of time-space-causation, therefore remains eternal and all-pervading. No beginning, no end.[[/hl]]" },
        { k: "concept", t: "[[hl]]Puruṣa likewise has neither beginning nor end. Being all-pervading It cannot have a form; being infinite It has no property or quality.[[/hl]] [[hl]]Guṇas pertain to matter, not to Spirit.[[/hl]]" }
      ],
      terms: ["prakṛti", "puruṣa", "anādi", "vikāra", "guṇa"],
      refs: ["Gītā 7.4", "Gītā 7.5"],
      tags: ["Spirit & matter", "Time & space", "Three guṇas", "Cosmology"]
    },
    {
      n: 21, topic: 4, speaker: "Kṛṣṇa",
      dev: "कार्यकारणकर्तृत्वे हेतुः प्रकृतिरुच्यते ।\nपुरुषः सुखदुःखानां भोक्तृत्वे हेतुरुच्यते ॥",
      iast: "kāryakāraṇakartṛtve hetuḥ prakṛtirucyate\npuruṣaḥ sukhaduḥkhānāṁ bhoktṛtve heturucyate",
      tr: "In the production of effect and cause, prakṛti matter is said to be the cause; in the experience of pleasure and pain Puruṣa Spirit is said to be the cause.",
      gist: "A clean division of labour — matter produces the world, Spirit produces the experiencing of it.",
      points: [
        { k: "concept", t: "[[hl]]The play of cause and effect projects this world, and prakṛti brings about the projection.[[/hl]] Brahman in Itself has no expression and remains unmanifest; [[hl]]Brahman enlivening matter expresses as the manifested world. Hence matter is said to be the cause of the world.[[/hl]]" },
        { k: "concept", t: "[[hl]]Puruṣa is the pure Consciousness which enables one to be conscious of pleasure and pain. Without the support of the underlying Consciousness none can experience any feeling — hence Puruṣa is said to be the cause of pleasure and pain.[[/hl]]" }
      ],
      terms: ["kārya", "kāraṇa", "kartṛtva", "bhoktṛtva", "hetu"],
      refs: ["Gītā 13.20"],
      tags: ["Spirit & matter", "Consciousness", "Law of causation"]
    },
    {
      n: 22, topic: 4, speaker: "Kṛṣṇa",
      dev: "पुरुषः प्रकृतिस्थो हि भुङ्क्ते प्रकृतिजान्गुणान् ।\nकारणं गुणसङ्गोऽस्य सदसद्योनिजन्मसु ॥",
      iast: "puruṣaḥ prakṛtistho hi bhuṅkte prakṛtijānguṇān\nkāraṇaṁ guṇasaṅgo'sya sadasadyonijanmasu",
      tr: "Puruṣa Spirit seated in prakṛti matter indeed experiences the guṇas qualities born of prakṛti; attachment to the guṇas is the cause of its birth in good and evil wombs.",
      gist: "The wheel of transmigration — it takes you up and brings you down, and desires turn it.",
      points: [
        { k: "concept", t: "[[hl]]The guṇas are inert in themselves. Living in the terrestrial world the {{sk}}jīva{{/sk}} develops attachment to them; attachment results in endless desires to possess and enjoy.[[/hl]]" },
        { k: "concept", t: "[[hl]]Consequently the individual goes through the cycle of birth and death trying to fulfil his desires. Good desires lead him to good birth and environment; bad desires to wretched birth.[[/hl]]" },
        { k: "concept", t: "[[hl]]Your desires decide the course of your life. They bind you to the wheel of birth and death — the wheel of transmigration goes on revolving and crushing you. It takes you up and brings you down.[[/hl]] [[hl]]When you exhaust your desires through discipline and meditation you transcend transmigration.[[/hl]]" }
      ],
      terms: ["jīva", "guṇasaṅga", "yoni", "vāsanā"],
      refs: ["Gītā 14.5"],
      tags: ["Reincarnation", "Desire", "Three guṇas", "Attachment"]
    },
    {
      n: 23, topic: 4, speaker: "Kṛṣṇa",
      dev: "उपद्रष्टानुमन्ता च भर्ता भोक्ता महेश्वरः ।\nपरमात्मेति चाप्युक्तो देहेऽस्मिन्पुरुषः परः ॥",
      iast: "upadraṣṭānumantā ca bhartā bhoktā maheśvaraḥ\nparamātmeti cāpyukto dehe'sminpuruṣaḥ paraḥ",
      tr: "The supreme Puruṣa Spirit in this body is thus said to be the witness, permitter, supporter, enjoyer, great lord and also the supreme Self.",
      gist: "Six roles in ascending order — the same Self, appearing differently as a person evolves.",
      points: [
        { k: "concept", t: "[[hl]]A human being can be more cruel than the most ferocious carnivore, or most loving and sacrificial. Across that whole range the verse covers the seemingly different roles the Self plays[[/hl]] — in ascending order of superiority." },
        { k: "concept", t: "[[hl]]{{sk}}Upadraṣṭā{{/sk}} Witness — in any vicious action, from petty offence to serious crime, Ātman is a mere witness. It supports the action but is not responsible for it — just as petrol is not responsible for bad driving or an accident.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Anumantā{{/sk}} Permitter — in a vicious action the conscience pricks, the mind is agitated and action becomes less productive. When action turns righteous the conscience no longer opposes, action flows freely, and Ātman appears to sanction it.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Bhartā{{/sk}} Supporter — as a seeker drops ego and egocentric desire his action becomes selfless, and selfless action seems to draw support from everywhere.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Bhoktā{{/sk}} Enjoyer — advancing further, he not only fulfils his mission but thoroughly enjoys whatever he does. A selfish person merely acquires wealth but never really gets to enjoy it; a spiritually evolved person always enjoys what he does and what he acquires.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Maheśvaraḥ{{/sk}} Great lord — nearest the Self he gains Its supreme nature, becoming a tremendous force, a monarch of all he surveys. {{sk}}Paramātmā{{/sk}} Supreme Self — on complete identification he becomes one with the Self.[[/hl]]" }
      ],
      terms: ["upadraṣṭā", "anumantā", "bhartā", "bhoktā", "maheśvara", "paramātmā"],
      refs: ["Gītā 9.9", "Gītā 4.11"],
      tags: ["Self / Ātman", "Witness", "Conscience", "Gradual growth"]
    },
    {
      n: 24, topic: 4, speaker: "Kṛṣṇa",
      dev: "य एवं वेत्ति पुरुषं प्रकृतिं च गुणैः सह ।\nसर्वथा वर्तमानोऽपि न स भूयोऽभिजायते ॥",
      iast: "ya evaṁ vetti puruṣaṁ prakṛtiṁ ca guṇaiḥ saha\nsarvathā vartamāno'pi na sa bhūyo'bhijāyate",
      tr: "He who knows Puruṣa Spirit and prakṛti matter together with the guṇas qualities, though living in whatever way, he is not born again.",
      gist: "'Living in whatever way' — and prārabdha explains why realised souls differ so much from one another.",
      points: [
        { k: "concept", t: "[[hl]]On Self-realisation all vāsanās become exhausted except the {{sk}}prārabdha{{/sk}} vāsanās he is already experiencing.[[/hl]] [[hl]]A Self-realised person carries these through his life until they are consumed by experience — and until then he lives according to his original nature.[[/hl]]" },
        { k: "concept", t: "[[hl]]This is why realised souls have lived such different lives after attaining Realisation. The verse indicates the phenomenon by saying they live 'in whatever way'.[[/hl]]" },
        { k: "note", t: "[[hl]]Unfulfilled vāsanās are the cause of reincarnation. With them exhausted, the cycle ends.[[/hl]]" }
      ],
      terms: ["prārabdha", "vāsanā", "jīvanmukti"],
      refs: ["Gītā 2.51", "Gītā 5.19"],
      tags: ["Liberation", "Vāsanā", "Reincarnation", "Realisation"]
    },

    {
      n: "25-26", topic: 5, speaker: "Kṛṣṇa",
      dev: "ध्यानेनात्मनि पश्यन्ति केचिदात्मानमात्मना ।\nअन्ये सांख्येन योगेन कर्मयोगेन चापरे ॥\nअन्ये त्वेवमजानन्तः श्रुत्वान्येभ्य उपासते ।\nतेऽपि चातितरन्त्येव मृत्युं श्रुतिपरायणाः ॥",
      iast: "dhyānenātmani paśyanti kecidātmānamātmanā\nanye sāṅkhyena yogena karmayogena cāpare\nanye tvevamajānantaḥ śrutvānyebhya upāsate\nte'pi cātitarantyeva mṛtyuṁ śrutiparāyaṇāḥ",
      tr: "Some by meditation behold the Self in the self by the self, others by sāṅkhya yoga yoga of knowledge and others by Karma Yoga yoga of action. Yet others, not knowing thus, worship the Supreme having heard from others, and they too cross beyond death taking refuge in what they have heard.",
      gist: "Three courses for three temperaments — rational, emotional and energetic.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Sāṅkhya{{/sk}} means reflecting in sequential, logical thought and arriving at an irrefutable conclusion — so {{sk}}Sāṅkhya yoga{{/sk}} means {{sk}}Jñāna yoga{{/sk}}, the Course of Knowledge.[[/hl]] Karma yoga is named directly in the same verse." },
        { k: "concept", t: "[[hl]]Verse 26 speaks of those who follow neither: they surrender to and implicitly follow the instruction of their religious leader, taking to a path of belief and faith — the Course of Devotion, Bhakti yoga.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Yoga{{/sk}} from the root {{sk}}yuj{{/sk}}, 'to unite'. Karma yoga unites through the physical body, Bhakti yoga through the mind, Jñāna yoga through the intellect.[[/hl]]" },
        { k: "concept", t: "[[hl]]The three courses cater to three types classified by inner nature, according to the varying strengths of mind and intellect: rational, emotional and energetic.[[/hl]] [[hl]]All three prepare a seeker for meditation, through which he attains Realisation.[[/hl]]" }
      ],
      terms: ["dhyāna", "sāṅkhya yoga", "karma yoga", "bhakti yoga", "yuj", "śrutiparāyaṇa"],
      refs: ["Gītā 3.3", "Gītā 12.8"],
      tags: ["Two paths", "Meditation", "Devotion", "Sādhanā"]
    },
    {
      n: "27-28", topic: 5, speaker: "Kṛṣṇa",
      dev: "यावत्सञ्जायते किञ्चित्सत्त्वं स्थावरजङ्गमम् ।\nक्षेत्रक्षेत्रज्ञसंयोगात्तद्विद्धि भरतर्षभ ॥\nसमं सर्वेषु भूतेषु तिष्ठन्तं परमेश्वरम् ।\nविनश्यत्स्वविनश्यन्तं यः पश्यति स पश्यति ॥",
      iast: "yāvatsañjāyate kiñcitsattvaṁ sthāvarajaṅgamam\nkṣetrakṣetrajñasaṁyogāttadviddhi bharatarṣabha\nsamaṁ sarveṣu bhūteṣu tiṣṭhantaṁ parameśvaram\nvinaśyatsvavinaśyantaṁ yaḥ paśyati sa paśyati",
      tr: "Whatever being is born, moving or unmoving O Bharatarṣabha, know that to be the union of kṣetra field and Kṣetrajña Knower of field. He who sees the supreme Lord abiding equally in all beings as the Imperishable among the perishable he sees.",
      gist: "'He sees' — the sentence repeats the verb rather than describing what he sees.",
      points: [
        { k: "concept", t: "[[hl]]Every being without exception is the union of field and Knower.[[/hl]] Nothing is born except by that combination — which makes the distinction taught in this chapter universally applicable." },
        { k: "concept", t: "[[hl]]Spiritual growth is marked by recognising the homogeneous principle in the heterogeneous variety of beings — perceiving the Imperishable in the perishable world.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Yaḥ paśyati sa paśyati{{/sk}} 'he who sees, he sees' — the same emphatic construction as 5.5.[[/hl]] Ordinary seeing is not seeing at all." }
      ],
      terms: ["kṣetrakṣetrajñasaṁyoga", "parameśvara", "avinaśyat", "sthāvarajaṅgama"],
      refs: ["Gītā 5.5", "Gītā 5.18"],
      tags: ["Oneness", "Equal vision", "Spirit & matter", "Realisation"]
    },
    {
      n: "29-31", topic: 5, speaker: "Kṛṣṇa",
      dev: "समं पश्यन्हि सर्वत्र समवस्थितमीश्वरम् ।\nन हिनस्त्यात्मनात्मानं ततो याति परां गतिम् ॥\nप्रकृत्यैव च कर्माणि क्रियमाणानि सर्वशः ।\nयः पश्यति तथात्मानमकर्तारं स पश्यति ॥\nयदा भूतपृथग्भावमेकस्थमनुपश्यति ।\nतत एव च विस्तारं ब्रह्म सम्पद्यते तदा ॥",
      iast: "samaṁ paśyanhi sarvatra samavasthitamīśvaram\nna hinastyātmanātmānaṁ tato yāti parāṁ gatim\nprakṛtyaiva ca karmāṇi kriyamāṇāni sarvaśaḥ\nyaḥ paśyati tathātmānamakartāraṁ sa paśyati\nyadā bhūtapṛthagbhāvamekasthamanupaśyati\ntata eva ca vistāraṁ brahma sampadyate tadā",
      tr: "Seeing indeed the same Lord dwelling equally everywhere he does not destroy the Self by the self, he then reaches the supreme Goal. He who sees all action as performed by prakṛti matter alone and also the Self as actionless, he sees. When he perceives the diversified existence of beings as rooted in One and spreading forth from That alone then he becomes Brahman.",
      gist: "Two seeings and a becoming — the topic ends where knowledge turns into identity.",
      points: [
        { k: "concept", t: "[[hl]]'He does not destroy the Self by the self' — identifying with the body-mind-intellect is itself a kind of self-destruction, the loss of what one actually is.[[/hl]] Equal vision prevents it." },
        { k: "concept", t: "[[hl]]All action is performed by prakṛti alone; the Self is {{sk}}akartā{{/sk}}, the non-doer.[[/hl]] This is the conclusion of the entire kṣetra/Kṣetrajña analysis: what acts is the field, not the Knower." },
        { k: "concept", t: "[[hl]]The final movement is from *seeing* to *becoming* — {{sk}}brahma sampadyate{{/sk}}, 'then he becomes Brahman'.[[/hl]] The seeker realises Brahman as the substratum in the diversified existence of all beings, and thereby is It." }
      ],
      terms: ["akartā", "ekastha", "bhūtapṛthagbhāva", "brahma sampadyate"],
      refs: ["Gītā 3.27", "Gītā 5.14"],
      tags: ["Actionlessness", "Oneness", "Equal vision", "Realisation"]
    },

    {
      n: "32-33", topic: 6, speaker: "Kṛṣṇa",
      dev: "अनादित्वान्निर्गुणत्वात्परमात्मायमव्ययः ।\nशरीरस्थोऽपि कौन्तेय न करोति न लिप्यते ॥\nयथा सर्वगतं सौक्ष्म्यादाकाशं नोपलिप्यते ।\nसर्वत्रावस्थितो देहे तथात्मा नोपलिप्यते ॥",
      iast: "anāditvānnirguṇatvātparamātmāyamavyayaḥ\nśarīrastho'pi kaunteya na karoti na lipyate\nyathā sarvagataṁ saukṣmyādākāśaṁ nopalipyate\nsarvatrāvasthito dehe tathātmā nopalipyate",
      tr: "Being without beginning or guṇas qualities, this supreme Self, imperishable, though dwelling in the body, O Kaunteya, neither acts nor is tainted. As the all-pervading space is not tainted due to its subtlety, so the Self seated in the body everywhere is not tainted.",
      gist: "Space is the exact analogy — never polluted by whatever occupies it.",
      points: [
        { k: "concept", t: "[[hl]]The supreme Self within does not act, nor is It tainted by the actions of beings. It remains ever immaculate like space — and space as such is never polluted by the different objects that occupy it.[[/hl]]" },
        { k: "concept", t: "[[hl]]The reason given is subtlety ({{sk}}saukṣmyāt{{/sk}}): what is subtler than a thing cannot be affected by it.[[/hl]] The same argument as 2.23, where the gross cannot affect the subtle." }
      ],
      terms: ["nirguṇatva", "avyaya", "ākāśa", "saukṣmya", "lipyate"],
      refs: ["Gītā 2.23", "Gītā 9.6"],
      tags: ["Self / Ātman", "Actionlessness", "Symbolism", "Five elements"]
    },
    {
      n: 34, topic: 6, speaker: "Kṛṣṇa",
      dev: "यथा प्रकाशयत्येकः कृत्स्नं लोकमिमं रविः ।\nक्षेत्रं क्षेत्री तथा कृत्स्नं प्रकाशयति भारत ॥",
      iast: "yathā prakāśayatyekaḥ kṛtsnaṁ lokamimaṁ raviḥ\nkṣetraṁ kṣetrī tathā kṛtsnaṁ prakāśayati bhārata",
      tr: "As the one sun illumines this whole world, so does the Kṣetrī Lord-of-field illumine the whole kṣetra field, O Bhārata.",
      gist: "One sun, one Knower — and both illumine without doing anything.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Ekaḥ{{/sk}} 'one' is the operative word: a single sun illumines the entire world, and a single Knower illumines the entire field.[[/hl]] The multiplicity is in what is lit, never in the light." },
        { k: "note", t: "[[hl]]Illumining is not doing.[[/hl]] The sun performs no action upon the objects it lights, which is exactly why the analogy suits an actionless Self." }
      ],
      terms: ["kṣetrī", "ravi", "prakāśayati"],
      refs: ["Gītā 5.16", "Gītā 13.33"],
      tags: ["Consciousness", "Self / Ātman", "Symbolism", "Oneness"]
    },
    {
      n: 35, topic: 6, speaker: "Kṛṣṇa",
      dev: "क्षेत्रक्षेत्रज्ञयोरेवमन्तरं ज्ञानचक्षुषा ।\nभूतप्रकृतिमोक्षं च ये विदुर्यान्ति ते परम् ॥",
      iast: "kṣetrakṣetrajñayorevamantaraṁ jñānacakṣuṣā\nbhūtaprakṛtimokṣaṁ ca ye viduryānti te param",
      tr: "They who with the Eye of Wisdom perceive thus the distinction between kṣetra field and Kṣetrajña Knower of field and the liberation of beings from prakṛti matter, they go to the Supreme.",
      gist: "The Eye of Wisdom — and the chapter closes on the one distinction it was written to establish.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Jñānacakṣu{{/sk}}, the Eye of Wisdom — with this divine eye one perceives the Supreme.[[/hl]] It is the counterpart of the {{sk}}divya cakṣu{{/sk}} granted at 11.8, but here it is earned by discrimination rather than given by grace." },
        { k: "concept", t: "[[hl]]Two things must be seen together: the distinction between field and Knower, *and* the liberation of beings from prakṛti.[[/hl]] The first is analysis; the second is what the analysis is for." },
        { k: "note", t: "[[hl]]All six terms Arjuna asked for at verse 1 have now been answered.[[/hl]] The chapter is a single sustained reply." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे क्षेत्रक्षेत्रज्ञविभागयोगो नाम त्रयोदशोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the thirteenth chapter entitled 'The Yoga of the Distinction between Field and Knower of Field'."
        }
      ],
      terms: ["jñānacakṣu", "antara", "mokṣa", "prakṛti"],
      refs: ["Gītā 11.8", "Gītā 13.1", "Upaniṣads"],
      tags: ["Liberation", "Discrimination", "Spirit & matter", "Realisation"]
    }
  ]
};
