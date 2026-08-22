/* ============================================================
   Bhagavad Gītā — Chapter 6 : Dhyāna Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[6] = {
  n: 6,
  title: "The Yoga of Meditation",
  devTitle: "ध्यानयोगः",
  iastTitle: "Dhyānayogaḥ",
  verseCount: 47,

  intro: [
    "This is where everything since Chapter 3 has been heading. Service and sacrifice develop renunciation; renunciation makes concentration possible; [[hl]]this chapter carries the process through meditation to the merging with Brahman[[/hl]].",
    "The practical core is verses 10–18, which set out [[hl]]the environmental, physical, mental and intellectual preparations for taking the seat of meditation[[/hl]] — place, seat, posture, gaze, breath, regulation of food and sleep. Nothing is left vague. Then verses 25–32 describe what meditation reveals, closing with four verses that are the real test of unfoldment.",
    "The chapter's most human moment is verse 33. After Kṛṣṇa's masterly exposition, [[hl]]Arjuna simply says he does not believe it can be done[[/hl]] — the mind is restless, turbulent, strong and obstinate, as hard to hold as the wind. Kṛṣṇa's reply at verse 35 begins by agreeing with him completely, which is itself a lesson in how to teach."
  ],

  topics: [
    { t: "Yogī (active) rises to jñānī (enlightened)", r: "1–9" },
    { t: "External and internal disciplines for meditation", r: "10–18" },
    { t: "Controlled mind remains peaceful", r: "19–24" },
    { t: "Meditation reveals Self in one and all", r: "25–32" },
    { t: "Can a restless mind be controlled?", r: "33–39" },
    { t: "Yogī unites with Brahman", r: "40–47" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Kṛṣṇa",
      dev: "अनाश्रितः कर्मफलं कार्यं कर्म करोति यः ।\nस संन्यासी च योगी च न निरग्निर्न चाक्रियः ॥",
      iast: "anāśritaḥ karmaphalaṁ kāryaṁ karma karoti yaḥ\nsa sannyāsī ca yogī ca na niragnirna cākriyaḥ",
      tr: "He who does his bounden duty without depending on the fruit of action, he is a sannyāsī (ascetic) and a yogī; not the one without fire and not the one without action.",
      gist: "A definition that demolishes the popular image of both the yogī and the sannyāsī.",
      points: [
        { k: "concept", t: "[[hl]]Most people believe yogīs and sannyāsīs are those who don ochre robes, remain generally inactive and secluded from society, and put on unusual demonstrations in the name of religion. This verse revolutionises that misconception.[[/hl]]" },
        { k: "concept", t: "Two negations do the work. [[hl]]{{sk}}Na akriya{{/sk}} — he is not one without action. {{sk}}Na niragni{{/sk}} — not one without fire, meaning not one without an ideal, a goal, a purpose.[[/hl]]" },
        { k: "concept", t: "[[hl]]Both act on obligations, duties and responsibilities directed towards the ideal set by their intellect. They do not operate on the mere likes and dislikes of the mind.[[/hl]]" },
        { k: "concept", t: "[[hl]]The only difference between them is the ideal.[[/hl]] The yogī begins with a limited ideal dedicated to the welfare of his society; advancing, he replaces it with the absolute ideal of realising the Self, and is then a sannyāsī." }
      ],
      terms: ["sannyāsī", "yogī", "niragni", "akriya", "karmaphala"],
      refs: [],
      tags: ["Ideal", "Renunciation", "Karma yoga", "Duty"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "यं संन्यासमिति प्राहुर्योगं तं विद्धि पाण्डव ।\nन ह्यसंन्यस्तसङ्कल्पो योगी भवति कश्चन ॥",
      iast: "yaṁ sannyāsamiti prāhuryogaṁ taṁ viddhi pāṇḍava\nna hyasannyastasaṅkalpo yogī bhavati kaścana",
      tr: "O Pāṇḍava, know yoga to be that which they call as sannyāsa; none indeed becomes a yogī without renouncing saṅkalpa (thoughts).",
      gist: "Saṅkalpa is the lava of desire the mind keeps erupting with — and it must go before the journey starts.",
      points: [
        { k: "concept", t: "[[hl]]Yoga and sannyāsa are the same path, their direction diametrically opposed to the common trend of human pursuit towards materialism and sensualism.[[/hl]] Yoga is the earlier part, sannyāsa the latter." },
        { k: "concept", t: "[[hl]]{{sk}}Saṅkalpa{{/sk}} — the human mind continuously erupts with a lava of desires, constantly desiring, wishing, planning, scheming to acquire and enjoy more of the world. That desire-lava is saṅkalpa.[[/hl]] None can follow the spiritual path without giving it up." }
      ],
      terms: ["saṅkalpa", "sannyāsa", "yoga"],
      refs: [],
      tags: ["Desire", "Two paths", "Renunciation"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "आरुरुक्षोर्मुनेर्योगं कर्म कारणमुच्यते ।\nयोगारूढस्य तस्यैव शमः कारणमुच्यते ॥",
      iast: "ārurukṣormuneryogaṁ karma kāraṇamucyate\nyogārūḍhasya tasyaiva śamaḥ kāraṇamucyate",
      tr: "For a seeker who wishes to master yoga, action is said to be the means; for the one who is established in yoga, quietude is said to be the means.",
      gist: "Different means for different stages — action for the climber, quietude for the one already up.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Ārurukṣu{{/sk}} means one wishing to climb; {{sk}}yogārūḍha{{/sk}} one who has ascended.[[/hl]] The prescription changes with the stage, and applying the wrong one wastes the effort." },
        { k: "concept", t: "[[hl]]Stage one: karma yoga, action in a spirit of service and sacrifice without ego and egocentric desire.[[/hl]] Through such dedicated action the seeker becomes established." },
        { k: "concept", t: "[[hl]]Stage two: having eradicated the bulk of vāsanās he turns introvert, becomes more contemplative, less prone to action — and now needs to meditate and quieten the mind.[[/hl]] In meditation the mind chants a chosen word-symbol, kept in sharp focus; then the chant is reduced to mental whispers and allowed to die away in silence. [[hl]]In that pure silence lies the ultimate Truth.[[/hl]]" }
      ],
      terms: ["ārurukṣu", "yogārūḍha", "śama", "mantra"],
      refs: ["Gītā 2.53"],
      tags: ["Meditation", "Karma yoga", "Sādhanā", "Two paths"]
    },
    {
      n: 4, topic: 1, speaker: "Kṛṣṇa",
      dev: "यदा हि नेन्द्रियार्थेषु न कर्मस्वनुषज्जते ।\nसर्वसङ्कल्पसंन्यासी योगारूढस्तदोच्यते ॥",
      iast: "yadā hi nendriyārtheṣu na karmasvanuṣajjate\nsarvasaṅkalpasannyāsī yogārūḍhastadocyate",
      tr: "When a man is not attached either to sense objects or actions and has renounced all saṅkalpas (thoughts), then he is said to be established in yoga.",
      gist: "The first sign of spirituality is not belief — it is a change in the direction desire runs.",
      points: [
        { k: "concept", t: "The ordinary condition: [[hl]]the organs of perception perennially pursue sense objects while the organs of action engage in multifold activity — and continual, long indulgence in perception and action breeds a clinging attachment to both.[[/hl]]" },
        { k: "concept", t: "[[hl]]The first sign of spirituality appears when a person's desires change their direction from the outer world to the inner Self.[[/hl]] That marks the beginning of yoga. As he continues, worldly desires drop off and detachment from sense objects and actions follows." }
      ],
      terms: ["yogārūḍha", "saṅkalpa", "indriyārtha"],
      refs: [],
      tags: ["Desire", "Detachment", "Introversion"]
    },
    {
      n: 5, topic: 1, speaker: "Kṛṣṇa",
      dev: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥",
      iast: "uddharedātmanātmānaṁ nātmānamavasādayet\nātmaiva hyātmano bandhurātmaiva ripurātmanaḥ",
      tr: "Let man lift himself by himself, let him not lower himself; his self alone is his friend, his self alone is his enemy.",
      gist: "Spiritual evolution cannot be delegated. Nobody can do it for you.",
      points: [
        { k: "concept", t: "[[hl]]Books, teachers and gurus can give you helpful material and guidance but they cannot replace the personal effort necessary for evolution.[[/hl]] As with scholastic education or physical exercise, you cannot delegate spiritual evolution to others." },
        { k: "concept", t: "[[hl]]It does not depend on external forces or environmental conditions. It depends on your personal concerted effort — and so you yourself play the role of friend or enemy.[[/hl]]" },
        { k: "story", t: "[[hl]]A knife can be used for beneficial or destructive purposes. So can electricity, or wealth.[[/hl]] You can use your body, mind and intellect as either friend or foe — it depends entirely on how you make use of them." }
      ],
      terms: ["ātman", "bandhu", "ripu", "uddhāra"],
      refs: [],
      tags: ["Self-effort", "Sādhanā", "Body–Mind–Intellect"]
    },
    {
      n: 6, topic: 1, speaker: "Kṛṣṇa",
      dev: "बन्धुरात्मात्मनस्तस्य येनात्मैवात्मना जितः ।\nअनात्मनस्तु शत्रुत्वे वर्तेतात्मैव शत्रुवत् ॥",
      iast: "bandhurātmātmanastasya yenātmaivātmanā jitaḥ\nanātmanastu śatrutve vartetātmaiva śatruvat",
      tr: "For him who has conquered his self, the Self is his friend but for him who has not conquered his self, the Self verily becomes hostile like an enemy.",
      gist: "One word — 'like' — carries the whole doctrine of this verse.",
      points: [
        { k: "concept", t: "[[hl]]The word {{sk}}ātmā{{/sk}} is used in two senses here. As friend or foe it means the supreme Self; as the thing to be conquered it means the little self, the material equipments.[[/hl]] Conquer the little self and the supreme Self is your friend." },
        { k: "concept", t: "[[hl]]{{sk}}Vat{{/sk}} means 'like'. The verse says Ātman *is* a friend, but only that It is *like* an enemy.[[/hl]] The asymmetry is deliberate: the original nature of Ātman is pure, calm and unagitated. [[hl]]Seen through the material equipments It merely *appears* impure and disturbed — because they are.[[/hl]]" },
        { k: "story", t: "[[hl]]The sun reflected in disturbed waters appears disturbed; in still waters it is calm.[[/hl]] The sun itself never changes." }
      ],
      terms: ["ātmā", "anātmā", "bandhu", "śatru"],
      refs: [],
      tags: ["Self / Ātman", "Self-effort", "Symbolism"]
    },
    {
      n: 7, topic: 1, speaker: "Kṛṣṇa",
      dev: "जितात्मनः प्रशान्तस्य परमात्मा समाहितः ।\nशीतोष्णसुखदुःखेषु तथा मानापमानयोः ॥",
      iast: "jitātmanaḥ praśāntasya paramātmā samāhitaḥ\nśītoṣṇasukhaduḥkheṣu tathā mānāpamānayoḥ",
      tr: "The supreme One, who is self-controlled and peaceful, is balanced in cold and heat, in pleasure and pain, as also in honour and dishonour.",
      gist: "Three pairs of opposites, one for each of the three equipments — the list is not casual.",
      points: [
        { k: "concept", t: "[[hl]]Cold and heat affect the body; pleasure and pain affect the mind; honour and dishonour affect the intellect.[[/hl]] The three pairs together represent the complete range of fluctuation at all three levels." },
        { k: "concept", t: "[[hl]]The jñānī's balance comes from non-identification with his equipments, not from suppression.[[/hl]] Having merged with the Self and detached from body, mind and intellect, he becomes a silent witness of all worldly experience." },
        { k: "note", t: "Verses 7, 8 and 9 describe the state of Perfection: [[hl]]this one covers his unaffectedness by *subjective* changes; the next two his attitude to *objective* differences[[/hl]] in the things and beings of the world." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the magnet, the metal and the wood",
          t: "[[hl]]The world acts as a powerful magnet. A magnet attracts a metal piece but not a piece of wood. If both are tied together the magnet pulls both towards it — yet the wooden piece remains unaffected.[[/hl]]\n\n[[hl]]The Self in you is the wooden piece; the material equipments are the metal.[[/hl]] The world can attract only body, mind and intellect, never the Self. Most people identify with the equipments and are affected by whatever happens to them; the jñānī, identifying with the Self, remains balanced through it all."
        }
      ],
      terms: ["paramātmā", "jitātmā", "samāhita", "sākṣī"],
      refs: [],
      tags: ["Equanimity", "Pairs of opposites", "Witness", "Body–Mind–Intellect"]
    },
    {
      n: 8, topic: 1, speaker: "Kṛṣṇa",
      dev: "ज्ञानविज्ञानतृप्तात्मा कूटस्थो विजितेन्द्रियः ।\nयुक्त इत्युच्यते योगी समलोष्टाश्मकाञ्चनः ॥",
      iast: "jñānavijñānatṛptātmā kūṭastho vijitendriyaḥ\nyukta ityucyate yogī samaloṣṭāśmakāñcanaḥ",
      tr: "The yogī who is satisfied with knowledge and wisdom, who remains unshaken, who has conquered the senses, to whom a lump of earth, stone and gold are the same, is said to be a realised One.",
      gist: "Earth, stone and gold — the least valuable to the most precious, and the same to him.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Jñāna{{/sk}} and {{sk}}vijñāna{{/sk}} — acquisition of scriptural knowledge alone makes one a mere scholar. To achieve spiritual growth an aspirant must assimilate it through reflection, at which point knowledge metamorphoses into wisdom[[/hl]] and the aspirant changes into a spiritual person." },
        { k: "concept", t: "[[hl]]Earth, stone and gold represent the entire range of worldly objects from the least valuable to the most precious.[[/hl]] The enlightened one maintains an equal vision of them all — the objective differences in material objects do not move him." }
      ],
      terms: ["jñāna", "vijñāna", "kūṭastha", "vijitendriya"],
      refs: ["Gītā 3.33"],
      tags: ["Knowledge & wisdom", "Equal vision", "Sense control", "Realisation"]
    },
    {
      n: 9, topic: 1, speaker: "Kṛṣṇa",
      dev: "सुहृन्मित्रार्युदासीनमध्यस्थद्वेष्यबन्धुषु ।\nसाधुष्वपि च पापेषु समबुद्धिर्विशिष्यते ॥",
      iast: "suhṛnmitrāryudāsīnamadhyasthadveṣyabandhuṣu\nsādhuṣvapi ca pāpeṣu samabuddhirviśiṣyate",
      tr: "He who has equal regard for the good-hearted, friends, foes, indifferent, neutral, hateful, relatives, righteous and unrighteous, he excels.",
      gist: "Nine categories covering the whole of humanity — seven by material effect, two by spiritual.",
      points: [
        { k: "concept", t: "[[hl]]Seven types by material good or evil:[[/hl]] {{sk}}suhṛd{{/sk}} good-hearted, the potentially good; {{sk}}dveṣya{{/sk}} evil-minded, the potentially evil; {{sk}}mitra{{/sk}} friend, those who manifest goodness; {{sk}}ari{{/sk}} foe, those who manifest evil; {{sk}}udāsīna{{/sk}} indifferent, those who may do either; {{sk}}madhyastha{{/sk}} neutral, those doing neither; {{sk}}bandhu{{/sk}} relative, those who mean to do good and do it." },
        { k: "concept", t: "[[hl]]Two types by spiritual benefit or harm:[[/hl]] {{sk}}sādhu{{/sk}} righteous, those who follow the spiritual path and work for the welfare of others; {{sk}}pāpī{{/sk}} unrighteous, the materialistic who live selfishly for personal ends." },
        { k: "concept", t: "[[hl]]Irrespective of the benefit or harm accruing to him from any of them, the perfected soul regards all with equal vision.[[/hl]]" }
      ],
      terms: ["suhṛd", "mitra", "ari", "udāsīna", "madhyastha", "dveṣya", "sādhu", "pāpī", "samabuddhi"],
      refs: [],
      tags: ["Equal vision", "Oneness", "Realisation"]
    },

    {
      n: 10, topic: 2, speaker: "Kṛṣṇa",
      dev: "योगी युञ्जीत सततमात्मानं रहसि स्थितः ।\nएकाकी यतचित्तात्मा निराशीरपरिग्रहः ॥",
      iast: "yogī yuñjīta satatamātmānaṁ rahasi sthitaḥ\nekākī yatacittātmā nirāśīraparigrahaḥ",
      tr: "Let the yogī remaining in solitude, alone, seated, with mind and body controlled, constantly practise union with the Self free from desire and possession.",
      gist: "The preparation begins with withdrawal — from place, from people, from bodily disturbance.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Rahasi{{/sk}}, solitude. You cannot practise meditation in a noisy place. If you cannot find a quiet place, choose a quiet time — the early hours of the day.[[/hl]] The word also indicates the secretive nature of meditation: [[hl]]it is not to be talked about, but practised quietly and in privacy.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Ekākī{{/sk}}, alone. Not only avoid noise — withdraw from people. You cannot practise meditation in company.[[/hl]]" },
        { k: "concept", t: "[[hl]]Then avoid bodily disturbance by sitting in proper posture with all muscles relaxed[[/hl]], senses under control, the intellect fixing the mind single-pointedly on the Self." },
        { k: "concept", t: "[[hl]]{{sk}}Nirāśī{{/sk}} and {{sk}}aparigraha{{/sk}} — without desire for what you have not acquired, and without possessiveness towards what you have.[[/hl]] Both pollute the mind at the seat of meditation." }
      ],
      terms: ["rahasi", "ekākī", "nirāśī", "aparigraha", "yatacittātmā"],
      refs: [],
      tags: ["Meditation", "Technique", "Solitude", "Desire"]
    },
    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "शुचौ देशे प्रतिष्ठाप्य स्थिरमासनमात्मनः ।\nनात्युच्छ्रितं नातिनीचं चैलाजिनकुशोत्तरम् ॥",
      iast: "śucau deśe pratiṣṭhāpya sthiramāsanamātmanaḥ\nnātyucchritaṁ nātinīcaṁ cailājinakuśottaram",
      tr: "Having established in a clean place a firm seat of his own, neither too high nor too low, with cloth, skin and kuśa grass thereon.",
      gist: "Four requirements for the seat, each with a reason, and none of them arbitrary.",
      points: [
        { k: "concept", t: "[[hl]]Clean — to avoid external interference. Firm — an unstable seat disturbs concentration. One's own ({{sk}}ātmanaḥ{{/sk}}) — anything unfamiliar distracts.[[/hl]]" },
        { k: "concept", t: "[[hl]]Neither too high, so as to feel insecure, nor too low, allowing dampness or disturbance from insects and animals.[[/hl]]" },
        { k: "note", t: "[[hl]]The kuśa grass, skin and cloth need not be taken literally[[/hl]], though at the time of the Gītā there must have been reasons for the choice. [[hl]]The idea is simply a comfortable seat — a thin quilt or a blanket folded twice serves the purpose.[[/hl]]" }
      ],
      terms: ["āsana", "kuśa", "śuci"],
      refs: [],
      tags: ["Meditation", "Technique"]
    },
    {
      n: "12-13", topic: 2, speaker: "Kṛṣṇa",
      dev: "तत्रैकाग्रं मनः कृत्वा यतचित्तेन्द्रियक्रियः ।\nउपविश्यासने युञ्ज्याद्योगमात्मविशुद्धये ॥\nसमं कायशिरोग्रीवं धारयन्नचलं स्थिरः ।\nसम्प्रेक्ष्य नासिकाग्रं स्वं दिशश्चानवलोकयन् ॥",
      iast: "tatraikāgraṁ manaḥ kṛtvā yatacittendriyakriyaḥ\nupaviśyāsane yuñjyādyogamātmaviśuddhaye\nsamaṁ kāyaśirogrīvaṁ dhārayannacalaṁ sthiraḥ\nsamprekṣya nāsikāgraṁ svaṁ diśaścānavalokayan",
      tr: "There, having made the mind one-pointed, with the functions of the mind and senses controlled, seated on the seat, let him practise yoga for self-purification. Holding body, head and neck erect, still and firm, gazing at the tip of the nose and not looking around.",
      gist: "The technique itself, stated step by step — and the first requirement is simply that the mind be available.",
      points: [
        { k: "concept", t: "[[hl]]The fundamental requirement for practising meditation is the availability of the mind.[[/hl]] A mind catering to the incessant demands of the senses lacks concentration; an agitated mind is not fit for meditation. The intellect must first control the mind and contain the senses." },
        { k: "concept", t: "[[hl]]The method: let the mind chant a {{sk}}mantra{{/sk}} while the intellect observes the chant. During the chant, cause no movement of limbs, mouth, tongue or throat.[[/hl]] Hold body, head and neck erect, steady and still." },
        { k: "concept", t: "[[hl]]With the eyes closed, gaze at the bridge of the nose, somewhere between the eyebrows. This turns the attention upwards, generating a feeling of devotion.[[/hl]]" },
        { k: "concept", t: "[[hl]]The mind will wander from the point of concentration. Use the intellect to pull it back to the mantra.[[/hl]] With repeated practice it comes to single-pointed concentration. [[hl]]Then, keeping the mind aloft in single focus, reduce the chant gradually to mental whispers and let it die away in silence — and in that silence the pure Self emerges.[[/hl]]" }
      ],
      terms: ["ekāgra", "mantra", "japa", "ātmaviśuddhi", "yuj"],
      refs: ["Gītā 2.53"],
      tags: ["Meditation", "Technique", "Intellect", "Mind"]
    },
    {
      n: 14, topic: 2, speaker: "Kṛṣṇa",
      dev: "प्रशान्तात्मा विगतभीर्ब्रह्मचारिव्रते स्थितः ।\nमनः संयम्य मच्चित्तो युक्त आसीत मत्परः ॥",
      iast: "praśāntātmā vigatabhīrbrahmacārivrate sthitaḥ\nmanaḥ saṁyamya maccitto yukta āsīta matparaḥ",
      tr: "Serene-minded, fearless, firm in the vow of brahmacarya (celibacy), the mind controlled, thinking on Me, let him sit seeking union with Me as the supreme.",
      gist: "Brahmacarya is not forced denial — and the instruction to be fearless is aimed at a specific fear.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Brahmacarya{{/sk}}, though translated as celibacy, does not mean forced denial of sensual enjoyment. It envisages a natural control over the senses arising from one's appreciation of and identification with the higher values of life.[[/hl]]" },
        { k: "concept", t: "[[hl]]When the intellect is fired with the knowledge of the Self, the mind no longer indulges in its whims and fancies, its petty likes and dislikes. It has no value for them.[[/hl]] Only in that condition can one be said to have true physical and mental control." },
        { k: "concept", t: "[[hl]]The advice to be fearless comforts a seeker afraid to plunge into the unknown state of Self-realisation, however glorious that state may be.[[/hl]]" }
      ],
      terms: ["brahmacarya", "praśāntātmā", "vigatabhī", "maccitta"],
      refs: [],
      tags: ["Meditation", "Sense control", "Fear", "Technique"]
    },
    {
      n: 15, topic: 2, speaker: "Kṛṣṇa",
      dev: "युञ्जन्नेवं सदात्मानं योगी नियतमानसः ।\nशान्तिं निर्वाणपरमां मत्संस्थामधिगच्छति ॥",
      iast: "yuñjannevaṁ sadātmānaṁ yogī niyatamānasaḥ\nśāntiṁ nirvāṇaparamāṁ matsaṁsthāmadhigacchati",
      tr: "Thus constantly seeking union with the Self, the yogī with his mind controlled attains peace culminating in supreme Bliss which abides in Me.",
      gist: "The word doing the work is 'constantly' — meditation is not an occasional exercise.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Sadā{{/sk}} 'constantly' — the practice must be sustained, not periodic.[[/hl]] The same insistence appears at 4.24 on worship and 4.31 on full-time awareness." },
        { k: "note", t: "[[hl]]The verse closes the technical instruction of verses 10–14 by naming its end[[/hl]]: peace culminating in {{sk}}nirvāṇa{{/sk}}, the supreme Bliss." }
      ],
      terms: ["nirvāṇa", "niyatamānasa", "śānti"],
      refs: ["Gītā 4.24"],
      tags: ["Meditation", "Peace", "Constant awareness"]
    },
    {
      n: "16-17", topic: 2, speaker: "Kṛṣṇa",
      dev: "नात्यश्नतस्तु योगोऽस्ति न चैकान्तमनश्नतः ।\nन चातिस्वप्नशीलस्य जाग्रतो नैव चार्जुन ॥\nयुक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु ।\nयुक्तस्वप्नावबोधस्य योगो भवति दुःखहा ॥",
      iast: "nātyaśnatastu yogo'sti na caikāntamanaśnataḥ\nna cātisvapnaśīlasya jāgrato naiva cārjuna\nyuktāhāravihārasya yuktaceṣṭasya karmasu\nyuktasvapnāvabodhasya yogo bhavati duḥkhahā",
      tr: "Verily, yoga is not for him who eats too much or does not eat at all nor for him who sleeps too much or keeps awake, O Arjuna. To him who is regulated in eating and recreation, regulated in action, who is regulated in sleeping and waking, yoga becomes the destroyer of sorrow.",
      gist: "The Gītā's rejection of extremes — asceticism is ruled out as firmly as indulgence.",
      points: [
        { k: "concept", t: "[[hl]]Note that both extremes are excluded. Eating too much *and* not eating at all; sleeping too much *and* keeping awake.[[/hl]] Severe austerity is disqualified as decisively as self-indulgence." },
        { k: "concept", t: "[[hl]]{{sk}}Yukta{{/sk}} — 'regulated' — is repeated four times: in eating and recreation, in action, in sleeping and waking.[[/hl]] The word means balanced, appropriate, in proportion; it is the same root as {{sk}}yoga{{/sk}} itself." },
        { k: "concept", t: "[[hl]]Only then does yoga become {{sk}}duḥkhahā{{/sk}}, the destroyer of sorrow.[[/hl]] Meditation attempted on a body that is starved, gorged, exhausted or over-rested will not deliver it." }
      ],
      terms: ["yuktāhāra", "yuktavihāra", "duḥkhahā", "yukta"],
      refs: [],
      tags: ["Meditation", "Regulation", "Middle path", "Daily practice"]
    },
    {
      n: 18, topic: 2, speaker: "Kṛṣṇa",
      dev: "यदा विनियतं चित्तमात्मन्येवावतिष्ठते ।\nनिःस्पृहः सर्वकामेभ्यो युक्त इत्युच्यते तदा ॥",
      iast: "yadā viniyataṁ cittamātmanyevāvatiṣṭhate\nniḥspṛhaḥ sarvakāmebhyo yukta ityucyate tadā",
      tr: "When a perfectly controlled mind rests in the Self alone, freed from desire for all objects, then it is said to be established in yoga.",
      gist: "The definition of being established in yoga, closing the disciplines section.",
      points: [
        { k: "concept", t: "[[hl]]Two conditions define it: the mind rests in the Self *alone*, and it is free of desire for *all* objects.[[/hl]] Neither is partial." },
        { k: "note", t: "[[hl]]This completes Topic II.[[/hl]] Everything from verse 10 — place, seat, posture, gaze, breath, vow, regulation — has been building to this single state." }
      ],
      terms: ["viniyata", "niḥspṛha", "yukta", "citta"],
      refs: ["Gītā 6.4"],
      tags: ["Meditation", "Desire", "Mind"]
    },

    {
      n: 19, topic: 3, speaker: "Kṛṣṇa",
      dev: "यथा दीपो निवातस्थो नेङ्गते सोपमा स्मृता ।\nयोगिनो यतचित्तस्य युञ्जतो योगमात्मनः ॥",
      iast: "yathā dīpo nivātastho neṅgate sopamā smṛtā\nyogino yatacittasya yuñjato yogamātmanaḥ",
      tr: "\u2018As a lamp in a windless place does not flicker\u2019 — that simile reflects a yogī with subdued mind practising union with the Self.",
      gist: "The chapter's most famous image — and it carries more than one point.",
      points: [
        { k: "concept", t: "[[hl]]The wind is the world of objects and beings; the flame is the mind.[[/hl]] Exposed to the wind, the flame flickers and can be extinguished; protected from it, the flame remains steady and gives a clear, unwavering light." },
        { k: "concept", t: "[[hl]]So a mind exposed to the enchantments of the world is agitated and unsteady; withdrawn and protected, it becomes still.[[/hl]] The steadiness is not manufactured — it is what the flame does naturally once the disturbance is removed." },
        { k: "note", t: "Note the passive construction: [[hl]]the simile is 'remembered' or 'handed down' ({{sk}}smṛtā{{/sk}}) — Kṛṣṇa is quoting a traditional comparison[[/hl]], not coining one." }
      ],
      terms: ["dīpa", "nivātastha", "upamā", "yatacitta"],
      refs: [],
      tags: ["Meditation", "Symbolism", "Mind"]
    },
    {
      n: "20-21", topic: 3, speaker: "Kṛṣṇa",
      dev: "यत्रोपरमते चित्तं निरुद्धं योगसेवया ।\nयत्र चैवात्मनात्मानं पश्यन्नात्मनि तुष्यति ॥\nसुखमात्यन्तिकं यत्तद्बुद्धिग्राह्यमतीन्द्रियम् ।\nवेत्ति यत्र न चैवायं स्थितश्चलति तत्त्वतः ॥",
      iast: "yatroparamate cittaṁ niruddhaṁ yogasevayā\nyatra caivātmanātmānaṁ paśyannātmani tuṣyati\nsukhamātyantikaṁ yattadbuddhigrāhyamatīndriyam\nvetti yatra na caivāyaṁ sthitaścalati tattvataḥ",
      tr: "When the mind, restrained by the practice of yoga, comes to rest and when seeing the Self alone by the self, it is satisfied in the Self. When he knows the supreme Bliss, which can be grasped by the intellect, which transcends the senses and wherein established he never moves from Reality.",
      gist: "The bliss is grasped by the intellect and transcends the senses — two claims that must be held together.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Buddhigrāhya{{/sk}} 'grasped by the intellect' and {{sk}}atīndriya{{/sk}} 'transcending the senses'[[/hl]] — the bliss is not a sensation. No sense organ reports it, and yet it is not vague: the intellect apprehends it." },
        { k: "concept", t: "[[hl]]'Seeing the Self by the self' — the subject and object of the seeing are the same.[[/hl]] This is why it cannot be described as an experience in the ordinary sense, where a knower confronts something known." }
      ],
      terms: ["buddhigrāhya", "atīndriya", "ātyantika sukha", "citta"],
      refs: [],
      tags: ["Meditation", "Happiness", "Intellect", "Realisation"]
    },
    {
      n: 22, topic: 3, speaker: "Kṛṣṇa",
      dev: "यं लब्ध्वा चापरं लाभं मन्यते नाधिकं ततः ।\nयस्मिन्स्थितो न दुःखेन गुरुणापि विचाल्यते ॥",
      iast: "yaṁ labdhvā cāparaṁ lābhaṁ manyate nādhikaṁ tataḥ\nyasminsthito na duḥkhena guruṇāpi vicālyate",
      tr: "And having obtained which, he thinks no other gain superior to It, wherein established; he is not moved even by great sorrow.",
      gist: "Two tests of the real thing: nothing else looks like a gain, and nothing at all looks like a loss.",
      points: [
        { k: "concept", t: "[[hl]]As soon as the mind tastes the bliss of the Self it knows there is no greater enjoyment.[[/hl]] The comparison is not argued; it is simply obvious to one who has made it." },
        { k: "concept", t: "[[hl]]{{sk}}Guruṇā api{{/sk}} 'even by great sorrow' — the claim is not that sorrow stops arriving, but that it stops moving him.[[/hl]] Established therein, the greatest sorrow in the world cannot disturb his equanimity." }
      ],
      terms: ["lābha", "vicālyate"],
      refs: [],
      tags: ["Happiness", "Equanimity", "Realisation"]
    },
    {
      n: 23, topic: 3, speaker: "Kṛṣṇa",
      dev: "तं विद्याद्दुःखसंयोगवियोगं योगसंज्ञितम् ।\nस निश्चयेन योक्तव्यो योगोऽनिर्विण्णचेतसा ॥",
      iast: "taṁ vidyādduḥkhasaṁyogaviyogaṁ yogasaṁjñitam\nsa niścayena yoktavyo yogo'nirviṇṇacetasā",
      tr: "Let that be known as the yoga of severance from the union with pain. That yoga should be practised with determination and with an undespairing mind.",
      gist: "A third definition of yoga — severance from the very union with pain.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Duḥkha-saṁyoga-viyoga{{/sk}} — not the removal of pain, but severance from the *union* with pain.[[/hl]] The identification that makes pain yours is what is cut, not the pain itself." },
        { k: "concept", t: "Two conditions on the practice: [[hl]]{{sk}}niścayena{{/sk}}, with determination, and {{sk}}anirviṇṇacetasā{{/sk}}, with an undespairing mind[[/hl]] — the second anticipating exactly the despondency Arjuna will voice ten verses later." },
        { k: "note", t: "The Gītā has now defined yoga four times: [[hl]]evenness of mind (2.48), skill in action (2.50), union with the Self (6.12), and severance from union with pain (here)[[/hl]]." }
      ],
      terms: ["duḥkhasaṁyogaviyoga", "niścaya", "anirviṇṇacetas"],
      refs: ["Gītā 2.48", "Gītā 2.50"],
      tags: ["Yoga", "Meditation", "Effort", "Detachment"]
    },
    {
      n: 24, topic: 3, speaker: "Kṛṣṇa",
      dev: "सङ्कल्पप्रभवान्कामांस्त्यक्त्वा सर्वानशेषतः ।\nमनसैवेन्द्रियग्रामं विनियम्य समन्ततः ॥",
      iast: "saṅkalpaprabhavānkāmāṁstyaktvā sarvānaśeṣataḥ\nmanasaivendriyagrāmaṁ viniyamya samantataḥ",
      tr: "Abandoning without reserve all desires born of saṅkalpa (thoughts) and completely restraining the group of senses from all quarters by the mind.",
      gist: "The one desire permitted at the seat of meditation is so powerful it displaces the rest.",
      points: [
        { k: "concept", t: "[[hl]]The only desire at the seat of meditation is to realise the Self — and the desire for the Self is so powerful that it displaces all other desires.[[/hl]] This is the mechanism of 2.55: renunciation happens by taking up something higher." },
        { k: "concept", t: "[[hl]]Desire is the root of emotion, and it arises out of ignorance of the Self.[[/hl]] The Self is perfect and whole; ignorance of it creates an imaginary void, and thoughts flow towards the world to fill it." },
        { k: "concept", t: "Two consequences follow: [[hl]]thoughts running indiscriminately after objects means the senses lose control and you become sensually indulgent; thoughts running after beings means the mind develops emotional attachment.[[/hl]] Both agitate the mind and render it unfit for meditation." }
      ],
      terms: ["saṅkalpa", "kāma", "indriyagrāma"],
      refs: ["Gītā 2.55"],
      tags: ["Desire", "Meditation", "Sense control", "Attachment"]
    },

    {
      n: 25, topic: 4, speaker: "Kṛṣṇa",
      dev: "शनैः शनैरुपरमेद्बुद्ध्या धृतिगृहीतया ।\nआत्मसंस्थं मनः कृत्वा न किञ्चिदपि चिन्तयेत् ॥",
      iast: "śanaiḥ śanairuparamedbuddhyā dhṛtigṛhītayā\nātmasaṁsthaṁ manaḥ kṛtvā na kiñcidapi cintayet",
      tr: "Little by little let him withdraw by the intellect held firm; having established the mind in the Self, let him not think of anything else.",
      gist: "Śanaiḥ śanaiḥ — little by little. The mind cannot be forced to change suddenly.",
      points: [
        { k: "concept", t: "[[hl]]The control of the mind must be gradual. Even the development of the physical body takes time — and the mind, being subtler than the body, requires more time and effort.[[/hl]]" },
        { k: "concept", t: "[[hl]]Self-realisation is the state of vāsanā-lessness, which means thoughtlessness or desirelessness.[[/hl]] So to realise the Self you must slowly render the mind thoughtless — removing all thoughts and allowing no fresh thought to arise." },
        { k: "concept", t: "The order of operations matters: [[hl]]remove the *mass* of vāsanās by the integrated practices of {{sk}}karma{{/sk}}, {{sk}}bhakti{{/sk}} and {{sk}}jñāna{{/sk}}; only after exhausting the bulk should you attempt meditation to eliminate the last traces.[[/hl]]" },
        { k: "concept", t: "[[hl]]In meditation you converge the mind to single-pointed focus on the Self, allow no other thought, and maintain that last thought for a period — until it eventually dissolves into the silence of the Self.[[/hl]]" }
      ],
      terms: ["śanaiḥ śanaiḥ", "dhṛti", "ātmasaṁstha", "vāsanā"],
      refs: [],
      tags: ["Meditation", "Gradual growth", "Vāsanā", "Technique"]
    },
    {
      n: 26, topic: 4, speaker: "Kṛṣṇa",
      dev: "यतो यतो निश्चरति मनश्चञ्चलमस्थिरम् ।\nततस्ततो नियम्यैतदात्मन्येव वशं नयेत् ॥",
      iast: "yato yato niścarati manaścañcalamasthiram\ntatastato niyamyaitadātmanyeva vaśaṁ nayet",
      tr: "By whatever cause the unsteady and restless mind wanders away, restraining it from that, let him bring it under the control of the Self alone.",
      gist: "Two words for the mind's movement — and they describe two different kinds of restlessness.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Asthira{{/sk}} means movement from one place to another. {{sk}}Cañcala{{/sk}} means movement *within* one place.[[/hl]] The mind has both: it constantly moves from one thought to another, and even when given a fixed point of concentration it fidgets within it." },
        { k: "story", t: "[[hl]]Hence the traditional comparison of the mind to monkeys. A monkey constantly jumps about ({{sk}}asthira{{/sk}}); even when it stays in one place it fidgets ({{sk}}cañcala{{/sk}}).[[/hl]] In the Rāmāyaṇa the monkey forces — thought forces — were what brought about the union between Rāma (the Self) and Sītā (the individual)." },
        { k: "concept", t: "[[hl]]The practice is {{sk}}japa{{/sk}}: the mind chants the mantra while the intellect observes. Other thoughts drag the mind away; use the intellect to pull it back.[[/hl]]" }
      ],
      terms: ["cañcala", "asthira", "japa", "mantra"],
      refs: ["Rāmāyaṇa"],
      tags: ["Mind", "Meditation", "Symbolism", "Technique"]
    },
    {
      n: 27, topic: 4, speaker: "Kṛṣṇa",
      dev: "प्रशान्तमनसं ह्येनं योगिनं सुखमुत्तमम् ।\nउपैति शान्तरजसं ब्रह्मभूतमकल्मषम् ॥",
      iast: "praśāntamanasaṁ hyenaṁ yoginaṁ sukhamuttamam\nupaiti śāntarajasaṁ brahmabhūtamakalmaṣam",
      tr: "Verily, supreme Bliss comes to this yogī whose mind is perfectly tranquil, whose passion is calmed, who is sinless and has become Brahman.",
      gist: "Read backwards, the three adjectives describe the transcending of the causal, subtle and gross bodies.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Akalmaṣa{{/sk}} sinless — the causal body: he has eradicated the vāsanās that stain the pure Self.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Praśāntamanas{{/sk}} tranquil-minded — the subtle body: with the reduction of vāsanās the mind-intellect gains tranquillity, and with total eradication, absolute peace.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Śāntarajas{{/sk}} passion calmed — the gross body: it no longer rushes into the world with frenzied activity.[[/hl]] Transcending all three, he gains the state of Brahman." }
      ],
      terms: ["praśāntamanas", "śāntarajas", "akalmaṣa", "brahmabhūta", "kāraṇa śarīra"],
      refs: [],
      tags: ["Three bodies", "Vāsanā", "Realisation", "Brahman"]
    },
    {
      n: 28, topic: 4, speaker: "Kṛṣṇa",
      dev: "युञ्जन्नेवं सदात्मानं योगी विगतकल्मषः ।\nसुखेन ब्रह्मसंस्पर्शमत्यन्तं सुखमश्नुते ॥",
      iast: "yuñjannevaṁ sadātmānaṁ yogī vigatakalmaṣaḥ\nsukhena brahmasaṁsparśamatyantaṁ sukhamaśnute",
      tr: "Thus constantly practising union with the Self the yogī, freed from sin, easily attains the infinite bliss of contact with Brahman.",
      gist: "Sukhena — 'easily'. The verse corrects two opposite errors about how hard this is.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Evam{{/sk}} 'thus' marks the culmination of all the preparation and practice undertaken since Chapter 3.[[/hl]] Only with constant practice of karma, bhakti and jñāna yogas does the mind withdraw enough to be fit for deeper meditation." },
        { k: "concept", t: "[[hl]]{{sk}}Sukhena{{/sk}} means with ease, without delay — and it corrects both extremes. Some take a pessimistic view, feeling that state is almost impossible to reach; others believe in short courses to wisdom and instant recourses to enlightenment.[[/hl]] The truth lies between: [[hl]]with dedicated and consistent effort one can easily attain enlightenment.[[/hl]]" },
        { k: "note", t: "'Sin' here again means mental agitation, so [[hl]]the sinless state implies absolute peace and tranquillity[[/hl]]." }
      ],
      terms: ["sukhena", "brahmasaṁsparśa", "vigatakalmaṣa"],
      refs: ["Gītā 5.6"],
      tags: ["Sādhanā", "Effort", "Brahman", "Happiness"]
    },
    {
      n: 29, topic: 4, speaker: "Kṛṣṇa",
      dev: "सर्वभूतस्थमात्मानं सर्वभूतानि चात्मनि ।\nईक्षते योगयुक्तात्मा सर्वत्र समदर्शनः ॥",
      iast: "sarvabhūtasthamātmānaṁ sarvabhūtāni cātmani\nīkṣate yogayuktātmā sarvatra samadarśanaḥ",
      tr: "United to the Self by yoga, he sees the Self in all beings and all beings in the Self, he sees the same everywhere.",
      gist: "Verses 29–32 are the real test of unfoldment — this one his vision.",
      points: [
        { k: "concept", t: "[[hl]]The perception is like an ordinary person seeing himself equally in all parts of his body, and all parts of his body as equally himself.[[/hl]] It is not an achievement of sympathy but a change in what is seen." },
        { k: "concept", t: "The principle behind it: [[hl]]a human being is a composite of body, mind, intellect and Self, and has the choice of where to place his attention.[[/hl]] Identify with the body and you become a physical being seeing everything in physical terms; with the mind, an emotional being; with the intellect, an intellectual one. [[hl]]Extend the same principle — identify with the Self and you see the Self, and the Self alone, everywhere.[[/hl]]" }
      ],
      terms: ["samadarśana", "yogayuktātmā", "sarvabhūtastha"],
      refs: [],
      tags: ["Oneness", "Equal vision", "Realisation", "Body–Mind–Intellect"]
    },
    {
      n: 30, topic: 4, speaker: "Kṛṣṇa",
      dev: "यो मां पश्यति सर्वत्र सर्वं च मयि पश्यति ।\nतस्याहं न प्रणश्यामि स च मे न प्रणश्यति ॥",
      iast: "yo māṁ paśyati sarvatra sarvaṁ ca mayi paśyati\ntasyāhaṁ na praṇaśyāmi sa ca me na praṇaśyati",
      tr: "He who sees Me everywhere and sees all in Me, I am not lost to him nor is he lost to Me.",
      gist: "His resolute focus — and the second half needs care, because the Self does not 'hold on' to anyone.",
      points: [
        { k: "concept", t: "[[hl]]Once a person attains realisation he never loses it. Even his physical, mental and intellectual expressions all pronounce Ātman.[[/hl]] It remains with him in all his actions, perceptions, emotions and thoughts." },
        { k: "concept", t: "[[hl]]The second half seems to contradict the image of Ātman as a detached witness. Ātman is ever-free and immaculate, with no bondage to beings.[[/hl]] The statement means only that [[hl]]an enlightened person, having transcended his equipments, will thereafter always express the Divinity into which he has merged[[/hl]] — not that the Self has become attached to him." },
        { k: "story", t: "He functions [[hl]]like an actor on stage who never loses his true identity in and through all the roles he plays[[/hl]] — both remain completely detached towards their environment and activity." }
      ],
      terms: ["praṇaśyati", "sākṣī"],
      refs: ["Gītā 4.14"],
      tags: ["Realisation", "Witness", "Oneness", "Detachment"]
    },
    {
      n: 31, topic: 4, speaker: "Kṛṣṇa",
      dev: "सर्वभूतस्थितं यो मां भजत्येकत्वमास्थितः ।\nसर्वथा वर्तमानोऽपि स योगी मयि वर्तते ॥",
      iast: "sarvabhūtasthitaṁ yo māṁ bhajatyekatvamāsthitaḥ\nsarvathā vartamāno'pi sa yogī mayi vartate",
      tr: "He who, established in oneness, worships Me abiding in all beings, that yogī dwells in Me, whatever be his mode of living.",
      gist: "His actions — and 'whatever be his mode of living' is a wide clause.",
      points: [
        { k: "concept", t: "[[hl]]He adores and worships all beings as the Self, and conducts himself with others as if they were himself. He sees his own image in others.[[/hl]]" },
        { k: "story", t: "[[hl]]Like a person in a hall of mirrors who identifies all the images as himself[[/hl]], the enlightened one sees a perfect oneness between himself and the multifold beings of the world." },
        { k: "concept", t: "[[hl]]{{sk}}Sarvathā vartamāno'pi{{/sk}} — whatever his mode of life, spiritual or material, he never loses his supreme status.[[/hl]] He sees the Self, breathes the Self, lives the Self, expresses the Self at all times." }
      ],
      terms: ["ekatva", "sarvabhūtasthita", "bhajati"],
      refs: [],
      tags: ["Oneness", "Worship", "Realisation", "Service"]
    },
    {
      n: 32, topic: 4, speaker: "Kṛṣṇa",
      dev: "आत्मौपम्येन सर्वत्र समं पश्यति योऽर्जुन ।\nसुखं वा यदि वा दुःखं स योगी परमो मतः ॥",
      iast: "ātmaupamyena sarvatra samaṁ paśyati yo'rjuna\nsukhaṁ vā yadi vā duḥkhaṁ sa yogī paramo mataḥ",
      tr: "He who, through the likeness of the Self, O Arjuna, sees equality everywhere through joy and sorrow, he is considered a supreme yogī.",
      gist: "The candle lit or extinguished at midday — the picture of the perfected soul is now complete.",
      points: [
        { k: "concept", t: "[[hl]]The four verses together are the test at three levels plus the result.[[/hl]] Verse 29 is his unifying *vision*; verse 30 his resolute *focus*; verse 31 his *actions*, every one oblated to the supreme Being. [[hl]]This verse states how that vision of equality maintains absolute equanimity through the fluctuations of the world.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — candles at midday",
          t: "[[hl]]The enlightened soul revels in the infinite bliss of his Self, so the finite joys and sorrows provided by body, mind and intellect have no effect on him.[[/hl]]\n\n[[hl]]Worldly joys and sorrows act as candles lit or extinguished in the blaze of the mid-day sun. Such insignificant light goes unnoticed in the presence of the sun.[[/hl]]"
        }
      ],
      terms: ["ātmaupamya", "sama", "parama yogī"],
      refs: ["Gītā 6.29", "Gītā 6.30", "Gītā 6.31"],
      tags: ["Equanimity", "Equal vision", "Realisation", "Oneness"]
    },

    {
      n: 33, topic: 5, speaker: "Arjuna",
      dev: "योऽयं योगस्त्वया प्रोक्तः साम्येन मधुसूदन ।\nएतस्याहं न पश्यामि चञ्चलत्वात्स्थितिं स्थिराम् ॥",
      iast: "yo'yaṁ yogastvayā proktaḥ sāmyena madhusūdana\netasyāhaṁ na paśyāmi cañcalatvātsthitiṁ sthirām",
      tr: "This yoga of equanimity taught by you, O Madhusūdana, I do not see its enduring stability owing to restlessness.",
      gist: "Arjuna's first question in the chapter, and it is an objection: he does not believe it will hold.",
      points: [
        { k: "idea", t: "Kṛṣṇa has just shown how the mind resting on the Self gains perfect equanimity. [[hl]]Arjuna does not see the possibility. Even if the mind finds peace at times, he doubts it can maintain that state for long.[[/hl]]" },
        { k: "concept", t: "[[hl]]His reason is scriptural, not merely personal: the śāstras have repeatedly endorsed the restless nature of the mind — that it is as insatiable as fire.[[/hl]] How can such a mind ever attain enduring stability?" }
      ],
      terms: ["cañcalatva", "sthiti", "sāmya", "madhusūdana"],
      refs: ["Gītā 3.39"],
      tags: ["Mind", "Doubt", "Teacher–student"]
    },
    {
      n: 34, topic: 5, speaker: "Arjuna",
      dev: "चञ्चलं हि मनः कृष्ण प्रमाथि बलवद्दृढम् ।\nतस्याहं निग्रहं मन्ये वायोरिव सुदुष्करम् ॥",
      iast: "cañcalaṁ hi manaḥ kṛṣṇa pramāthi balavaddṛḍham\ntasyāhaṁ nigrahaṁ manye vāyoriva suduṣkaram",
      tr: "The mind verily O Kṛṣṇa, is restless, turbulent, strong and obstinate; I consider it as difficult to control as the wind.",
      gist: "Four words for the mind, and the comparison to wind holds for every one of them.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Cañcala{{/sk}} restless — replete with desires which scatter it everywhere for their fulfilment; it moves restlessly in all directions like wind over the land.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Pramāthi{{/sk}} turbulent — when the passions rise higher the mind becomes violent, and in that state can cause heinous crimes.[[/hl]] Like a turbulent wind which on land uproots trees and at sea causes shipwrecks." },
        { k: "concept", t: "[[hl]]{{sk}}Balavat{{/sk}} strong — mind and wind are both insubstantial, yet both have great strength.[[/hl]] When a person's mind changes so does his entire personality; the power of a mob's mind can change the destiny of a nation." },
        { k: "concept", t: "[[hl]]{{sk}}Dṛḍha{{/sk}} obstinate — the wind forces itself through any opening; block it and it finds another way.[[/hl]] The mind is the same: fulfil one desire and it creates many fresh ones, and it holds on to whatever it entertains with tremendous attachment." }
      ],
      terms: ["cañcala", "pramāthi", "balavat", "dṛḍha", "nigraha"],
      refs: [],
      tags: ["Mind", "Desire", "Doubt"]
    },
    {
      n: 35, topic: 5, speaker: "Kṛṣṇa",
      dev: "असंशयं महाबाहो मनो दुर्निग्रहं चलम् ।\nअभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते ॥",
      iast: "asaṁśayaṁ mahābāho mano durnigrahaṁ calam\nabhyāsena tu kaunteya vairāgyeṇa ca gṛhyate",
      tr: "Doubtless, the mind is restless and difficult to control, O Mahābāho, but it can be controlled by practice and dispassion, O Kaunteya.",
      gist: "Kṛṣṇa opens by agreeing completely — and that agreement is itself the lesson.",
      points: [
        { k: "concept", t: "[[hl]]Kṛṣṇa's immediate and complete agreement with Arjuna's view has a deep psychological impact. It ingeniously captures his attention — and the listener's attention is the most integral part of any communication.[[/hl]] Only after capturing it does he transmit his message." },
        { k: "concept", t: "[[hl]]People rarely follow this technique. Their ego interferes, creating disagreement at the very outset of a conversation, discussion or negotiation[[/hl]] — 'I disagree', 'I beg to differ'. [[hl]]Beginning with agreement contributes largely to the success of all interactions, individual or social, national or international.[[/hl]]" },
        { k: "concept", t: "The two means: [[hl]]{{sk}}abhyāsa{{/sk}} practice — the integrated disciplines of karma, bhakti and jñāna, carried out carefully and consistently. {{sk}}Vairāgya{{/sk}} dispassion — which follows from removing the ignorance that makes the mind pursue the world's enchantments.[[/hl]] With dispassion the agitations ({{sk}}vikṣepa{{/sk}}) cease." },
        { k: "note", t: "[[hl]]Two names in one verse: {{sk}}Mahābāho{{/sk}} 'mighty-armed', challenging the powerful Arjuna to control his foe the mind; {{sk}}Kaunteya{{/sk}} 'son of Kuntī', signifying personal affection.[[/hl]]" }
      ],
      terms: ["abhyāsa", "vairāgya", "vikṣepa", "durnigraha"],
      refs: [],
      tags: ["Mind", "Sādhanā", "Teacher–student", "Method of teaching"]
    },
    {
      n: 36, topic: 5, speaker: "Kṛṣṇa",
      dev: "असंयतात्मना योगो दुष्प्राप इति मे मतिः ।\nवश्यात्मना तु यतता शक्योऽवाप्तुमुपायतः ॥",
      iast: "asaṁyatātmanā yogo duṣprāpa iti me matiḥ\nvaśyātmanā tu yatatā śakyo'vāptumupāyataḥ",
      tr: "Yoga, I think, is hard to attain by one who is uncontrolled but it can be attained by one who is controlled by means of striving.",
      gist: "He agrees a second time — and this time the agreement carries a proviso that exposes the error.",
      points: [
        { k: "concept", t: "[[hl]]Kṛṣṇa again agrees that it is difficult — while carefully introducing a proviso that exposes the limitation of Arjuna's view.[[/hl]] Yoga eludes those who *lack self-control*. Arjuna had made a claim about the mind as such; Kṛṣṇa narrows it to the uncontrolled mind." },
        { k: "concept", t: "[[hl]]{{sk}}Upāyataḥ{{/sk}} 'by proper means' matters as much as the striving.[[/hl]] Effort alone is not enough; it must be effort through the right disciplines, or the desires simply regenerate." }
      ],
      terms: ["asaṁyatātmā", "vaśyātmā", "upāya", "duṣprāpa"],
      refs: [],
      tags: ["Effort", "Self-control", "Sādhanā", "Method of teaching"]
    },
    {
      n: 37, topic: 5, speaker: "Arjuna",
      dev: "अयतिः श्रद्धयोपेतो योगाच्चलितमानसः ।\nअप्राप्य योगसंसिद्धिं कां गतिं कृष्ण गच्छति ॥",
      iast: "ayatiḥ śraddhayopeto yogāccalitamānasaḥ\naprāpya yogasaṁsiddhiṁ kāṁ gatiṁ kṛṣṇa gacchati",
      tr: "The uncontrolled who possesses śraddhā (faith), whose mind wanders away from yoga, failing to attain perfection in yoga, what end, O Kṛṣṇa, does he meet?",
      gist: "The seeker's most practical fear: what if I try and fail?",
      points: [
        { k: "concept", t: "[[hl]]Arjuna typifies today's prevailing attitude of attaching utility to action. People crave the results of actions[[/hl]] and do not realise that selfish desires and expectations of reward spoil the quality of any work. [[hl]]Work free from attachment and craving becomes worship. Why should anyone have a motive for work? Work itself is rewarding.[[/hl]]" },
        { k: "concept", t: "The reassurance built into the question: [[hl]]the path of yoga yields great benefits even before Realisation. It develops greater objectivity, which promotes peace and progress in life.[[/hl]]" },
        { k: "concept", t: "[[hl]]Very few in a generation attain the ultimate enlightenment, but the efforts of the others are not wasted — whatever self-development they acquire carries forward to future lives.[[/hl]] Every step forward brings an increase in relative happiness until the absolute bliss of Realisation." }
      ],
      terms: ["ayati", "śraddhā", "yogasaṁsiddhi", "gati"],
      refs: [],
      tags: ["Effort", "Śraddhā", "Doubt", "Work & vocation"]
    },
    {
      n: 38, topic: 5, speaker: "Arjuna",
      dev: "कच्चिन्नोभयविभ्रष्टश्छिन्नाभ्रमिव नश्यति ।\nअप्रतिष्ठो महाबाहो विमूढो ब्रह्मणः पथि ॥",
      iast: "kaccinnobhayavibhraṣṭaśchinnābhramiva naśyati\napratiṣṭho mahābāho vimūḍho brahmaṇaḥ pathi",
      tr: "Fallen from both, does he not perish like a rent cloud O Mahābāho, supportless and deluded in the path of Brahman?",
      gist: "The rent cloud — separated from the mass, it thins and disappears.",
      points: [
        { k: "story", t: "[[hl]]A small cloud rent from the main cloud becomes thinner and thinner and finally disappears.[[/hl]] Would this not be the fate of a seeker who does not attain realisation in his lifetime?" },
        { k: "concept", t: "[[hl]]{{sk}}Apratiṣṭha{{/sk}} supportless — he has neither the security of the material world nor the strength of spiritual enlightenment. {{sk}}Vimūḍha{{/sk}} deluded — he does not know where he has reached or which way to go from there.[[/hl]]" },
        { k: "idea", t: "Having left material and sensual pursuits, he no longer enjoys the pleasures of the world; not having reached the Self, he has no bliss either. [[hl]]He is neither here in the world nor there in Brahman.[[/hl]]" }
      ],
      terms: ["chinnābhra", "apratiṣṭha", "vimūḍha", "ubhayavibhraṣṭa"],
      refs: [],
      tags: ["Doubt", "Symbolism", "Effort"]
    },
    {
      n: 39, topic: 5, speaker: "Arjuna",
      dev: "एतन्मे संशयं कृष्ण छेत्तुमर्हस्यशेषतः ।\nत्वदन्यः संशयस्यास्य छेत्ता न ह्युपपद्यते ॥",
      iast: "etanme saṁśayaṁ kṛṣṇa chettumarhasyaśeṣataḥ\ntvadanyaḥ saṁśayasyāsya chettā na hyupapadyate",
      tr: "This doubt of mine, O Kṛṣṇa, you should dispel completely, for there is none other than you to dispel this doubt.",
      gist: "Total surrender again — and the fact that the question took three verses tells you how much it weighs on him.",
      points: [
        { k: "concept", t: "[[hl]]The question could easily have been expressed in a single verse; it spreads over three.[[/hl]] The length itself registers how deeply the uncertainty troubles him." },
        { k: "concept", t: "[[hl]]He surrenders totally — Kṛṣṇa alone can answer this and clear the confusion.[[/hl]] The same posture as 2.7, and it is what qualifies him to receive the answer." }
      ],
      terms: ["saṁśaya", "chettā"],
      refs: ["Gītā 2.7"],
      tags: ["Surrender", "Doubt", "Teacher–student"]
    },

    {
      n: 40, topic: 6, speaker: "Kṛṣṇa",
      dev: "पार्थ नैवेह नामुत्र विनाशस्तस्य विद्यते ।\nन हि कल्याणकृत्कश्चिद्दुर्गतिं तात गच्छति ॥",
      iast: "pārtha naiveha nāmutra vināśastasya vidyate\nna hi kalyāṇakṛtkaściddurgatiṁ tāta gacchati",
      tr: "Pārtha, neither here nor even hereafter is there destruction for him; verily none who does good, O beloved, comes to grief.",
      gist: "The answer, and it is unequivocal: no effort in this direction is ever lost.",
      points: [
        { k: "concept", t: "[[hl]]The denial is doubled — neither here nor hereafter[[/hl]] — answering directly the 'fallen from both' of verse 38." },
        { k: "note", t: "[[hl]]{{sk}}Tāta{{/sk}} 'O beloved' or 'dear child' is a term of affection[[/hl]], and Kṛṣṇa uses it only here in the Gītā. The register shifts to reassurance." }
      ],
      terms: ["kalyāṇakṛt", "durgati", "tāta"],
      refs: ["Gītā 6.38"],
      tags: ["Effort", "Teacher–student", "Sādhanā"]
    },
    {
      n: "41-42", topic: 6, speaker: "Kṛṣṇa",
      dev: "प्राप्य पुण्यकृतां लोकानुषित्वा शाश्वतीः समाः ।\nशुचीनां श्रीमतां गेहे योगभ्रष्टोऽभिजायते ॥\nअथवा योगिनामेव कुले भवति धीमताम् ।\nएतद्धि दुर्लभतरं लोके जन्म यदीदृशम् ॥",
      iast: "prāpya puṇyakṛtāṁ lokānuṣitvā śāśvatīḥ samāḥ\nśucīnāṁ śrīmatāṁ gehe yogabhraṣṭo'bhijāyate\nathavā yogināmeva kule bhavati dhīmatām\netaddhi durlabhataraṁ loke janma yadīdṛśam",
      tr: "Having attained to the worlds of the righteous and having dwelt there for eternal years, he who has fallen from yoga is born in the home of the pure and wealthy. Or he is born into a family of wise yogīs only; verily, a birth such as this is very difficult to obtain in this world.",
      gist: "The Law of Karma applied with mathematical precision — vāsanās determine the next environment.",
      points: [
        { k: "concept", t: "[[hl]]These possibilities follow directly from the Law of Karma, based on the principle of cause and effect, which functions with mathematical precision.[[/hl]] Unfulfilled vāsanās cause rebirth; [[hl]]the nature and texture of those vāsanās — the effect of all past actions — then become the cause determining the home and environment of the next birth.[[/hl]]" },
        { k: "concept", t: "Two grades are named, and the second is better: [[hl]]a home of the pure and prosperous, or — more rarely — a family of wise yogīs, which the verse calls very difficult to obtain.[[/hl]]" }
      ],
      terms: ["yogabhraṣṭa", "puṇyakṛt", "karma", "vāsanā"],
      refs: [],
      tags: ["Law of causation", "Reincarnation", "Vāsanā", "Effort"]
    },
    {
      n: 43, topic: 6, speaker: "Kṛṣṇa",
      dev: "तत्र तं बुद्धिसंयोगं लभते पौर्वदेहिकम् ।\nयतते च ततो भूयः संसिद्धौ कुरुनन्दन ॥",
      iast: "tatra taṁ buddhisaṁyogaṁ labhate paurvadehikam\nyatate ca tato bhūyaḥ saṁsiddhau kurunandana",
      tr: "There, united with the knowledge acquired in his former body, he strives more than before for perfection, O Kurunandana.",
      gist: "Spiritual effort has a cumulative effect — from experience to experience, and from birth to birth.",
      points: [
        { k: "concept", t: "[[hl]]Spiritual efforts are never lost. They have a cumulative effect from experience to experience, even from birth to birth.[[/hl]] The seeker recovers the knowledge of his former body and, in the conducive company of wise yogīs, strives even harder." },
        { k: "concept", t: "[[hl]]And the advancement itself stimulates further enthusiasm and determination[[/hl]] — the process compounds." },
        { k: "note", t: "{{sk}}Kurunandana{{/sk}} 'son of the Kurus' — [[hl]]Kṛṣṇa is inspiring Arjuna, a member of that pre-eminent family, to live up to its greatness[[/hl]]." }
      ],
      terms: ["buddhisaṁyoga", "paurvadehika", "saṁsiddhi", "kurunandana"],
      refs: [],
      tags: ["Effort", "Reincarnation", "Sādhanā", "Names as meaning"]
    },
    {
      n: 44, topic: 6, speaker: "Kṛṣṇa",
      dev: "पूर्वाभ्यासेन तेनैव ह्रियते ह्यवशोऽपि सः ।\nजिज्ञासुरपि योगस्य शब्दब्रह्मातिवर्तते ॥",
      iast: "pūrvābhyāsena tenaiva hriyate hyavaśo'pi saḥ\njijñāsurapi yogasya śabdabrahmātivartate",
      tr: "By that former practice alone, he is borne irresistibly. Even wishing to know yoga he goes beyond śabdabrahman (word-Brahman).",
      gist: "Sound is the subtlest idol — closest of all perceivable things to Brahman.",
      points: [
        { k: "concept", t: "[[hl]]So fully prepared is he by past practice and present environment that his mere determination to get there brings about union with the Self.[[/hl]]" },
        { k: "concept", t: "Why sound is chosen: [[hl]]Brahman is a transcendental ideal that the senses cannot perceive, the mind cannot feel, the intellect cannot conceive. A seeker needs a symbol, a known idol, to reach the unknown ideal.[[/hl]] Idols range from gross to subtle — [[hl]]a stone image in a temple is gross, fire is subtler, and sound is the subtlest of all, because only one sense organ can contact it.[[/hl]] It is therefore the closest perceivable thing to Brahman, and serves best as the idol." },
        { k: "concept", t: "[[hl]]{{sk}}Śabdabrahman{{/sk}} may also refer to the Vedas, which have brilliantly indicated the indescribable Brahman in words. On reaching Realisation the seeker transcends even those words and merges with Brahman itself.[[/hl]]" }
      ],
      terms: ["śabdabrahman", "pūrvābhyāsa", "jijñāsu", "pratīka"],
      refs: ["Vedas"],
      tags: ["Meditation", "Symbolism", "Realisation", "Scripture"]
    },
    {
      n: 45, topic: 6, speaker: "Kṛṣṇa",
      dev: "प्रयत्नाद्यतमानस्तु योगी संशुद्धकिल्बिषः ।\nअनेकजन्मसंसिद्धस्ततो याति परां गतिम् ॥",
      iast: "prayatnādyatamānastu yogī saṁśuddhakilbiṣaḥ\nanekajanmasaṁsiddhastato yāti parāṁ gatim",
      tr: "But the yogī striving with assiduity, completely purified of sins, perfected through many births, then reaches the supreme Goal.",
      gist: "'Many births' — and who the phrase is actually aimed at.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Anekajanma{{/sk}} 'many births' has left many religious practitioners with the impression that enlightenment is impossibly remote — but Kṛṣṇa's repeated assurances elsewhere do not corroborate that.[[/hl]] True seekers with determined effort can gain realisation here and now." },
        { k: "concept", t: "[[hl]]The phrase seems rather to address those who wrongly believe they can gain enlightenment without adequate effort, or through some supernatural influence.[[/hl]]" },
        { k: "concept", t: "And a correction of arithmetic: [[hl]]the pessimistic seeker counts the 'manifold births' as beginning from the present incarnation. A Vedāntin, knowing that many births have gone before, treats the present incarnation as the last of them.[[/hl]]" }
      ],
      terms: ["anekajanma", "prayatna", "kilbiṣa", "parā gati"],
      refs: ["Gītā 6.28"],
      tags: ["Effort", "Reincarnation", "Sādhanā", "Realisation"]
    },
    {
      n: 46, topic: 6, speaker: "Kṛṣṇa",
      dev: "तपस्विभ्योऽधिको योगी ज्ञानिभ्योऽपि मतोऽधिकः ।\nकर्मिभ्यश्चाधिको योगी तस्माद्योगी भवार्जुन ॥",
      iast: "tapasvibhyo'dhiko yogī jñānibhyo'pi mato'dhikaḥ\nkarmibhyaścādhiko yogī tasmādyogī bhavārjuna",
      tr: "The yogī is deemed superior to the ascetics, superior to even the wise and superior to performers of action; therefore be a yogī O Arjuna.",
      gist: "The danger the chapter ends on: becoming attached to your own spiritual practice.",
      points: [
        { k: "concept", t: "[[hl]]The three words {{sk}}karmī{{/sk}}, {{sk}}tapasvī{{/sk}} and {{sk}}jñānī{{/sk}} here refer to those who follow the paths of action, devotion and knowledge but who are *not* yogīs.[[/hl]]" },
        { k: "concept", t: "[[hl]]The failure is the same in each case: seekers become attached to their practices and forget their ultimate goal.[[/hl]] A {{sk}}karmī{{/sk}}, enjoying his service to humanity, becomes completely involved in it and ceases to move towards the Self. A {{sk}}tapasvī{{/sk}} gets caught up in his vows and worship and their pleasing emotions. A {{sk}}jñānī{{/sk}} revels in the study of and reflection on scripture and finds contentment there." },
        { k: "concept", t: "[[hl]]All three follow their paths as ends in themselves rather than as means to the ultimate end. The yogī does not fall prey to the enchantment of spiritual practice[[/hl]] — he maintains detachment towards it and pursues the goal single-pointedly. The others stagnate in their respective courses." }
      ],
      terms: ["tapasvī", "jñānī", "karmī", "yogī", "yuj"],
      refs: [],
      tags: ["Sādhanā", "Detachment", "Ideal", "Two paths"]
    },
    {
      n: 47, topic: 6, speaker: "Kṛṣṇa",
      dev: "योगिनामपि सर्वेषां मद्गतेनान्तरात्मना ।\nश्रद्धावान्भजते यो मां स मे युक्ततमो मतः ॥",
      iast: "yogināmapi sarveṣāṁ madgatenāntarātmanā\nśraddhāvānbhajate yo māṁ sa me yuktatamo mataḥ",
      tr: "And of all yogīs, he who, with the inner self absorbed in Me, worships Me with śraddhā (faith) he is considered by Me to be wholly united.",
      gist: "The final ranking — and it introduces devotion, which is where the next chapters go.",
      points: [
        { k: "concept", t: "[[hl]]Verse 46 ranked the yogī above the other three; this verse ranks among yogīs themselves — and the criterion is the inner self absorbed in the Self, with {{sk}}śraddhā{{/sk}}.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Yuktatama{{/sk}} — the superlative of {{sk}}yukta{{/sk}}, 'most wholly united'.[[/hl]] The chapter that began by defining the yukta ends by naming the highest degree of it." },
        { k: "note", t: "[[hl]]The introduction of {{sk}}bhajate{{/sk}} 'worships' and {{sk}}śraddhā{{/sk}} at the close points forward[[/hl]] — the chapters that follow turn from the technique of meditation to devotion and the nature of the Being meditated upon." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे ध्यानयोगो नाम षष्ठोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the sixth chapter entitled 'The Yoga of Meditation'."
        }
      ],
      terms: ["yuktatama", "śraddhā", "antarātmā", "bhakti"],
      refs: ["Upaniṣads"],
      tags: ["Devotion", "Śraddhā", "Sādhanā", "Realisation"]
    }
  ]
};
