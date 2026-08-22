/* ============================================================
   Bhagavad Gītā — Chapter 16 : Daivāsura Sampad Vibhāga Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[16] = {
  n: 16,
  title: "The Yoga of Distinction of Divine and Demoniac Nature",
  devTitle: "दैवासुरसम्पद्विभागयोगः",
  iastTitle: "Daivāsurasampadvibhāgayogaḥ",
  verseCount: 24,

  intro: [
    "The chapter divides humanity into the {{sk}}daivika{{/sk}} divine and the {{sk}}āsurika{{/sk}} demoniac, and its opening move is a matter of arithmetic. [[hl]]Twenty-six qualities are given for the divine and only six for the demoniac — and the disproportion is the teaching.[[/hl]] The larger number suggests how much effort is required to become divine; [[hl]]a few negative qualities, perhaps even one, are enough to reduce a person to the other class.[[/hl]]",
    "The distinction itself rests on one choice. [[hl]]Life comprises the perceiver-feeler-thinker on one side and perception-emotion-thought on the other — experiencer and experienced. An individual has the choice of directing attention to the Self within or the world around, and that choice produces the two classes.[[/hl]]",
    "The most useful practical passage is verses 13–15, which profile the {{sk}}āsurika{{/sk}} at [[hl]]three levels in turn — physical, mental and intellectual[[/hl]]. And 16.16 states a law worth carrying out of the chapter: [[hl]]you are punished always *by* your action and never *for* your action.[[/hl]]"
  ],

  topics: [
    { t: "Qualities of the divine and demoniac", r: "1–6" },
    { t: "Demoniac nature and conduct", r: "7–15" },
    { t: "The demoniac sink to the lowest hell", r: "16–21" },
    { t: "The divine rise to the highest Goal", r: "22–24" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Kṛṣṇa",
      dev: "अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः ।\nदानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम् ॥",
      iast: "abhayaṁ sattvasaṁśuddhirjñānayogavyavasthitiḥ\ndānaṁ damaśca yajñaśca svādhyāyastapa ārjavam",
      tr: "Fearlessness, complete purity, steadfastness in knowledge and yoga, charity, self-restraint and yajña sacrifice, self-study, austerity and uprightness.",
      gist: "Nine qualities — and fearlessness comes first because it follows from oneness.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Abhayam{{/sk}} Fearlessness — Divinity is merger with the all-pervading, homogeneous Being: a state of Wholeness, Oneness without otherness. The absence of otherness rules out fear.[[/hl]] [[hl]]To the extent you identify with fellow beings your fear diminishes; when the feeling of oneness is absolute, fear vanishes. Estrange yourself and create an otherness, and you develop fear.[[/hl]]" },
        { k: "concept", t: "Two further grounds for fearlessness: [[hl]]Divinity is absolute Knowledge, a state beyond ignorance — and fear lurks in darkness, not in light. And a divine person possesses an ideal and serves a common cause. The more self-centred one is, the more fearful; selfless souls are free from fear.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Dānam{{/sk}} Charity — serving, sharing, giving; actually the *spirit* that goes with it, not unintelligent charity.[[/hl]] Being aware of all that the world provides you from birth, a divine person remains grateful and feels an obligation to repay. [[hl]]Dāna is that irresistible spirit of repayment.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Damaḥ{{/sk}} Self-restraint — controlling the mind's indulgence and consequent dissipation of energy; the intellect harnesses the mind even as the body enjoys sense objects. It does not mean denial of sensual pleasure — it spells mastery over sense objects.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Tapaḥ{{/sk}} Austerity — a self-imposed discipline for discharging one's sacred obligation: avoiding dissipation of energy into unproductive channels and directing the conserved energy towards a higher ideal.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the carnivore and the herbivore",
          t: "Animals demonstrate the connection between destructiveness and fear. [[hl]]The carnivore is ferocious, ruthless, destructive — and is beset with great fear. The meek and mild herbivore is virtually bereft of fear.[[/hl]]\n\nSo the divine, [[hl]]being knowledgeable, compassionate and sacrificial, remains fearless[[/hl]]."
        }
      ],
      terms: ["abhaya", "sattvasaṁśuddhi", "dāna", "dama", "yajña", "svādhyāya", "tapas", "ārjava"],
      refs: ["Gītā 1.10", "Gītā 2.40"],
      tags: ["Values", "Fear", "Oneness", "Ideal"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "अहिंसा सत्यमक्रोधस्त्यागः शान्तिरपैशुनम् ।\nदया भूतेष्वलोलुप्त्वं मार्दवं ह्रीरचापलम् ॥",
      iast: "ahiṁsā satyamakrodhastyāgaḥ śāntirapaiśunam\ndayā bhūteṣvaloluptvaṁ mārdavaṁ hrīracāpalam",
      tr: "Harmlessness, truth, absence of anger, renunciation, peace, absence of calumny, compassion for beings, uncovetousness, gentleness, modesty, absence of fickleness.",
      gist: "Eleven more — and 'renunciation' here means renunciation *in* action, not renunciation *of* action.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Akrodhaḥ{{/sk}} Absence of anger — some suppress the emotion and stew within, others burst out and create a scene; either way the relationship with the world suffers.[[/hl]] [[hl]]At times you need to use your temper for others' benefit. Absence of anger means control of emotion free from both suppression and outburst.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Tyāgaḥ{{/sk}} Renunciation — most tend to live indulgent lives; some practise abstinence forcibly. Either way you devolve. Indulgence increases vāsanās and neutralises enjoyment; in abstinence the mind still indulges in thought of sense objects and desires build up.[[/hl]] [[hl]]The divine person neither indulges in nor abstains from the world — the quality is not renunciation of action but renunciation *in* action.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Apaiśunam{{/sk}} Absence of calumny — a divine person is focussed on his own evolution and has neither time nor inclination for negative thought.[[/hl]] [[hl]]It is detrimental even practically: when you accuse others you satisfy a negative impulse like envy, which embitters and agitates your own mind.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Dayā{{/sk}} Compassion — must not be confused with weak pity, which arises from lack of proper assessment of person and situation.[[/hl]] [[hl]]Lacking intellectual strength you cannot deny another anything, and you suffer trying to cater to others' feelings. Compassion must have the support of your intellectual conviction.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Mārdavam{{/sk}} Gentleness — a person loses gentleness when suppressed and frustrated. With spiritual knowledge he drops physical craving, emotional attachment and intellectual arrogance, no longer suffers repression, and remains placid.[[/hl]] [[hl]]{{sk}}Hrīḥ{{/sk}} Modesty — living within your means; violated when you pose yourself higher than your status.[[/hl]]" }
      ],
      terms: ["ahiṁsā", "satya", "akrodha", "tyāga", "śānti", "apaiśuna", "dayā", "aloluptva", "mārdava", "hrī", "acāpala"],
      refs: ["Gītā 3.6", "Gītā 2.62"],
      tags: ["Values", "Anger", "Renunciation", "Intellect"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "तेजः क्षमा धृतिः शौचमद्रोहो नातिमानिता ।\nभवन्ति सम्पदं दैवीमभिजातस्य भारत ॥",
      iast: "tejaḥ kṣamā dhṛtiḥ śaucamadroho nātimānitā\nbhavanti sampadaṁ daivīmabhijātasya bhārata",
      tr: "Spiritual lustre, forgiveness, steadfastness, purity, absence of malice, absence of much pride — these belong to one born of divine state, O Bhārata.",
      gist: "The last six of the twenty-six — and forgiveness gets the chapter's finest line.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Tejaḥ{{/sk}} Spiritual lustre — spiritual growth reveals its brilliance: physical wellbeing lends a charm, the emotional being is replete with chaste feeling, the intellect brightens both himself and the world.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Kṣamā{{/sk}} Forgiveness — the different behavioural patterns of human beings are mere expressions of their individual vāsanās; every person helplessly manifests his basic nature. A divine person understands this law, sympathises with the helplessness of beings, and forgives their conduct even if it hurts him.[[/hl]] Like an adult's mature attitude towards the childishness of infants." },
        { k: "concept", t: "[[hl]]{{sk}}Śaucam{{/sk}} Purity — physical, mental and intellectual, and applying to one's environment as well. Being conscious of dirt is essential because it helps one become aware of the dirt of vāsanā, thought and desire within.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Na atimānitā{{/sk}} Absence of much pride — a human being from birth fails to recognise the oneness of Reality, arrogates an individuality, views himself as different from the whole, and develops an ego. That ego forms the very base of pride.[[/hl]] [[hl]]The divine arrests this development — in fact destroys the base of pride and merges with the all-pervading Reality.[[/hl]]" }
      ],
      calls: [
        {
          k: "ref", label: "Reference — Mark Twain on forgiveness",
          t: "Mark Twain captured the concept brilliantly:\n\n[[hl]]Forgiveness is the fragrance the violet releases as the foot crushes it.[[/hl]]"
        }
      ],
      terms: ["tejas", "kṣamā", "dhṛti", "śauca", "adroha", "atimānitā", "vāsanā"],
      refs: ["Mark Twain", "Gītā 13.8"],
      tags: ["Values", "Vāsanā", "Ego", "Oneness"]
    },
    {
      n: 4, topic: 1, speaker: "Kṛṣṇa",
      dev: "दम्भो दर्पोऽभिमानश्च क्रोधः पारुष्यमेव च ।\nअज्ञानं चाभिजातस्य पार्थ सम्पदमासुरीम् ॥",
      iast: "dambho darpo'bhimānaśca krodhaḥ pāruṣyameva ca\najñānaṁ cābhijātasya pārtha sampadamāsurīm",
      tr: "Ostentation, arrogance, self-conceit and anger, also harshness and ignorance belong, O Pārtha, to one born of demoniac nature.",
      gist: "Six against twenty-six — the disproportion is deliberate and carries the warning.",
      points: [
        { k: "concept", t: "[[hl]]The difference in number is striking: twenty-six for the divine, six for the demoniac. The larger number suggests the far greater effort needed to become divine, whereas a few negative qualities — perhaps even one — can reduce a person to the demoniac state.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Dambhaḥ{{/sk}} Ostentation — hypocritical behaviour simulating virtue: making a false show of wealth, feigning renunciation, displaying love when hatred lurks within, professing knowledge to cover ignorance, acting religious without being so.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Abhimānaḥ{{/sk}} Self-conceit — the ego functions in three ways. *I am supreme*: a feeling of superiority, claiming to be worthy of adoration. *I alone exist*: that the entire world is meant only to serve you. *I am the doer*: believing yourself wholly responsible, not acknowledging others' participation in your achievement.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Pāruṣyam{{/sk}} Harshness — rough, jarring expression arising from frustrated living. An unspiritual person craves objects, clings to others with attachment, becomes intellectually intolerant; his desires remain unfulfilled and suppressed, and the frustration manifests as harshness.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Ajñānam{{/sk}} Ignorance — ignorance-of-Self is the root of desire. The demoniac in ignorance entertains endless desires and suffers agitation and sorrow.[[/hl]]" }
      ],
      terms: ["dambha", "darpa", "abhimāna", "krodha", "pāruṣya", "ajñāna", "āsurī sampad"],
      refs: ["Gītā 2.62", "Gītā 3.37"],
      tags: ["Ego", "Good & evil", "Desire", "Anger"]
    },
    {
      n: "5-6", topic: 1, speaker: "Kṛṣṇa",
      dev: "दैवी सम्पद्विमोक्षाय निबन्धायासुरी मता ।\nमा शुचः सम्पदं दैवीमभिजातोऽसि पाण्डव ॥\nद्वौ भूतसर्गौ लोकेऽस्मिन्दैव आसुर एव च ।\nदैवो विस्तरशः प्रोक्त आसुरं पार्थ मे शृणु ॥",
      iast: "daivī sampadvimokṣāya nibandhāyāsurī matā\nmā śucaḥ sampadaṁ daivīmabhijāto'si pāṇḍava\ndvau bhūtasargau loke'smindaiva āsura eva ca\ndaivo vistaraśaḥ prokta āsuraṁ pārtha me śṛṇu",
      tr: "The divine nature is deemed for liberation, the demoniac for bondage; grieve not, you are born of the divine nature O Pāṇḍava. The two created beings in this world are the divine and demoniac. The divine has been described in detail; hear from Me O Pārtha, the demoniac.",
      gist: "'Grieve not' — Kṛṣṇa has read the concern on Arjuna's face and answers it before it is asked.",
      points: [
        { k: "concept", t: "[[hl]]Arjuna must have understood the consequences of falling into either state and shown signs of concern over which he belonged to. Realising this, the Lord reassures him: you belong to the divine category.[[/hl]]" },
        { k: "concept", t: "[[hl]]Right through His sermon the Lord holds Arjuna in high esteem, considers him qualified for spiritual evolution, and thus encourages his friend to evolve.[[/hl]]" },
        { k: "note", t: "[[hl]]The mechanism of bondage: the demoniac attaches to his body and becomes enslaved by perception and action; attaches to mind and intellect and becomes enmeshed in emotion and thought.[[/hl]] So he goes through the endless cycle of birth and death." }
      ],
      terms: ["daivī sampad", "āsurī sampad", "vimokṣa", "nibandha", "bhūtasarga"],
      refs: [],
      tags: ["Teacher–student", "Liberation", "Good & evil", "Attachment"]
    },

    {
      n: "7-8", topic: 2, speaker: "Kṛṣṇa",
      dev: "प्रवृत्तिं च निवृत्तिं च जना न विदुरासुराः ।\nन शौचं नापि चाचारो न सत्यं तेषु विद्यते ॥\nअसत्यमप्रतिष्ठं ते जगदाहुरनीश्वरम् ।\nअपरस्परसम्भूतं किमन्यत्कामहैतुकम् ॥",
      iast: "pravṛttiṁ ca nivṛttiṁ ca janā na vidurāsurāḥ\nna śaucaṁ nāpi cācāro na satyaṁ teṣu vidyate\nasatyamapratiṣṭhaṁ te jagadāhuranīśvaram\naparasparasambhūtaṁ kimanyatkāmahaitukam",
      tr: "The demoniac people do not know action from inaction; also neither purity nor good conduct nor truth is found in them. They say \u201cThe world is without Reality, without foundation, without Lord, born of mutual union caused by lust — what else?\u201d",
      gist: "The demoniac creed, stated in their own words — and it is a philosophy, not merely a vice.",
      points: [
        { k: "concept", t: "[[hl]]The demoniac remain totally deluded, considering the phenomenal world as the ultimate. In their ignorance they pursue objects and beings to find pleasure — and the pursuit is endless.[[/hl]]" },
        { k: "concept", t: "[[hl]]The position stated is a materialist creed: no Reality behind the world, no foundation, no Lord, the whole thing produced by lust and mutual union — 'what else?'[[/hl]] The chapter takes it seriously enough to state it in full before answering it." },
        { k: "note", t: "[[hl]]'Do not know action from inaction' recalls 4.16, where even the wise are confused on that point[[/hl]] — the difference being that the demoniac have no interest in resolving it." }
      ],
      terms: ["pravṛtti", "nivṛtti", "anīśvara", "apratiṣṭha", "kāmahaituka"],
      refs: ["Gītā 4.16"],
      tags: ["Good & evil", "Ignorance", "Real & unreal", "Desire"]
    },
    {
      n: "9-10", topic: 2, speaker: "Kṛṣṇa",
      dev: "एतां दृष्टिमवष्टभ्य नष्टात्मानोऽल्पबुद्धयः ।\nप्रभवन्त्युग्रकर्माणः क्षयाय जगतोऽहिताः ॥\nकाममाश्रित्य दुष्पूरं दम्भमानमदान्विताः ।\nमोहाद्गृहीत्वासद्ग्राहान्प्रवर्तन्तेऽशुचिव्रताः ॥",
      iast: "etāṁ dṛṣṭimavaṣṭabhya naṣṭātmāno'lpabuddhayaḥ\nprabhavantyugrakarmāṇaḥ kṣayāya jagato'hitāḥ\nkāmamāśritya duṣpūraṁ dambhamānamadānvitāḥ\nmohādgṛhītvāsadgrāhānpravartante'śucivratāḥ",
      tr: "Holding this view, the ruined souls of small intellect, of fierce deeds, come forth as enemies for the destruction of the world. Abiding in insatiable desire, overpowered by hypocrisy, pride and arrogance, gripped by evil ideas through delusion, they work with impure resolves.",
      gist: "The chain from a wrong view to a ruined life — and every link is a mental one.",
      points: [
        { k: "concept", t: "[[hl]]In his delusion the demoniac develops hypocrisy, pride and arrogance. He poses himself to be greater than what he is; conceited and haughty he entertains evil thoughts, which lead to improper and impure resolutions — and his actions follow his resolution.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Duṣpūram{{/sk}} 'insatiable' is the same word applied to desire at 3.39, where it is compared to fire.[[/hl]] The insatiability is not a moral failing but a structural one — nothing finite can fill an infinite void." }
      ],
      terms: ["naṣṭātmā", "alpabuddhi", "ugrakarma", "duṣpūra", "aśucivrata"],
      refs: ["Gītā 3.39"],
      tags: ["Desire", "Ignorance", "Ego", "Good & evil"]
    },
    {
      n: "11-12", topic: 2, speaker: "Kṛṣṇa",
      dev: "चिन्तामपरिमेयां च प्रलयान्तामुपाश्रिताः ।\nकामोपभोगपरमा एतावदिति निश्चिताः ॥\nआशापाशशतैर्बद्धाः कामक्रोधपरायणाः ।\nईहन्ते कामभोगार्थमन्यायेनार्थसञ्चयान् ॥",
      iast: "cintāmaparimeyāṁ ca pralayāntāmupāśritāḥ\nkāmopabhogaparamā etāvaditi niścitāḥ\nāśāpāśaśatairbaddhāḥ kāmakrodhaparāyaṇāḥ\nīhante kāmabhogārthamanyāyenārthasañcayān",
      tr: "Beset with immense care ending only with death, with sensual enjoyments their highest aim, feeling sure \u2018this is all\u2019. Bound by hundreds of bands of hope, succumbing to lust and wrath, they strive to obtain hoards of wealth unjustly for sensual enjoyment.",
      gist: "He spends a lifetime acquiring and never finds time to enjoy — and the verse says why wealth cannot help.",
      points: [
        { k: "concept", t: "[[hl]]Beset with care, worry, anxiety, stress and strain all through life, mental agitation leads them to psychological and physical illness — and through such deterioration they gradually court death.[[/hl]] {{sk}}Pralayāntām{{/sk}}, 'ending only with death', is exact." },
        { k: "concept", t: "[[hl]]As he indulges in the senses his enjoyment gradually decreases, to zero, while his desires increase.[[/hl]] This is the neutralisation described at 5.22." },
        { k: "concept", t: "[[hl]]The {{sk}}āsurika{{/sk}} expends a lifetime acquiring material wealth and would not hesitate to employ unjust, even criminal, means — but hardly finds time or inclination to enjoy the wealth acquired. He never enjoys the present; his mind is ever disturbed by hope and expectation for the future.[[/hl]]" },
        { k: "concept", t: "[[hl]]Wealth signifies sense objects — it can be exchanged for colour and form for the eyes, sound for ears, smell for nose, taste for tongue, touch for skin. But wealth cannot buy peace.[[/hl]] Living in ignorance the demoniac lacks self-sufficiency and is never content within himself." }
      ],
      terms: ["cintā", "āśāpāśa", "kāmakrodha", "anyāya", "arthasañcaya"],
      refs: ["Gītā 5.22", "Gītā 3.13"],
      tags: ["Desire", "Stress", "Work & vocation", "Happiness"]
    },
    {
      n: 13, topic: 2, speaker: "Kṛṣṇa",
      dev: "इदमद्य मया लब्धमिमं प्राप्स्ये मनोरथम् ।\nइदमस्तीदमपि मे भविष्यति पुनर्धनम् ॥",
      iast: "idamadya mayā labdhamimaṁ prāpsye manoratham\nidamastīdamapi me bhaviṣyati punardhanam",
      tr: "\u201cThis today have I gained, this object of desire I shall obtain; this is mine, also this wealth shall continue to be mine in future.\u201d",
      gist: "The demoniac at the physical level — and Rāma Tīrtha explains why the passion is never satiated.",
      points: [
        { k: "concept", t: "[[hl]]Verses 13, 14 and 15 profile the {{sk}}āsurika{{/sk}} at the physical, mental and intellectual levels respectively. This verse is the physical, material level.[[/hl]]" },
        { k: "concept", t: "[[hl]]He spends his lifetime musing over wealth, suffering an incessant yearning for acquiring and accumulating, hoarding and preserving.[[/hl]] [[hl]]The passion is never satiated: the wealthy seek more wealth, the powerful more power, the famous more fame.[[/hl]]" }
      ],
      calls: [
        {
          k: "ref", label: "Reference — Swami Rāma Tīrtha on the endless yearning",
          t: "Rāma Tīrtha gives the reason. [[hl]]Every human being is essentially the supreme Self. Your Self is perfect, whole, infinite. Infinitude is your essential being, your real, original nature.[[/hl]]\n\n[[hl]]How then can you settle for anything less?[[/hl]] You therefore endlessly pursue fulfilment in the world.\n\n[[hl]]The wise one, however, understands the limitation of such extroverted pursuit. He turns introvert, identifies with his supreme Self, becomes the Self — and regains his infinite stature.[[/hl]]"
        }
      ],
      terms: ["manoratha", "dhana"],
      refs: ["Swami Rāma Tīrtha", "Gītā 7.22"],
      tags: ["Desire", "Human potential", "Work & vocation"]
    },
    {
      n: 14, topic: 2, speaker: "Kṛṣṇa",
      dev: "असौ मया हतः शत्रुर्हनिष्ये चापरानपि ।\nईश्वरोऽहमहं भोगी सिद्धोऽहं बलवान्सुखी ॥",
      iast: "asau mayā hataḥ śatrurhaniṣye cāparānapi\nīśvaro'hamahaṁ bhogī siddho'haṁ balavānsukhī",
      tr: "\u201cThis enemy I have slain and others also I shall slay; I am the lord, I am the enjoyer, I am perfect, powerful, happy.\u201d",
      gist: "The demoniac at the mental level — and the four claims he makes are precisely the four he lacks.",
      points: [
        { k: "concept", t: "[[hl]]'Enemy' here includes any competitor or opposition. The {{sk}}āsurika{{/sk}} develops antagonism and ill will, anger and hatred, and designs, devises and destroys.[[/hl]]" },
        { k: "concept", t: "[[hl]]He assumes himself lord, believes himself enjoyer, deems himself perfect, powerful and happy. Little does he realise that lordship and power, enjoyment and happiness do not go with selfishness, acquisition and aggrandisement.[[/hl]]" },
        { k: "concept", t: "[[hl]]Lordship and happiness emerge from selflessness — when personal interest is sacrificed at the altar of a common cause, when one works for the welfare of society, makes no demands, maintains dispassion towards the fruit of action. That quality of renunciation alone gives real power and peace.[[/hl]]" }
      ],
      terms: ["īśvara", "bhogī", "siddha", "balavān"],
      refs: ["Gītā 2.47", "Gītā 16.13"],
      tags: ["Ego", "Happiness", "Renunciation", "Desire"]
    },
    {
      n: 15, topic: 2, speaker: "Kṛṣṇa",
      dev: "आढ्योऽभिजनवानस्मि कोऽन्योऽस्ति सदृशो मया ।\nयक्ष्ये दास्यामि मोदिष्य इत्यज्ञानविमोहिताः ॥",
      iast: "āḍhyo'bhijanavānasmi ko'nyo'sti sadṛśo mayā\nyakṣye dāsyāmi modiṣya ityajñānavimohitāḥ",
      tr: "\u201cI am rich, well-born; who else is equal to me? I will sacrifice, I will give, I will rejoice\u201d — thus are they deluded by ignorance.",
      gist: "The demoniac at the intellectual level — and the definition of rich and poor given here is the useful one.",
      points: [
        { k: "concept", t: "[[hl]]Richness or poverty has little to do with the quantum of wealth one possesses. It is related to the desires one entertains. If your desires exceed your wealth you are poor; when they remain within the limit of your wealth you are rich.[[/hl]]" },
        { k: "concept", t: "[[hl]]The {{sk}}āsurika{{/sk}}'s desires far exceed his wealth. His wealth may be abundant, but his desires are abysmal — all he possesses cannot fill that gaping abyss. He ever remains in poverty, yet brags of his richness.[[/hl]]" },
        { k: "concept", t: "[[hl]]His notion of 'well-born' centres wholly around wealth and power, name and fame, reputation and social status — not cultural or spiritual wellbeing.[[/hl]]" },
        { k: "concept", t: "[[hl]]The 'I' is pronounced in whatever he does: I give, I sacrifice, I rejoice. The doership-notion, {{sk}}kartṛtva bhāvanā{{/sk}}, pollutes even his act of giving.[[/hl]] [[hl]]And the rejoicing he claims is superficial — in fact he remains agitated, but becomes acclimatised to sorrow and pronounces his surface joy out of all proportion.[[/hl]]" }
      ],
      terms: ["āḍhya", "abhijanavān", "kartṛtva bhāvanā", "ajñānavimohita"],
      refs: ["Gītā 3.27", "Gītā 16.14"],
      tags: ["Ego", "Desire", "Happiness", "Ignorance"]
    },

    {
      n: 16, topic: 3, speaker: "Kṛṣṇa",
      dev: "अनेकचित्तविभ्रान्ता मोहजालसमावृताः ।\nप्रसक्ताः कामभोगेषु पतन्ति नरकेऽशुचौ ॥",
      iast: "anekacittavibhrāntā mohajālasamāvṛtāḥ\nprasaktāḥ kāmabhogeṣu patanti narake'śucau",
      tr: "Bewildered by many a fancy, entangled in the web of delusion, addicted to sensual enjoyments, they fall into a foul hell.",
      gist: "You are punished always *by* your action, never *for* your action.",
      points: [
        { k: "concept", t: "[[hl]]Hell and heaven are mental states of pain and pleasure, not geographical places as many believe. The demoniac go through hell all their life — chasing lust and greed they perpetrate selfish, immoral actions that cause agitation and sorrow. That is what 'hell' indicates.[[/hl]]" },
        { k: "concept", t: "[[hl]]The law of life is that you are punished always *by* your action and never *for* your action. A vicious action itself results in mental agony; no other agent is involved in meting out punishment.[[/hl]]" },
        { k: "concept", t: "[[hl]]Likewise, when you act selflessly with dedication to a higher altar your mind turns peaceful and blissful — referred to as heaven. Again, you are rewarded *by* your action, not *for* your action.[[/hl]]" }
      ],
      terms: ["mohajāla", "naraka", "kāmabhoga", "aśuci"],
      refs: ["Gītā 1.42", "Gītā 3.36"],
      tags: ["Heaven & hell", "Law of causation", "Sin", "Desire"]
    },
    {
      n: 17, topic: 3, speaker: "Kṛṣṇa",
      dev: "आत्मसम्भाविताः स्तब्धा धनमानमदान्विताः ।\nयजन्ते नामयज्ञैस्ते दम्भेनाविधिपूर्वकम् ॥",
      iast: "ātmasambhāvitāḥ stabdhā dhanamānamadānvitāḥ\nyajante nāmayajñaiste dambhenāvidhipūrvakam",
      tr: "Self-conceited, stubborn, overpowered by the pride and arrogance of wealth, they perform sacrifices in name, out of ostentation, contrary to ordinance.",
      gist: "The demoniac assessed on his religious claims — and religion turns out to be another vehicle for the ego.",
      points: [
        { k: "concept", t: "[[hl]]The demoniac performs religious rites only to glorify his own personality — out of ostentation rather than devotion.[[/hl]]" },
        { k: "concept", t: "[[hl]]Religious rites stem from devotion and dedication to the Supreme. A true seeker engages in spiritual practice with humility, surrendering his ego to the order of scriptural injunction.[[/hl]] His sole aim is to regain his divine nature." },
        { k: "concept", t: "[[hl]]The {{sk}}āsurika{{/sk}} lacks spiritual feeling; intoxicated with wealth he is filled with pride and self-conceit, and his ego is too assertive and stubborn to be truly humble. Whatever spiritual activities he undertakes run contrary to religious ordinance — he performs them only to flaunt his name and fame.[[/hl]]" }
      ],
      terms: ["ātmasambhāvita", "stabdha", "nāmayajña", "avidhipūrvaka", "dambha"],
      refs: ["Gītā 17.12"],
      tags: ["Ritual vs value", "Ego", "Worship", "Hypocrisy"]
    },
    {
      n: 18, topic: 3, speaker: "Kṛṣṇa",
      dev: "अहङ्कारं बलं दर्पं कामं क्रोधं च संश्रिताः ।\nमामात्मपरदेहेषु प्रद्विषन्तोऽभ्यसूयकाः ॥",
      iast: "ahaṅkāraṁ balaṁ darpaṁ kāmaṁ krodhaṁ ca saṁśritāḥ\nmāmātmaparadeheṣu pradviṣanto'bhyasūyakāḥ",
      tr: "Given over to egoism, power, haughtiness, lust and wrath, the malicious people detest Me in their own and in others' bodies.",
      gist: "The whole distinction of the chapter located in a single choice of attention.",
      points: [
        { k: "concept", t: "[[hl]]Life comprises two factors — the perceiver-feeler-thinker on one side and perception-emotion-thought on the other. Experiencer and experienced. Subject and object.[[/hl]]" },
        { k: "concept", t: "[[hl]]An individual has the choice of directing his attention on the Self within or the world around — and *that choice produces the divine and demoniac class of persons*.[[/hl]] The divine conceives Self as all-important and pursues It; the demoniac ignores the Self and runs after the world." },
        { k: "concept", t: "[[hl]]In his extrovertedness he finds the Self too abstract, complicated, far-fetched. He has neither inclination nor interest, patience nor perseverance, integrity nor intelligence to delve into it. The pursuit of Self becomes an impediment to his desire-ridden activity — hence his resistance to the Self.[[/hl]]" },
        { k: "note", t: "[[hl]]'Me' means the supreme Self, the Godhead that dwells in beings. To detest It 'in their own and in others' bodies' is to reject the benefactor and court the malefactor.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the candy and the currency",
          t: "[[hl]]Take a candy in one hand and a bundle of currency in the other. Ask a child to pick what it wants. The child innocently reaches for the candy, rejecting the wad of notes.[[/hl]] Offer the same to an adult and he picks the money.\n\nThe reason is obvious: [[hl]]the adult has the knowledge of their relative values; the child is ignorant.[[/hl]]\n\nSo it is with life. [[hl]]The ignorant pick candies from the world and reject the supreme Being.[[/hl]]"
        }
      ],
      terms: ["ahaṅkāra", "darpa", "abhyasūyaka", "pradviṣat"],
      refs: ["Gītā 3.16"],
      tags: ["Ego", "Introversion", "Ignorance", "Self / Ātman"]
    },
    {
      n: "19-20", topic: 3, speaker: "Kṛṣṇa",
      dev: "तानहं द्विषतः क्रूरान्संसारेषु नराधमान् ।\nक्षिपाम्यजस्रमशुभानासुरीष्वेव योनिषु ॥\nआसुरीं योनिमापन्ना मूढा जन्मनि जन्मनि ।\nमामप्राप्यैव कौन्तेय ततो यान्त्यधमां गतिम् ॥",
      iast: "tānahaṁ dviṣataḥ krūrānsaṁsāreṣu narādhamān\nkṣipāmyajasramaśubhānāsurīṣveva yoniṣu\nāsurīṁ yonimāpannā mūḍhā janmani janmani\nmāmaprāpyaiva kaunteya tato yāntyadhamāṁ gatim",
      tr: "These cruel haters, worst of men, I hurl these evil-doers forever in the worlds only in demoniac wombs. Having fallen into demoniac wombs the deluded, birth after birth without reaching Me, thence pass into a still lower state O Kaunteya.",
      gist: "'I hurl' — read as the operation of law, not as divine vindictiveness.",
      points: [
        { k: "concept", t: "[[hl]]Brahman manifests as the supreme Controller of the innumerable laws that function in the world, and those laws function meticulously.[[/hl]] The Lord identifying with the Law of Karma is the same construction as at 11.32 and 11.34." },
        { k: "concept", t: "[[hl]]The mechanism is the vāsanā-chronology already established: unfulfilled vāsanās determine the next birth, and demoniac vāsanās determine a birth in which they can be exercised.[[/hl]] Nobody is being thrown anywhere; the seed determines the soil." },
        { k: "note", t: "[[hl]]{{sk}}Adhamāṁ gatim{{/sk}} 'a still lower state' — the descent compounds because each demoniac birth generates further demoniac vāsanās.[[/hl]] Only a change of direction, as at 9.30, breaks it." }
      ],
      terms: ["narādhama", "āsurī yoni", "adhamā gati", "vāsanā", "karma"],
      refs: ["Gītā 11.32", "Gītā 9.30", "Gītā 8.6"],
      tags: ["Law of causation", "Reincarnation", "Vāsanā", "Good & evil"]
    },
    {
      n: 21, topic: 3, speaker: "Kṛṣṇa",
      dev: "त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः ।\nकामः क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत् ॥",
      iast: "trividhaṁ narakasyedaṁ dvāraṁ nāśanamātmanaḥ\nkāmaḥ krodhastathā lobhastasmādetattrayaṁ tyajet",
      tr: "Triple is this gate of hell, destructive of the Self — desire, anger and greed; therefore one should abandon these three.",
      gist: "Three gates, but really one — anger and greed are both modifications of desire.",
      points: [
        { k: "concept", t: "[[hl]]The three are not independent. {{sk}}Kāma{{/sk}} desire arises from ignorance-of-Self; {{sk}}krodha{{/sk}} anger is the deflected thought-current when a desire is interrupted; {{sk}}lobha{{/sk}} greed is desire multiplied by fulfilment.[[/hl]] Eliminate the desire and the other two have no source." },
        { k: "note", t: "[[hl]]'Destructive of the Self' means destructive of what you actually are — the loss of identity described at 13.29 as destroying the Self by the self.[[/hl]]" }
      ],
      terms: ["kāma", "krodha", "lobha", "narakadvāra"],
      refs: ["Gītā 3.37", "Gītā 13.29"],
      tags: ["Desire", "Anger", "Heaven & hell", "Self-control"]
    },

    {
      n: 22, topic: 4, speaker: "Kṛṣṇa",
      dev: "एतैर्विमुक्तः कौन्तेय तमोद्वारैस्त्रिभिर्नरः ।\nआचरत्यात्मनः श्रेयस्ततो याति परां गतिम् ॥",
      iast: "etairvimuktaḥ kaunteya tamodvāraistribhirnaraḥ\nācaratyātmanaḥ śreyastato yāti parāṁ gatim",
      tr: "Liberated from these three gates of darkness O Kaunteya, man does good to himself, thence reaches the supreme Goal.",
      gist: "The gates are of darkness — and closing them is described as doing good to yourself.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Ātmanaḥ śreyaḥ{{/sk}} 'good to himself' — the whole benefit of abandoning desire, anger and greed accrues to the person himself.[[/hl]] The framing is not moral obligation but self-interest correctly understood." },
        { k: "concept", t: "[[hl]]The {{sk}}daivika{{/sk}}, realising the blunder committed by the {{sk}}āsurika{{/sk}}, take to the spiritual path and reach the supreme Goal.[[/hl]] The negative portrait of the preceding fifteen verses exists to produce exactly this recognition." }
      ],
      terms: ["tamodvāra", "śreyas", "parā gati"],
      refs: ["Gītā 16.21"],
      tags: ["Liberation", "Desire", "Method of teaching"]
    },
    {
      n: 23, topic: 4, speaker: "Kṛṣṇa",
      dev: "यः शास्त्रविधिमुत्सृज्य वर्तते कामकारतः ।\nन स सिद्धिमवाप्नोति न सुखं न परां गतिम् ॥",
      iast: "yaḥ śāstravidhimutsṛjya vartate kāmakārataḥ\nna sa siddhimavāpnoti na sukhaṁ na parāṁ gatim",
      tr: "He who casts aside scriptural ordinance and acts under the impulse of desire attains neither perfection nor happiness nor the supreme Goal.",
      gist: "Three losses named — and the middle one is the immediate, practical loss.",
      points: [
        { k: "concept", t: "[[hl]]Three things are forfeited: {{sk}}siddhi{{/sk}} perfection, {{sk}}sukha{{/sk}} happiness, and {{sk}}parā gati{{/sk}} the supreme Goal.[[/hl]] The second is the one felt at once — acting on impulse against the scriptures does not even deliver the pleasure it was undertaken for." },
        { k: "note", t: "[[hl]]{{sk}}Kāmakārataḥ{{/sk}} 'under the impulse of desire' is opposed here not to duty but to {{sk}}śāstravidhi{{/sk}}[[/hl]] — the accumulated guidance of those who have made the journey, which the next verse establishes as the authority." }
      ],
      terms: ["śāstravidhi", "kāmakārataḥ", "siddhi", "parā gati"],
      refs: ["Gītā 3.34", "Gītā 16.24"],
      tags: ["Scripture", "Desire", "Happiness", "Duty"]
    },
    {
      n: 24, topic: 4, speaker: "Kṛṣṇa",
      dev: "तस्माच्छास्त्रं प्रमाणं ते कार्याकार्यव्यवस्थितौ ।\nज्ञात्वा शास्त्रविधानोक्तं कर्म कर्तुमिहार्हसि ॥",
      iast: "tasmācchāstraṁ pramāṇaṁ te kāryākāryavyavasthitau\njñātvā śāstravidhānoktaṁ karma kartumihārhasi",
      tr: "Therefore, the scripture is your authority in determining what ought to be done and what ought not to be done; having known what is pronounced in scriptural ordinance you should perform action here.",
      gist: "The chapter ends by naming the referee for the one question it has been asking throughout.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Kāryākārya{{/sk}} 'what ought and ought not to be done' is precisely what the demoniac were said not to know at verse 7.[[/hl]] The chapter closes by supplying the instrument they lack." },
        { k: "concept", t: "[[hl]]{{sk}}Pramāṇa{{/sk}} means a means of valid knowledge — the scripture functions as the authority where individual judgement, distorted by desire, cannot be trusted.[[/hl]] This is the {{sk}}āgama{{/sk}} of 4.2, knowledge handed down through the preceptor-disciple lineage." },
        { k: "note", t: "[[hl]]Note that it ends in action — 'you should perform action here'. The scripture settles what to do, not whether to act.[[/hl]]" }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे दैवासुरसम्पद्विभागयोगो नाम षोडशोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the sixteenth chapter entitled 'The Yoga of Distinction of Divine and Demoniac Nature'."
        }
      ],
      terms: ["śāstra", "pramāṇa", "kāryākārya", "āgama"],
      refs: ["Gītā 16.7", "Gītā 4.2", "Upaniṣads"],
      tags: ["Scripture", "Duty", "Discrimination", "Sources of knowledge"]
    }
  ]
};
