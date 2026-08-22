/* ============================================================
   Bhagavad Gītā — Chapter 12 : Bhakti Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[12] = {
  n: 12,
  title: "The Yoga of Devotion",
  devTitle: "भक्तियोगः",
  iastTitle: "Bhaktiyogaḥ",
  verseCount: 20,

  intro: [
    "Arjuna opens with the question that has always divided worshippers: [[hl]]should one worship God with a form, or as the formless Reality?[[/hl]] Kṛṣṇa upholds both, and explains what each is for — one caters to the devotional seeker, the other to the intellectual.",
    "The chapter's most practical passage is verses 8–11, [[hl]]a descending ladder of spiritual practice[[/hl]]. Meditation is given first, as the śāstras always give the subtlest first. Then: if you cannot do that, practise; if you cannot practise, work for My sake; if you cannot even do that, fulfil your desires but renounce anxiety for their fruit. [[hl]]No seeker is left without a rung he can reach.[[/hl]]",
    "The last eight verses list [[hl]]the thirty-five qualities of a {{sk}}bhakta{{/sk}}[[/hl]]. The point of the list is a definition by demonstration: [[hl]]devotion to God is not blind faith, routine prayer or mechanical ritual[[/hl]] — it is the unfolding of these qualities in a person."
  ],

  topics: [
    { t: "Form and formless worship", r: "1–5" },
    { t: "Progressive ways to reach God", r: "6–12" },
    { t: "Thirty-five qualities of a bhakta — devotee of God", r: "13–20" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Arjuna",
      dev: "एवं सततयुक्ता ये भक्तास्त्वां पर्युपासते ।\nये चाप्यक्षरमव्यक्तं तेषां के योगवित्तमाः ॥",
      iast: "evaṁ satatayuktā ye bhaktāstvāṁ paryupāsate\nye cāpyakṣaramavyaktaṁ teṣāṁ ke yogavittamāḥ",
      tr: "Thus, those ever steadfast devotees who worship You and also those who worship the Imperishable, the Unmanifest, which of these are best versed in yoga?",
      gist: "The question itself reveals which of the two Arjuna belongs to.",
      points: [
        { k: "concept", t: "[[hl]]Arjuna's question reveals his lack of understanding of the art of god-symbolism. A symbol is a known idol representing the unknown Ideal.[[/hl]] It helps those who cannot directly conceive God." },
        { k: "story", t: "[[hl]]An idol serves one to identify with the Ideal just as a national flag helps a citizen identify with his nation. Few can develop national consciousness without symbolic aids such as a flag or anthem.[[/hl]] Similarly the masses find it difficult to develop God-consciousness without an idol." },
        { k: "concept", t: "[[hl]]That Arjuna even asks about the relative superiority of the two proves his own need for a manifested form.[[/hl]] He has not advanced to the stature of the introverted seeker who can directly conceive the unmanifest Brahman." },
        { k: "note", t: "{{sk}}Evam{{/sk}} 'thus' refers back to the last two verses of Chapter 11, which prepared seekers with steadfast devotion to pursue the path." }
      ],
      terms: ["akṣara", "avyakta", "yogavittama", "pratīka"],
      refs: ["Gītā 11.54", "Gītā 11.55"],
      tags: ["Worship", "Symbolism", "Devotion", "Teacher–student"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "मय्यावेश्य मनो ये मां नित्ययुक्ता उपासते ।\nश्रद्धया परयोपेतास्ते मे युक्ततमा मताः ॥",
      iast: "mayyāveśya mano ye māṁ nityayuktā upāsate\nśraddhayā parayopetāste me yuktatamā matāḥ",
      tr: "Those ever steadfast (devotees) who, fixing mind on Me, worship Me endowed with supreme śraddhā (faith), them do I consider best in yoga.",
      gist: "'Me mata' — Kṛṣṇa marks this as his opinion, not an eternal truth.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Me mata{{/sk}} means 'my opinion'. Kṛṣṇa makes it clear that this declaration is His opinion and not an eternal truth.[[/hl]]" },
        { k: "concept", t: "[[hl]]Eternal truths comprise Vedānta, the philosophical content of the Vedas, applicable to all periods of time and unchanging. Great masters imparted those portions which best served their particular audience in their time and place[[/hl]] — and such teaching forms their opinion, which later takes the shape of a religion. [[hl]]Kṛṣṇa distinguishes the two.[[/hl]]" },
        { k: "note", t: "[[hl]]The advice is directed to Arjuna in particular, not to the world at large.[[/hl]] Kṛṣṇa considers Arjuna more devotional, and answers accordingly." }
      ],
      terms: ["mata", "śraddhā", "yuktatama", "upāsanā"],
      refs: ["Gītā 3.31"],
      tags: ["Devotion", "Method of teaching", "Śraddhā", "Scripture"]
    },
    {
      n: "3-4", topic: 1, speaker: "Kṛṣṇa",
      dev: "ये त्वक्षरमनिर्देश्यमव्यक्तं पर्युपासते ।\nसर्वत्रगमचिन्त्यं च कूटस्थमचलं ध्रुवम् ॥\nसंनियम्येन्द्रियग्रामं सर्वत्र समबुद्धयः ।\nते प्राप्नुवन्ति मामेव सर्वभूतहिते रताः ॥",
      iast: "ye tvakṣaramanirdeśyamavyaktaṁ paryupāsate\nsarvatragamacintyaṁ ca kūṭasthamacalaṁ dhruvam\nsaṁniyamyendriyagrāmaṁ sarvatra samabuddhayaḥ\nte prāpnuvanti māmeva sarvabhūtahite ratāḥ",
      tr: "Those, indeed, who worship the Imperishable, Indefinable, Unmanifest, Omnipresent, Unthinkable, Unchanging, Immovable and Eternal. Having well restrained the group of senses, regarding everything equally, rejoicing in the welfare of all beings, they also reach Me.",
      gist: "Eight pointers for the formless meditation — each ruling out one way of being finite.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Akṣaram{{/sk}} Imperishable — the substratum upon which this perishable world exists. All things perish; the Reality supporting them exists forever. {{sk}}Anirdeśyam{{/sk}} Indefinable — language can define anything with properties, and the Reality has none.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Avyaktam{{/sk}} Unmanifest — objects are perceived by the senses, emotions felt by the mind, thoughts conceived by the intellect; the transcendental Reality is beyond all three.[[/hl]] {{sk}}Sarvatragam{{/sk}} Omnipresent — pervading waking, dream and deep sleep, and extending beyond them." },
        { k: "concept", t: "[[hl]]{{sk}}Acintyam{{/sk}} Unthinkable — thinking is confined to objects of thought. When Consciousness illumines an object you become conscious of it and the thought is formed. Consciousness without objects therefore has no thoughts.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Kūṭastham{{/sk}} Unchanging — body, mind and intellect and their contents all change; the Ātman that enlivens them remains the same. {{sk}}Acalam{{/sk}} Immovable — an object can only move from where it is to where it is not, and there is nowhere Brahman is not. {{sk}}Dhruvam{{/sk}} Eternal — Brahman supported the past world, supports the present and will support the future.[[/hl]]" },
        { k: "concept", t: "[[hl]]Note that verse 4 supplies the *prerequisites*: physical discipline (restraining the senses), intellectual discipline (regarding everything equally — perceiving the Unity in diversity), and mental discipline (rejoicing in the welfare of all beings).[[/hl]] Only so disciplined can the introvert use these terms to meditate." }
      ],
      terms: ["akṣara", "anirdeśya", "avyakta", "sarvatraga", "acintya", "kūṭastha", "acala", "dhruva"],
      refs: ["Gītā 2.24", "Gītā 2.25"],
      tags: ["Brahman", "Meditation", "Worship", "Body–Mind–Intellect"]
    },
    {
      n: 5, topic: 1, speaker: "Kṛṣṇa",
      dev: "क्लेशोऽधिकतरस्तेषामव्यक्तासक्तचेतसाम् ।\nअव्यक्ता हि गतिर्दुःखं देहवद्भिरवाप्यते ॥",
      iast: "kleśo'dhikatarasteṣāmavyaktāsaktacetasām\navyaktā hi gatirduḥkhaṁ dehavadbhiravāpyate",
      tr: "Greater is their difficulty whose minds are set on the Unmanifest, for the goal, the Unmanifest, is hard for the embodied to reach.",
      gist: "One word — 'embodied' — identifies exactly who finds the formless path hard.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Dehavadbhiḥ{{/sk}} 'the embodied' indicates the category of persons who find formless worship difficult: those whose attention centres around their body, who are attached to and involved in it.[[/hl]] Extroverts, preoccupied with the affairs of the world." },
        { k: "concept", t: "[[hl]]They can hardly conceive the transcendental Reality without a symbol to represent It. Hence spiritual initiates take to worship through a form[[/hl]] — and as they advance, become introvert and contemplative, they qualify to meditate on the formless." },
        { k: "note", t: "[[hl]]Kṛṣṇa states the difficulty and leaves the choice with Arjuna.[[/hl]] Nothing here says the formless path is inferior — only that it is harder for one still identified with the body." }
      ],
      terms: ["kleśa", "dehavat", "avyakta"],
      refs: ["Gītā 12.1"],
      tags: ["Worship", "Introversion", "Symbolism", "Gradual growth"]
    },

    {
      n: "6-7", topic: 2, speaker: "Kṛṣṇa",
      dev: "ये तु सर्वाणि कर्माणि मयि संन्यस्य मत्पराः ।\nअनन्येनैव योगेन मां ध्यायन्त उपासते ॥\nतेषामहं समुद्धर्ता मृत्युसंसारसागरात् ।\nभवामि नचिरात्पार्थ मय्यावेशितचेतसाम् ॥",
      iast: "ye tu sarvāṇi karmāṇi mayi sannyasya matparāḥ\nananyenaiva yogena māṁ dhyāyanta upāsate\nteṣāmahaṁ samuddhartā mṛtyusaṁsārasāgarāt\nbhavāmi nacirātpārtha mayyāveśitacetasām",
      tr: "But those who worship Me, renouncing all actions in Me, regarding Me as supreme, meditating on Me with single-pointed yoga — for those whose minds are set on Me, I become ere long, O Pārtha, the deliverer from the ocean of death-bound saṁsāra (mundane existence).",
      gist: "The three disciplines that make a mind fit for the meditation of verse 8.",
      points: [
        { k: "concept", t: "[[hl]]The three disciplines relate to the three levels of the personality: the seeker directs all the actions of his body towards Self-unfoldment; his mind surrenders to the Self; his intellect reflects and contemplates upon It.[[/hl]]" },
        { k: "concept", t: "[[hl]]These exercises enable him to drop the bulk of his vāsanās. His mind then becomes detached from the affairs of the world and he develops the spirit of renunciation that qualifies him for meditation.[[/hl]]" },
        { k: "concept", t: "[[hl]]Your original nature, being the Self, is absolute peace and bliss. All your action, emotion and thought will not rest content until you regain it. Consciously or unconsciously you are drawn towards your absolute Being.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Nacirāt{{/sk}} 'ere long' — the same reassurance as at 5.6 and 6.28.[[/hl]]" }
      ],
      terms: ["sannyasya", "matpara", "ananya yoga", "saṁsāra", "vāsanā"],
      refs: ["Gītā 5.6", "Gītā 6.28"],
      tags: ["Sādhanā", "Body–Mind–Intellect", "Devotion", "Liberation"]
    },
    {
      n: 8, topic: 2, speaker: "Kṛṣṇa",
      dev: "मय्येव मन आधत्स्व मयि बुद्धिं निवेशय ।\nनिवसिष्यसि मय्येव अत ऊर्ध्वं न संशयः ॥",
      iast: "mayyeva mana ādhatsva mayi buddhiṁ niveśaya\nnivasiṣyasi mayyeva ata ūrdhvaṁ na saṁśayaḥ",
      tr: "Fix your mind on Me alone, place your intellect in Me; you shall then no doubt live in Me alone henceforth.",
      gist: "The highest rung, given first — meditation, and what happens when the chant dies away.",
      points: [
        { k: "concept", t: "[[hl]]The strategy of meditation is to converge the mind to single-pointed concentration upon a {{sk}}mantra{{/sk}} until it merges with the Self.[[/hl]] The intellect sets the mind upon the Self and directs it to chant the word-symbol; the mind is thus held in a single thought." },
        { k: "concept", t: "[[hl]]In the final state the chant is reduced to mental whispers and allowed to die away in silence. In that Silence the mind becomes extinct because the thought-flow has ceased. The intellect too vanishes, because there remains nothing for it to be aware of. The pure Self alone exists.[[/hl]]" },
        { k: "concept", t: "[[hl]]But the mind must be relatively free from desire to reach this state. A desire-ridden mind remains preoccupied with the external world[[/hl]] — hence the preparatory practice of the three yogas in verses 6 and 7." }
      ],
      terms: ["mantra", "dhyāna", "buddhi", "manas"],
      refs: ["Gītā 2.53", "Gītā 6.25"],
      tags: ["Meditation", "Technique", "Intellect", "Silence"]
    },
    {
      n: 9, topic: 2, speaker: "Kṛṣṇa",
      dev: "अथ चित्तं समाधातुं न शक्नोषि मयि स्थिरम् ।\nअभ्यासयोगेन ततो मामिच्छाप्तुं धनञ्जय ॥",
      iast: "atha cittaṁ samādhātuṁ na śaknoṣi mayi sthiram\nabhyāsayogena tato māmicchāptuṁ dhanañjaya",
      tr: "If you are unable to fix your mind steadily on Me, then seek to reach Me by abhyāsa yoga (yoga of practice), O Dhanañjaya.",
      gist: "The second rung — and the instruction includes knowing when to go back down.",
      points: [
        { k: "concept", t: "[[hl]]In keeping with the style of the śāstras, Kṛṣṇa gave the subtlest sādhanā first in verse 8, and now recommends three further sādhanās in descending order of superiority.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Abhyāsa yoga{{/sk}} means the seeker must persist in uniting with the Self through meditation *and* the earlier preparatory disciplines[[/hl]] — repeating the methods of verses 6, 7 and 8." },
        { k: "concept", t: "[[hl]]The practical instruction: in meditation the mind slips into other thoughts and strays; use the intellect to pull it back. But when the mind is not fully prepared it will elude the intellect's grasp entirely — and then you must revert to the preparatory disciplines until you render your mind meditation-worthy.[[/hl]]" }
      ],
      terms: ["abhyāsa yoga", "citta", "samādhāna"],
      refs: ["Gītā 6.35", "Gītā 8.8"],
      tags: ["Sādhanā", "Meditation", "Effort", "Technique"]
    },
    {
      n: 10, topic: 2, speaker: "Kṛṣṇa",
      dev: "अभ्यासेऽप्यसमर्थोऽसि मत्कर्मपरमो भव ।\nमदर्थमपि कर्माणि कुर्वन्सिद्धिमवाप्स्यसि ॥",
      iast: "abhyāse'pyasamartho'si matkarmaparamo bhava\nmadarthamapi karmāṇi kurvansiddhimavāpsyasi",
      tr: "If you are incapable of even abhyāsa (practice) regard My action as supreme; even by performing actions for My sake you shall attain Perfection.",
      gist: "The third rung — working for His sake, illustrated by the ambassador.",
      points: [
        { k: "concept", t: "[[hl]]Working for His sake means surrendering everything to the Lord. Oblate all your actions unto Him. Function according to His will. Fit yourself in as a part of the whole cosmos.[[/hl]] [[hl]]Be an instrument in the orchestra of life — attune to the overall rhythm of living, and let not your personal interests disturb the melody.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the ambassador",
          t: "[[hl]]An ambassador surrenders his personality to the nation. He dedicates all his actions to it. He does not let personal interests interfere with the country's overall plan or programme.[[/hl]]\n\nSimilarly, dedicate yourself completely unto the Lord and perform all actions for His sake. [[hl]]You shall then attain Perfection.[[/hl]]"
        }
      ],
      terms: ["matkarmaparama", "madartha", "siddhi"],
      refs: ["Gītā 3.9", "Gītā 9.27"],
      tags: ["Karma yoga", "Surrender", "Sādhanā", "Work & vocation"]
    },
    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "अथैतदप्यशक्तोऽसि कर्तुं मद्योगमाश्रितः ।\nसर्वकर्मफलत्यागं ततः कुरु यतात्मवान् ॥",
      iast: "athaitadapyaśakto'si kartuṁ madyogamāśritaḥ\nsarvakarmaphalatyāgaṁ tataḥ kuru yatātmavān",
      tr: "If you are unable to do even this, then taking refuge in the union with Me, renounce the fruits of all actions, self-controlled.",
      gist: "The lowest rung — fulfil your desires, but keep the goal in view and drop the craving for results.",
      points: [
        { k: "concept", t: "[[hl]]Verse 10 asked the seeker to act for His sake rather than merely fulfilling personal desires — a practice only those with fewer desires can follow.[[/hl]]" },
        { k: "concept", t: "[[hl]]Kṛṣṇa now advises devotees with more desires to fulfil their desires but keep the goal of Self-realisation always in mind — not craving the fruit of desire-ridden action.[[/hl]] [[hl]]While fulfilling desires, keep the Self as your goal and not the mere fruit of action.[[/hl]]" },
        { k: "concept", t: "[[hl]]Whenever your mind drifts towards the fruits, bring it back to your Ideal. Renounce the terrestrial fruits for the transcendental Self.[[/hl]] Exercising self-control in this way, you will spiritually evolve." }
      ],
      terms: ["karmaphalatyāga", "yatātmavān", "madyoga"],
      refs: ["Gītā 2.47", "Gītā 12.10"],
      tags: ["Detachment from fruit", "Sādhanā", "Ideal", "Desire"]
    },
    {
      n: 12, topic: 2, speaker: "Kṛṣṇa",
      dev: "श्रेयो हि ज्ञानमभ्यासाज्ज्ञानाद्ध्यानं विशिष्यते ।\nध्यानात्कर्मफलत्यागस्त्यागाच्छान्तिरनन्तरम् ॥",
      iast: "śreyo hi jñānamabhyāsājjñānāddhyānaṁ viśiṣyate\ndhyānātkarmaphalatyāgastyāgācchāntiranantaram",
      tr: "Better indeed is knowledge than practice; better than knowledge is meditation; (better) than meditation is renunciation of the fruit of action; peace immediately follows renunciation.",
      gist: "A verse of apparent contradictions — each one dissolving on a closer look at the word.",
      points: [
        { k: "concept", t: "[[hl]]'Knowledge better than practice' reverses the common belief.[[/hl]] Seekers complain of the futility of scriptural knowledge when they cannot translate it into action. [[hl]]But Kṛṣṇa means that any spiritual practice becomes futile if the practitioner does not know its meaning and purpose.[[/hl]] [[hl]]It is like saluting a national flag without understanding what it stands for.[[/hl]]" },
        { k: "concept", t: "[[hl]]'Meditation better than knowledge' — here 'knowledge' means mere scriptural acquisition. The Self is the ultimate goal of scriptural knowledge, and since meditation leads to Knowledge-of-Self it ranks superior.[[/hl]] The pun on 'knowledge' creates the apparent contradiction." },
        { k: "concept", t: "[[hl]]'Renunciation of fruit better than meditation' — the seeker must not become anxious to realise the Self while meditating. If he does he will spoil the very purpose of meditation and will not gain its fruit.[[/hl]] This is the demanding turn already made at 5.12: even the desire for realisation must be released." },
        { k: "note", t: "[[hl]]The four facets telescope into one another. The structure makes the reader pause and reflect on the real meaning of sādhanā[[/hl]] — a great help when practice tends to degenerate into routine observance." }
      ],
      terms: ["jñāna", "abhyāsa", "dhyāna", "karmaphalatyāga", "śānti"],
      refs: ["Gītā 5.12", "Gītā 12.9"],
      tags: ["Sādhanā", "Knowledge & wisdom", "Meditation", "Detachment from fruit"]
    },

    {
      n: 13, topic: 3, speaker: "Kṛṣṇa",
      dev: "अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।\nनिर्ममो निरहङ्कारः समदुःखसुखः क्षमी ॥",
      iast: "adveṣṭā sarvabhūtānāṁ maitraḥ karuṇa eva ca\nnirmamo nirahaṅkāraḥ samaduḥkhasukhaḥ kṣamī",
      tr: "Not hating any being, friendly and compassionate, free from attachment and egoism, balanced in pleasure and pain and forgiving.",
      gist: "Devotion and love are the same emotion — the difference is only the direction it flows.",
      points: [
        { k: "concept", t: "[[hl]]Devotion and love are two forms of the same emotion, differing only in direction. When your emotion flows towards a lower object or being it is called love — you love your children, your pets, your home. When directed towards a higher being it becomes devotion[[/hl]] — to your parents, your guru, to God. [[hl]]Devotion cannot be passed from one person to another; it must be cultivated through your own effort.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Adveṣṭā{{/sk}} not hating any being — a single exception to his love ruins his spiritual stature. If he hates any one being, that feeling determines the strength of his devotion: the strength of a chain is its weakest link.[[/hl]]" },
        { k: "concept", t: "The reason hatred arises at all: [[hl]]when you identify with your material equipments you see other beings as different from you, develop a sense of otherness, and compete, quarrel and hate. Shift your attention to the Self and you see other beings as your own Self — just as you see different parts of your body as yourself.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Karuṇaḥ{{/sk}} compassionate — compassion is not weak pity. It is sympathy towards less fortunate beings.[[/hl]] You may have a better physique, more knowledge or greater wealth — do not feel proud and egoistic about it." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — tigers and deer among human beings",
          t: "[[hl]]{{sk}}Maitraḥ{{/sk}} friendly: you may not appreciate certain negative qualities in another, and might dislike those same qualities in yourself. That is no reason to dislike the *person*. Learn to segregate the qualities in a person from the person.[[/hl]]\n\n[[hl]]You already practise this with animals. You do not appreciate the destructive nature of a tiger, but you do not hate that innocent creature.[[/hl]] Extend the same principle to human beings — [[hl]]there are tigers and lions among humans, and likewise deer and sheep. Learn to view them alike and develop a friendly attitude.[[/hl]]\n\nThat does not mean you treat them alike. [[hl]]You may pat a deer but not a tiger.[[/hl]]"
        }
      ],
      terms: ["adveṣṭā", "maitra", "karuṇa", "nirmama", "nirahaṅkāra", "kṣamī", "bhakti"],
      refs: ["Gītā 2.71"],
      tags: ["Devotion", "Thirty-five qualities", "Oneness", "Equanimity"]
    },
    {
      n: 14, topic: 3, speaker: "Kṛṣṇa",
      dev: "सन्तुष्टः सततं योगी यतात्मा दृढनिश्चयः ।\nमय्यर्पितमनोबुद्धिर्यो मद्भक्तः स मे प्रियः ॥",
      iast: "santuṣṭaḥ satataṁ yogī yatātmā dṛḍhaniścayaḥ\nmayyarpitamanobuddhiryo madbhaktaḥ sa me priyaḥ",
      tr: "Ever-perfectly content, yogī (uniting with Self), self-controlled, having firm conviction, with mind and intellect dedicated to Me, he, My devotee is dear to Me.",
      gist: "Contentment 'ever' — not contentment when circumstances allow.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Santuṣṭaḥ satatam{{/sk}} — contentment regardless of environment or circumstance, born of the understanding that you get what you deserve, not what you desire.[[/hl]] The same definition given at 10.5." },
        { k: "concept", t: "[[hl]]{{sk}}Dṛḍhaniścayaḥ{{/sk}} firm conviction and {{sk}}mayyarpitamanobuddhiḥ{{/sk}} mind and intellect dedicated — the intellect fixes the goal and the mind surrenders to it.[[/hl]] This is {{sk}}buddhi yoga{{/sk}} stated as a personal quality rather than a technique." }
      ],
      terms: ["santuṣṭa", "yatātmā", "dṛḍhaniścaya", "arpitamanobuddhi"],
      refs: ["Gītā 10.5", "Gītā 2.41"],
      tags: ["Thirty-five qualities", "Devotion", "Intellect", "Equanimity"]
    },
    {
      n: 15, topic: 3, speaker: "Kṛṣṇa",
      dev: "यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः ।\nहर्षामर्षभयोद्वेगैर्मुक्तो यः स च मे प्रियः ॥",
      iast: "yasmānnodvijate loko lokānnodvijate ca yaḥ\nharṣāmarṣabhayodvegairmukto yaḥ sa ca me priyaḥ",
      tr: "By whom the world is not agitated and who is not agitated by the world, who is freed from joy, envy, fear and anxiety — he is dear to Me.",
      gist: "The test runs in both directions — he disturbs nobody and nobody disturbs him.",
      points: [
        { k: "concept", t: "[[hl]]Both halves are required. A person may be undisturbed by the world and still be a source of disturbance to others; or harmless to others and yet perpetually agitated himself.[[/hl]] The bhakta is neither." },
        { k: "concept", t: "[[hl]]The four named — {{sk}}harṣa{{/sk}} elation, {{sk}}amarṣa{{/sk}} envy, {{sk}}bhaya{{/sk}} fear, {{sk}}udvega{{/sk}} anxiety — are all modifications of desire.[[/hl]] Fear arises when a desire is fulfilled and you dread losing what you gained; envy when another has what you want; anxiety from craving a future result." }
      ],
      terms: ["udvega", "harṣa", "amarṣa", "bhaya"],
      refs: ["Gītā 2.56"],
      tags: ["Thirty-five qualities", "Equanimity", "Desire", "Fear"]
    },
    {
      n: 16, topic: 3, speaker: "Kṛṣṇa",
      dev: "अनपेक्षः शुचिर्दक्ष उदासीनो गतव्यथः ।\nसर्वारम्भपरित्यागी यो मद्भक्तः स मे प्रियः ॥",
      iast: "anapekṣaḥ śucirdakṣa udāsīno gatavyathaḥ\nsarvārambhaparityāgī yo madbhaktaḥ sa me priyaḥ",
      tr: "Free from wants, pure, dexterous, unconcerned, untroubled, renouncer of all undertakings — he, My devotee, is dear to Me.",
      gist: "'Dexterous' sits in the middle of this list deliberately — the bhakta is not incompetent.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Dakṣa{{/sk}} dexterous, efficient — the quality is placed among the renunciations to prevent the whole list being read as passivity.[[/hl]] The same point as 2.50: skill in action is yoga." },
        { k: "concept", t: "[[hl]]{{sk}}Sarvārambhaparityāgī{{/sk}} 'renouncer of all undertakings' does not mean he undertakes nothing. It means he initiates nothing out of egocentric desire[[/hl]] — the {{sk}}kāma-saṅkalpa{{/sk}} of 4.19." },
        { k: "concept", t: "[[hl]]{{sk}}Udāsīnaḥ{{/sk}} unconcerned — the same word used of Brahman at 9.9, remaining like one unconcerned amid the emanation and dissolution of beings.[[/hl]] The devotee takes on the quality of what he is devoted to." }
      ],
      terms: ["anapekṣa", "śuci", "dakṣa", "udāsīna", "gatavyatha", "sarvārambhaparityāgī"],
      refs: ["Gītā 2.50", "Gītā 4.19", "Gītā 9.9"],
      tags: ["Thirty-five qualities", "Detachment", "Work & vocation", "Renunciation"]
    },
    {
      n: 17, topic: 3, speaker: "Kṛṣṇa",
      dev: "यो न हृष्यति न द्वेष्टि न शोचति न काङ्क्षति ।\nशुभाशुभपरित्यागी भक्तिमान्यः स मे प्रियः ॥",
      iast: "yo na hṛṣyati na dveṣṭi na śocati na kāṅkṣati\nśubhāśubhaparityāgī bhaktimānyaḥ sa me priyaḥ",
      tr: "He who neither rejoices nor hates, nor grieves, nor desires, renouncer of good and evil, he who is full of devotion is dear to Me.",
      gist: "'Renouncer of good and evil' — because both are motives, and both bind.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Śubhāśubhaparityāgī{{/sk}} — actions bind because of the motives attached to them. Good motives yield good results, evil motives evil ones; either way you are bound.[[/hl]] The point established at 9.28." },
        { k: "concept", t: "[[hl]]The four verbs cover the complete emotional range: rejoicing and grieving over what has happened, hating and desiring in respect of what may.[[/hl]] Past and future, positive and negative — none of them moves him." }
      ],
      terms: ["śubhāśubha", "bhaktimān", "parityāgī"],
      refs: ["Gītā 9.28", "Gītā 2.57"],
      tags: ["Thirty-five qualities", "Motive & action", "Equanimity", "Detachment"]
    },
    {
      n: "18-19", topic: 3, speaker: "Kṛṣṇa",
      dev: "समः शत्रौ च मित्रे च तथा मानापमानयोः ।\nशीतोष्णसुखदुःखेषु समः सङ्गविवर्जितः ॥\nतुल्यनिन्दास्तुतिर्मौनी सन्तुष्टो येन केनचित् ।\nअनिकेतः स्थिरमतिर्भक्तिमान्मे प्रियो नरः ॥",
      iast: "samaḥ śatrau ca mitre ca tathā mānāpamānayoḥ\nśītoṣṇasukhaduḥkheṣu samaḥ saṅgavivarjitaḥ\ntulyanindāstutirmaunī santuṣṭo yena kenacit\naniketaḥ sthiramatirbhaktimānme priyo naraḥ",
      tr: "Alike to friend and foe and also to honour and dishonour, alike to heat and cold, to joy and sorrow, entirely free from attachment. To whom censure and praise are equal, silent, content with anything, homeless, steady-minded, the person full of devotion is dear to Me.",
      gist: "The pairs of opposites listed by level — body, mind and intellect each get their own.",
      points: [
        { k: "concept", t: "[[hl]]Heat and cold affect the body; joy and sorrow affect the mind; honour and dishonour affect the intellect.[[/hl]] The three pairs together cover the complete range of fluctuation at all three levels — the same structure as 6.7." },
        { k: "concept", t: "[[hl]]{{sk}}Maunī{{/sk}} silent — not merely refraining from speech but the restraint over speech that keeps a secret, and beyond that the silence in which Ātman reveals Itself when the last thought has dissolved.[[/hl]] The reading given at 10.38." },
        { k: "concept", t: "[[hl]]{{sk}}Aniketaḥ{{/sk}} homeless — without a fixed abode of attachment. Not that he lacks a dwelling, but that no place holds him.[[/hl]] {{sk}}Sthiramatiḥ{{/sk}} steady-minded — the {{sk}}sthirabuddhi{{/sk}} of 5.20." }
      ],
      terms: ["sama", "mānāpamāna", "tulyanindāstuti", "maunī", "aniketa", "sthiramati"],
      refs: ["Gītā 6.7", "Gītā 10.38", "Gītā 5.20"],
      tags: ["Thirty-five qualities", "Pairs of opposites", "Silence", "Equanimity"]
    },
    {
      n: 20, topic: 3, speaker: "Kṛṣṇa",
      dev: "ये तु धर्म्यामृतमिदं यथोक्तं पर्युपासते ।\nश्रद्दधाना मत्परमा भक्तास्तेऽतीव मे प्रियाः ॥",
      iast: "ye tu dharmyāmṛtamidaṁ yathoktaṁ paryupāsate\nśraddadhānā matparamā bhaktāste'tīva me priyāḥ",
      tr: "They, indeed, who follow this immortal dharma (law) as declared, endued with śraddhā (faith), regarding Me as supreme — those devotees are exceedingly dear to Me.",
      gist: "The thirty-five qualities are called an immortal dharma — a law, not a set of pious wishes.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Dharmyāmṛtam{{/sk}} 'immortal law' — Kṛṣṇa names the list not as recommendations but as a {{sk}}dharma{{/sk}}, an eternal principle of universal application[[/hl]], in contrast to the {{sk}}mata{{/sk}} or opinion he was careful to mark at verse 2." },
        { k: "concept", t: "[[hl]]{{sk}}Atīva me priyāḥ{{/sk}} 'exceedingly dear' — the superlative closes a series. Verses 14, 16, 17 and 19 each ended with 'dear to Me'; only here does it rise to 'exceedingly'.[[/hl]]" },
        { k: "note", t: "[[hl]]The dearness is not favouritism.[[/hl]] As at 7.17 and 9.29, it indicates the devotee's closeness to the Self — a proximity produced by his own qualities, not a preference exercised by God." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे भक्तियोगो नाम द्वादशोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the twelfth chapter entitled 'The Yoga of Devotion'."
        }
      ],
      terms: ["dharmyāmṛta", "śraddadhāna", "matparama", "bhakta"],
      refs: ["Gītā 12.2", "Gītā 7.17", "Gītā 9.29", "Upaniṣads"],
      tags: ["Devotion", "Thirty-five qualities", "Śraddhā", "Dharma"]
    }
  ]
};
