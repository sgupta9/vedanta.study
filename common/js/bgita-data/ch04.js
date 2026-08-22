/* ============================================================
   Bhagavad Gītā — Chapter 4 : Jñāna Karma Sannyāsa Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[4] = {
  n: 4,
  title: "The Yoga of Renunciation of Action in Wisdom",
  devTitle: "ज्ञानकर्मसंन्यासयोगः",
  iastTitle: "Jñānakarmasannyāsayogaḥ",
  verseCount: 42,

  intro: [
    "This chapter shows the state a seeker reaches [[hl]]after following the course of karma yoga prescribed in Chapter 3[[/hl]]. Practising the {{sk}}yajñas{{/sk}} set out here, he gains wisdom; with the dawn of wisdom, renunciation begins to develop — which is Chapter 5, leading into the meditation and realisation of Chapter 6.",
    "The chapter's centre of gravity is verses 25–30, [[hl]]the twelve {{sk}}yajñas{{/sk}}[[/hl]]. In the ancient past yajña meant only the ritual of fire worship. Kṛṣṇa splits the entire cycle of human activity — stimuli received by the organs of perception, reaction within mind and intellect, response back into the world through the organs of action — into twelve activities, [[hl]]and turns each one into a worship[[/hl]]. Every yajña keeps the ritual's two constituents: the {{sk}}āhutiḥ{{/sk}} (offering) and the fire kindled by it.",
    "The other great theme is the [[hl]]guru-śiṣya paramparā[[/hl]] and why it matters. A teacher can impart the Self only to the extent he has unfolded it. When Kṛṣṇa says 'I taught this to Vivasvān', he is not making a biographical claim — [[hl]]the real teacher of the Self is the Self, not the individual[[/hl]]."
  ],

  topics: [
    { t: "Self is eternal teacher", r: "1–10" },
    { t: "How Self relates to action", r: "11–18" },
    { t: "Actions of enlightened not binding", r: "19–24" },
    { t: "The twelve yajñas (sacrifices)", r: "25–30" },
    { t: "All yajñas culminate in wisdom", r: "31–37" },
    { t: "Kṛṣṇa's advice to gain wisdom", r: "38–42" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Kṛṣṇa",
      dev: "इमं विवस्वते योगं प्रोक्तवानहमव्ययम् ।\nविवस्वान्मनवे प्राह मनुरिक्ष्वाकवेऽब्रवीत् ॥",
      iast: "imaṁ vivasvate yogaṁ proktavānahamavyayam\nvivasvānmanave prāha manurikṣvākave'bravīt",
      tr: "I declared this imperishable yoga to Vivasvān, Vivasvān taught it to Manu, Manu taught it to Ikṣvāku.",
      gist: "'I' in the mouth of an enlightened person means the Self — not the man speaking.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yoga{{/sk}} comes from the root {{sk}}yuj{{/sk}}, 'to join', 'to unite'[[/hl]] — the union of the lower with the higher consciousness, the merging of individuality with Brahman. You are separated from Godhead by your vāsanās, so [[hl]]yoga is a technique for removing vāsanās[[/hl]]. 'This yoga' refers to what was imparted in Chapters 2 and 3." },
        { k: "concept", t: "[[hl]]When an enlightened person uses {{sk}}aham{{/sk}}, 'I', he means the supreme Self.[[/hl]] All prophets used the first person singular liberally, and meant the Self — they had transcended the body-mind-intellect and were the Self alone." },
        { k: "concept", t: "[[hl]]Spiritual knowledge can be imparted only to the extent one has unfolded the Self.[[/hl]] A master who has completely unfolded it can communicate the entire Self. The verse names a lineage of such souls." },
        { k: "story", t: "{{sk}}Vivasvān{{/sk}} was the sun god; {{sk}}Manu{{/sk}}, his son, the ancient law-giver of India and ancestor of the solar dynasty; {{sk}}Ikṣvāku{{/sk}}, the first king of that dynasty. [[hl]]Naming these ancient personalities inspired Arjuna with profound respect and glorified the value of the yoga being imparted.[[/hl]]" }
      ],
      terms: ["yoga", "yuj", "aham", "avyaya", "vāsanā"],
      refs: [],
      tags: ["Guru–śiṣya paramparā", "Self / Ātman", "Yoga"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "एवं परम्पराप्राप्तमिमं राजर्षयो विदुः ।\nस कालेनेह महता योगो नष्टः परन्तप ॥",
      iast: "evaṁ paramparāprāptamimaṁ rājarṣayo viduḥ\nsa kāleneha mahatā yogo naṣṭaḥ parantapa",
      tr: "Thus handed down in succession, the king-sages knew this; this yoga, by long lapse of time, has been lost here O Parantapa.",
      gist: "The breakdown of the guru–śiṣya lineage is offered as the diagnosis of the world's condition.",
      points: [
        { k: "concept", t: "[[hl]]Knowledge has four sources.[[/hl]] {{sk}}Pratyakṣa{{/sk}} direct perception — the senses contacting their objects. {{sk}}Anumāna{{/sk}} inference — the eyes see smoke but not the fire, yet you infer the fire. {{sk}}Upamāna{{/sk}} comparison — a man is compared to a tiger, communicating that he was as powerful and dreadful to his enemies as a tiger to its prey. [[hl]]{{sk}}Āgama{{/sk}} tradition — knowledge imparted through the preceptor-disciple lineage, which commanded the greatest respect for its source and for having stood the test of time.[[/hl]] It is this fourth source the verse invokes." },
        { k: "story", t: "[[hl]]In ancient India the kings themselves led saintly lives[[/hl]] — practising discipline, doing penance, mastering the knowledge of Vedānta, and handing it to their successors. Hence 'king-sages'." },
        { k: "concept", t: "[[hl]]The {{sk}}guru-śiṣya paramparā{{/sk}} gradually broke down and the knowledge was no longer passed on. That breakdown deprived humanity of the divine message; immorality and barbarity crept into society.[[/hl]] It is the direct explanation of the present state of the world, riddled with sorrow and misery." }
      ],
      terms: ["paramparā", "pratyakṣa", "anumāna", "upamāna", "āgama", "rājarṣi"],
      refs: [],
      tags: ["Guru–śiṣya paramparā", "Sources of knowledge", "Decline of dharma"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "स एवायं मया तेऽद्य योगः प्रोक्तः पुरातनः ।\nभक्तोऽसि मे सखा चेति रहस्यं ह्येतदुत्तमम् ॥",
      iast: "sa evāyaṁ mayā te'dya yogaḥ proktaḥ purātanaḥ\nbhakto'si me sakhā ceti rahasyaṁ hyetaduttamam",
      tr: "That same ancient yoga has today been imparted to you by Me for you are my devotee and friend, and this indeed is the supreme secret.",
      gist: "Two qualifications in a disciple — devotion and friendship — and Arjuna has both.",
      points: [
        { k: "concept", t: "[[hl]]A {{sk}}bhakta{{/sk}} is one who has surrendered to the guru in devotion.[[/hl]] Arjuna qualified for that status with his complete surrender at 2.7." },
        { k: "concept", t: "[[hl]]A {{sk}}sakhā{{/sk}} friend is one who trusts you and will sacrifice for you.[[/hl]] Arjuna qualifies here too. A disciple must have both these qualifications to gain competence to receive the sacred knowledge." },
        { k: "concept", t: "Why 'secret': [[hl]]a secret lies beyond the periphery of your intellect.[[/hl]] You know your body and its perceptions, your mind and its emotions, your intellect and its ideas — [[hl]]but you do not know the Self, which lies beyond the cognition of the human equipments.[[/hl]] Supreme, because it is the ultimate experience a human being can reach." }
      ],
      terms: ["bhakta", "sakhā", "rahasya", "purātana"],
      refs: ["Gītā 2.7"],
      tags: ["Guru–śiṣya paramparā", "Teacher–student", "Surrender"]
    },
    {
      n: 4, topic: 1, speaker: "Arjuna",
      dev: "अपरं भवतो जन्म परं जन्म विवस्वतः ।\nकथमेतद्विजानीयां त्वमादौ प्रोक्तवानिति ॥",
      iast: "aparaṁ bhavato janma paraṁ janma vivasvataḥ\nkathametadvijānīyāṁ tvamādau proktavāniti",
      tr: "Later was your birth, earlier the birth of Vivasvān; how then am I to understand that you taught this in the beginning.",
      gist: "The obvious objection — and the answer is that Arjuna has mistaken who is speaking.",
      points: [
        { k: "idea", t: "Kṛṣṇa claims to have imparted this to the sun god at the beginning of creation and now to Arjuna. [[hl]]How could he live at two such distant periods? The statement baffles one even today.[[/hl]]" },
        { k: "concept", t: "[[hl]]Arjuna's confusion lies in his belief that limited individual personalities are communicating the knowledge of the Self. Individuals have a limited span of life and cannot communicate the Self. The Self alone can reveal the Self.[[/hl]]" },
        { k: "concept", t: "So: [[hl]]'I' in the form of a Self-realised person imparted the knowledge in the ancient past; the same 'I' in today's embodiment imparts it now.[[/hl]] Those who fall short of realisation can at best *talk about* the Self." }
      ],
      terms: ["janma", "vivasvān"],
      refs: [],
      tags: ["Guru–śiṣya paramparā", "Self / Ātman", "Teacher–student"]
    },
    {
      n: 5, topic: 1, speaker: "Kṛṣṇa",
      dev: "बहूनि मे व्यतीतानि जन्मानि तव चार्जुन ।\nतान्यहं वेद सर्वाणि न त्वं वेत्थ परन्तप ॥",
      iast: "bahūni me vyatītāni janmāni tava cārjuna\ntānyahaṁ veda sarvāṇi na tvaṁ vettha parantapa",
      tr: "Many births of mine and yours have passed by, O Arjuna; I know them all while you know not, O Parantapa.",
      gist: "Conditioned consciousness versus pure Consciousness — the whole difference between Arjuna and Kṛṣṇa here.",
      points: [
        { k: "concept", t: "[[hl]]As long as you remain in the cycle of birth and death you are confined to conditioned consciousness.[[/hl]] With eyes you know only what you see, with ears only what you hear, with the mind only emotions within its capacity, with the intellect only thoughts within its scope." },
        { k: "concept", t: "[[hl]]You are never in a state of objectless, emotionless, thoughtless awareness. Your personality is nothing but an embodiment of conditioned consciousness — conditioned by your birth and confined to your span of life.[[/hl]] It cannot penetrate into a previous life or a future one." },
        { k: "concept", t: "[[hl]]But pure unconditioned Consciousness illumines all the experiences of past, present and future lives — and not only yours, but of all living beings.[[/hl]] That is what is speaking in this verse." }
      ],
      terms: ["janma", "cit", "caitanya"],
      refs: [],
      tags: ["Consciousness", "Reincarnation", "Self / Ātman"]
    },
    {
      n: 6, topic: 1, speaker: "Kṛṣṇa",
      dev: "अजोऽपि सन्नव्ययात्मा भूतानामीश्वरोऽपि सन् ।\nप्रकृतिं स्वामधिष्ठाय सम्भवाम्यात्ममायया ॥",
      iast: "ajo'pi sannavyayātmā bhūtānāmīśvaro'pi san\nprakṛtiṁ svāmadhiṣṭhāya sambhavāmyātmamāyayā",
      tr: "Though unborn, of imperishable nature and Lord of beings, presiding over my own prakṛti (matter) I am born by my own māyā (power).",
      gist: "The world and Brahman differ as diamond differs from charcoal — same element, different arrangement.",
      points: [
        { k: "concept", t: "[[hl]]Pure Consciousness is like sunlight: it has no individual existence.[[/hl]] The rays are all-pervading; wherever there is a reflecting surface a reflected sun arises. [[hl]]Reflected suns are born when the rays identify with a medium and die when the medium ceases — but the sun above is never born and will never die.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Prakṛti{{/sk}} means matter, and the supreme Spirit calls it 'my own'. So matter is of the Spirit; matter and Spirit are one and impossible to separate.[[/hl]] The terrestrial world never exists apart from the transcendental Reality — it cannot, because Brahman is all-pervading and nothing else exists." },
        { k: "concept", t: "[[hl]]Brahman with name and form is matter. That is {{sk}}māyā{{/sk}}[[/hl]] — the result of a new formation, a new combination, a new position of the same material. As the mirage in the desert is nothing but sand, waves nothing but ocean, ornaments nothing but gold." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — charcoal and diamond",
          t: "Chemistry tells us that [[hl]]charcoal and diamond consist of the same element, carbon[[/hl]]. Yet charcoal is black while diamonds are brilliant; charcoal is so soft it leaves a mark on paper, diamonds so hard they cut through iron; charcoal is cheap, diamonds precious. [[hl]]The difference lies only in the structure of the carbon atoms — a different name, a different form, a different combination.[[/hl]]\n\nVedānta says [[hl]]the difference between Brahman and the world is the difference between diamond and charcoal.[[/hl]] This world consists of nothing but Divinity, and yet the two seem diametrically opposed — the infinite, eternal and changeless being the same as the finite, ephemeral, ever-changing. [[hl]]All the differences you perceive are due to name and form, position and configuration, permutation and combination. Due to māyā.[[/hl]]"
        }
      ],
      terms: ["māyā", "prakṛti", "īśvara", "aja", "avyayātmā"],
      refs: [],
      tags: ["Māyā", "Brahman", "Spirit & matter", "Science & Vedānta"]
    },
    {
      n: 7, topic: 1, speaker: "Kṛṣṇa",
      dev: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
      iast: "yadā yadā hi dharmasya glānirbhavati bhārata\nabhyutthānamadharmasya tadātmānaṁ sṛjāmyaham",
      tr: "O Bhārata, whenever there is indeed a decline of dharma (righteousness) and a rise of adharma (unrighteousness), then I manifest Myself.",
      gist: "Not a promise of divine rescue but the statement of a cycle — and the cycle is driven by human weariness.",
      points: [
        { k: "concept", t: "[[hl]]'I manifest Myself' means that Self-realised sages appear in the world to resurrect righteousness[[/hl]] whenever unrighteousness prevails. India has been blessed with such periodic visitations from time immemorial." },
        { k: "concept", t: "[[hl]]The world is an admixture of good and evil. Good cannot exist alone, nor can evil.[[/hl]] And {{sk}}dharma{{/sk}} cannot maintain itself for long without the inspiration and guidance of realised sages." },
        { k: "concept", t: "The mechanism of the cycle: [[hl]]sense objects drag mankind into materialism and sensualism; people lose themselves and fall into immorality; the decline continues for generations until people grow weary of their material and sensual lives.[[/hl]] That weariness and desperation [[hl]]creates a conducive environment which draws in enlightened souls[[/hl]] — who promote righteousness until, in time, the senses again fall prey and decline sets in once more." },
        { k: "note", t: "Kṛṣṇa is stating a law of nature [[hl]]so that humanity may use every opportunity to evolve from adharma to dharma[[/hl]] — not offering a guarantee of rescue." }
      ],
      terms: ["dharma", "adharma", "glāni", "abhyutthāna"],
      refs: [],
      tags: ["Dharma", "Avatāra", "Cycles", "Decline of dharma"]
    },
    {
      n: 8, topic: 1, speaker: "Kṛṣṇa",
      dev: "परित्राणाय साधूनां विनाशाय च दुष्कृताम् ।\nधर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥",
      iast: "paritrāṇāya sādhūnāṁ vināśāya ca duṣkṛtām\ndharmasaṁsthāpanārthāya sambhavāmi yuge yuge",
      tr: "For the protection of the virtuous, for the destruction of the wicked and for the establishment of dharma (righteousness), I am born from age to age.",
      gist: "Three functions in a fixed order — and the third is the point of the other two.",
      points: [
        { k: "concept", t: "The three are sequential, not parallel: [[hl]]protection of the virtuous and destruction of the wicked set the stage for the establishment of dharma[[/hl]]. And dharma — godliness, piety — leads to union with the Self. [[hl]]This verse captures the very theme of the scriptures.[[/hl]]" },
        { k: "story", t: "[[hl]]Lord Rāma protected Sugrīva and destroyed Vāli. The stage was then set for the reunion of Sītā — the individual — with Rāma — the Self.[[/hl]] The Mahābhārata follows the same pattern: the Pāṇḍavas protected, the Kauravas destroyed, and adharma giving way to the re-establishment of dharma." }
      ],
      terms: ["sādhu", "duṣkṛt", "dharmasaṁsthāpana", "yuga"],
      refs: ["Rāmāyaṇa", "Mahābhārata"],
      tags: ["Dharma", "Avatāra", "Symbolism"]
    },
    {
      n: 9, topic: 1, speaker: "Kṛṣṇa",
      dev: "जन्म कर्म च मे दिव्यमेवं यो वेत्ति तत्त्वतः ।\nत्यक्त्वा देहं पुनर्जन्म नैति मामेति सोऽर्जुन ॥",
      iast: "janma karma ca me divyamevaṁ yo vetti tattvataḥ\ntyaktvā dehaṁ punarjanma naiti māmeti so'rjuna",
      tr: "He who knows thus my divine birth and action in true light, having abandoned the body, is not born again; he comes to Me, O Arjuna.",
      gist: "Birth and death are happening all day, between one experience and the next — not only at the ends of a life.",
      points: [
        { k: "concept", t: "[[hl]]The Self is like electricity in a heater or a cooler. Electricity has neither heat nor cold, yet it is the primeval cause of heat in the one and cold in the other.[[/hl]] The inactive is the primeval cause of all action." },
        { k: "concept", t: "A wider reading of birth and death: [[hl]]moving from one experience to another in pursuit of desire, a person is dead at the first experience and born at the second. His entire life is a continuous chain of births and deaths of multifold experiences.[[/hl]] The physical version repeats when the body becomes inadequate for fulfilling desires." },
        { k: "concept", t: "[[hl]]The Self is {{sk}}paripūrṇa{{/sk}} — whole, perfect, absolute, infinite.[[/hl]] Not realising it you feel a void, and the thought currents running outward to fill it are desires. [[hl]]The wise person, recognising the play of the Self and actions, entertains no desires, finds no further use for his body, and merges with his supreme Being.[[/hl]]" }
      ],
      terms: ["divya", "paripūrṇa", "tattvataḥ"],
      refs: [],
      tags: ["Self / Ātman", "Reincarnation", "Desire", "Actionlessness"]
    },
    {
      n: 10, topic: 1, speaker: "Kṛṣṇa",
      dev: "वीतरागभयक्रोधा मन्मया मामुपाश्रिताः ।\nबहवो ज्ञानतपसा पूता मद्भावमागताः ॥",
      iast: "vītarāgabhayakrodhā manmayā māmupāśritāḥ\nbahavo jñānatapasā pūtā madbhāvamāgatāḥ",
      tr: "Freed from desire, fear and anger, absorbed in Me, taking refuge in Me, purified by the fire of knowledge, many have attained my Being.",
      gist: "The brilliance was never added. It was only ever covered.",
      points: [
        { k: "concept", t: "[[hl]]Desires are the impurities covering the divine Self.[[/hl]] They go through two modifications: {{sk}}fear{{/sk}} arises with the *fulfilment* of a desire — the fear of losing what you have gained; {{sk}}anger{{/sk}} arises with its *obstruction*, directed at whatever obstructs." },
        { k: "concept", t: "The method: [[hl]]keep the Self as your supreme goal; the mind must surrender to that goal and take refuge in it; the intellect must direct all activity towards achieving it.[[/hl]] Every perception and action, every emotion and thought, absorbed in the Self." },
        { k: "concept", t: "[[hl]]Spiritual practice is a full-time awareness of the Truth, not a part-time pastime.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the two brass pots",
          t: "Consider two brass pots of the same quality. One is bright and brilliant, the other dull and black — [[hl]]oxidation on the surface has gathered dirt which covers the brilliance[[/hl]]. Treat it with polish and wipe it clean and it regains its brilliance. [[hl]]The brilliance was inherent in the pot; it did not come from outside. You merely removed the dirt.[[/hl]]\n\n[[hl]]The difference between the best of saints and the worst of sinners is the difference between the bright and the dull brass pot.[[/hl]] One need only remove the dirt of desires. [[hl]]Man minus desires equals God. God plus desires equals man.[[/hl]]"
        }
      ],
      terms: ["vītarāga", "bhaya", "krodha", "jñānatapas"],
      refs: [],
      tags: ["Desire", "Fear", "Anger", "Sādhanā", "Realisation"]
    },

    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "ये यथा मां प्रपद्यन्ते तांस्तथैव भजाम्यहम् ।\nमम वर्त्मानुवर्तन्ते मनुष्याः पार्थ सर्वशः ॥",
      iast: "ye yathā māṁ prapadyante tāṁstathaiva bhajāmyaham\nmama vartmānuvartante manuṣyāḥ pārtha sarvaśaḥ",
      tr: "Howsoever men approach Me, even so do I satisfy them; men tread My path in all ways, O Pārtha.",
      gist: "The Self supports the saint and the criminal equally. All paths are the path of the Self.",
      points: [
        { k: "concept", t: "[[hl]]The Self is the primeval source of actions, be they good, bad or neutral. It does not distinguish between them; it supports all activity.[[/hl]] Without the Self no action can take place." },
        { k: "concept", t: "[[hl]]A sage meditating in a Himalayan cave uses the Self to realise the Self. A criminal uses the Self to perpetrate heinous crimes.[[/hl]] People make use of it however they choose, regardless of the merit of the action — hence 'all tread My path'." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — petrol and the car",
          t: "[[hl]]Petrol is the source of movement in all cars but it has no say in the mode of usage. It gives equal support to good driving and bad.[[/hl]]\n\nSimilarly [[hl]]God does not interfere with your choice of action — your mind and intellect decide the path, and God remains ever neutral.[[/hl]] Not understanding this, people praise God for putting them on the right track and blame Him when things go wrong."
        }
      ],
      terms: ["prapadyante", "vartman"],
      refs: ["Gītā 2.19"],
      tags: ["Self / Ātman", "Actionlessness", "Free will"]
    },
    {
      n: 12, topic: 2, speaker: "Kṛṣṇa",
      dev: "काङ्क्षन्तः कर्मणां सिद्धिं यजन्त इह देवताः ।\nक्षिप्रं हि मानुषे लोके सिद्धिर्भवति कर्मजा ॥",
      iast: "kāṅkṣantaḥ karmaṇāṁ siddhiṁ yajanta iha devatāḥ\nkṣipraṁ hi mānuṣe loke siddhirbhavati karmajā",
      tr: "They who long for success in action here sacrifice to the gods, for quickly indeed success is born of action in the human world.",
      gist: "Worldly success comes quickly. That is the verse's quiet comparison — and its warning.",
      points: [
        { k: "concept", t: "[[hl]]'Gods' ({{sk}}devatāḥ{{/sk}}) here refers to material goals.[[/hl]] The sages divinised practically everything in the material world precisely because people's attention runs outward — so that [[hl]]the mind is reminded of the Supreme even while engaged with the desired object[[/hl]]. Wealth personified as Lakṣmī means the man chasing wealth remembers her in every transaction." },
        { k: "concept", t: "Note the word {{sk}}yajante{{/sk}}, 'sacrifice'. [[hl]]To gain success in any field you must sacrifice personal and selfish interests for the goal in mind[[/hl]] — long hours, sometimes overlooking personal comfort. The same applies to a professional, an artist, anyone." },
        { k: "concept", t: "The comparison the verse implies: [[hl]]terrestrial pursuits meet with success easily. Success follows concerted effort quickly[[/hl]] — which is exactly why the spiritual goal, which does not, is so widely abandoned." }
      ],
      terms: ["devatā", "siddhi", "yajña", "lakṣmī"],
      refs: ["Gītā 3.11"],
      tags: ["Yajña", "Worship", "Work & vocation"]
    },
    {
      n: 13, topic: 2, speaker: "Kṛṣṇa",
      dev: "चातुर्वर्ण्यं मया सृष्टं गुणकर्मविभागशः ।\nतस्य कर्तारमपि मां विद्ध्यकर्तारमव्ययम् ॥",
      iast: "cāturvarṇyaṁ mayā sṛṣṭaṁ guṇakarmavibhāgaśaḥ\ntasya kartāramapi māṁ viddhyakartāramavyayam",
      tr: "The four-fold caste was created by Me according to the differentiation of guṇa (quality) and action; though I am its author, know Me to be the non-doer and immutable.",
      gist: "The caste system as originally designed — by temperament, never by birthright.",
      points: [
        { k: "concept", t: "[[hl]]The Self is like an electric current which enables many different appliances to function but itself does nothing. It is a non-doer.[[/hl]] And the current effects many changes — solid to liquid, liquid to gas — yet remains itself changeless. Immutable." },
        { k: "concept", t: "The design: [[hl]]the sages systematised the classification and followed it with an intelligent allocation of work — a division of labour depending on each individual's mental temperament.[[/hl]] The {{sk}}brāhmaṇa{{/sk}} taught and advised because it suited his temperament; the {{sk}}kṣatriya{{/sk}}, prone to leadership and weapons, protected and fought; the {{sk}}vaiśya{{/sk}} practised trade; the {{sk}}śūdra{{/sk}}, lacking a particular skill, performed manual work." },
        { k: "concept", t: "[[hl]]No law prohibited anyone from taking up work he liked. Based on temperament, not birthright, there was no rigidity in the division.[[/hl]] Such systems exist naturally all over the world, though not always prescribed and practised as here." }
      ],
      terms: ["varṇa", "guṇa", "akartā", "avyaya", "brāhmaṇa", "kṣatriya", "vaiśya", "śūdra"],
      refs: ["Gītā 1.41"],
      tags: ["Caste & guṇa", "Three guṇas", "Actionlessness", "Work & vocation"]
    },
    {
      n: 14, topic: 2, speaker: "Kṛṣṇa",
      dev: "न मां कर्माणि लिम्पन्ति न मे कर्मफले स्पृहा ।\nइति मां योऽभिजानाति कर्मभिर्न स बध्यते ॥",
      iast: "na māṁ karmāṇi limpanti na me karmaphale spṛhā\niti māṁ yo'bhijānāti karmabhirna sa badhyate",
      tr: "Actions do not taint Me nor have I a desire for the fruit of action; he who knows Me thus is not bound by actions.",
      gist: "Understand the Self's relation to action and you become a witness of your own life.",
      points: [
        { k: "concept", t: "[[hl]]The Self is the source of all actions but does not wish to acquire or enjoy their fruits, and actions generated from it do not taint it. It is immaculate.[[/hl]]" },
        { k: "concept", t: "[[hl]]He who identifies with the Self and understands its role in action gains objectivity. He becomes an observer, a witness, a {{sk}}sākṣī{{/sk}} of his own life's activities.[[/hl]] Desires do not drive him; actions do not bind him." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the actor on stage",
          t: "[[hl]]An actor knows the difference between his true identity and the role he has to play. His actions on stage in no way affect his true personality.[[/hl]] He has no interest in those actions or their fruits, and remains disinterested, disconnected and detached from the stage.\n\nSo with one who identifies with his real Self. [[hl]]His identification totally liberates him: nothing in the world influences, affects or binds him.[[/hl]]"
        }
      ],
      terms: ["sākṣī", "spṛhā", "karmaphala"],
      refs: ["Gītā 2.71"],
      tags: ["Witness", "Actionlessness", "Detachment", "Self / Ātman"]
    },
    {
      n: 15, topic: 2, speaker: "Kṛṣṇa",
      dev: "एवं ज्ञात्वा कृतं कर्म पूर्वैरपि मुमुक्षुभिः ।\nकुरु कर्मैव तस्मात्त्वं पूर्वैः पूर्वतरं कृतम् ॥",
      iast: "evaṁ jñātvā kṛtaṁ karma pūrvairapi mumukṣubhiḥ\nkuru karmaiva tasmāttvaṁ pūrvaiḥ pūrvataraṁ kṛtam",
      tr: "Having known thus, action was performed even by the ancient seekers of liberation; therefore you also perform action as the ancients did in olden times.",
      gist: "Reason first, then feeling — Kṛṣṇa uses both again, exactly as in Chapter 3.",
      points: [
        { k: "idea", t: "Earlier verses appealed to Arjuna's reason. [[hl]]Here Kṛṣṇa appeals to his feelings and his respect for tradition by invoking the wise men of the past[[/hl]] — the same two-part method used in Chapter 3." },
        { k: "concept", t: "The instruction that follows from the knowledge: [[hl]]you are supreme, immaculate, with nothing to acquire or enjoy in this world. With that clearly instilled, act without any involvement in the world — like an actor with a role to play.[[/hl]] Take up your role and detachedly perform your obligatory duty as best you can." }
      ],
      terms: ["mumukṣu", "tasmāt"],
      refs: ["Gītā 3.20"],
      tags: ["Teacher–student", "Karma yoga", "Detachment"]
    },
    {
      n: 16, topic: 2, speaker: "Kṛṣṇa",
      dev: "किं कर्म किमकर्मेति कवयोऽप्यत्र मोहिताः ।\nतत्ते कर्म प्रवक्ष्यामि यज्ज्ञात्वा मोक्ष्यसेऽशुभात् ॥",
      iast: "kiṁ karma kimakarmeti kavayo'pyatra mohitāḥ\ntatte karma pravakṣyāmi yajjñātvā mokṣyase'śubhāt",
      tr: "Even the wise are deluded here as to what is action and what is inaction; therefore, I shall teach you action, knowing which you will be liberated from evil.",
      gist: "An admission that this is genuinely difficult — even the wise get it wrong.",
      points: [
        { k: "concept", t: "[[hl]]Even {{sk}}kavayaḥ{{/sk}}, the wise, are confused about what constitutes action and inaction.[[/hl]] The confusion is the one exposed at 3.4: taking 'actionlessness' to mean physical abstinence rather than the exhaustion of vāsanās." },
        { k: "note", t: "'Liberated from evil' — {{sk}}aśubha{{/sk}} again means the vāsanās, as at 2.51." }
      ],
      terms: ["karma", "akarma", "aśubha", "kavi"],
      refs: ["Gītā 3.4", "Gītā 2.51"],
      tags: ["Action", "Vāsanā", "Knowledge & wisdom"]
    },
    {
      n: 17, topic: 2, speaker: "Kṛṣṇa",
      dev: "कर्मणो ह्यपि बोद्धव्यं बोद्धव्यं च विकर्मणः ।\nअकर्मणश्च बोद्धव्यं गहना कर्मणो गतिः ॥",
      iast: "karmaṇo hyapi boddhavyaṁ boddhavyaṁ ca vikarmaṇaḥ\nakarmaṇaśca boddhavyaṁ gahanā karmaṇo gatiḥ",
      tr: "Verily action should be known and forbidden action also should be known and inaction should be known; the nature of action is impenetrable.",
      gist: "Three things to be known, and an honest warning that the subject is impenetrable.",
      points: [
        { k: "concept", t: "Three categories are named: [[hl]]{{sk}}karma{{/sk}} right action, {{sk}}vikarma{{/sk}} forbidden or wrong action, and {{sk}}akarma{{/sk}} inaction[[/hl]] — and all three must be understood, since none of them is what it appears." },
        { k: "concept", t: "[[hl]]{{sk}}Gahanā{{/sk}} 'impenetrable' — the nature of action is deep and hard to fathom.[[/hl]] The difficulty is that the outward form of an act tells you nothing: the motive determines whether it is karma or vikarma, and vāsanās determine whether stillness is really akarma." }
      ],
      terms: ["karma", "vikarma", "akarma", "gahana"],
      refs: ["Gītā 2.4"],
      tags: ["Action", "Motive & action", "Discrimination"]
    },
    {
      n: 18, topic: 2, speaker: "Kṛṣṇa",
      dev: "कर्मण्यकर्म यः पश्येदकर्मणि च कर्म यः ।\nस बुद्धिमान्मनुष्येषु स युक्तः कृत्स्नकर्मकृत् ॥",
      iast: "karmaṇyakarma yaḥ paśyedakarmaṇi ca karma yaḥ\nsa buddhimānmanuṣyeṣu sa yuktaḥ kṛtsnakarmakṛt",
      tr: "He who sees inaction in action and action in inaction, is wise among men, he is a yogi, a doer of all actions.",
      gist: "The famous paradox — and it resolves into the Self's relation to the equipments.",
      points: [
        { k: "concept", t: "[[hl]]Inaction in action:[[/hl]] all activity is performed by the guṇas of prakṛti while the Self, the source that enables it, never acts. [[hl]]The wise man sees the Self's total inactivity in the midst of the greatest activity.[[/hl]]" },
        { k: "concept", t: "[[hl]]Action in inaction:[[/hl]] the one who has physically withdrawn while vāsanās churn within is not inactive at all — the mind is fully engaged. [[hl]]What looks like stillness is action.[[/hl]] This is the hypocrite of 3.6." },
        { k: "note", t: "{{sk}}Kṛtsnakarmakṛt{{/sk}} 'doer of all actions' — the point is not that he abstains, but that he can accomplish everything without being bound by any of it." }
      ],
      terms: ["akarma", "buddhimān", "yukta", "kṛtsnakarmakṛt"],
      refs: ["Gītā 3.6", "Gītā 3.27"],
      tags: ["Actionlessness", "Witness", "Action", "Paradox"]
    },

    {
      n: 19, topic: 3, speaker: "Kṛṣṇa",
      dev: "यस्य सर्वे समारम्भाः कामसङ्कल्पवर्जिताः ।\nज्ञानाग्निदग्धकर्माणं तमाहुः पण्डितं बुधाः ॥",
      iast: "yasya sarve samārambhāḥ kāmasaṅkalpavarjitāḥ\njñānāgnidagdhakarmāṇaṁ tamāhuḥ paṇḍitaṁ budhāḥ",
      tr: "He whose undertakings are free from desire and expectation, whose actions are burnt by the fire of knowledge, him the wise call a sage.",
      gist: "Knowledge is a fire, and what it burns is the binding residue of action.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Jñānāgni{{/sk}}, the fire of knowledge, burns action — meaning it destroys the vāsanā-residue that action would otherwise deposit.[[/hl]] The action still happens; what is burnt away is its capacity to bind." },
        { k: "concept", t: "Two things are named as absent: [[hl]]{{sk}}kāma{{/sk}} desire and {{sk}}saṅkalpa{{/sk}} expectation[[/hl]] — the craving that starts an action, and the anticipation that hangs on its result." }
      ],
      terms: ["jñānāgni", "kāma", "saṅkalpa", "paṇḍita"],
      refs: [],
      tags: ["Knowledge & wisdom", "Vāsanā", "Detachment from fruit"]
    },
    {
      n: 20, topic: 3, speaker: "Kṛṣṇa",
      dev: "त्यक्त्वा कर्मफलासङ्गं नित्यतृप्तो निराश्रयः ।\nकर्मण्यभिप्रवृत्तोऽपि नैव किञ्चित्करोति सः ॥",
      iast: "tyaktvā karmaphalāsaṅgaṁ nityatṛpto nirāśrayaḥ\nkarmaṇyabhipravṛtto'pi naiva kiñcitkaroti saḥ",
      tr: "Having renounced attachment to fruit of action, ever content, depending on nothing, he does not do anything though he is engaged in action.",
      gist: "Ever content and depending on nothing — because the Self needs nothing added to it.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Nityatṛpta{{/sk}} 'ever content' and {{sk}}nirāśraya{{/sk}} 'depending on nothing' follow necessarily from realisation[[/hl]] — the Self is {{sk}}paripūrṇa{{/sk}}, whole, so there is nothing the world can add." },
        { k: "concept", t: "[[hl]]'He does not do anything though he is engaged in action' is the practical form of 4.18.[[/hl]] The activity is unaffected; the doership is gone." }
      ],
      terms: ["nityatṛpta", "nirāśraya", "karmaphalāsaṅga"],
      refs: ["Gītā 4.18"],
      tags: ["Detachment from fruit", "Actionlessness", "Realisation"]
    },
    {
      n: 21, topic: 3, speaker: "Kṛṣṇa",
      dev: "निराशीर्यतचित्तात्मा त्यक्तसर्वपरिग्रहः ।\nशारीरं केवलं कर्म कुर्वन्नाप्नोति किल्बिषम् ॥",
      iast: "nirāśīryatacittātmā tyaktasarvaparigrahaḥ\nśārīraṁ kevalaṁ karma kurvannāpnoti kilbiṣam",
      tr: "Hoping for naught, with mind and body controlled, having relinquished all possessions, doing mere bodily action, he incurs no sin.",
      gist: "'Mere bodily action' — the body acts, and nothing within is engaged by it.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Śārīraṁ kevalaṁ karma{{/sk}} 'mere bodily action' means the action stops at the body — it does not proceed to engage the mind in craving or the intellect in claiming.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Kilbiṣa{{/sk}} sin is again the agitation an action leaves behind[[/hl]], as defined at 3.36. Nothing is left behind here, so nothing is incurred." }
      ],
      terms: ["nirāśī", "parigraha", "kilbiṣa"],
      refs: ["Gītā 3.36"],
      tags: ["Sin", "Detachment", "Renunciation"]
    },
    {
      n: 22, topic: 3, speaker: "Kṛṣṇa",
      dev: "यदृच्छालाभसन्तुष्टो द्वन्द्वातीतो विमत्सरः ।\nसमः सिद्धावसिद्धौ च कृत्वापि न निबध्यते ॥",
      iast: "yadṛcchālābhasantuṣṭo dvandvātīto vimatsaraḥ\nsamaḥ siddhāvasiddhau ca kṛtvāpi na nibadhyate",
      tr: "Content with whatever is got unsought, rising above the pairs of opposites, free from envy, equanimous in success and failure, though acting he is not bound.",
      gist: "Four marks, and the fourth — evenness in success and failure — is the definition of yoga from 2.48.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yadṛcchālābha{{/sk}} 'whatever is got unsought'[[/hl]] — the same word used at 2.32 for the battle that comes unsought. Contentment with what arrives, rather than with what was pursued." },
        { k: "concept", t: "[[hl]]{{sk}}Dvandvātīta{{/sk}} risen above the pairs of opposites[[/hl]] — the {{sk}}titikṣā{{/sk}} of 2.14 now settled as a permanent condition rather than a practice." },
        { k: "concept", t: "[[hl]]{{sk}}Vimatsara{{/sk}} free from envy[[/hl]] — envy is impossible where there is nothing to gain, since it depends entirely on comparison." }
      ],
      terms: ["yadṛcchālābha", "dvandvātīta", "vimatsara", "samatva"],
      refs: ["Gītā 2.48", "Gītā 2.14", "Gītā 2.32"],
      tags: ["Equanimity", "Pairs of opposites", "Detachment"]
    },
    {
      n: 23, topic: 3, speaker: "Kṛṣṇa",
      dev: "गतसङ्गस्य मुक्तस्य ज्ञानावस्थितचेतसः ।\nयज्ञायाचरतः कर्म समग्रं प्रविलीयते ॥",
      iast: "gatasaṅgasya muktasya jñānāvasthitacetasaḥ\nyajñāyācarataḥ karma samagraṁ pravilīyate",
      tr: "One who is devoid of attachment, liberated, with mind established in knowledge, acting for yajña (sacrifice), his whole action is dissolved.",
      gist: "Not that his action is good — that it dissolves entirely, leaving no residue at all.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Pravilīyate{{/sk}} 'is dissolved' — the action leaves no trace whatever.[[/hl]] Ordinary action deposits vāsanās; action performed for yajña by one established in knowledge deposits nothing." },
        { k: "concept", t: "Three conditions are stacked: [[hl]]detachment, liberation, and a mind established in knowledge — and only then 'acting for yajña'[[/hl]]. The spirit of sacrifice alone is not enough without the knowledge behind it." }
      ],
      terms: ["gatasaṅga", "mukta", "yajña", "pravilīyate"],
      refs: ["Gītā 3.9"],
      tags: ["Yajña", "Vāsanā", "Liberation"]
    },
    {
      n: 24, topic: 3, speaker: "Kṛṣṇa",
      dev: "ब्रह्मार्पणं ब्रह्म हविर्ब्रह्माग्नौ ब्रह्मणा हुतम् ।\nब्रह्मैव तेन गन्तव्यं ब्रह्मकर्मसमाधिना ॥",
      iast: "brahmārpaṇaṁ brahma havirbrahmāgnau brahmaṇā hutam\nbrahmaiva tena gantavyaṁ brahmakarmasamādhinā",
      tr: "The act of offering is Brahman, the oblation is Brahman, offered by Brahman in the fire of Brahman, by seeing Brahman in action, Brahman verily shall be reached by him.",
      gist: "Every element of the ritual — and therefore of every action — is Brahman. Chanted before meals, for exactly that reason.",
      points: [
        { k: "concept", t: "[[hl]]The offering, the oblation, the fire, the offerer — every aspect of the ritual indicates Brahman and Brahman alone.[[/hl]] And the ritual represents all human activity: beings are Brahman, their activities are Brahman, their goals are Brahman." },
        { k: "concept", t: "[[hl]]The whole world is a superimposition upon Brahman; the substratum of the world is nothing but the all-pervading Brahman.[[/hl]]" },
        { k: "note", t: "[[hl]]This verse is chanted as a prayer before meals[[/hl]] — so that one does not forget the presence of Brahman while enjoying the senses, and remembers while eating that food exists to enable one to reach the ultimate goal." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the dream as projection",
          t: "[[hl]]The entire dream world is a projection of the waker's mind.[[/hl]] One ray of the waker's mind becomes the dreamer, another becomes the sun in the dream, another the moon, the stars, the flora and the fauna. [[hl]]There is nothing in the dream which is not the waker's mind.[[/hl]]\n\nSimilarly this whole world is a superimposition upon Brahman."
        },
        {
          k: "concept", label: "On worship",
          t: "[[hl]]Worship or prayer must be constant. It is not a part-time occupation of an idle mind. It is the concentrated awareness of a dynamic mind upon Reality[[/hl]] — maintained all through the day, all through the year, all through your life, until Self-realisation."
        }
      ],
      terms: ["brahmārpaṇa", "havis", "brahmāgni", "samādhi", "adhyāsa"],
      refs: [],
      tags: ["Brahman", "Yajña", "Substratum", "Worship"]
    },

    {
      n: 25, topic: 4, speaker: "Kṛṣṇa",
      dev: "दैवमेवापरे यज्ञं योगिनः पर्युपासते ।\nब्रह्माग्नावपरे यज्ञं यज्ञेनैवोपजुह्वति ॥",
      iast: "daivamevāpare yajñaṁ yoginaḥ paryupāsate\nbrahmāgnāvapare yajñaṁ yajñenaivopajuhvati",
      tr: "Some yogīs perform sacrifice to gods; others perform sacrifice by offering sacrifice itself in the fire of Brahman.",
      gist: "Yajñas 1 and 2 — sacrifice towards a limited ideal, and sacrifice towards the absolute.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yajña{{/sk}} denotes the conversion of any activity into worship — each activity becoming an oblation into the fire of Brahman.[[/hl]] The twelve that follow encapsulate the entire cycle: perception by the senses, reaction in mind and intellect, response through the organs of action." },
        { k: "concept", t: "[[hl]]Yajña 1 — the limited ideal.[[/hl]] {{sk}}Devas{{/sk}} stands for the variety of goals people seek: Lakṣmī for wealth, Sarasvatī for knowledge." },
        { k: "concept", t: "[[hl]]Yajña 2 — the absolute ideal.[[/hl]] Others direct their effort to Brahman itself, the merging of the individual with the infinite." },
        { k: "concept", t: "Why 'offering sacrifice itself': [[hl]]creation emerged along with yajña (3.10), so if creation is to fold back into Brahman, yajña will be the last thing to dissolve. When yajña itself is given up, creation can no longer be sustained[[/hl]] — and that dissolution is the unfoldment of Brahman." },
        { k: "note", t: "Selfish, self-centred activity without an inspired ideal conflicts with the principle of service and sacrifice — [[hl]]and such egocentric activity does not even bring success in your endeavours[[/hl]]." }
      ],
      terms: ["yajña", "deva", "brahmāgni", "lakṣmī", "sarasvatī"],
      refs: ["Gītā 3.10"],
      tags: ["Twelve yajñas", "Yajña", "Ideal", "Brahman"]
    },
    {
      n: 26, topic: 4, speaker: "Kṛṣṇa",
      dev: "श्रोत्रादीनीन्द्रियाण्यन्ये संयमाग्निषु जुह्वति ।\nशब्दादीन्विषयानन्य इन्द्रियाग्निषु जुह्वति ॥",
      iast: "śrotrādīnīndriyāṇyanye saṁyamāgniṣu juhvati\nśabdādīnviṣayānanya indriyāgniṣu juhvati",
      tr: "Others offer hearing and other senses as sacrifice into the fires of restraint; others offer sound and other sense objects as sacrifice in the fires of the senses.",
      gist: "Yajñas 3 and 4 — perception itself, and self-restraint. Both are worship if you know how to see them.",
      points: [
        { k: "concept", t: "[[hl]]Every yajña has two constituents: the {{sk}}āhutiḥ{{/sk}} offering, and the flame kindled by it.[[/hl]] In the ritual, ghee is offered and the flames shoot up — the devotee propitiates the fire god and is blessed in return." },
        { k: "concept", t: "[[hl]]Yajña 3 — the yajña of perception.[[/hl]] The stimuli entering the sense organs are the offering; the resulting perceptions are the flames kindled. Sound for the ears, colour and form for the eyes, smell for the nose, taste for the tongue, touch for the skin. [[hl]]Consumed in the body, they register as perception — so every sense perception can be converted into a worship.[[/hl]]" },
        { k: "concept", t: "[[hl]]Yajña 4 — the yajña of self-restraint.[[/hl]] Here the perceptions themselves are the offering and self-restraint is the flame. [[hl]]After a perception ends the mind tends to linger, reliving the experience through memory — and that is what creates desire and destroys self-restraint.[[/hl]] If the mind does not linger, no further desire is created. [[hl]]Perception must end with perception.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the śrutiḥ in Indian classical music",
          t: "A common objection: how can you remember the supreme Reality at all times and still function effectively? How can you focus attention on two points at once?\n\n[[hl]]A classical musician keeps one aspect of his concentration pegged to a fixed continuous note, the {{sk}}śrutiḥ{{/sk}}, in the background, never losing awareness of that base — and on that base sings a variety of compositions. In fact he cannot sing without it.[[/hl]]\n\n[[hl]]Similarly you can peg one aspect of your concentration on the Self while engaging in a variety of activities.[[/hl]] At first you will slip in and out of the awareness; with regular practice you maintain both. [[hl]]That constancy of thought alone can take you to realisation — and the Gītā has ingeniously grafted the procedure into every possible activity of life.[[/hl]]"
        }
      ],
      terms: ["āhutiḥ", "saṁyama", "indriya", "viṣaya", "śrutiḥ"],
      refs: [],
      tags: ["Twelve yajñas", "Sense control", "Worship", "Constant awareness"]
    },
    {
      n: 27, topic: 4, speaker: "Kṛṣṇa",
      dev: "सर्वाणीन्द्रियकर्माणि प्राणकर्माणि चापरे ।\nआत्मसंयमयोगाग्नौ जुह्वति ज्ञानदीपिते ॥",
      iast: "sarvāṇīndriyakarmāṇi prāṇakarmāṇi cāpare\nātmasaṁyamayogāgnau juhvati jñānadīpite",
      tr: "Others sacrifice all the functions of the senses and the functions of the vital-airs into the fire of yoga of self-control, kindled by wisdom.",
      gist: "Yajña 5 — and a point of grammar carries the meaning: 'fire' is singular here, plural in the last verse.",
      points: [
        { k: "concept", t: "[[hl]]Yajña 5 — the yoga of self-control.[[/hl]] The offering is the functions of the organs of perception and action; [[hl]]when these functions die away, Self-realisation is kindled.[[/hl]] Self-control here means the mind's withdrawal from worldly function while directing it to union with the Self." },
        { k: "concept", t: "[[hl]]Verse 26 used the plural {{sk}}agniṣu{{/sk}}; this verse uses the singular {{sk}}agnau{{/sk}}.[[/hl]] The self-restraints of the previous verse are five, corresponding to the five senses. [[hl]]The yoga of self-control is one, because the mind directs itself away from all worldly action to the single supreme Self.[[/hl]]" },
        { k: "concept", t: "[[hl]]'Kindled by wisdom' — the yoga of self-control arises out of wisdom, not out of force.[[/hl]] As you grow wiser with knowledge of the Self you become united with it, and you have risen above involvement in the functions of the organs." }
      ],
      terms: ["ātmasaṁyama", "prāṇa", "jñānadīpita", "agni"],
      refs: ["Gītā 4.26"],
      tags: ["Twelve yajñas", "Self-control", "Meditation", "Knowledge & wisdom"]
    },
    {
      n: 28, topic: 4, speaker: "Kṛṣṇa",
      dev: "द्रव्ययज्ञास्तपोयज्ञा योगयज्ञास्तथापरे ।\nस्वाध्यायज्ञानयज्ञाश्च यतयः संशितव्रताः ॥",
      iast: "dravyayajñāstapoyajñā yogayajñāstathāpare\nsvādhyāyajñānayajñāśca yatayaḥ saṁśitavratāḥ",
      tr: "Yet others again offer wealth as sacrifice, austerity as sacrifice, yoga as sacrifice and ascetics of rigid vows offer study and wisdom as sacrifice.",
      gist: "Yajñas 6–9 — four kinds of giving, arranged from gross to subtle.",
      points: [
        { k: "concept", t: "Verses 26 and 27 covered the receipt of stimuli and the reaction within. [[hl]]This verse moves to the third component — response back into the world — and presents four yajñas graduating from gross to subtle.[[/hl]]" },
        { k: "concept", t: "[[hl]]Yajña 6 — {{sk}}Dravya yajña{{/sk}}, sacrifice of wealth.[[/hl]] {{sk}}Dravya{{/sk}} literally means grains; in ancient India possession of grain meant wealth. When you give, your wealth decreases and the receiver's increases: [[hl]]your wealth is the offering, his wealth the fire kindled.[[/hl]]" },
        { k: "concept", t: "[[hl]]Yajña 7 — {{sk}}Tapo yajña{{/sk}}, sacrifice of austerity.[[/hl]] Sacrifice of the body itself. [[hl]]Parting with physical needs and comforts is greater than parting with material wealth[[/hl]] — dravya yajña merely parts with objects, tapo yajña involves physical exertion and service." },
        { k: "concept", t: "[[hl]]Yajña 8 — {{sk}}Yoga yajña{{/sk}}, sacrifice of the subtle body.[[/hl]] Emotional and intellectual service rendered to promote another's spiritual development — [[hl]]far greater than material or physical service[[/hl]]." },
        { k: "concept", t: "[[hl]]Yajña 9 — {{sk}}Svādhyāya jñāna yajña{{/sk}}, sacrifice of Self-knowledge.[[/hl]] The offering is ignorance in the form of vāsanās; the fire kindled is wisdom. Achieved through asceticism and rigid vows directed to study, contemplation and meditation. [[hl]]A realised soul turns into a fountain of wisdom and bliss; he gives, as it were, the 'Self' to others — a gift far greater than any other conceivable.[[/hl]]" }
      ],
      terms: ["dravya yajña", "tapo yajña", "yoga yajña", "svādhyāya", "jñāna yajña"],
      refs: [],
      tags: ["Twelve yajñas", "Service", "Yajña", "Knowledge & wisdom"]
    },
    {
      n: 29, topic: 4, speaker: "Kṛṣṇa",
      dev: "अपाने जुह्वति प्राणं प्राणेऽपानं तथापरे ।\nप्राणापानगती रुद्ध्वा प्राणायामपरायणाः ॥",
      iast: "apāne juhvati prāṇaṁ prāṇe'pānaṁ tathāpare\nprāṇāpānagatī ruddhvā prāṇāyāmaparāyaṇāḥ",
      tr: "Yet others offer as sacrifice prāṇa (outgoing breath) into apāna (incoming breath) and apāna into prāṇa, restraining the courses of prāṇa and apāna, some are absorbed in prāṇāyāma (breath control).",
      gist: "Yajñas 10 and 11 — breathing itself, and the inner strength that regulation produces.",
      points: [
        { k: "concept", t: "[[hl]]Yajña 10 — the yajña of breath.[[/hl]] Each breath serves as offering and the other as the fire kindled. [[hl]]When exhalation is complete, when it dies away, inhalation is automatically kindled — and inhalation cannot take place unless the air has been exhaled.[[/hl]]" },
        { k: "concept", t: "[[hl]]Yajña 11 — the yajña of inner strength.[[/hl]] Through breath-control the body absorbs vital air, which provides inner strength. [[hl]]Excessive or inadequate prāṇa or apāna will not promote it — so one offers the proper regulation of breath to kindle the fire of inner strength.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Prāṇa{{/sk}} and {{sk}}apāna{{/sk}} may be read more broadly as all intakes and outputs, not only breath[[/hl]] — one consumes food and excretes waste. Whatever the inputs and outputs, [[hl]]the mere regulation of receipt and response brings about proper absorption and generates inner strength[[/hl]]." }
      ],
      terms: ["prāṇa", "apāna", "prāṇāyāma"],
      refs: [],
      tags: ["Twelve yajñas", "Prāṇāyāma", "Regulation"]
    },
    {
      n: 30, topic: 4, speaker: "Kṛṣṇa",
      dev: "अपरे नियताहाराः प्राणान्प्राणेषु जुह्वति ।\nसर्वेऽप्येते यज्ञविदो यज्ञक्षपितकल्मषाः ॥",
      iast: "apare niyatāhārāḥ prāṇānprāṇeṣu juhvati\nsarve'pyete yajñavido yajñakṣapitakalmaṣāḥ",
      tr: "Others, with regulated food, offer prāṇas (life-breaths) into prāṇas (life-breaths). All these are knowers of sacrifice and by sacrifice have destroyed their sins.",
      gist: "Yajña 12 closes the circle — inner strength invested back into the world as activity.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Āhāraḥ{{/sk}} 'food' here means not only nutrition through the mouth but every form of intake[[/hl]] — breath through the nostrils, sight through the eyes, sound through the ears." },
        { k: "concept", t: "[[hl]]Yajña 12 — the yajña of external activity.[[/hl]] 'Prāṇas offered into prāṇas': the first prāṇa is the regulated internal activity and the energy absorbed from it; the second is the expression of that energy as external activity. [[hl]]Inner strength is the offering, outer activity the fire kindled.[[/hl]]" },
        { k: "concept", t: "[[hl]]This completes the cycle that began with the receipt of stimuli from the world and ends with response back into it.[[/hl]] Those who understand these forms of yajña can convert their entire lives' activities into worship and exhaust all their vāsanās." }
      ],
      calls: [
        {
          k: "concept", label: "The twelve yajñas in order",
          t: "[[hl]]Towards a goal:[[/hl]] 1. sacrifice to a limited ideal · 2. sacrifice to the absolute ideal.\n[[hl]]Receipt of stimuli:[[/hl]] 3. perception · 4. self-restraint.\n[[hl]]Reaction within:[[/hl]] 5. yoga of self-control.\n[[hl]]Response to the world:[[/hl]] 6. wealth ({{sk}}dravya{{/sk}}) · 7. austerity ({{sk}}tapas{{/sk}}) · 8. yoga · 9. Self-knowledge ({{sk}}svādhyāya jñāna{{/sk}}).\n[[hl]]The vital cycle:[[/hl]] 10. breath · 11. inner strength · 12. external activity.\n\nEach carries the ritual's two constituents — [[hl]]the offering and the fire it kindles[[/hl]] — and together they cover the entire range of human activity."
        }
      ],
      terms: ["āhāra", "prāṇa", "yajñavid", "kalmaṣa"],
      refs: [],
      tags: ["Twelve yajñas", "Yajña", "Worship", "Vāsanā"]
    },

    {
      n: 31, topic: 5, speaker: "Kṛṣṇa",
      dev: "यज्ञशिष्टामृतभुजो यान्ति ब्रह्म सनातनम् ।\nनायं लोकोऽस्त्ययज्ञस्य कुतोऽन्यः कुरुसत्तम ॥",
      iast: "yajñaśiṣṭāmṛtabhujo yānti brahma sanātanam\nnāyaṁ loko'styayajñasya kuto'nyaḥ kurusattama",
      tr: "Eaters of the nectar, the remnant of sacrifice, go to the eternal Brahman. This world is not for the non-sacrificer, how then the other, O Kurusattama?",
      gist: "Turn all your activity into worship and life itself becomes nectarine.",
      points: [
        { k: "concept", t: "[[hl]]The twelve yajñas are ingenious means of converting the routine activities of life into worship — and it is their constancy that generates peace and happiness within.[[/hl]] {{sk}}Kurusattama{{/sk}}, 'the best among the Kurus', is Arjuna's clan." },
        { k: "concept", t: "[[hl]]Worship must be a full-time awareness of eternal Reality. You cannot confine it to part-time rituals, as most religious practitioners do.[[/hl]] When all your activity becomes worship, life becomes nectarine — and the same sacrificial activity advances you towards realisation." },
        { k: "concept", t: "The corresponding warning: [[hl]]those who do not infuse the spirit of sacrifice into daily activity will be at a loss in the world now, and will gain nothing in the future either.[[/hl]]" }
      ],
      terms: ["yajñaśiṣṭa", "amṛta", "sanātana", "kurusattama"],
      refs: [],
      tags: ["Yajña", "Worship", "Constant awareness", "Brahman"]
    },
    {
      n: 32, topic: 5, speaker: "Kṛṣṇa",
      dev: "एवं बहुविधा यज्ञा वितता ब्रह्मणो मुखे ।\nकर्मजान्विद्धि तान्सर्वानेवं ज्ञात्वा विमोक्ष्यसे ॥",
      iast: "evaṁ bahuvidhā yajñā vitatā brahmaṇo mukhe\nkarmajānviddhi tānsarvānevaṁ jñātvā vimokṣyase",
      tr: "Thus manifold sacrifices are spread out before Brahman. Know them all to be born of action; thus knowing you shall be liberated.",
      gist: "The twelve were classifications, not a complete list. Human activity is innumerable and all of it can be converted.",
      points: [
        { k: "concept", t: "[[hl]]The twelve represent broad classifications, not an exhaustive list.[[/hl]] The entire range of activity is innumerable; all of it arises from Brahman, and every one of them can be converted into worship." },
        { k: "concept", t: "The default, without the technique: [[hl]]the body becomes involved in perceptions and actions; the mind develops attachment to objects and beings; the intellect falls under the influence of its own thoughts and ideas. One becomes bound and fettered by one's own faculties.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the actor and his many roles",
          t: "An actor plays many roles, [[hl]]but his multifold activities on stage can never bind him, because he identifies with his true personality rather than the role[[/hl]]. Yet he takes on those roles for the sake of his real personality — [[hl]]so he oblates every action to his real identity. Though on the stage, he is liberated from it.[[/hl]]\n\nSimilarly, he who functions with constant remembrance of his supreme Self, and oblates all his actions to realisation of the Self, finds liberation."
        }
      ],
      terms: ["bahuvidha", "karmaja", "vimokṣa"],
      refs: [],
      tags: ["Yajña", "Liberation", "Witness", "Worship"]
    },
    {
      n: 33, topic: 5, speaker: "Kṛṣṇa",
      dev: "श्रेयान्द्रव्यमयाद्यज्ञाज्ज्ञानयज्ञः परन्तप ।\nसर्वं कर्माखिलं पार्थ ज्ञाने परिसमाप्यते ॥",
      iast: "śreyāndravyamayādyajñājjñānayajñaḥ parantapa\nsarvaṁ karmākhilaṁ pārtha jñāne parisamāpyate",
      tr: "The sacrifice-of-wisdom is superior to the sacrifice-of-wealth O Parantapa. All actions without exception O Pārtha culminate in wisdom.",
      gist: "The four yajñas of verse 28 were arranged in ascending order — and this verse names why, and gives the chapter its title.",
      points: [
        { k: "concept", t: "[[hl]]The ladder of service, from gross to subtle:[[/hl]] {{sk}}dravya yajña{{/sk}} parts with material wealth; {{sk}}tapo yajña{{/sk}} sacrifices the physical body, including your own comfort for another's; {{sk}}yoga yajña{{/sk}} gives away pure feelings and knowledge — [[hl]]the sharing of your subtle body, which excels both[[/hl]]; and {{sk}}jñāna yajña{{/sk}} gives knowledge of the Self." },
        { k: "concept", t: "[[hl]]Knowledge of the Self is the greatest of all conceivable services, because it provides a person with infinite wisdom and the bliss of realisation.[[/hl]] And you can render it only to the extent you have personally gained it — through your own self-study, contemplation and meditation." },
        { k: "concept", t: "[[hl]]Both channels of yajña culminate in knowledge.[[/hl]] The inward channel (verses 26–27) ends in the yoga of self-control 'kindled by wisdom'. The outward channel (verse 28) ends in jñāna yajña. [[hl]]All actions, internal or external, culminate in wisdom — which is why the chapter is called 'The Yoga of Renunciation of Action in Wisdom'.[[/hl]]" }
      ],
      terms: ["jñāna yajña", "dravya yajña", "tapo yajña", "yoga yajña"],
      refs: ["Gītā 4.28", "Gītā 4.26", "Gītā 4.27"],
      tags: ["Knowledge & wisdom", "Twelve yajñas", "Service", "Yajña"]
    },
    {
      n: 34, topic: 5, speaker: "Kṛṣṇa",
      dev: "तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया ।\nउपदेक्ष्यन्ति ते ज्ञानं ज्ञानिनस्तत्त्वदर्शिनः ॥",
      iast: "tadviddhi praṇipātena paripraśnena sevayā\nupadekṣyanti te jñānaṁ jñāninastattvadarśinaḥ",
      tr: "Know that by prostration, by questioning and by service, the wise who have realised the Truth will teach you the knowledge.",
      gist: "Three qualifications in a student — and the second one is why the scriptures are written as dialogues.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Praṇipāta{{/sk}} devotion — a discipline directed to the mind.[[/hl]] The student may examine many potential gurus and take his time choosing; before selection his mind vacillates and he remains agitated. [[hl]]But after selecting one he must totally surrender — then alone will his agitations cease, his mind become calm and his intellect steady.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Paripraśna{{/sk}} questioning — surrender does not mean blind following, and this quality corrects any misconception.[[/hl]] Questioning is not challenging the teacher; it is asking him to elucidate what has not been understood. [[hl]]Without periodic questioning the student's doubts obstruct the passage of further knowledge.[[/hl]]" },
        { k: "concept", t: "[[hl]]That is why the Upaniṣads, the Bhagavad Gītā and other great spiritual texts are presented in the form of questions and answers.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Sevā{{/sk}} service — the attitude of service to the teacher creates the right frame of mind[[/hl]] in which the knowledge can be received." }
      ],
      terms: ["praṇipāta", "paripraśna", "sevā", "tattvadarśī"],
      refs: ["Upaniṣads"],
      tags: ["Teacher–student", "Guru–śiṣya paramparā", "Śraddhā", "Method of teaching"]
    },
    {
      n: 35, topic: 5, speaker: "Kṛṣṇa",
      dev: "यज्ज्ञात्वा न पुनर्मोहमेवं यास्यसि पाण्डव ।\nयेन भूतान्यशेषेण द्रक्ष्यस्यात्मन्यथो मयि ॥",
      iast: "yajjñātvā na punarmohamevaṁ yāsyasi pāṇḍava\nyena bhūtānyaśeṣeṇa drakṣyasyātmanyatho mayi",
      tr: "Knowing which you shall not again get deluded thus O Pāṇḍava, by which you will see all beings in the Self, also in Me.",
      gist: "The result of the knowledge stated twice — no further delusion, and the vision of all beings in the Self.",
      points: [
        { k: "concept", t: "[[hl]]'Not again' — the knowledge, once genuinely gained, is irreversible.[[/hl]] Information can be forgotten; wisdom, having transformed the personality, cannot." },
        { k: "concept", t: "[[hl]]Seeing all beings in the Self is the practical consequence of 4.24[[/hl]] — if the world is a superimposition on Brahman, then every being is seen in the one substratum." }
      ],
      terms: ["moha", "aśeṣa"],
      refs: ["Gītā 4.24"],
      tags: ["Knowledge & wisdom", "Oneness", "Realisation"]
    },
    {
      n: 36, topic: 5, speaker: "Kṛṣṇa",
      dev: "अपि चेदसि पापेभ्यः सर्वेभ्यः पापकृत्तमः ।\nसर्वं ज्ञानप्लवेनैव वृजिनं सन्तरिष्यसि ॥",
      iast: "api cedasi pāpebhyaḥ sarvebhyaḥ pāpakṛttamaḥ\nsarvaṁ jñānaplavenaiva vṛjinaṁ santariṣyasi",
      tr: "Even if you are the most sinful of all sinners, you shall verily cross over all sin by the raft of knowledge.",
      gist: "The raft of knowledge — and no one is excluded from boarding it.",
      points: [
        { k: "concept", t: "[[hl]]The image is a raft ({{sk}}plava{{/sk}}) and a flood of sin to be crossed.[[/hl]] Sin, as defined at 3.36, is the agitation an action rebounds into you — and knowledge is what carries you over the whole accumulation." },
        { k: "concept", t: "The reason no one is excluded returns to the brass pots of 4.10: [[hl]]the difference between the worst sinner and the greatest saint is only the thickness of the dirt. The brilliance beneath is identical.[[/hl]]" }
      ],
      terms: ["jñānaplava", "vṛjina", "pāpa"],
      refs: ["Gītā 4.10", "Gītā 3.36"],
      tags: ["Knowledge & wisdom", "Sin", "Liberation"]
    },
    {
      n: 37, topic: 5, speaker: "Kṛṣṇa",
      dev: "यथैधांसि समिद्धोऽग्निर्भस्मसात्कुरुतेऽर्जुन ।\nज्ञानाग्निः सर्वकर्माणि भस्मसात्कुरुते तथा ॥",
      iast: "yathaidhāṁsi samiddho'gnirbhasmasātkurute'rjuna\njñānāgniḥ sarvakarmāṇi bhasmasātkurute tathā",
      tr: "As blazing fire reduces fuel to ashes O Arjuna, so does the fire of knowledge reduce all actions to ashes.",
      gist: "The image completes the yajña metaphor that has run through the whole chapter.",
      points: [
        { k: "concept", t: "[[hl]]The fire that consumed the fuel in the ritual of verse 9 of Chapter 3 is now the fire of knowledge, and the fuel is the whole accumulated stock of actions.[[/hl]] What is reduced to ashes is the vāsanā-residue that would otherwise compel further birth." },
        { k: "note", t: "[[hl]]{{sk}}Samiddha{{/sk}} 'blazing' matters: a smouldering fire will not consume its fuel.[[/hl]] Partial or theoretical knowledge leaves the vāsanās intact — which is the distinction between knowledge and wisdom made at 3.33." }
      ],
      terms: ["jñānāgni", "samiddha", "bhasmasāt"],
      refs: ["Gītā 3.9", "Gītā 3.33"],
      tags: ["Knowledge & wisdom", "Vāsanā", "Yajña", "Liberation"]
    },

    {
      n: 38, topic: 6, speaker: "Kṛṣṇa",
      dev: "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते ।\nतत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति ॥",
      iast: "na hi jñānena sadṛśaṁ pavitramiha vidyate\ntatsvayaṁ yogasaṁsiddhaḥ kālenātmani vindati",
      tr: "Verily there is no purifier here like knowledge; he who is perfected in yoga finds it in the Self in time.",
      gist: "Knowledge is the purifier — and note the two conditions attached: 'in the Self' and 'in time'.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Pavitra{{/sk}} 'purifier' returns to the brass pots: knowledge removes the dirt of vāsanās, and nothing else does.[[/hl]]" },
        { k: "concept", t: "Two qualifications are attached. [[hl]]{{sk}}Ātmani{{/sk}} 'in the Self' — the knowledge is found within, not received from outside; a guru supplies knowledge, you generate wisdom.[[/hl]] And [[hl]]{{sk}}kālena{{/sk}} 'in time' — the interim period of 3.33 during which old vāsanās run their course.[[/hl]]" }
      ],
      terms: ["pavitra", "yogasaṁsiddha", "kāla"],
      refs: ["Gītā 3.33", "Gītā 4.10"],
      tags: ["Knowledge & wisdom", "Sādhanā", "Gradual growth"]
    },
    {
      n: 39, topic: 6, speaker: "Kṛṣṇa",
      dev: "श्रद्धावाँल्लभते ज्ञानं तत्परः संयतेन्द्रियः ।\nज्ञानं लब्ध्वा परां शान्तिमचिरेणाधिगच्छति ॥",
      iast: "śraddhāvāṁllabhate jñānaṁ tatparaḥ saṁyatendriyaḥ\njñānaṁ labdhvā parāṁ śāntimacireṇādhigacchati",
      tr: "He who has śraddhā (faith), who is devoted, who has subdued the senses attains knowledge, having attained knowledge he ere long gains supreme Peace.",
      gist: "Three conditions for gaining knowledge — and only then does peace follow quickly.",
      points: [
        { k: "concept", t: "The three: [[hl]]{{sk}}śraddhāvān{{/sk}} — possessing śraddhā in the full sense of 3.31, the capacity to reflect, assimilate and live a teaching; {{sk}}tatpara{{/sk}} — devoted, having that as the supreme goal; {{sk}}saṁyatendriya{{/sk}} — the senses subdued.[[/hl]]" },
        { k: "concept", t: "[[hl]]Sense control is listed as a *condition* for knowledge, not a result of it[[/hl]] — the same order as 2.61, where control of the senses precedes meditation." },
        { k: "note", t: "[[hl]]{{sk}}Acireṇa{{/sk}} 'ere long' — the peace comes quickly once the knowledge is gained. The long part is gaining it.[[/hl]]" }
      ],
      terms: ["śraddhā", "tatpara", "saṁyatendriya", "śānti"],
      refs: ["Gītā 3.31", "Gītā 2.61"],
      tags: ["Śraddhā", "Sense control", "Knowledge & wisdom", "Peace"]
    },
    {
      n: 40, topic: 6, speaker: "Kṛṣṇa",
      dev: "अज्ञश्चाश्रद्दधानश्च संशयात्मा विनश्यति ।\nनायं लोकोऽस्ति न परो न सुखं संशयात्मनः ॥",
      iast: "ajñaścāśraddadhānaśca saṁśayātmā vinaśyati\nnāyaṁ loko'sti na paro na sukhaṁ saṁśayātmanaḥ",
      tr: "The ignorant, devoid of śraddhā (faith), the doubting-self is ruined; there is neither this world, nor the other nor happiness for the doubting-self.",
      gist: "The exact inversion of the previous verse — and the doubting self loses on every count.",
      points: [
        { k: "concept", t: "Three losses are named for the {{sk}}saṁśayātmā{{/sk}}: [[hl]]not this world, not the next, and not happiness. He gains nothing anywhere.[[/hl]]" },
        { k: "concept", t: "[[hl]]The doubt meant is not the honest questioning of verse 34, which is a required quality in a student.[[/hl]] It is chronic irresolution — the many-branched intellect of 2.41 — which prevents consistency of purpose and so prevents any achievement at all." }
      ],
      terms: ["saṁśayātmā", "aśraddadhāna", "ajña"],
      refs: ["Gītā 4.34", "Gītā 2.41"],
      tags: ["Śraddhā", "Doubt", "Intellect"]
    },
    {
      n: 41, topic: 6, speaker: "Kṛṣṇa",
      dev: "योगसंन्यस्तकर्माणं ज्ञानसञ्छिन्नसंशयम् ।\nआत्मवन्तं न कर्माणि निबध्नन्ति धनञ्जय ॥",
      iast: "yogasannyastakarmāṇaṁ jñānasañchinnasaṁśayam\nātmavantaṁ na karmāṇi nibadhnanti dhanañjaya",
      tr: "He who has renounced actions by yoga, whose doubts are rent asunder by knowledge, who is poised in the Self, actions do not bind him, O Dhanañjaya.",
      gist: "The chapter's title stated as a single portrait — renunciation of action *in wisdom*.",
      points: [
        { k: "concept", t: "[[hl]]The three phrases are the chapter's title unpacked: renunciation of action by yoga, doubts severed by knowledge, poise in the Self.[[/hl]] The renunciation is not of activity but of the doership and the binding residue." },
        { k: "note", t: "[[hl]]{{sk}}Ātmavān{{/sk}} 'poised in the Self' is the same word used at 2.45[[/hl]] — establishment in the Self is what makes the freedom from acquisition and preservation possible." }
      ],
      terms: ["yogasannyasta", "saṁśaya", "ātmavān", "dhanañjaya"],
      refs: ["Gītā 2.45"],
      tags: ["Renunciation", "Knowledge & wisdom", "Liberation", "Self / Ātman"]
    },
    {
      n: 42, topic: 6, speaker: "Kṛṣṇa",
      dev: "तस्मादज्ञानसम्भूतं हृत्स्थं ज्ञानासिनात्मनः ।\nछित्त्वैनं संशयं योगमातिष्ठोत्तिष्ठ भारत ॥",
      iast: "tasmādajñānasambhūtaṁ hṛtsthaṁ jñānāsinātmanaḥ\nchittvainaṁ saṁśayaṁ yogamātiṣṭhottiṣṭha bhārata",
      tr: "Therefore cutting asunder with the sword of knowledge this ignorance-born doubt of the Self, dwelling in your heart, be established in yoga. Arise O Bhārata.",
      gist: "A sword, a target in the heart, and the command to stand up. The chapter ends as a warrior's instruction.",
      points: [
        { k: "concept", t: "[[hl]]The doubt is {{sk}}ajñānasambhūta{{/sk}} — born of ignorance — and {{sk}}hṛtstha{{/sk}} — seated in the heart.[[/hl]] It is not an intellectual problem to be argued away but something lodged within, requiring a weapon." },
        { k: "concept", t: "[[hl]]{{sk}}Jñānāsi{{/sk}}, the sword of knowledge — the third weapon-image for knowledge in this chapter[[/hl]], after the raft (v. 36) and the fire (v. 37). Each does something different: the raft carries you over, the fire consumes the fuel, the sword severs what is lodged in place." },
        { k: "note", t: "[[hl]]{{sk}}Uttiṣṭha{{/sk}} 'arise' — the same word Kṛṣṇa used at 2.3 and 2.37.[[/hl]] Four chapters on, the instruction has not changed; only the reasons behind it have accumulated." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे ज्ञानकर्मसंन्यासयोगो नाम चतुर्थोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the fourth chapter entitled 'The Yoga of Renunciation of Action in Wisdom'."
        }
      ],
      terms: ["jñānāsi", "saṁśaya", "ajñāna", "uttiṣṭha"],
      refs: ["Gītā 2.3", "Gītā 2.37", "Upaniṣads"],
      tags: ["Knowledge & wisdom", "Doubt", "Duty", "Symbolism"]
    }
  ]
};
