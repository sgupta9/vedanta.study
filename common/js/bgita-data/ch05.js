/* ============================================================
   Bhagavad Gītā — Chapter 5 : Karma Sannyāsa Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[5] = {
  n: 5,
  title: "The Yoga of Renunciation of Action",
  devTitle: "कर्मसंन्यासयोगः",
  iastTitle: "Karmasannyāsayogaḥ",
  verseCount: 29,

  intro: [
    "Having practised the {{sk}}yajñas{{/sk}} of Chapter 4 and gained wisdom, a seeker sheds his vāsanās and develops dispassion. He enters [[hl]]a state of renunciation — the essential prerequisite for practising meditation[[/hl]]. This chapter covers exactly that stage, preliminary to the meditation and realisation of Chapter 6.",
    "The chapter's organising insight is a [[hl]]three-stage ladder of the seeker[[/hl]]. One who embarks with vāsanās intact is a {{sk}}yogī{{/sk}}. Through karma yoga he sheds the bulk of them, becomes dispassionate, and is then a {{sk}}sannyāsī{{/sk}}. Following the Path of Knowledge the sannyāsī practises contemplation and meditation until he reaches realisation and becomes a {{sk}}jñānī{{/sk}}. [[hl]]Yoga and sannyāsa are not two paths but two stretches of one path[[/hl]] — which is Kṛṣṇa's answer to Arjuna's opening question.",
    "Topic II then runs the three stages past the same question — how does each relate to action? — and gets three different answers: [[hl]]the jñānī is a silent witness, the sannyāsī is a lotus leaf in water, the yogī works for self-purification[[/hl]]."
  ],

  topics: [
    { t: "Yogī (active), sannyāsī (ascetic) and jñānī (enlightened)", r: "1–7" },
    { t: "How they relate to action", r: "8–12" },
    { t: "State of supreme Being", r: "13–19" },
    { t: "Renunciation precedes meditation and Realisation", r: "20–29" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Arjuna",
      dev: "संन्यासं कर्मणां कृष्ण पुनर्योगं च शंससि ।\nयच्छ्रेय एतयोरेकं तन्मे ब्रूहि सुनिश्चितम् ॥",
      iast: "sannyāsaṁ karmaṇāṁ kṛṣṇa punaryogaṁ ca śaṁsasi\nyacchreya etayorekaṁ tanme brūhi suniścitam",
      tr: "O Kṛṣṇa, you praise renunciation of action and again yoga (path of action); tell me conclusively which of the two is better.",
      gist: "Arjuna asks the same question he asked at 3.1 — and it is the same confusion, not yet cleared.",
      points: [
        { k: "idea", t: "He raised a near-identical question at 3.1–2: if you consider knowledge superior to action, why engage me in this terrible action? [[hl]]Kṛṣṇa answered with the Path of Action in great detail — and Arjuna is still confused.[[/hl]] Should he act or practise renunciation?" },
        { k: "concept", t: "The answer that follows is a sequence, not a choice. [[hl]]A seeker begins as a {{sk}}yogī{{/sk}}; shedding vāsanās through karma yoga he becomes introverted and takes up jñāna yoga as a {{sk}}sannyāsī{{/sk}}; through meditation he becomes a {{sk}}jñānī{{/sk}}.[[/hl]] Verses 1–7 deal with these three states." }
      ],
      terms: ["sannyāsa", "yoga", "śreyas"],
      refs: ["Gītā 3.1", "Gītā 3.2"],
      tags: ["Jñāna & Karma", "Two paths", "Teacher–student"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "संन्यासः कर्मयोगश्च निःश्रेयसकरावुभौ ।\nतयोस्तु कर्मसंन्यासात्कर्मयोगो विशिष्यते ॥",
      iast: "sannyāsaḥ karmayogaśca niḥśreyasakarāvubhau\ntayostu karmasannyāsātkarmayogo viśiṣyate",
      tr: "Both renunciation and yoga of action lead to supreme Bliss; but of the two yoga of action is superior to renunciation of action.",
      gist: "An apparent contradiction — the lower state declared superior to the higher — and it resolves on who is being addressed.",
      points: [
        { k: "concept", t: "[[hl]]The declaration seems to contradict the concepts themselves.[[/hl]] Action is a physical expression of the gross personality; renunciation a mature state of the subtle personality. The state of renunciation *is* superior. How then can action be superior to it?" },
        { k: "concept", t: "The resolution is that Kṛṣṇa is speaking to a particular man. [[hl]]Arjuna was a man of action, an extrovert. Only an introvert can effectively withdraw from the world.[[/hl]] Arjuna's many desires propelled him helplessly into constant action — so for him the Path of Action is superior." },
        { k: "concept", t: "The structural reason: [[hl]]renunciation is an *effect* of selfless action dedicated to a higher cause. Renunciation follows right action — one cannot practise renunciation directly.[[/hl]] Following the path of action produces the effect of renunciation, reduces desires and quietens the mind." },
        { k: "note", t: "So action, renunciation and meditation are [[hl]]three stages of the same path leading to {{sk}}samādhi{{/sk}}[[/hl]] — and in that sense both genuinely lead to supreme Bliss." }
      ],
      terms: ["niḥśreyasa", "karma yoga", "sannyāsa", "samādhi"],
      refs: [],
      tags: ["Two paths", "Renunciation", "Karma yoga", "Svadharma"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "ज्ञेयः स नित्यसंन्यासी यो न द्वेष्टि न काङ्क्षति ।\nनिर्द्वन्द्वो हि महाबाहो सुखं बन्धात्प्रमुच्यते ॥",
      iast: "jñeyaḥ sa nityasannyāsī yo na dveṣṭi na kāṅkṣati\nnirdvandvo hi mahābāho sukhaṁ bandhātpramucyate",
      tr: "He should be known as a perpetual sannyāsī (ascetic) who neither hates nor desires; for, free from the pairs of opposites, O Mahābāho, he is easily set free from bondage.",
      gist: "The bondage is self-inflicted, and it runs from the toys of childhood to the worries of old age.",
      points: [
        { k: "concept", t: "[[hl]]An advanced sannyāsī has almost no desires; the few that remain relate only to the final goal.[[/hl]] Consequently likes and dislikes no longer agitate him, and the pairs of opposites no longer plague him." },
        { k: "concept", t: "The pairs harass most people at all three levels: [[hl]]heat and cold, health and sickness at the physical; joy and sorrow, love and hatred at the emotional; honour and dishonour, knowledge and ignorance at the intellectual.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — a lifetime of self-inflicted bondage",
          t: "[[hl]]In childhood people bind themselves to toys and games and lose themselves completely in play. Grown into adults, their passions shackle them — lust, wealth, family, power, status grip them throughout adult life. Reaching old age they find themselves riddled with attachments and worries.[[/hl]]\n\nThey never find a moment of peace and happiness in all their lives. [[hl]]A sannyāsī is one who has freed himself from this self-inflicted bondage.[[/hl]]"
        }
      ],
      terms: ["nityasannyāsī", "nirdvandva", "dvandva", "rāga", "dveṣa"],
      refs: [],
      tags: ["Renunciation", "Pairs of opposites", "Attachment", "Likes & dislikes"]
    },
    {
      n: 4, topic: 1, speaker: "Kṛṣṇa",
      dev: "सांख्ययोगौ पृथग्बालाः प्रवदन्ति न पण्डिताः ।\nएकमप्यास्थितः सम्यगुभयोर्विन्दते फलम् ॥",
      iast: "sāṅkhyayogau pṛthagbālāḥ pravadanti na paṇḍitāḥ\nekamapyāsthitaḥ samyagubhayorvindate phalam",
      tr: "Children, not the wise, speak of sāṅkhya and yoga as different; he who is duly established in one obtains the fruit of both.",
      gist: "'Children' — and the word is chosen with affection, not contempt.",
      points: [
        { k: "concept", t: "[[hl]]Yoga and sannyāsa do not indicate two different paths. They are two stages of the same path[[/hl]] — differing in degree, not in kind. Those lacking spiritual knowledge see no interrelation and consider them separate." },
        { k: "concept", t: "[[hl]]Calling the ignorant 'children' speaks of the beauty and grandeur of the preceptor.[[/hl]] Masters who have risen to great spiritual heights have an overall objective view and feel nothing but love and compassion for all. [[hl]]Just as a parent looks at his children expecting inevitable growth in due course, so the great masters viewed the ignorant as spiritual children[[/hl]] — with the hope that they too would grow to understand." }
      ],
      terms: ["sāṅkhya", "yoga", "bāla", "paṇḍita"],
      refs: [],
      tags: ["Two paths", "Teacher–student", "Gradual growth"]
    },
    {
      n: 5, topic: 1, speaker: "Kṛṣṇa",
      dev: "यत्सांख्यैः प्राप्यते स्थानं तद्योगैरपि गम्यते ।\nएकं सांख्यं च योगं च यः पश्यति स पश्यति ॥",
      iast: "yatsāṅkhyaiḥ prāpyate sthānaṁ tadyogairapi gamyate\nekaṁ sāṅkhyaṁ ca yogaṁ ca yaḥ paśyati sa paśyati",
      tr: "That state which is reached by the sāṅkhyas is reached by the yogīs also; he who sees sāṅkhya and yoga as one, he sees.",
      gist: "Two kinds of people, two sets of instruments — and one destination.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yogīs{{/sk}} are active people who use their {{sk}}karma indriyas{{/sk}}, the organs of action, more for their evolution. {{sk}}Sāṅkhyas{{/sk}} are contemplative and use their {{sk}}jñāna indriyas{{/sk}}, the organs of perception, more.[[/hl]]" },
        { k: "concept", t: "[[hl]]The yogīs are engaged in action in the earlier part of the path; the sannyāsīs absorbed in contemplation and meditation in the latter part.[[/hl]] The wise see the whole sequence — action to renunciation to realisation — and that is what 'he sees' means." }
      ],
      terms: ["karma indriya", "jñāna indriya", "sāṅkhya"],
      refs: [],
      tags: ["Two paths", "Body–Mind–Intellect", "Jñāna & Karma"]
    },
    {
      n: 6, topic: 1, speaker: "Kṛṣṇa",
      dev: "संन्यासस्तु महाबाहो दुःखमाप्तुमयोगतः ।\nयोगयुक्तो मुनिर्ब्रह्म नचिरेणाधिगच्छति ॥",
      iast: "sannyāsastu mahābāho duḥkhamāptumayogataḥ\nyogayukto munirbrahma nacireṇādhigacchati",
      tr: "But renunciation, O Mahābāho, is hard to attain without yoga (action); a sage, well established in yoga, attains Brahman ere long.",
      gist: "One word — nacireṇa, 'not long' — settles a question people get wrong in both directions.",
      points: [
        { k: "concept", t: "Two opposite errors about the time involved. [[hl]]Some see the path as unending and believe innumerable incarnations must pass before one can even aspire to Brahman — that is pessimism. Others, ignorant of the effort involved, believe it can be had easily and quickly.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Nacireṇa{{/sk}} 'not long' is the correction: having done the prerequisite work in yoga and sannyāsa, it will not take an indefinitely long period.[[/hl]] An earnest and determined seeker who puts in the necessary effort can realise the Self quite easily. [[hl]]Those lacking determination will wait indefinitely.[[/hl]]" },
        { k: "note", t: "The verse reads as encouragement — [[hl]]Kṛṣṇa urging the advanced seeker to put in that extra effort[[/hl]] rather than settling into the sannyāsī's comfort." }
      ],
      terms: ["nacireṇa", "muni", "brahman", "ayoga"],
      refs: [],
      tags: ["Renunciation", "Sādhanā", "Effort", "Two paths"]
    },
    {
      n: 7, topic: 1, speaker: "Kṛṣṇa",
      dev: "योगयुक्तो विशुद्धात्मा विजितात्मा जितेन्द्रियः ।\nसर्वभूतात्मभूतात्मा कुर्वन्नपि न लिप्यते ॥",
      iast: "yogayukto viśuddhātmā vijitātmā jitendriyaḥ\nsarvabhūtātmabhūtātmā kurvannapi na lipyate",
      tr: "He who is united by yoga, who has purified and conquered the self, subdued his senses, who realises his Self as the Self in all beings, is not tainted although acting.",
      gist: "The jñānī described — and the sequence of adjectives maps the three bodies.",
      points: [
        { k: "concept", t: "[[hl]]'Purified' means freed from vāsanās — the state of vāsanā-lessness.[[/hl]] And the sequence 'subdued his senses, conquered the self, purified the self' [[hl]]indicates transcendence of the gross, subtle and causal bodies in turn[[/hl]]." },
        { k: "concept", t: "[[hl]]The one Self in all creatures is the same. The heterogeneous variety of beings results from the one homogeneous Self functioning through a heterogeneous variety of material equipments.[[/hl]] Bodies, minds and intellects differ; the Self in all of them is one — like the same electricity lighting different kinds of bulbs. [[hl]]A jñānī sees the unity in the diversity.[[/hl]]" },
        { k: "story", t: "He acts selflessly, having nothing to gain or lose, without the least ego or egocentric desire — so his actions produce no vāsanās. [[hl]]Like a bird flying, he leaves no trace.[[/hl]]" }
      ],
      terms: ["viśuddhātmā", "vijitātmā", "jitendriya", "vāsanā", "sthūla śarīra", "sūkṣma śarīra", "kāraṇa śarīra"],
      refs: [],
      tags: ["Realisation", "Oneness", "Three bodies", "Vāsanā"]
    },

    {
      n: "8-9", topic: 2, speaker: "Kṛṣṇa",
      dev: "नैव किञ्चित्करोमीति युक्तो मन्येत तत्त्ववित् ।\nपश्यञ्शृण्वन्स्पृशञ्जिघ्रन्नश्नन्गच्छन्स्वपञ्श्वसन् ॥\nप्रलपन्विसृजन्गृह्णन्नुन्मिषन्निमिषन्नपि ।\nइन्द्रियाणीन्द्रियार्थेषु वर्तन्त इति धारयन् ॥",
      iast: "naiva kiñcitkaromīti yukto manyeta tattvavit\npaśyañśṛṇvanspṛśañjighrannaśnangacchansvapañśvasan\npralapanvisṛjangṛhṇannunmiṣannimiṣannapi\nindriyāṇīndriyārtheṣu vartanta iti dhārayan",
      tr: "The knower of Truth, united with Self, thinks \u201cI do nothing at all\u201d: seeing, hearing, touching, smelling, eating, going, sleeping, breathing, speaking, releasing, seizing, opening and closing (the eyes) — he is convinced, \u201cThe senses move among the sense objects.\u201d",
      gist: "The jñānī's relation to action — and the catalogue of thirteen verbs is deliberately exhaustive.",
      points: [
        { k: "concept", t: "[[hl]]The list covers the waking, dream and deep-sleep states, and all three main activities of life[[/hl]] — receipt of stimuli by the organs of perception, reaction within, and response by the organs of action. Nothing is left outside it." },
        { k: "concept", t: "[[hl]]The Self is the enlivening principle in the eye which enables it to see — but the Self does not see.[[/hl]] It enlivens the mind to feel and the intellect to think, but does not feel or think. [[hl]]Only body, mind and intellect function.[[/hl]] A Self-realised person plays exactly the role of the Self." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the light in the projector",
          t: "[[hl]]The light in a projector is the primeval source of everything that happens on the screen. But it remains a silent witness, a {{sk}}sākṣī{{/sk}}, to a tragedy or a comedy projected by it.[[/hl]] It claims no responsibility for the multifold activity taking place, nor is it in the least affected by it.\n\n[[hl]]Similarly the Self is the primeval cause of all action, bears no responsibility for it, and is unaffected by it. It maintains absolute objectivity to everything, everywhere.[[/hl]]"
        }
      ],
      terms: ["tattvavit", "sākṣī", "yukta", "indriya"],
      refs: [],
      tags: ["Witness", "Actionlessness", "Three states of consciousness", "Realisation"]
    },
    {
      n: 10, topic: 2, speaker: "Kṛṣṇa",
      dev: "ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः ।\nलिप्यते न स पापेन पद्मपत्रमिवाम्भसा ॥",
      iast: "brahmaṇyādhāya karmāṇi saṅgaṁ tyaktvā karoti yaḥ\nlipyate na sa pāpena padmapatramivāmbhasā",
      tr: "He who, dedicating his actions to Brahman, acts abandoning attachment, is not tainted by sin as a lotus leaf by water.",
      gist: "The sannyāsī's relation to action — and the lotus leaf carries three separate points, not one.",
      points: [
        { k: "concept", t: "[[hl]]The sannyāsī's mind, being attached to the Self, has become detached from the affairs of the world.[[/hl]] He dedicates all activity — physical, mental, intellectual — to attaining the supreme Self." },
        { k: "concept", t: "The governing principle: [[hl]]'As you think so you become' remains an inevitable law of life.[[/hl]] Continuing to focus attention on the Self in and through all activity, he soon reaches it." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the lotus leaf",
          t: "[[hl]]A lotus leaf is born, lives and dies in water. Yet in its entire life it never gets wet — its greasy surface detaches it from the water. It is simultaneously both in and out of water. And it remains ever exposed to the sun above.[[/hl]]\n\nAll three details apply. The sannyāsī [[hl]]is born, lives and dies in this world but remains totally detached from it; his focus on the Self separates him from it; and his attention stays ever turned to Brahman above[[/hl]] — detaching him from worldly perceptions, emotions and thoughts."
        }
      ],
      terms: ["padmapatra", "saṅga", "pāpa", "brahman"],
      refs: [],
      tags: ["Renunciation", "Detachment", "Symbolism", "Sin"]
    },
    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "कायेन मनसा बुद्ध्या केवलैरिन्द्रियैरपि ।\nयोगिनः कर्म कुर्वन्ति सङ्गं त्यक्त्वात्मशुद्धये ॥",
      iast: "kāyena manasā buddhyā kevalairindriyairapi\nyoginaḥ karma kurvanti saṅgaṁ tyaktvātmaśuddhaye",
      tr: "The yogīs, having abandoned attachment, perform action merely by the senses, body, mind and intellect for self-purification.",
      gist: "The yogī's relation to action — his goal is not yet realisation but purification.",
      points: [
        { k: "concept", t: "[[hl]]The yogī treads the earlier part of the path and has self-purification as his goal, which will eventually culminate in realisation.[[/hl]]" },
        { k: "concept", t: "The contrast: [[hl]]people attached to their equipments indulge freely in the objects of their desires, and so acquire more vāsanās which stain the personality. They are indifferent to self-purification.[[/hl]]" },
        { k: "concept", t: "[[hl]]The yogī realises the evil of attachment to his equipments and their functionings, and uses his senses, body, mind and intellect objectively to pursue his spiritual goal[[/hl]] — without involvement in the body's perceptions, the mind's emotions, or the intellect's thoughts." }
      ],
      terms: ["ātmaśuddhi", "saṅga", "yogī"],
      refs: [],
      tags: ["Karma yoga", "Purification", "Detachment", "Body–Mind–Intellect"]
    },
    {
      n: 12, topic: 2, speaker: "Kṛṣṇa",
      dev: "युक्तः कर्मफलं त्यक्त्वा शान्तिमाप्नोति नैष्ठिकीम् ।\nअयुक्तः कामकारेण फले सक्तो निबध्यते ॥",
      iast: "yuktaḥ karmaphalaṁ tyaktvā śāntimāpnoti naiṣṭhikīm\nayuktaḥ kāmakāreṇa phale sakto nibadhyate",
      tr: "The yukta (united one) having abandoned the fruit of action, attains eternal peace; the ayukta (non-united), impelled by desire and attached to fruit, is bound.",
      gist: "Even the desire for realisation must eventually be let go of — that is the sting in this verse.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yukta{{/sk}} — one united to the Self or attempting to unite with it. {{sk}}Ayukta{{/sk}} — the prefix 'a' functioning as 'non' does in English: one who discards the Self and runs after the world.[[/hl]]" },
        { k: "concept", t: "The yukta's progression: [[hl]]he begins by fixing an unselfish ideal; as he advances the ideal rises and the lower ones drop off; finally he attunes to the highest ideal, Self-realisation.[[/hl]]" },
        { k: "concept", t: "And then the demanding turn: [[hl]]at this stage too he must not crave the fruit of his action — namely Self-realisation itself. By abandoning his anxiety for the fruit of Realisation and continuing in his pursuit, he reaches eternal peace.[[/hl]]" }
      ],
      terms: ["yukta", "ayukta", "naiṣṭhikī śānti", "karmaphala"],
      refs: ["Gītā 2.47"],
      tags: ["Detachment from fruit", "Ideal", "Peace", "Desire"]
    },

    {
      n: 13, topic: 3, speaker: "Kṛṣṇa",
      dev: "सर्वकर्माणि मनसा संन्यस्यास्ते सुखं वशी ।\nनवद्वारे पुरे देही नैव कुर्वन्न कारयन् ॥",
      iast: "sarvakarmāṇi manasā sannyasyāste sukhaṁ vaśī\nnavadvāre pure dehī naiva kurvanna kārayan",
      tr: "Mentally renouncing all actions and self-controlled, the embodied rests happily in the city of nine gates neither even acting nor causing to act.",
      gist: "The body as a nine-gated city, with the Self living in it as a resident who owns nothing.",
      points: [
        { k: "concept", t: "[[hl]]The nine gates are the nine apertures of the physical body: two eyes, two nostrils, two ears, mouth, genital organ and anus.[[/hl]] The Self resides in the body like a person living in a city of nine gates, and the jñānī, identifying with the Self, remains a witness to all that passes through them." },
        { k: "concept", t: "[[hl]]The renunciation is mental, and it is complete.[[/hl]] Terrestrial objects and beings have no value for him; he rests within his body in absolute peace. [[hl]]Living in complete fulfilment, he finds no need to act himself or to cause others to act.[[/hl]]" },
        { k: "story", t: "The comparison again: [[hl]]imagine a waker re-entering his erstwhile dream. After waking he feels no concern for the happenings in the dream.[[/hl]] So the jñānī, awakened to the fourth plane, is totally detached from this world." },
        { k: "note", t: "The nine-gated city metaphor [[hl]]originates in the Upaniṣads[[/hl]], not with the Gītā." }
      ],
      terms: ["navadvāra", "dehī", "vaśī", "turīya"],
      refs: ["Śvetāśvatara Upaniṣad", "Gītā 4.18"],
      tags: ["Symbolism", "Witness", "Realisation", "Renunciation"]
    },
    {
      n: 14, topic: 3, speaker: "Kṛṣṇa",
      dev: "न कर्तृत्वं न कर्माणि लोकस्य सृजति प्रभुः ।\nन कर्मफलसंयोगं स्वभावस्तु प्रवर्तते ॥",
      iast: "na kartṛtvaṁ na karmāṇi lokasya sṛjati prabhuḥ\nna karmaphalasaṁyogaṁ svabhāvastu pravartate",
      tr: "The Lord creates neither doership nor actions nor the union with fruit of action for the world; but nature manifests itself.",
      gist: "Same petrol, different engines — that is the whole of why beings differ.",
      points: [
        { k: "concept", t: "[[hl]]The Self is neither the actor nor the action nor responsible for the fruit. In Its presence alone everything happens, but It remains a silent witness.[[/hl]]" },
        { k: "concept", t: "[[hl]]Beings manifest according to their own basic nature.[[/hl]] A tiger is ferocious and destructive; a lamb passive and gentle; human beings range from totally destructive to perfectly gentle." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — petrol and horsepower",
          t: "Ātman is like petrol, the prime source of all movement in cars, and so can be called the 'lord' of all cars — [[hl]]yet petrol has nothing to do with motion or its result, does not determine the destination, and has no interest in it[[/hl]].\n\nNow extend it. [[hl]]Horsepower manifests differently in each car depending on the engine design: a powerful engine runs with great power and speed, a weak one gives a poor performance — but the same petrol is the prime source of both.[[/hl]]\n\nSo the natures and equipments of beings differ. [[hl]]Ātman does not. It is neither powerful nor weak. It is neutral, one and the same in all beings.[[/hl]]"
        }
      ],
      terms: ["kartṛtva", "prabhu", "svabhāva", "sākṣī"],
      refs: ["Gītā 4.11"],
      tags: ["Actionlessness", "Self / Ātman", "Witness", "Free will"]
    },
    {
      n: 15, topic: 3, speaker: "Kṛṣṇa",
      dev: "नादत्ते कस्यचित्पापं न चैव सुकृतं विभुः ।\nअज्ञानेनावृतं ज्ञानं तेन मुह्यन्ति जन्तवः ॥",
      iast: "nādatte kasyacitpāpaṁ na caiva sukṛtaṁ vibhuḥ\najñānenāvṛtaṁ jñānaṁ tena muhyanti jantavaḥ",
      tr: "The Lord accepts neither the sin nor even the virtue of anyone; knowledge is veiled by ignorance, beings are thereby deluded.",
      gist: "The screen is not burnt by the fire projected on it.",
      points: [
        { k: "concept", t: "[[hl]]Brahman is the substratum for all activity, sinful or virtuous, yet has neither sin nor virtue.[[/hl]]" },
        { k: "concept", t: "The consequence of not knowing this: [[hl]]the ignorant superimpose the nature and qualities of actions upon the immaculate Brahman and make God responsible for everything.[[/hl]] Anything good, they thank God for his benevolence; anything bad, they consider a punishment. [[hl]]They do not realise that Brahman has absolutely no attributes — all attributes belong only to the equipments.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the cinema screen",
          t: "[[hl]]Brahman is like the screen in a movie theatre. The projection falls on the substratum, the screen — but though it is the base of all movies, the screen has nothing to do with what is projected on it.[[/hl]]\n\n[[hl]]There may be a great conflagration or a torrential flood shown on it. But the screen gets neither burnt nor wet.[[/hl]] It remains always unaffected by whatever takes place on it."
        }
      ],
      terms: ["vibhu", "sukṛta", "pāpa", "ajñāna", "adhyāsa"],
      refs: [],
      tags: ["Brahman", "Substratum", "Ignorance", "Symbolism"]
    },
    {
      n: 16, topic: 3, speaker: "Kṛṣṇa",
      dev: "ज्ञानेन तु तदज्ञानं येषां नाशितमात्मनः ।\nतेषामादित्यवज्ज्ञानं प्रकाशयति तत्परम् ॥",
      iast: "jñānena tu tadajñānaṁ yeṣāṁ nāśitamātmanaḥ\nteṣāmādityavajjñānaṁ prakāśayati tatparam",
      tr: "But in whom ignorance is destroyed by knowledge, in them knowledge reveals the Supreme like the sun.",
      gist: "Two images — dawn before sunrise, and moss on a lake — and the second is the practical one.",
      points: [
        { k: "concept", t: "[[hl]]Intense darkness, however long it has existed, vanishes with the first ray of light.[[/hl]] However deep and long-lasting your ignorance, it disappears with the advent of knowledge." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — Aruṇa, the dawn",
          t: "[[hl]]In Hindu mythology Aruṇa served as charioteer of the sun-god. {{sk}}Aruṇa{{/sk}} means dawn — and dawn dispels the darkness even before the sun rises.[[/hl]] After much light has already pervaded the earth, the sun suddenly appears on the horizon.\n\nThe same happens within. [[hl]]As you gain knowledge through study and reflection, your doubts clear; your worries, anxieties, all the stress and strain of life disappear *even before* you attain realisation.[[/hl]] Then, delusion cleared, Ātman suddenly reveals Itself."
        },
        {
          k: "story", label: "Illustration — the moss on the lake",
          t: "[[hl]]Ignorance masks your Divinity like a green mantle of moss covering a lake. Push the moss aside and the crystal-clear water appears. Pull your hand away and the mantle covers it again.[[/hl]]\n\n[[hl]]To reveal the clear water permanently one must remove the moss little by little.[[/hl]] As you take a little out the mantle becomes thinner; continue consistently and you clear the entire lake.\n\n[[hl]]Many ill-informed people adopt temporary ways of clearing the moss — but such methods only push it aside. At best they provide solace for a while.[[/hl]] Only taking in knowledge of the Self, as the scriptures teach, removes the veil."
        }
      ],
      terms: ["aruṇa", "ajñāna", "jñāna", "āditya"],
      refs: ["Purāṇic tradition"],
      tags: ["Knowledge & wisdom", "Ignorance", "Sādhanā", "Gradual growth"]
    },
    {
      n: 17, topic: 3, speaker: "Kṛṣṇa",
      dev: "तद्बुद्धयस्तदात्मानस्तन्निष्ठास्तत्परायणाः ।\nगच्छन्त्यपुनरावृत्तिं ज्ञाननिर्धूतकल्मषाः ॥",
      iast: "tadbuddhayastadātmānastanniṣṭhāstatparāyaṇāḥ\ngacchantyapunarāvṛttiṁ jñānanirdhūtakalmaṣāḥ",
      tr: "With mind and intellect established in That, with That as the supreme goal, they, whose sins have been dispelled by knowledge, reach a state of no return.",
      gist: "Verses 17, 18 and 19 describe the same state with reference to past, present and future.",
      points: [
        { k: "concept", t: "[[hl]]This verse speaks of the enlightened person's *past*; the next two his present and future.[[/hl]] The past is what has been dispelled — the accumulated sins." },
        { k: "concept", t: "[[hl]]'Sins' again means the mental agitations caused by unfulfilled vāsanās.[[/hl]] Through multifold past lives a person acquires vāsanās; all of them together determine his present life, and if not exhausted they determine future reincarnations." },
        { k: "concept", t: "[[hl]]With the exhaustion of vāsanās the agitations cease and the cycle of birth and death ends — no more reincarnations.[[/hl]] That is the 'state of no return'." }
      ],
      terms: ["apunarāvṛtti", "kalmaṣa", "vāsanā", "tatparāyaṇa"],
      refs: [],
      tags: ["Liberation", "Vāsanā", "Reincarnation", "Sin"]
    },
    {
      n: 18, topic: 3, speaker: "Kṛṣṇa",
      dev: "विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि ।\nशुनि चैव श्वपाके च पण्डिताः समदर्शिनः ॥",
      iast: "vidyāvinayasampanne brāhmaṇe gavi hastini\nśuni caiva śvapāke ca paṇḍitāḥ samadarśinaḥ",
      tr: "The wise view equally a brāhmaṇa endowed with learning and humility, a cow, an elephant, a dog and even an outcaste.",
      gist: "Five examples chosen to span the entire range of living beings — not a random list.",
      points: [
        { k: "concept", t: "[[hl]]The five are chosen to represent the whole range.[[/hl]] The two human extremes: a brāhmaṇa endowed with spiritual knowledge and humility, the highest quality of human being; and an outcaste, the most spiritually ignorant. The three animals then cover the rest of living creation." },
        { k: "concept", t: "[[hl]]Sages absorbed in the Self see the Self everywhere — to them the Self alone exists, nothing else.[[/hl]] The equal vision is not a moral effort but a consequence of that seeing." },
        { k: "note", t: "Note that the brāhmaṇa is qualified by [[hl]]{{sk}}vidyā{{/sk}} and {{sk}}vinaya{{/sk}} — learning *and* humility[[/hl]], not by birth. Consistent with 4.13, where caste follows guṇa and action." }
      ],
      terms: ["samadarśī", "vidyā", "vinaya", "brāhmaṇa", "śvapāka"],
      refs: ["Gītā 4.13"],
      tags: ["Oneness", "Equal vision", "Caste & guṇa", "Realisation"]
    },
    {
      n: 19, topic: 3, speaker: "Kṛṣṇa",
      dev: "इहैव तैर्जितः सर्गो येषां साम्ये स्थितं मनः ।\nनिर्दोषं हि समं ब्रह्म तस्माद्ब्रह्मणि ते स्थिताः ॥",
      iast: "ihaiva tairjitaḥ sargo yeṣāṁ sāmye sthitaṁ manaḥ\nnirdoṣaṁ hi samaṁ brahma tasmādbrahmaṇi te sthitāḥ",
      tr: "Even here birth is overcome by those whose mind rests in evenness; Brahman is indeed spotless and equal, therefore they are established in Brahman.",
      gist: "'Even here' — the conquest happens in this life, not after it.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Ihaiva{{/sk}} 'even here' asserts {{sk}}jīvanmukti{{/sk}} — liberation in this very life[[/hl]], as 2.72 did at the close of Chapter 2." },
        { k: "concept", t: "The logic is precise: [[hl]]Brahman is {{sk}}nirdoṣa{{/sk}} spotless and {{sk}}sama{{/sk}} equal. So one whose mind rests in evenness has taken on the very quality of Brahman — and therefore is established in Brahman.[[/hl]] Evenness is not merely a virtue; it is a likeness to Reality." }
      ],
      terms: ["sāmya", "nirdoṣa", "sarga", "jīvanmukti"],
      refs: ["Gītā 2.72"],
      tags: ["Equanimity", "Brahman", "Liberation", "Equal vision"]
    },

    {
      n: 20, topic: 4, speaker: "Kṛṣṇa",
      dev: "न प्रहृष्येत्प्रियं प्राप्य नोद्विजेत्प्राप्य चाप्रियम् ।\nस्थिरबुद्धिरसम्मूढो ब्रह्मविद् ब्रह्मणि स्थितः ॥",
      iast: "na prahṛṣyetpriyaṁ prāpya nodvijetprāpya cāpriyam\nsthirabuddhirasammūḍho brahmavid brahmaṇi sthitaḥ",
      tr: "With steady intellect established in Brahman, the undeluded knower of Brahman neither rejoices on obtaining what is pleasant nor grieves on obtaining what is unpleasant.",
      gist: "The equanimity of 5.19 stated in its practical form.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Sthirabuddhi{{/sk}} steady intellect is the operative phrase[[/hl]] — the same resolute, single intellect of 2.41, now permanently settled rather than intermittently exercised." },
        { k: "note", t: "As at 2.56, this is [[hl]]not the absence of feeling but the absence of being overthrown by it[[/hl]]. The pleasant and unpleasant still arrive; they no longer determine the state of the man." }
      ],
      terms: ["sthirabuddhi", "brahmavid", "asammūḍha"],
      refs: ["Gītā 2.41", "Gītā 2.56"],
      tags: ["Equanimity", "Intellect", "Realisation"]
    },
    {
      n: 21, topic: 4, speaker: "Kṛṣṇa",
      dev: "बाह्यस्पर्शेष्वसक्तात्मा विन्दत्यात्मनि यत्सुखम् ।\nस ब्रह्मयोगयुक्तात्मा सुखमक्षयमश्नुते ॥",
      iast: "bāhyasparśeṣvasaktātmā vindatyātmani yatsukham\nsa brahmayogayuktātmā sukhamakṣayamaśnute",
      tr: "Unattached to external contacts one finds the happiness that is in the Self; uniting oneself to Brahman by yoga one attains eternal bliss.",
      gist: "Two kinds of happiness are being compared, and only one of them is akṣaya — undiminishing.",
      points: [
        { k: "concept", t: "[[hl]]The key word is {{sk}}akṣaya{{/sk}}, 'undiminishing'[[/hl]] — which is precisely what contact-born pleasure is not, as the next verse demonstrates." },
        { k: "concept", t: "[[hl]]The happiness is found {{sk}}ātmani{{/sk}}, 'in the Self' — not produced, but found, because it was already there.[[/hl]] Detachment from external contact is what makes it noticeable." }
      ],
      terms: ["akṣaya", "bāhyasparśa", "brahmayoga", "asaktātmā"],
      refs: [],
      tags: ["Happiness", "Detachment", "Self / Ātman"]
    },
    {
      n: 22, topic: 4, speaker: "Kṛṣṇa",
      dev: "ये हि संस्पर्शजा भोगा दुःखयोनय एव ते ।\nआद्यन्तवन्तः कौन्तेय न तेषु रमते बुधः ॥",
      iast: "ye hi saṁsparśajā bhogā duḥkhayonaya eva te\nādyantavantaḥ kaunteya na teṣu ramate budhaḥ",
      tr: "For, the enjoyments that are born of contacts are only wombs of sorrow; they have a beginning and an end, O Kaunteya, the wise one does not rejoice in them.",
      gist: "Two stigmas in contact-born pleasure: it diminishes, and it can be lost before it diminishes.",
      points: [
        { k: "concept", t: "[[hl]]First stigma — diminishing value, ending in neutralisation.[[/hl]] A person first derives pleasure from alcohol; with continuous indulgence he loses it; he increases the intake to regain it; eventually he consumes large quantities and derives no pleasure at all — [[hl]]yet continues, because withdrawal now gives pain. Indulgence brings no joy while abstinence brings sorrow.[[/hl]]" },
        { k: "concept", t: "[[hl]]That state is neutralisation.[[/hl]] It is like being neutralised to the use of your eyes or arms: they provide no pleasure per se, but their absence would cause great misery. [[hl]]People spend enormous time and effort fulfilling desires only to reap displeasure in the end.[[/hl]]" },
        { k: "concept", t: "[[hl]]Second stigma — the object may be lost before the pleasure diminishes.[[/hl]] Both the individual and the object are subject to change. If the mind changes, he no longer enjoys that object; if the object changes, the pleasure content changes. Either way the enjoyment is lost." },
        { k: "concept", t: "There is also the compounding effect: [[hl]]external seeking fans the flames of desire, leading to greater sorrow — which is why it is called a harbinger of sorrow[[/hl]], not merely a disappointment." }
      ],
      terms: ["duḥkhayoni", "saṁsparśaja", "bhoga", "budha"],
      refs: [],
      tags: ["Desire", "Happiness", "Attachment", "Sense control"]
    },
    {
      n: 23, topic: 4, speaker: "Kṛṣṇa",
      dev: "शक्नोतीहैव यः सोढुं प्राक्शरीरविमोक्षणात् ।\nकामक्रोधोद्भवं वेगं स युक्तः स सुखी नरः ॥",
      iast: "śaknotīhaiva yaḥ soḍhuṁ prākśarīravimokṣaṇāt\nkāmakrodhodbhavaṁ vegaṁ sa yuktaḥ sa sukhī naraḥ",
      tr: "He who is able to withstand even here, before liberation from the body, the force arising from desire and anger, he is a yogī, he is a happy man.",
      gist: "The middle path stated exactly: go along with your desires, but never let one become a vega.",
      points: [
        { k: "concept", t: "[[hl]]You can never be free from desires until realisation.[[/hl]] So the verse is not about eliminating them but about handling them intelligently in the meantime." },
        { k: "concept", t: "Both extremes fail. [[hl]]Unintelligent indulgence leads to loss of enjoyment and sorrow (verses 21–22). Complete abstinence and withdrawal results in suppression and repression — you become frustrated and agitated.[[/hl]]" },
        { k: "concept", t: "[[hl]]The instruction: go along with your desires, only making sure they do not develop into a {{sk}}vega{{/sk}} — a force, lust, greed, avarice, craving.[[/hl]]" },
        { k: "concept", t: "[[hl]]Only your intellect can hold back that development — and it does so by directing desires into the form of an aim, ambition or aspiration.[[/hl]] Desires then metamorphose into a well-planned goal, an ideal. [[hl]]If the intellect loses control, they develop momentum and become uncontrollable craving.[[/hl]]" }
      ],
      terms: ["vega", "kāma", "krodha", "yukta"],
      refs: ["Gītā 5.21", "Gītā 5.22", "Gītā 2.62"],
      tags: ["Desire", "Intellect", "Middle path", "Ideal"]
    },
    {
      n: 24, topic: 4, speaker: "Kṛṣṇa",
      dev: "योऽन्तःसुखोऽन्तरारामस्तथान्तर्ज्योतिरेव यः ।\nस योगी ब्रह्मनिर्वाणं ब्रह्मभूतोऽधिगच्छति ॥",
      iast: "yo'ntaḥsukho'ntarārāmastathāntarjyotireva yaḥ\nsa yogī brahmanirvāṇaṁ brahmabhūto'dhigacchati",
      tr: "He who is happy within, who rejoices within, who is illumined within, that yogī alone, becoming Brahman, gains the bliss of Brahman.",
      gist: "'Within' three times — one for each level at which the world holds you.",
      points: [
        { k: "concept", t: "[[hl]]The threefold repetition of {{sk}}anta{{/sk}} 'within' calls for withdrawal of the mind's preoccupation with body, mind and intellect in turn[[/hl]] — the world lures you with physical, emotional and intellectual fascinations, and each has to be met." },
        { k: "concept", t: "The mechanism is the law already stated at 5.10: [[hl]]'As you think so you become' is the basic principle of attachment. Fix attention on the world and you become attached to the world; shift the focus to the Self and you develop attachment to the Self.[[/hl]]" },
        { k: "note", t: "[[hl]]This verse addresses advanced seekers and internal {{sk}}sādhanā{{/sk}}; the next turns to external sādhanā for the less advanced.[[/hl]]" }
      ],
      terms: ["antaḥsukha", "antarārāma", "antarjyoti", "brahmanirvāṇa", "sādhanā"],
      refs: ["Gītā 5.10"],
      tags: ["Introversion", "Happiness", "Brahman", "Sādhanā"]
    },
    {
      n: 25, topic: 4, speaker: "Kṛṣṇa",
      dev: "लभन्ते ब्रह्मनिर्वाणमृषयः क्षीणकल्मषाः ।\nछिन्नद्वैधा यतात्मानः सर्वभूतहिते रताः ॥",
      iast: "labhante brahmanirvāṇamṛṣayaḥ kṣīṇakalmaṣāḥ\nchinnadvaidhā yatātmānaḥ sarvabhūtahite ratāḥ",
      tr: "Sages attain the bliss of Brahman whose sins have been destroyed, whose dualities are destroyed, who are self-controlled, who revel in the welfare of all beings.",
      gist: "External sādhanā: self-control, and work for the welfare of all beings.",
      points: [
        { k: "concept", t: "[[hl]]The world is nothing but a play of endless pairs of opposites[[/hl]] — wealth and poverty, heat and cold, health and disease, pleasure and pain, joy and sorrow, knowledge and ignorance." },
        { k: "concept", t: "[[hl]]The victimisation is caused by likes and dislikes: people bearing strong ones suffer more, because they clash more forcefully with the dualities.[[/hl]] A self-controlled person exercises the power of his intellect over them — his intellectual judgement overrides his particular preferences in every action." },
        { k: "concept", t: "[[hl]]Such a person maintains suzerainty over the pairs of opposites and no longer acts sinfully[[/hl]] — 'sins' again being the agitations caused by indiscriminate, impulsive action." },
        { k: "concept", t: "[[hl]]They revel in the welfare of all beings because they see their own Self in all beings.[[/hl]] The service follows from the vision, not from a resolution to be good." }
      ],
      terms: ["kalmaṣa", "dvandva", "rāga", "dveṣa", "sarvabhūtahita"],
      refs: [],
      tags: ["Self-control", "Pairs of opposites", "Service", "Oneness"]
    },
    {
      n: 26, topic: 4, speaker: "Kṛṣṇa",
      dev: "कामक्रोधवियुक्तानां यतीनां यतचेतसाम् ।\nअभितो ब्रह्मनिर्वाणं वर्तते विदितात्मनाम् ॥",
      iast: "kāmakrodhaviyuktānāṁ yatīnāṁ yatacetasām\nabhito brahmanirvāṇaṁ vartate viditātmanām",
      tr: "For those who are freed from desire and anger, who are self-controlled, who have subdued their mind completely, who have realised the Self, the bliss of Brahman resides in them.",
      gist: "The verse that hands over to Chapter 6 — everything so far has been preparation for meditation.",
      points: [
        { k: "concept", t: "[[hl]]Extroverts spend their lifetime running after the world to satisfy desires and quench anger. Introverts possess relatively few of either[[/hl]], are self-controlled at the level of both body and mind, and gain absolute control through meditation." },
        { k: "concept", t: "The structural note that closes the topic: [[hl]]meditation takes you on the last portion of the journey to Reality — but you cannot plunge directly into it without adequate preparation of the mind.[[/hl]]" },
        { k: "concept", t: "[[hl]]From Chapter 3 through to the end of this chapter, the whole text has been building the self-control necessary for meditation. Chapter 6, {{sk}}Dhyāna Yoga{{/sk}}, provides the final phase.[[/hl]]" }
      ],
      terms: ["yati", "yatacetas", "viditātmā", "brahmanirvāṇa", "dhyāna"],
      refs: [],
      tags: ["Meditation", "Self-control", "Introversion", "Desire"]
    },
    {
      n: "27-28", topic: 4, speaker: "Kṛṣṇa",
      dev: "स्पर्शान्कृत्वा बहिर्बाह्यांश्चक्षुश्चैवान्तरे भ्रुवोः ।\nप्राणापानौ समौ कृत्वा नासाभ्यन्तरचारिणौ ॥\nयतेन्द्रियमनोबुद्धिर्मुनिर्मोक्षपरायणः ।\nविगतेच्छाभयक्रोधो यः सदा मुक्त एव सः ॥",
      iast: "sparśānkṛtvā bahirbāhyāṁścakṣuścaivāntare bhruvoḥ\nprāṇāpānau samau kṛtvā nāsābhyantaracāriṇau\nyatendriyamanobuddhirmunirmokṣaparāyaṇaḥ\nvigatecchābhayakrodho yaḥ sadā mukta eva saḥ",
      tr: "Shutting out external contacts and fixing the gaze as though between the eyebrows, equalising the flow of incoming and outgoing breaths in the nostrils; having the senses, mind and intellect controlled, with liberation as the goal, the sage, free from desire, anger and fear, is verily liberated forever.",
      gist: "The procedural details of meditation — posture, breath, gaze — and each has a reason.",
      points: [
        { k: "concept", t: "[[hl]]Meditation is the art of maintaining the mind in sharp focus upon one chosen thought to the exclusion of all others. The strategy is to converge the mind to a single-pointed thought and ultimately crush that last thought out of existence.[[/hl]]" },
        { k: "concept", t: "Why external contacts must be shut out first: [[hl]]a mind full of desires and agitations cannot even concentrate, much less meditate.[[/hl]] Desires are reduced by controlling senses, mind and intellect through the three yogas — which is what the preceding chapters have been for." },
        { k: "concept", t: "[[hl]]Posture: sit with the legs folded forming a maximum base, back and neck erect, muscles relaxed.[[/hl]]" },
        { k: "concept", t: "[[hl]]Breath: equalise the flow of outgoing and incoming breaths in the nostrils. Proper regulation of breath is conducive to mental equanimity.[[/hl]]" },
        { k: "concept", t: "[[hl]]Gaze: place the concentration between the eyebrows. This directs the gaze slightly upwards, symbolising devotion — and a mind turned upwards develops devotion, which is itself conducive to meditation.[[/hl]] With a detached and devoted mind, meditate upon the Self." }
      ],
      terms: ["dhyāna", "prāṇa", "apāna", "mokṣaparāyaṇa", "bhrūmadhya"],
      refs: ["Gītā 2.53"],
      tags: ["Meditation", "Technique", "Sense control", "Devotion"]
    },
    {
      n: 29, topic: 4, speaker: "Kṛṣṇa",
      dev: "भोक्तारं यज्ञतपसां सर्वलोकमहेश्वरम् ।\nसुहृदं सर्वभूतानां ज्ञात्वा मां शान्तिमृच्छति ॥",
      iast: "bhoktāraṁ yajñatapasāṁ sarvalokamaheśvaram\nsuhṛdaṁ sarvabhūtānāṁ jñātvā māṁ śāntimṛcchati",
      tr: "Having known Me as the enjoyer of sacrifices and austerities, the supreme Lord of all worlds, the friend of all beings, he attains peace.",
      gist: "Three descriptions of the Self, and the last one — 'friend' — carries the whole contrast with the world.",
      points: [
        { k: "concept", t: "[[hl]]Enjoyer of {{sk}}yajña{{/sk}} and {{sk}}tapas{{/sk}}.[[/hl]] Yajña is work done in a spirit of service and sacrifice for a higher ideal; [[hl]]{{sk}}tapas{{/sk}} is conserving and directing your energy to the achievement of that ideal.[[/hl]] Both require an ideal to be fixed first — limited ideals directed to the welfare of the world, the one absolute ideal being Self-realisation. [[hl]]The more you direct energy towards an ideal, the more peace you command — so the Self is the enjoyer of both.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Maheśvara{{/sk}}, supreme Lord of all worlds.[[/hl]] Every person experiences three worlds — of the waker, the dreamer and the deep-sleeper. [[hl]]The Self is the pure Consciousness supporting all three; without it none of the three could be experienced. It controls and commands all states of consciousness.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Suhṛd{{/sk}}, friend of all beings.[[/hl]] A friend gives comfort, solace, happiness; an enemy gives discomfort, trouble, sorrow. [[hl]]That marks the difference between the Self and this world: those who run after objects and beings meet stress, strain and sorrow; the few who gain knowledge of the Self attain eternal peace.[[/hl]]" }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे कर्मसंन्यासयोगो नाम पञ्चमोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the fifth chapter entitled 'The Yoga of Renunciation of Action'."
        }
      ],
      terms: ["yajña", "tapas", "maheśvara", "suhṛd", "śānti"],
      refs: ["Upaniṣads"],
      tags: ["Ideal", "Three states of consciousness", "Peace", "Self / Ātman"]
    }
  ]
};
