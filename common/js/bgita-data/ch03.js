/* ============================================================
   Bhagavad Gītā — Chapter 3 : Karma Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[3] = {
  n: 3,
  title: "The Yoga of Action",
  devTitle: "कर्मयोगः",
  iastTitle: "Karmayogaḥ",
  verseCount: 43,

  intro: [
    "Chapter 2 gave Arjuna knowledge and, just as importantly, time. His question at the opening of this chapter is the proof of recovery — so [[hl]]Kṛṣṇa now begins the actual therapeutic treatment[[/hl]], and it begins with action.",
    "The structure is worth noticing before reading. Kṛṣṇa argues [[hl]]intellectually for sixteen verses (4–19)[[/hl]]. Arjuna does not move. So Kṛṣṇa switches register entirely and makes [[hl]]six psychological appeals in five verses (20–24)[[/hl]] — devotion, persuasion, vanity, personal appeal, fear and threat. Only when both together have worked does he deliver the technique of right action in verses 25–35, which is the heart of the chapter.",
    "The chapter's great reinterpretation is of {{sk}}yajña{{/sk}}. People knew it as fire worship. [[hl]]Kṛṣṇa impregnates the old ritual with a new meaning: selfless action dedicated to a high and noble ideal[[/hl]] — performing one's obligatory duties without indulging in ego or egocentric desire. Every element of the physical ritual is decoded into that."
  ],

  topics: [
    { t: "Introducing the Path of Action", r: "1–3" },
    { t: "An intellectual appeal for action", r: "4–19" },
    { t: "Emotional appeals for action", r: "20–24" },
    { t: "The technique of right action", r: "25–35" },
    { t: "Impediments to right action", r: "36–39" },
    { t: "Way to overcome the impediments", r: "40–43" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Arjuna",
      dev: "ज्यायसी चेत्कर्मणस्ते मता बुद्धिर्जनार्दन ।\nतत्किं कर्मणि घोरे मां नियोजयसि केशव ॥",
      iast: "jyāyasī cetkarmaṇaste matā buddhirjanārdana\ntatkiṁ karmaṇi ghore māṁ niyojayasi keśava",
      tr: "O Janārdana, if you consider knowledge superior to action, why then do you, O Keśava, engage me in terrible action?",
      gist: "Knowledge may be superior to action — but the question Arjuna misses is: superior for whom?",
      points: [
        { k: "concept", t: "[[hl]]Arjuna does not understand the application of action and knowledge.[[/hl]] Pursuit of knowledge may be superior — but superior for whom? A man of action needs to act; a contemplative person naturally takes to study and reflection. [[hl]]These are two distinct types of people.[[/hl]]" },
        { k: "concept", t: "An active person is not made for the pursuit of knowledge, nor a contemplative person for gross action. [[hl]]One must live according to one's nature[[/hl]] — and the pursuit of knowledge would be wholly incompatible with Arjuna's." },
        { k: "concept", t: "The two names are chosen with opposite connotations: {{sk}}Janārdana{{/sk}} 'protector of people' and {{sk}}Keśava{{/sk}} 'killer of the demon Keśī'. [[hl]]Protector and killer in one breath — the pairing reflects Arjuna's own confused state of mind.[[/hl]]" }
      ],
      terms: ["janārdana", "keśava", "jñāna", "karma"],
      refs: [],
      tags: ["Jñāna & Karma", "Svadharma", "Names as meaning"]
    },
    {
      n: 2, topic: 1, speaker: "Arjuna",
      dev: "व्यामिश्रेणेव वाक्येन बुद्धिं मोहयसीव मे ।\nतदेकं वद निश्चित्य येन श्रेयोऽहमाप्नुयाम् ॥",
      iast: "vyāmiśreṇeva vākyena buddhiṁ mohayasīva me\ntadekaṁ vada niścitya yena śreyo'hamāpnuyām",
      tr: "With an apparently perplexing speech you confuse as it were my understanding; tell me with certainty that one (way) by which I may attain the highest.",
      gist: "Arjuna's confusion is justified — and Kṛṣṇa caused it deliberately.",
      points: [
        { k: "idea", t: "Note the phrase 'as it were'. [[hl]]Arjuna has no reason to believe Kṛṣṇa would confuse him[[/hl]], so he softens the complaint. The 'perplexing speech' is the whole of Chapter 2." },
        { k: "concept", t: "Two impediments had to be cleared before any teaching could pass: [[hl]]Arjuna's terribly confused mental state, and his lack of confidence in Kṛṣṇa as a teacher.[[/hl]] They were intimate friends — and in such close relationships one often fails to recognise the merits of the other. Arjuna treated Kṛṣṇa as an old friend, an equal." },
        { k: "concept", t: "Kṛṣṇa dealt with both by immediately pouring out the subtlest philosophy — [[hl]]fully aware that Arjuna was in no condition to receive it. It was knowledge meant more to dazzle his intellect than to teach him.[[/hl]] The shock made him aware of the magnitude of what was on offer, and meanwhile time passed and the emotion subsided." },
        { k: "note", t: "The recovery was staged. Arjuna's question at 2.54 showed partial recovery — had it been full, the question would have been simpler and more practical. [[hl]]His question in these first two verses of Chapter 3 is what confirms complete recovery.[[/hl]] From here the development of thought becomes gradual, precise and methodical." }
      ],
      terms: ["śreyas", "moha"],
      refs: ["Gītā 2.54"],
      tags: ["Teacher–student", "Intellect", "Method of teaching"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "लोकेऽस्मिन्द्विविधा निष्ठा पुरा प्रोक्ता मयानघ ।\nज्ञानयोगेन सांख्यानां कर्मयोगेन योगिनाम् ॥",
      iast: "loke'smindvividhā niṣṭhā purā proktā mayānagha\njñānayogena sāṅkhyānāṁ karmayogena yoginām",
      tr: "In this world there is a two-fold path, as I said before O Anagha — the path of knowledge for the sāṅkhyas (contemplative) and the path of action for the yogīs (active).",
      gist: "Two paths, but one word: niṣṭhā is singular. They are earlier and later stretches of the same road.",
      points: [
        { k: "concept", t: "[[hl]]The word {{sk}}niṣṭhā{{/sk}} (path) is singular.[[/hl]] The spiritual path is one; 'two-fold' refers to its earlier and later segments. The active — {{sk}}yogīs{{/sk}} — move in the earlier stretch; the contemplative — {{sk}}sāṅkhyas{{/sk}} — in the later." },
        { k: "concept", t: "The division follows {{sk}}vāsanās{{/sk}}. [[hl]]The more vāsanās a person has, the more active he will be[[/hl]]; the contemplative have relatively fewer." },
        { k: "concept", t: "Life is three activities: [[hl]]receipt of stimuli from the world; reaction to those stimuli within the personality; response back to the world.[[/hl]] Stimuli arrive through the senses, contact the vāsanās, and produce action." },
        { k: "concept", t: "The progression: [[hl]]an extrovert full of vāsanās follows the Path of Action and sheds them. As they reduce he turns contemplative, and eventually becomes introverted enough to qualify for the Path of Knowledge[[/hl]] — which culminates in meditation and Self-realisation." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the test tube",
          t: "The phenomenon is like a chemical reaction. [[hl]]A chemical poured into a test tube containing another chemical creates a reaction. If the test tube is empty, no reaction results.[[/hl]]\n\nStimuli and vāsanās react in exactly this way. The contemplative, having few vāsanās, do not react and respond much; the active, having many, do. [[hl]]Hence the spiritual programme for the two must differ — action for the one, intake of knowledge for the other.[[/hl]]"
        }
      ],
      terms: ["niṣṭhā", "jñāna yoga", "karma yoga", "sāṅkhya", "yogī", "vāsanā", "anagha"],
      refs: [],
      tags: ["Jñāna & Karma", "Vāsanā", "Two paths", "Introversion"]
    },

    {
      n: 4, topic: 2, speaker: "Kṛṣṇa",
      dev: "न कर्मणामनारम्भान्नैष्कर्म्यं पुरुषोऽश्नुते ।\nन च संन्यसनादेव सिद्धिं समधिगच्छति ॥",
      iast: "na karmaṇāmanārambhānnaiṣkarmyaṁ puruṣo'śnute\nna ca sannyasanādeva siddhiṁ samadhigacchati",
      tr: "Not by abstaining from action does man gain actionlessness nor by mere renunciation does he attain Perfection.",
      gist: "'Actionlessness' means vāsanā-lessness — not sitting still.",
      points: [
        { k: "concept", t: "[[hl]]People often misinterpret this verse and wrongly equate Perfection with inactivity.[[/hl]] In the name of religion many have sought resignation from activity — and idleness crept into Hindu society. Idleness opposes the very spirit of a chapter entitled 'The Yoga of Action'." },
        { k: "concept", t: "The confusion is in the word {{sk}}naiṣkarmya{{/sk}}, 'actionlessness'. [[hl]]The chronology of action runs: vāsanā → thought → desire → action.[[/hl]] Vāsanās are unmanifest; action is their final manifestation. As long as vāsanās exist, thoughts, desires and actions flow out of a person." },
        { k: "concept", t: "So [[hl]]'actionlessness' means the total exhaustion of vāsanās — desirelessness, thoughtlessness, vāsanā-lessness[[/hl]], which is the ultimate state of Perfection. Those ignorant of the chronology take it literally as abstinence from outward action while vāsanās remain within." },
        { k: "concept", t: "The result of that mistake: [[hl]]imposed physical restraint and denial of pleasure while desires linger. Such practice leads to suppression, not sublimation, of the personality.[[/hl]]" },
        { k: "concept", t: "{{sk}}Vāsanā{{/sk}} is cause, action is effect; then action becomes cause and vāsanā the effect. [[hl]]The cycle continues indefinitely, like tree and seed, or hen and egg.[[/hl]] Vedānta aims at eradicating vāsanās entirely, because they form the barrier between man and God." }
      ],
      terms: ["naiṣkarmya", "vāsanā", "siddhi", "sannyāsa"],
      refs: [],
      tags: ["Vāsanā", "Renunciation", "Action", "Suppression"]
    },
    {
      n: 5, topic: 2, speaker: "Kṛṣṇa",
      dev: "न हि कश्चित्क्षणमपि जातु तिष्ठत्यकर्मकृत् ।\nकार्यते ह्यवशः कर्म सर्वः प्रकृतिजैर्गुणैः ॥",
      iast: "na hi kaścitkṣaṇamapi jātu tiṣṭhatyakarmakṛt\nkāryate hyavaśaḥ karma sarvaḥ prakṛtijairguṇaiḥ",
      tr: "None can ever remain inactive even for a moment; all are made to act helplessly indeed by the qualities born of prakṛti (nature).",
      gist: "Your vāsanās choose your field of activity before you do.",
      points: [
        { k: "concept", t: "[[hl]]The kind of activity depends on the {{sk}}guṇa{{/sk}} of the vāsanās promoting it.[[/hl]] Vāsanās for music steer a person to music; vāsanās for sport drive him to the sports field. Different vāsanās propel people into different realms of activity." },
        { k: "concept", t: "The three temperaments: [[hl]]{{sk}}Tamas{{/sk}}[[/hl]] — ignorance and inertia; the tāmasika person has neither intellectual convictions to carry out nor emotional feelings to manifest, and lives a dull, inactive life. [[hl]]{{sk}}Rajas{{/sk}}[[/hl]] — passion, desire and agitation; fully involved in worldly experience, restless mind, vacillating emotions. [[hl]]{{sk}}Sattva{{/sk}}[[/hl]] — equanimous, serene, poised; contemplative, mind never straying from Truth, detached from worldly excitement. Sattva is the *trans*-active state." }
      ],
      calls: [
        {
          k: "concept", label: "The daily cycle of the guṇas",
          t: "Every personality contains all three thought-structures, mixed in different proportions — and [[hl]]each guṇa manifests at a different time of day[[/hl]].\n\n[[hl]]Sattva manifests in the early hours, between 4 and 6 a.m.[[/hl]] That period, called {{sk}}brahma muhūrta{{/sk}}, is considered the best time for spiritual study, contemplation and meditation. [[hl]]Rajas expresses itself during the course of the day; tamas in the later evening and night.[[/hl]]\n\nThis law holds for one and all — so one can promote sattva in oneself simply by planning one's activities around the cycle."
        }
      ],
      terms: ["guṇa", "prakṛti", "brahma muhūrta", "sattva", "rajas", "tamas"],
      refs: [],
      tags: ["Three guṇas", "Vāsanā", "Daily practice", "Action"]
    },
    {
      n: 6, topic: 2, speaker: "Kṛṣṇa",
      dev: "कर्मेन्द्रियाणि संयम्य य आस्ते मनसा स्मरन् ।\nइन्द्रियार्थान्विमूढात्मा मिथ्याचारः स उच्यते ॥",
      iast: "karmendriyāṇi saṁyamya ya āste manasā smaran\nindriyārthānvimūḍhātmā mithyācāraḥ sa ucyate",
      tr: "He who, restraining the organs of action, sits mentally indulging in the sense objects, he, of deluded understanding, is called a hypocrite.",
      gist: "Withdrawn outside, indulging inside — the double life the Gītā calls hypocrisy.",
      points: [
        { k: "concept", t: "A person can curtail the manifestation of vāsanās at the physical level by restraining the organs. [[hl]]But he will still desire the objects inwardly while externally withdrawn — he will indulge mentally while abstaining physically.[[/hl]]" },
        { k: "concept", t: "[[hl]]Many, particularly among the religious, lead this double life — putting on the garb of an ascetic while entertaining material and sensual desires within. Such impersonators are the real destroyers of religion.[[/hl]]" }
      ],
      calls: [
        {
          k: "concept", label: "On the word 'fool' in the śāstras",
          t: "The verse calls such a person {{sk}}vimūḍhātmā{{/sk}}. This is not condemnation. [[hl]]The śāstras use 'fool' precisely to indicate man's great potential to reach the Supreme.[[/hl]] A human being alone has the opportunity to realise and revel in the bliss of the Self — and he fritters it away for trivial joys of the flesh.\n\nTake a great tennis player at match point in a world final. One point wins him the title. He makes a careless error, drops the point, loses the match. His friends call him a fool. [[hl]]'Fool' refers to his failure to live up to a great potential[[/hl]] — so calling someone a fool actually places him on a high pedestal compared with every other creature.\n\nThe sages recognised human beings' relative closeness to Divinity, and regarded those who neglect the opportunity as fools."
        }
      ],
      terms: ["mithyācāra", "vimūḍhātmā", "karmendriya", "śāstra"],
      refs: [],
      tags: ["Hypocrisy", "Suppression", "Human potential"]
    },
    {
      n: 7, topic: 2, speaker: "Kṛṣṇa",
      dev: "यस्त्विन्द्रियाणि मनसा नियम्यारभतेऽर्जुन ।\nकर्मेन्द्रियैः कर्मयोगमसक्तः स विशिष्यते ॥",
      iast: "yastvindriyāṇi manasā niyamyārabhate'rjuna\nkarmendriyaiḥ karmayogamasaktaḥ sa viśiṣyate",
      tr: "But he who restraining the senses by the mind O Arjuna, engages his organs of action in the yoga of action without attachment, he excels.",
      gist: "The middle path between indulgence and suppression: check the indulgence at the mental level, not the physical.",
      points: [
        { k: "concept", t: "The formula stated as an equation: [[hl]]man minus desires equals God.[[/hl]] So the whole problem is how to annihilate desires." },
        { k: "concept", t: "Two failed approaches: [[hl]]physical and mental indulgence breeds more craving and no satisfaction; physical restraint with continued mental indulgence produces repression and hypocrisy.[[/hl]] In both, desires multiply." },
        { k: "concept", t: "The middle path: [[hl]]check the indulgence at the *mental* level, whether or not the body actually experiences the sense object. Mental indulgence, not physical experience, is what produces desire.[[/hl]]" },
        { k: "concept", t: "How it is done: [[hl]]fix a higher ideal, and keep the mind aloft on a higher plane while the sense organs contact the sense objects.[[/hl]] Dedicate the mind to a spiritual goal while the organs of action make contact with the world. That practice is {{sk}}karma yoga{{/sk}}." }
      ],
      terms: ["karma yoga", "asakta", "indriya"],
      refs: [],
      tags: ["Karma yoga", "Desire", "Ideal", "Middle path"]
    },
    {
      n: 8, topic: 2, speaker: "Kṛṣṇa",
      dev: "नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः ।\nशरीरयात्रापि च ते न प्रसिद्ध्येदकर्मणः ॥",
      iast: "niyataṁ kuru karma tvaṁ karma jyāyo hyakarmaṇaḥ\nśarīrayātrāpi ca te na prasiddhyedakarmaṇaḥ",
      tr: "Perform your obligatory action for action is superior to inaction; and even the maintenance of your body would not be possible by inaction.",
      gist: "Nature's own argument for work: the stagnant pool and the running brook.",
      points: [
        { k: "concept", t: "[[hl]]If you choose to remain idle you putrefy, you destroy yourself.[[/hl]] Even the body proves it — let any part remain inactive for a period and it loses strength and vitality. Physical exercise is required merely to maintain it." },
        { k: "concept", t: "{{sk}}Niyataṁ karma{{/sk}} obligatory action has two parts: [[hl]]{{sk}}nitya karma{{/sk}}, regular routine duty, and {{sk}}naimittika karma{{/sk}}, occasional special duty.[[/hl]] Everyone must perform both. Where it is unclear whether something is obligatory, [[hl]]obey your inner conscience — the conscience is the final determinant of right action[[/hl]]." },
        { k: "concept", t: "A structural point about culture: [[hl]]the basis of Hindu {{sk}}dharma{{/sk}} is performance of duty — serving society. Modern society revolves around claiming rights, on taking from society.[[/hl]] Any individual, society or nation that functions on rights rather than duties will deteriorate and perish. [[hl]]Taking deteriorates and serving nourishes.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the stagnant pool and the running brook",
          t: "[[hl]]Where water stagnates it becomes filthy and smells foul. Running water remains pure, clear and refreshing.[[/hl]] Learn the lesson from nature: if you want success, prosperity and peace, adopt the principle of running waters.\n\n[[hl]]A river keeps moving, overcoming all obstacles, ever progressing until it reaches the ocean.[[/hl]] Pursue that principle of ceaseless work all the way up to the abode of Truth."
        }
      ],
      terms: ["niyata karma", "nitya karma", "naimittika karma", "dharma"],
      refs: [],
      tags: ["Duty", "Action", "Rights & duties", "Work & vocation"]
    },
    {
      n: 9, topic: 2, speaker: "Kṛṣṇa",
      dev: "यज्ञार्थात्कर्मणोऽन्यत्र लोकोऽयं कर्मबन्धनः ।\nतदर्थं कर्म कौन्तेय मुक्तसङ्गः समाचर ॥",
      iast: "yajñārthātkarmaṇo'nyatra loko'yaṁ karmabandhanaḥ\ntadarthaṁ karma kaunteya muktasaṅgaḥ samācara",
      tr: "This world is bound by action other than those performed for the sake of yajña (sacrifice), O Kaunteya, perform action for that sake free from attachment.",
      gist: "The whole fire ritual decoded — every element of it stands for something in the way you work.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yajña{{/sk}} here means sacrificial activity dedicated to a higher cause.[[/hl]] Selfish, self-centred activity is what is 'opposed to yajña' — and it is what binds and fetters people the world over." },
        { k: "concept", t: "Why fire? [[hl]]Five elements constitute the world — space, air, fire, water, earth, in order of grossness. Fire is the first that can be *seen*[[/hl]], so it is chosen as the symbol from the world to represent the unseen Reality that transcends it." },
        { k: "note", t: "Hindus still perform yajñas across India, [[hl]]more out of blind faith than understanding[[/hl]] — the philosophical significance is rarely known to the practitioners." }
      ],
      calls: [
        {
          k: "story", label: "The ritual and what each part means",
          t: "[[hl]]The ritual:[[/hl]] a mud or brick trough, the {{sk}}kuṇḍa{{/sk}}, is built and firewood lit in it. Priests sit around and chant. Each participant brings grain from home and adds it to a common pile. One by one they take a handful and offer it to the fire with a prayer; ghee may also be offered. The flames shoot up — a blessing from the fire god. When all the grain and fuel are reduced to ashes, the ash is distributed as {{sk}}prasāda{{/sk}} and smeared on the forehead in three stripes. The yajña concludes with a visit to the temple.\n\n[[hl]]What it means:[[/hl]] the {{sk}}kuṇḍa{{/sk}} represents any field of activity. [[hl]]Offering grain to it symbolises offering each individual's abilities in his own field for a common cause[[/hl]], everyone working in a spirit of surrender without selfish motive. That attitude renders the action spiritual. [[hl]]The burning of the fuel is the exhaustion of vāsanās and desires. The three stripes of ash signify transcendence of sāttvika, rājasika and tāmasika vāsanās. Entering the temple afterwards represents the attainment of God-consciousness.[[/hl]]"
        },
        {
          k: "note", label: "Note",
          t: "The instruction to Arjuna follows directly: [[hl]]treat the battle as a yajña and fight for the welfare of the people.[[/hl]]"
        }
      ],
      terms: ["yajña", "kuṇḍa", "prasāda", "agni", "vāsanā", "pañca mahābhūta"],
      refs: ["Vedic ritual"],
      tags: ["Yajña", "Symbolism", "Ritual vs value", "Karma yoga"]
    },
    {
      n: 10, topic: 2, speaker: "Kṛṣṇa",
      dev: "सहयज्ञाः प्रजाः सृष्ट्वा पुरोवाच प्रजापतिः ।\nअनेन प्रसविष्यध्वमेष वोऽस्त्विष्टकामधुक् ॥",
      iast: "sahayajñāḥ prajāḥ sṛṣṭvā purovāca prajāpatiḥ\nanena prasaviṣyadhvameṣa vo'stviṣṭakāmadhuk",
      tr: "The Creator, having in the beginning created mankind together with yajña (sacrifice), said, \u201cBy this shall you propagate, let this be the milch-cow of your desired objects.\u201d",
      gist: "Only human beings can sacrifice self-interest for a higher cause. It was issued with the species.",
      points: [
        { k: "concept", t: "[[hl]]Only human beings have the capacity to sacrifice self-centred interest for a higher cause. No other creature can even conceive it.[[/hl]] The verse dramatises this by having the Creator issue yajña together with humanity itself." },
        { k: "concept", t: "Yajña carries two distinct benefits. [[hl]]First, productivity: the higher the ideal, the greater the potential to work. A high ideal generates more energy, so you produce more and you prosper.[[/hl]]" },
        { k: "concept", t: "[[hl]]Second, peace: when you identify with a higher cause, the desires belonging to the lower strata automatically diminish and fall off.[[/hl]] By escalating your goal in step with your capacity to sacrifice, you rise above your desires." },
        { k: "story", t: "The 'milch-cow' is {{sk}}Kāmadhenu{{/sk}}, the mythological cow of sage Vasiṣṭha, [[hl]]endowed with the power to grant any wish asked of it[[/hl]]. Yajña activity is compared to it because it likewise satisfies all desires and thereby gives peace." }
      ],
      calls: [
        {
          k: "concept", label: "Deserve, never desire",
          t: "Desires are like bacteria: [[hl]]they multiply fast if not checked, and they are the diseases of the mind[[/hl]] — producing agitation and sorrow, ruining concentration and productivity.\n\nThe law is exact: [[hl]]you get what you deserve, not what you desire. Deserve, never desire. Rise above desire, and the object of desire seeks you. The moment you start desiring, craving, asking, begging, the object of desire leaves you.[[/hl]]"
        }
      ],
      terms: ["prajāpati", "kāmadhenu", "yajña"],
      refs: ["Purāṇic tradition"],
      tags: ["Yajña", "Desire", "Ideal", "Work & vocation"]
    },
    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "देवान्भावयतानेन ते देवा भावयन्तु वः ।\nपरस्परं भावयन्तः श्रेयः परमवाप्स्यथ ॥",
      iast: "devānbhāvayatānena te devā bhāvayantu vaḥ\nparasparaṁ bhāvayantaḥ śreyaḥ paramavāpsyatha",
      tr: "Nourish the gods with this and may those gods nourish you; nourishing one another, you shall attain the supreme good.",
      gist: "The Hindu pantheon is not polytheism — it is a plan for keeping God in mind while chasing the world.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Devas{{/sk}} is plural, but this does not make Hinduism polytheistic.[[/hl]] Hinduism always speaks of the one God, the supreme Self in all beings. The gods and goddesses merely represent the powers and functions of that one God in the manifest world." },
        { k: "concept", t: "The design behind it: [[hl]]a person's attention is always drawn to the world, so the sages divinised everything in the world.[[/hl]] Then all worldly pursuits remind people of the Supreme even while they are engaged with the objects of desire." },
        { k: "story", t: "[[hl]]Wealth is personified as goddess Lakṣmī, so the one running after material wealth remembers her in every transaction. Knowledge is personified as Sarasvatī, so the one pursuing knowledge remembers her.[[/hl]] The mind is elevated even as worldly gains are pursued." },
        { k: "concept", t: "So {{sk}}devas{{/sk}} here symbolises the entire sphere of human activity. [[hl]]Whatever you pursue, pursue it remembering God — pursue it in a spirit of yajña. Work then becomes worship.[[/hl]]" }
      ],
      terms: ["deva", "prajāpati", "lakṣmī", "sarasvatī"],
      refs: [],
      tags: ["Yajña", "Symbolism", "Worship", "One God"]
    },
    {
      n: 12, topic: 2, speaker: "Kṛṣṇa",
      dev: "इष्टान्भोगान्हि वो देवा दास्यन्ते यज्ञभाविताः ।\nतैर्दत्तानप्रदायैभ्यो यो भुङ्क्ते स्तेन एव सः ॥",
      iast: "iṣṭānbhogānhi vo devā dāsyante yajñabhāvitāḥ\ntairdattānapradāyaibhyo yo bhuṅkte stena eva saḥ",
      tr: "Verily, the gods, nourished by sacrifice, will give you the desired enjoyments. He who enjoys what is given by them without having offered to them, is indeed a thief.",
      gist: "The tāmasika type: takes from society without giving anything back. The verse calls him a thief.",
      points: [
        { k: "idea", t: "Note the grammatical retreat. The previous verse had Kṛṣṇa speaking in the imperative as though he were the Creator himself, which likely bewildered Arjuna, who still saw him as an old friend. [[hl]]Here he returns to the third person and simple future — the same truth, stated less startlingly.[[/hl]]" },
        { k: "concept", t: "From here Kṛṣṇa classifies people by their adherence to yajña. [[hl]]This verse describes the lowest, the {{sk}}tāmasika{{/sk}}: those who take freely from society without giving back, who consume without even the thought of producing.[[/hl]] Such a person is called {{sk}}stena{{/sk}}, a thief — and the harm falls chiefly on himself." },
        { k: "concept", t: "The philosophical version: [[hl]]you are a debtor from your very birth.[[/hl]] From day one you partake of oxygen, water, milk, temperature and pressure, food and a million other resources. [[hl]]Acknowledge every receipt at least in spirit — it is the spirit of repaying, not the actual compensation, that matters.[[/hl]]" }
      ],
      calls: [
        {
          k: "ref", label: "References",
          t: "Horace Greeley: [[hl]]the darkest hour of life is when you plan to get money without earning it[[/hl]].\n\nProphet Mohammed: [[hl]]the best of you is he who is best at repaying[[/hl]]."
        }
      ],
      terms: ["stena", "yajña", "tāmasika"],
      refs: ["Horace Greeley", "Islamic tradition"],
      tags: ["Yajña", "Three guṇas", "Rights & duties", "Gratitude"]
    },
    {
      n: 13, topic: 2, speaker: "Kṛṣṇa",
      dev: "यज्ञशिष्टाशिनः सन्तो मुच्यन्ते सर्वकिल्बिषैः ।\nभुञ्जते ते त्वघं पापा ये पचन्त्यात्मकारणात् ॥",
      iast: "yajñaśiṣṭāśinaḥ santo mucyante sarvakilbiṣaiḥ\nbhuñjate te tvaghaṁ pāpā ye pacantyātmakāraṇāt",
      tr: "The righteous who eat the remnants of sacrifice are freed from all sins, but those sinners, who cook for their own sake, eat sin.",
      gist: "The rājasika cook but never eat. Sin here means the mental agitation an action leaves behind.",
      points: [
        { k: "concept", t: "[[hl]]The {{sk}}rājasika{{/sk}} are called sinners because of the agitated state of their minds. Selfish actions performed with egocentric desire create mental agitation — and any action causing such agitation is a sin.[[/hl]]" },
        { k: "concept", t: "Their occupation is more and more acquisition and pleasure; their gross and selfish attitude harasses them with worry, anxiety, stress and strain. [[hl]]They merely cook (acquire) but never eat (enjoy).[[/hl]] As the saying goes, [[hl]]fools build houses, the wise live in them[[/hl]]." },
        { k: "concept", t: "The {{sk}}sāttvika{{/sk}} contrast: [[hl]]they work for a high ideal beyond self-centred interest — the welfare of a community, a country, fellow beings, ultimately Self-realisation.[[/hl]] Acting so, they shed desires and the agitations that are sin — and they alone find true enjoyment in this world." }
      ],
      terms: ["yajñaśiṣṭa", "pāpa", "rājasika", "sāttvika"],
      refs: [],
      tags: ["Yajña", "Three guṇas", "Sin", "Ideal"]
    },
    {
      n: "14-15", topic: 2, speaker: "Kṛṣṇa",
      dev: "अन्नाद्भवन्ति भूतानि पर्जन्यादन्नसम्भवः ।\nयज्ञाद्भवति पर्जन्यो यज्ञः कर्मसमुद्भवः ॥\nकर्म ब्रह्मोद्भवं विद्धि ब्रह्माक्षरसमुद्भवम् ।\nतस्मात्सर्वगतं ब्रह्म नित्यं यज्ञे प्रतिष्ठितम् ॥",
      iast: "annādbhavanti bhūtāni parjanyādannasambhavaḥ\nyajñādbhavati parjanyo yajñaḥ karmasamudbhavaḥ\nkarma brahmodbhavaṁ viddhi brahmākṣarasamudbhavam\ntasmātsarvagataṁ brahma nityaṁ yajñe pratiṣṭhitam",
      tr: "From food come forth beings, from rain food is produced, from yajña arises rain and yajña is born of action. Know that action arises from Brahmā and Brahmā arises from the Imperishable. Therefore, the all-pervading Brahman ever rests in yajña.",
      gist: "An agricultural metaphor for the whole cycle — and yajña is the pivot on which it turns.",
      points: [
        { k: "concept", t: "The descending chain: [[hl]]out of the infinite Brahman arises Brahmā the Creator; from Brahmā spring all terrestrial activities; from action comes yajña; from yajña, rain; from rain, food; from food, living beings.[[/hl]]" },
        { k: "concept", t: "The working meaning: [[hl]]when people perform yajña activities they create the right mental climate — the 'rain' — which is essential even for the production of material goods, the 'food'.[[/hl]] Effective production requires a conducive atmosphere among workers." },
        { k: "concept", t: "'Food' is not only for the stomach but [[hl]]for all the sense organs as well[[/hl]]. Where agricultural and manufactured products abound, there is exuberance of life." },
        { k: "concept", t: "So the all-pervading Reality emerges in the end as the multitude of beings — and [[hl]]of all living beings the human alone can regain the state of Brahman, and only through yajña. Hence yajña is the pivot balancing the unmanifest and manifest Brahman.[[/hl]]" },
        { k: "note", t: "That rituals of fire-worship bring rain is a belief still current in India — elaborate yajñas are performed to invoke the rain-god during drought, and participants point to the rain that usually falls at their conclusion." }
      ],
      terms: ["brahman", "brahmā", "akṣara", "parjanya", "yajña"],
      refs: [],
      tags: ["Yajña", "Brahman", "Cosmology", "Symbolism"]
    },
    {
      n: 16, topic: 2, speaker: "Kṛṣṇa",
      dev: "एवं प्रवर्तितं चक्रं नानुवर्तयतीह यः ।\nअघायुरिन्द्रियारामो मोघं पार्थ स जीवति ॥",
      iast: "evaṁ pravartitaṁ cakraṁ nānuvartayatīha yaḥ\naghāyurindriyārāmo moghaṁ pārtha sa jīvati",
      tr: "He who does not follow here the wheel thus set in motion, living in sin and rejoicing in the senses, he lives in vain, O Pārtha.",
      gist: "Sacrificial action is unpleasant at the start and expands into prosperity; sense indulgence is the reverse.",
      points: [
        { k: "concept", t: "[[hl]]People take to sensual indulgence freely because it provides instant pleasure[[/hl]], not understanding that these activities lead later to sorrow and distress." },
        { k: "concept", t: "The reverse profile: [[hl]]those who initiate sacrificial action often find it unpleasant at the beginning — but the same actions later develop into enlarging ripples of prosperity and peace.[[/hl]] The wise know this and adhere to the path of yajña." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the candy and the banknotes",
          t: "Hold a candy in one hand and a bundle of ten thousand rupees in the other. Offer both to a little child and ask him to choose. [[hl]]The child reaches for the candy.[[/hl]] Offer the same to an adult and he chooses the money.\n\nWhy? [[hl]]The adult knows their relative values; the child lacks that knowledge.[[/hl]] So too the ignorant pick the candies of the world and lose the precious kingdom of heaven lying within them."
        }
      ],
      terms: ["cakra", "indriyārāma"],
      refs: [],
      tags: ["Yajña", "Desire", "Discrimination"]
    },
    {
      n: 17, topic: 2, speaker: "Kṛṣṇa",
      dev: "यस्त्वात्मरतिरेव स्यादात्मतृप्तश्च मानवः ।\nआत्मन्येव च सन्तुष्टस्तस्य कार्यं न विद्यते ॥",
      iast: "yastvātmaratireva syādātmatṛptaśca mānavaḥ\nātmanyeva ca santuṣṭastasya kāryaṁ na vidyate",
      tr: "But the man who rejoices in the Self, is satisfied in the Self and is content in the Self alone, for him there is nothing to be done.",
      gist: "Three phrases for the Self, answering the three levels at which people are ordinarily caught.",
      points: [
        { k: "concept", t: "[[hl]]The threefold repetition — rejoices in, is satisfied in, is content in the Self — answers people's involvement at the three levels of body, mind and intellect.[[/hl]] People are caught in the mire of perceptions, emotions and thoughts, riddled with physical demands, emotional cravings and intellectual plans." },
        { k: "concept", t: "Why obligatory duties exist at all: [[hl]]because people have these obsessions they must act, or suffer repression. Obligatory duties are fixed so that acting fulfils desires *and* furthers spiritual progress at once.[[/hl]]" },
        { k: "concept", t: "[[hl]]A Self-realised soul has no desires. He is thoroughly contented with his own Self and totally self-sufficient for his happiness. Therefore he has no obligatory duties.[[/hl]] The verse states a privilege, not a general licence." }
      ],
      terms: ["ātmarati", "ātmatṛpta", "santuṣṭa"],
      refs: [],
      tags: ["Realisation", "Duty", "Body–Mind–Intellect"]
    },
    {
      n: 18, topic: 2, speaker: "Kṛṣṇa",
      dev: "नैव तस्य कृतेनार्थो नाकृतेनेह कश्चन ।\nन चास्य सर्वभूतेषु कश्चिदर्थव्यपाश्रयः ॥",
      iast: "naiva tasya kṛtenārtho nākṛteneha kaścana\nna cāsya sarvabhūteṣu kaścidarthavyapāśrayaḥ",
      tr: "For him there is no interest whatever here in what is done or what is not done, nor does he depend upon any being for any object.",
      gist: "What a waker feels about the unfinished business of his dream.",
      points: [
        { k: "idea", t: "The Self-realised soul has reached the state of desirelessness and absolute fulfilment. He depends on no object and no being." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — re-entering your own dream",
          t: "Imagine you dream you are a great social worker. In the dream you do yeoman service to the poor, collect large sums and build homes for the homeless. You arrange a grand function at which a dignitary will hand over the building documents. [[hl]]At that crucial moment, just as the distribution is to begin, you wake up.[[/hl]]\n\nNow suppose you had a passport to re-enter that very same dream. [[hl]]What would be your interest in what is done or not done? Would you be keen to complete the project? Would you depend on anyone in the dream to satisfy the desires of the dream?[[/hl]] On waking, the waker instantly dissociates himself from the dream world entirely.\n\n[[hl]]Similarly, on reaching the fourth plane of God-consciousness the enlightened soul wakes up, as it were, and finds himself liberated from the waking world[[/hl]] of objects and beings, perceptions and actions, emotions and thoughts."
        }
      ],
      terms: ["turīya"],
      refs: [],
      tags: ["Realisation", "Three states of consciousness", "Detachment"]
    },
    {
      n: 19, topic: 2, speaker: "Kṛṣṇa",
      dev: "तस्मादसक्तः सततं कार्यं कर्म समाचर ।\nअसक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥",
      iast: "tasmādasaktaḥ satataṁ kāryaṁ karma samācara\nasakto hyācarankarma paramāpnoti pūruṣaḥ",
      tr: "Therefore, without attachment always perform actions which should be done, for by performing action without attachment man reaches the Supreme.",
      gist: "The conclusion of the intellectual case — and the word 'therefore' has earned its place.",
      points: [
        { k: "concept", t: "This closes verses 4–19, the logical case for action. [[hl]]As long as you have vāsanās you are bound to certain obligatory functions; you must not avoid them.[[/hl]]" },
        { k: "concept", t: "What blocks it: [[hl]]your powerful likes and dislikes prevent you from doing what you ought to do. You yield instead to the attachments of the mind, doing what it likes and avoiding what it dislikes — and preferences often conflict with duties.[[/hl]]" },
        { k: "concept", t: "[[hl]]Only your intellect, not your mind, can judge and decide the right course of action[[/hl]] — because the mind has attachments and desires and the intellect does not." }
      ],
      terms: ["asakta", "tasmāt", "rāga", "dveṣa"],
      refs: [],
      tags: ["Karma yoga", "Intellect", "Likes & dislikes", "Duty"]
    },

    {
      n: 20, topic: 3, speaker: "Kṛṣṇa",
      dev: "कर्मणैव हि संसिद्धिमास्थिता जनकादयः ।\nलोकसङ्ग्रहमेवापि सम्पश्यन्कर्तुमर्हसि ॥",
      iast: "karmaṇaiva hi saṁsiddhimāsthitā janakādayaḥ\nlokasaṅgrahamevāpi sampaśyankartumarhasi",
      tr: "Verily by action alone Janaka and others attained Perfection; even with an eye to the welfare of the world also you should perform action.",
      gist: "The intellectual case failed to move him, so the register changes. Two appeals in one verse.",
      points: [
        { k: "concept", t: "[[hl]]Sixteen verses of intellectual argument produced no sign of recovery.[[/hl]] So from here to verse 24 Kṛṣṇa makes six emotional appeals. Arjuna does respond to the combination — which is why the exposition of right action can begin at verse 25." },
        { k: "concept", t: "[[hl]]Appeal 1 — DEVOTION.[[/hl]] 'Janaka and others' includes Aśvapati, Ikṣvāku, Prahlāda and Ambarīṣa. These masters followed the Path of Action to realise God, and Arjuna revered them all. Kṛṣṇa uses that devotion to move him to follow their footsteps." },
        { k: "concept", t: "[[hl]]Appeal 2 — PERSUASION.[[/hl]] {{sk}}Lokasaṅgraha{{/sk}}, the welfare of the world: fight anyway for the benefit of the people, even if you personally wish to avoid it. Arjuna empathised with the masses, and Kṛṣṇa makes good use of that." }
      ],
      terms: ["lokasaṅgraha", "saṁsiddhi", "janaka"],
      refs: [],
      tags: ["Karma yoga", "Teacher–student", "Welfare of the world"]
    },
    {
      n: 21, topic: 3, speaker: "Kṛṣṇa",
      dev: "यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः ।\nस यत्प्रमाणं कुरुते लोकस्तदनुवर्तते ॥",
      iast: "yadyadācarati śreṣṭhastattadevetaro janaḥ\nsa yatpramāṇaṁ kurute lokastadanuvartate",
      tr: "Whatsoever the superior person does that alone other people do, whatever standard he sets that the world follows.",
      gist: "A law of mass psychology — and it operates just as reliably in the negative.",
      points: [
        { k: "concept", t: "The law applies to every facet of life: [[hl]]subjects emulate their ruler, students their teacher, children their parents.[[/hl]]" },
        { k: "concept", t: "[[hl]]And it functions in the negative.[[/hl]] When a ruler is corrupt the subjects take to corruption. When a teacher is indisciplined the students become the same. When the head of a family is lazy the other members develop the same trait." },
        { k: "concept", t: "So for the well-being of a state, institution or family, the head must lead the way. [[hl]]It is not what he says that matters but what he does.[[/hl]]" },
        { k: "concept", t: "[[hl]]Appeal 3 — VANITY.[[/hl]] Kṛṣṇa is addressing the prince, the leader, the great warrior in Arjuna: the masses await your example, the country's welfare is at stake, everything depends on your move. His self-importance is being fed, deliberately." }
      ],
      terms: ["śreṣṭha", "pramāṇa"],
      refs: [],
      tags: ["Leadership", "Teacher–student", "Welfare of the world"]
    },
    {
      n: 22, topic: 3, speaker: "Kṛṣṇa",
      dev: "न मे पार्थास्ति कर्तव्यं त्रिषु लोकेषु किंचन ।\nनानवाप्तमवाप्तव्यं वर्त एव च कर्मणि ॥",
      iast: "na me pārthāsti kartavyaṁ triṣu lokeṣu kiṁcana\nnānavāptamavāptavyaṁ varta eva ca karmaṇi",
      tr: "O Pārtha, there is nothing in the three worlds that has to be done by Me, nor anything unattained that has to be attained, yet I engage in action.",
      gist: "Appeal 4 — the personal one. 'I am doing it; why don't you join me?'",
      points: [
        { k: "concept", t: "[[hl]]Appeal 4 — PERSONAL APPEAL.[[/hl]] One reaches for this when intellectual reasoning fails: you convince another by suggesting he follow your own example. [[hl]]It works in most cases, because out of personal weakness the masses tend to imitate rather than act independently.[[/hl]]" },
        { k: "concept", t: "The 'three worlds' may be heaven, earth and the netherworld — or [[hl]]the waking, dream and deep-sleep worlds[[/hl]]. All of them together cannot offer Kṛṣṇa a motive that would induce him to act; he is in absolute fulfilment. And yet he acts." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the cup of coffee",
          t: "You offer a friend a cup of coffee. He declines. You persuade him again; he still refuses. [[hl]]But say instead, 'I am having one, why don't you join me?' — and invariably he accepts.[[/hl]]\n\nKṛṣṇa makes exactly this appeal: there is nothing in the three worlds that I need to do or attain, yet I engage myself in action. Since I am acting, why don't you join me?"
        }
      ],
      terms: ["trailokya", "kartavya"],
      refs: [],
      tags: ["Teacher–student", "Three states of consciousness", "Action"]
    },
    {
      n: 23, topic: 3, speaker: "Kṛṣṇa",
      dev: "यदि ह्यहं न वर्तेयं जातु कर्मण्यतन्द्रितः ।\nमम वर्त्मानुवर्तन्ते मनुष्याः पार्थ सर्वशः ॥",
      iast: "yadi hyahaṁ na varteyaṁ jātu karmaṇyatandritaḥ\nmama vartmānuvartante manuṣyāḥ pārtha sarvaśaḥ",
      tr: "If indeed I do not ever engage in action, unwearied, men would in every way follow my path, O Pārtha.",
      gist: "Appeal 5 — fear. And note that this one deliberately abandons logic.",
      points: [
        { k: "concept", t: "[[hl]]Appeal 5 — FEAR.[[/hl]] Kṛṣṇa works assiduously for the welfare of the people, and people look up to him. If he stopped, people from all walks of life would abstain from action too, and work would come to a grinding halt everywhere." },
        { k: "concept", t: "[[hl]]This is a purely emotional appeal, and Kṛṣṇa leaves logic out of it on purpose.[[/hl]] Had Arjuna been reasoning, he might have replied: continue with your own action while I abstain — how does my refusal to fight actually interfere with your activities? [[hl]]Arjuna had not the reasoning power at this point to analyse it thus[[/hl]], and Kṛṣṇa is using precisely that." }
      ],
      terms: ["vartman", "atandrita"],
      refs: ["Gītā 3.21"],
      tags: ["Teacher–student", "Leadership", "Fear"]
    },
    {
      n: 24, topic: 3, speaker: "Kṛṣṇa",
      dev: "उत्सीदेयुरिमे लोका न कुर्यां कर्म चेदहम् ।\nसङ्करस्य च कर्ता स्यामुपहन्यामिमाः प्रजाः ॥",
      iast: "utsīdeyurime lokā na kuryāṁ karma cedaham\nsaṅkarasya ca kartā syāmupahanyāmimāḥ prajāḥ",
      tr: "These worlds would perish if I did not perform action, I should be the cause of confusion of castes and should destroy these people.",
      gist: "Appeal 6 — the threat. Kṛṣṇa saw the fear land, and pressed.",
      points: [
        { k: "concept", t: "[[hl]]Appeal 6 — THREAT.[[/hl]] Kṛṣṇa evidently noticed a response when he induced fear in the previous verse, and capitalises on it: total anarchy will prevail if I stop acting." },
        { k: "concept", t: "The reasoning behind the threat: [[hl]]the four castes originally categorised individuals according to their own natures, with duties matching their temperaments. Each carried out his function willingly because he was doing what came naturally.[[/hl]] If people stopped performing their functions there would be total confusion and destruction." }
      ],
      calls: [
        {
          k: "concept", label: "The six appeals, in order",
          t: "[[hl]]1. DEVOTION[[/hl]] — to the great personalities of the past who reached God through action (v. 20).\n[[hl]]2. PERSUASION[[/hl]] — fight at least for the welfare of society, if not for yourself (v. 20).\n[[hl]]3. VANITY[[/hl]] — you are a leader; others will follow your lead (v. 21).\n[[hl]]4. PERSONAL APPEAL[[/hl]] — follow my example and act (v. 22).\n[[hl]]5. FEAR[[/hl]] — the dire consequences of inaction (v. 23).\n[[hl]]6. THREAT[[/hl]] — the people and the world would be annihilated if everyone ceased action as you propose (v. 24).\n\n[[hl]]The plan worked: sound logic and reason first, emotional props to support it after.[[/hl]] Only now does Kṛṣṇa give the technique of right action."
        }
      ],
      terms: ["saṅkara", "prajā"],
      refs: [],
      tags: ["Teacher–student", "Caste & guṇa", "Leadership"]
    },

    {
      n: 25, topic: 4, speaker: "Kṛṣṇa",
      dev: "सक्ताः कर्मण्यविद्वांसो यथा कुर्वन्ति भारत ।\nकुर्याद्विद्वांस्तथासक्तश्चिकीर्षुर्लोकसङ्ग्रहम् ॥",
      iast: "saktāḥ karmaṇyavidvāṁso yathā kurvanti bhārata\nkuryādvidvāṁstathāsaktaścikīrṣurlokasaṅgraham",
      tr: "O Bhārata, as the ignorant act attached to action, so should the wise act, unattached, wishing the welfare of the world.",
      gist: "The ignorant and the wise both act. The whole difference is in the mental attitude.",
      points: [
        { k: "concept", t: "Verses 25–35 are [[hl]]the core of the chapter, acclaimed as one of the most brilliant expositions on right human activity[[/hl]]." },
        { k: "concept", t: "Why it matters so much for humans specifically: [[hl]]of all living creatures the human being alone has a choice of action.[[/hl]] A lion must prey ferociously; a deer cannot help living harmlessly. [[hl]]Human beings have enormous flexibility — a human can choose to be more destructive than a lion or gentler than a deer.[[/hl]]" },
        { k: "concept", t: "[[hl]]The ignorant person has an obsession for action.[[/hl]] He becomes involved and attached, binds himself emotionally to his field, and acts merely to fulfil egocentric desire. He sweats all his life for comforts for himself and perhaps his family, entertaining no other goal." },
        { k: "concept", t: "[[hl]]The wise person works less selfishly[[/hl]], visualising an ideal that serves a common cause and benefits society or nation. He does not confine his activity to personal pleasure or profit." }
      ],
      terms: ["lokasaṅgraha", "avidvān", "vidvān", "asakta"],
      refs: [],
      tags: ["Karma yoga", "Free will", "Ideal", "Detachment"]
    },
    {
      n: 26, topic: 4, speaker: "Kṛṣṇa",
      dev: "न बुद्धिभेदं जनयेदज्ञानां कर्मसङ्गिनाम् ।\nजोषयेत्सर्वकर्माणि विद्वान्युक्तः समाचरन् ॥",
      iast: "na buddhibhedaṁ janayedajñānāṁ karmasaṅginām\njoṣayetsarvakarmāṇi vidvānyuktaḥ samācaran",
      tr: "Let not the wise man unsettle the minds of the ignorant attached to action; acting united (with the Self) let him render all actions attractive.",
      gist: "You cannot force anyone into higher values. Lead the way and let them be attracted.",
      points: [
        { k: "concept", t: "[[hl]]The ignorant may understand and even appreciate the value of your words, but cannot instantly implement them, because of the power of their own vāsanās.[[/hl]]" },
        { k: "concept", t: "Two pieces of advice: [[hl]]pursue the Self and gain spiritual perfection so as to attract others by example; and do not sermonise and unsettle the minds of those less developed[[/hl]] — you can only lure them gradually to higher values by living up to them yourself." },
        { k: "concept", t: "Applied to parents: [[hl]]elders, far from perfect themselves, constantly correct youngsters, dictating rigid rules that force children to act against their nature. The youth revolt against such unnatural education.[[/hl]] Young people ought not to be dictated to by doctrines and dogmas. [[hl]]Whatever is forced is never forceful. That is the law.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the river and the speeding car",
          t: "[[hl]]The course of a river curves gently but never turns at right angles. A car at high speed can only change direction gradually — swerve sharply and it goes off the road.[[/hl]]\n\nThe same holds for self-development. The vāsanās of an individual take their own course and evolve gradually. [[hl]]You cannot change others overnight with your knowledge.[[/hl]]"
        }
      ],
      terms: ["buddhibheda", "vāsanā"],
      refs: [],
      tags: ["Teacher–student", "Vāsanā", "Parenting", "Gradual growth"]
    },
    {
      n: 27, topic: 4, speaker: "Kṛṣṇa",
      dev: "प्रकृतेः क्रियमाणानि गुणैः कर्माणि सर्वशः ।\nअहङ्कारविमूढात्मा कर्ताहमिति मन्यते ॥",
      iast: "prakṛteḥ kriyamāṇāni guṇaiḥ karmāṇi sarvaśaḥ\nahaṅkāravimūḍhātmā kartāhamiti manyate",
      tr: "Actions in all cases are performed by the guṇas (qualities) of prakṛti (nature); one who is deluded by egoism thinks \u201cI am the doer.\u201d",
      gist: "The Self is the source of all activity and does not act. Ego is the mistake of claiming the action.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Vāsanā{{/sk}} is cause and action is effect; the vāsanā is the prime mover in the mechanism of all action.[[/hl]] The range of human activity is only the expression of the guṇas of one's own individual nature." },
        { k: "concept", t: "[[hl]]Beyond all actions, guṇas and vāsanās lies the supreme Self — the primeval source of all activity. But the Self does not act.[[/hl]] Not knowing this, and involved in his guṇas, the ignorant person deludes himself into believing he is the actor." }
      ],
      terms: ["ahaṅkāra", "guṇa", "prakṛti", "kartā", "vāsanā"],
      refs: [],
      tags: ["Ego", "Three guṇas", "Self / Ātman", "Actionlessness"]
    },
    {
      n: 28, topic: 4, speaker: "Kṛṣṇa",
      dev: "तत्त्ववित्तु महाबाहो गुणकर्मविभागयोः ।\nगुणा गुणेषु वर्तन्त इति मत्वा न सज्जते ॥",
      iast: "tattvavittu mahābāho guṇakarmavibhāgayoḥ\nguṇā guṇeṣu vartanta iti matvā na sajjate",
      tr: "But he, O Mahābāho, with true insight into the distinctions of guṇas (qualities) and actions, knowing that guṇas (as senses) abide in guṇas (as objects), is not attached.",
      gist: "As the vāsanās, so the thoughts, desires and actions — and the wise man watches the whole machinery from outside it.",
      points: [
        { k: "concept", t: "[[hl]]As the vāsanās, so the thoughts, desires and actions.[[/hl]] Sāttvika vāsanās manifest as sāttvika thought and action; kind and generous vāsanās produce kind and generous ideas, feelings and actions; cruel and wicked vāsanās likewise." },
        { k: "concept", t: "The enlightened one [[hl]]recognises vāsanās, guṇas and actions as functioning apart from the Self. He becomes a witness observing the guṇas function[[/hl]], and remains detached and unaffected." },
        { k: "story", t: "He understands that [[hl]]everyone's internal guṇas will perforce draw them to compatible beings, objects and environments[[/hl]] — students in the company of students in an academic environment, professionals with professionals, elephants with elephants and ants with ants." },
        { k: "concept", t: "[[hl]]Perfection is a spectrum, not a switch.[[/hl]] With no insight into the distinction between the inner Self and the outer play of vāsanās, one is fully attached to the world; as the knowledge grows one identifies more with the Self and becomes progressively more objective, until absolute Perfection." },
        { k: "note", t: "{{sk}}Mahābāho{{/sk}} 'mighty-armed' — implying that Arjuna should use his strength and valour to gain this mastery over his own vāsanās, guṇas and actions." }
      ],
      terms: ["tattvavit", "guṇa", "sākṣī", "mahābāho"],
      refs: [],
      tags: ["Three guṇas", "Witness", "Objectivity", "Vāsanā"]
    },
    {
      n: 29, topic: 4, speaker: "Kṛṣṇa",
      dev: "प्रकृतेर्गुणसम्मूढाः सज्जन्ते गुणकर्मसु ।\nतानकृत्स्नविदो मन्दान्कृत्स्नविन्न विचालयेत् ॥",
      iast: "prakṛterguṇasammūḍhāḥ sajjante guṇakarmasu\ntānakṛtsnavido mandānkṛtsnavinna vicālayet",
      tr: "Those deluded by the guṇas (qualities) of prakṛti (nature) are attached to the functions of the guṇas; the one with perfect knowledge should not unsettle the dull-witted whose knowledge is imperfect.",
      gist: "Objectivity is being a sākṣī, a witness — and the child in the cinema shows what it isn't.",
      points: [
        { k: "concept", t: "The knower of the Self [[hl]]realises that the Self is beyond body, mind, intellect and their functionings, and watches them as you would watch action in a movie[[/hl]]." },
        { k: "concept", t: "[[hl]]Forcing knowledge on unprepared and immature minds is not merely futile but can prove detrimental.[[/hl]] They must put in time and effort to grow out of their attachments and reach maturity." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the child at the cinema",
          t: "Watching a movie you distance yourself from the shadows on the screen. You may enjoy the characters and their roles, but you never forget your separateness. [[hl]]However much feeling and thought the movie stimulates, you always remember you have nothing to do with it. That is objectivity — being a {{sk}}sākṣī{{/sk}}, a witness.[[/hl]]\n\nNow imagine a child in the same theatre. [[hl]]The child lacks that objectivity: the sight of a tiger in the movie terrifies him, and no one can relieve his suffering as long as he remains in the darkness of the theatre.[[/hl]] One can only educate him gradually out of his ignorance.\n\nThe mass of humanity gropes in exactly that darkness."
        }
      ],
      terms: ["sākṣī", "kṛtsnavit", "akṛtsnavid"],
      refs: [],
      tags: ["Witness", "Objectivity", "Teacher–student", "Gradual growth"]
    },
    {
      n: 30, topic: 4, speaker: "Kṛṣṇa",
      dev: "मयि सर्वाणि कर्माणि संन्यस्याध्यात्मचेतसा ।\nनिराशीर्निर्ममो भूत्वा युध्यस्व विगतज्वरः ॥",
      iast: "mayi sarvāṇi karmāṇi sannyasyādhyātmacetasā\nnirāśīrnirmamo bhūtvā yudhyasva vigatajvaraḥ",
      tr: "Renouncing all actions in Me, with thoughts resting on the Self, free from hope and attachment, fight without (mental) fever.",
      gist: "The blueprint of ideal action: three disciplines that generate energy, three leaks that must be closed.",
      points: [
        { k: "concept", t: "[[hl]]An ideal action has two requisites: it must generate energy, and it must not allow energy to dissipate through unproductive channels.[[/hl]] The same formula serves a terrestrial or a transcendental goal — use it for productivity and prosperity, or direct it to realising the Self." },
        { k: "concept", t: "[[hl]]Generating energy — 1. Dynamic action by the body.[[/hl]] The word used is {{sk}}yudhyasva{{/sk}}, 'fight': dynamic action directed to victory over the world's challenges. Action builds energy; inaction weakens and destroys the body." },
        { k: "concept", t: "[[hl]]2. Surrender to an ideal by the mind.[[/hl]] An ideal is a nobler purpose beyond the selfish interests of your own body, mind and intellect. Acting in surrender to it gives mental stamina — and the higher the ideal, the greater the stamina." },
        { k: "concept", t: "[[hl]]3. Focussing of thoughts on the Self by the intellect.[[/hl]] The intellect maintains awareness of the Self as the source of all action and directs all action to the chosen ideal. That is what keeps you from becoming enmeshed in your own activity." },
        { k: "concept", t: "[[hl]]Closing the leaks — three words name them: ego ({{sk}}mama{{/sk}}), hope ({{sk}}āśā{{/sk}}) and fever ({{sk}}jvara{{/sk}}).[[/hl]] Ego arises from memories of the past, letting old worries infiltrate and disturb present action. Hope is craving the fruit, creating anxiety about a result that belongs to the future. Fever is feverish excitement over the present activity itself — a fever of doing." },
        { k: "concept", t: "So: [[hl]]clip the worries of the past and the anxieties of the future, and plunge into your present activity without the least excitement.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — water, wind and light",
          t: "[[hl]]Water flowing in one direction gathers power. Wind blowing in one direction is forceful. Light focussed in one direction is brilliant.[[/hl]] So too, by proper utilisation of body, mind and intellect towards a single chosen ideal, you gather immense strength for reaching your goal."
        },
        {
          k: "note", label: "Note",
          t: "Though the Gītā stresses dynamic action, [[hl]]people generally take up this great textbook after retirement. Study of the Gītā has become a post-retirement pastime.[[/hl]]"
        }
      ],
      terms: ["adhyātmacetas", "nirāśī", "nirmama", "vigatajvara", "yudhyasva"],
      refs: [],
      tags: ["Karma yoga", "Ideal", "Body–Mind–Intellect", "Technique of action"]
    },
    {
      n: 31, topic: 4, speaker: "Kṛṣṇa",
      dev: "ये मे मतमिदं नित्यमनुतिष्ठन्ति मानवाः ।\nश्रद्धावन्तोऽनसूयन्तो मुच्यन्ते तेऽपि कर्मभिः ॥",
      iast: "ye me matamidaṁ nityamanutiṣṭhanti mānavāḥ\nśraddhāvanto'nasūyanto mucyante te'pi karmabhiḥ",
      tr: "Those men who constantly practise this teaching of mine, full of śraddhā (faith) and without cavilling, they too are liberated from actions.",
      gist: "Śraddhā is not belief. It is the capacity to pursue a teaching until knowledge becomes wisdom.",
      points: [
        { k: "concept", t: "'Without cavilling' — [[hl]]those who carp and find fault lack devotion for the teacher and the message, and will not acquire the benefit of the teaching.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Śraddhā{{/sk}} has no equivalent in English, though usually translated 'faith'. It includes the capacity of the intellect to reflect upon a teaching, understand it, assimilate it and make it your own[[/hl]] — to pursue it until you become one with it, until information brings about transformation, until knowledge metamorphoses into wisdom." },
        { k: "concept", t: "Note that Kṛṣṇa calls this his {{sk}}mata{{/sk}}, opinion. [[hl]]A {{sk}}mata{{/sk}} cannot claim timeless universal application — it may apply to a particular person, group, time or place. A {{sk}}dharma{{/sk}} is an eternal principle applying universally.[[/hl]] The Path of Action given here is for active people; a contemplative person has outgrown it." }
      ],
      calls: [
        {
          k: "ref", label: "References — two definitions of faith",
          t: "The Christian mystic Joel Goldsmith defined faith as [[hl]]a belief in a thing which I do not know until I come to know what I believe in[[/hl]].\n\nRabindranath Tagore: [[hl]]faith is the bird that feels the light and sings when the dawn is still dark[[/hl]].\n\nBoth are close, but {{sk}}śraddhā{{/sk}} means something more than either."
        }
      ],
      terms: ["śraddhā", "mata", "dharma", "anasūya"],
      refs: ["Joel Goldsmith", "Rabindranath Tagore"],
      tags: ["Śraddhā", "Teacher–student", "Knowledge & wisdom"]
    },
    {
      n: 32, topic: 4, speaker: "Kṛṣṇa",
      dev: "ये त्वेतदभ्यसूयन्तो नानुतिष्ठन्ति मे मतम् ।\nसर्वज्ञानविमूढांस्तान्विद्धि नष्टानचेतसः ॥",
      iast: "ye tvetadabhyasūyanto nānutiṣṭhanti me matam\nsarvajñānavimūḍhāṁstānviddhi naṣṭānacetasaḥ",
      tr: "But those who carp at this teaching of mine and do not practise it, deluded in all knowledge and senseless, know them to be ruined.",
      gist: "A statement of law, not a curse — like saying that transgressors of gravity destroy themselves.",
      points: [
        { k: "concept", t: "[[hl]]This is a law, not a condemnation by Kṛṣṇa.[[/hl]] It is like stating that transgressors of the law of gravitation destroy themselves." },
        { k: "concept", t: "The technique should be learnt early. [[hl]]In India it was taught in {{sk}}gurukulas{{/sk}} from the age of eight or ten, so that youths entered the world fully prepared to face its challenges.[[/hl]]" },
        { k: "concept", t: "[[hl]]To participate in the world without mastery over this technique of living is like driving on a busy highway without knowing how to steer.[[/hl]] Lack of it causes all the stress and strain of life. In the absence of gurukulas the individual must learn it himself — and the earlier the better." }
      ],
      terms: ["gurukula", "mata"],
      refs: [],
      tags: ["Karma yoga", "Education", "Stress"]
    },
    {
      n: 33, topic: 4, speaker: "Kṛṣṇa",
      dev: "सदृशं चेष्टते स्वस्याः प्रकृतेर्ज्ञानवानपि ।\nप्रकृतिं यान्ति भूतानि निग्रहः किं करिष्यति ॥",
      iast: "sadṛśaṁ ceṣṭate svasyāḥ prakṛterjñānavānapi\nprakṛtiṁ yānti bhūtāni nigrahaḥ kiṁ kariṣyati",
      tr: "Even a man of knowledge acts in accordance with his own nature; beings follow their nature, what can restraint do?",
      gist: "Called pessimistic — and it is the opposite, once you see the difference between knowledge and wisdom.",
      points: [
        { k: "concept", t: "[[hl]]Critics label this verse pessimistic:[[/hl]] if inherent nature completely determines one's life, what is the purpose of gaining knowledge at all?" },
        { k: "concept", t: "The confusion dissolves on one distinction. [[hl]]{{sk}}Knowledge{{/sk}} is what you acquire from an external source. {{sk}}Wisdom{{/sk}} is what you gain through your own effort in digesting it. A guru can give you knowledge, but not wisdom.[[/hl]] Knowledge loads you with information; wisdom transforms your personality." },
        { k: "concept", t: "The process: [[hl]]knowledge comes through {{sk}}śravaṇa{{/sk}}, listening (which includes reading). It is assimilated through {{sk}}manana{{/sk}}, reflection — careful thinking, analysis and contemplation — until it becomes part of you and metamorphoses into wisdom.[[/hl]] Undigested knowledge merely weighs on you [[hl]]like bars of gold on a mule's back[[/hl]]." },
        { k: "concept", t: "Hence the reading: [[hl]]there is always an interim period between acquiring knowledge and gaining wisdom, and during it the old vāsanās continue their course.[[/hl]] No restraint changes that. [[hl]]So do not feel disillusioned when behaviour does not improve immediately after acquiring knowledge — what appears pessimistic actually gives an optimistic boost to the practitioner.[[/hl]]" }
      ],
      terms: ["prakṛti", "nigraha", "śravaṇa", "manana", "jñāna"],
      refs: [],
      tags: ["Knowledge & wisdom", "Vāsanā", "Gradual growth", "Sādhanā"]
    },
    {
      n: 34, topic: 4, speaker: "Kṛṣṇa",
      dev: "इन्द्रियस्येन्द्रियस्यार्थे रागद्वेषौ व्यवस्थितौ ।\nतयोर्न वशमागच्छेत्तौ ह्यस्य परिपन्थिनौ ॥",
      iast: "indriyasyendriyasyārthe rāgadveṣau vyavasthitau\ntayorna vaśamāgacchettau hyasya paripanthinau",
      tr: "Attachment and aversion for the objects of the senses abide in the senses; let none come under the dominion of these two for they are one's enemies.",
      gist: "Likes and dislikes do not live in the objects. They live in you.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Rāga{{/sk}} and {{sk}}dveṣa{{/sk}} do not lie in the sense objects but within you.[[/hl]] They are your enemies, and you ought not to come under their domination." },
        { k: "concept", t: "How they are built: from early childhood you collect likes and dislikes indiscriminately, and [[hl]]parents cater to your demands, then spouse and friends continue to pamper them[[/hl]]. The result is a host of preferences driving you towards what pleases and away from what displeases." },
        { k: "concept", t: "[[hl]]The body cannot act by itself. Bodily action is propelled either by the likes and dislikes of the mind or by the reason and judgement of the intellect.[[/hl]] Examine every situation and let the intellect, not the mind, decide." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the cigar",
          t: "A man smokes a cigar and says it gives him pleasure. His neighbour hates it and waves the smoke away, complaining of displeasure. [[hl]]The object is the same, yet it gives pleasure to one and displeasure to the other.[[/hl]]\n\nSo objects have no inherent pleasure or displeasure in them. [[hl]]Two different minds meeting the same object find pleasure and pain because of their own inherent likes and dislikes.[[/hl]] And since the world cannot cater to everyone's preferences, those with strong likes and dislikes live in continual fluctuation and constant agitation."
        }
      ],
      terms: ["rāga", "dveṣa", "paripanthin", "indriya"],
      refs: [],
      tags: ["Likes & dislikes", "Intellect", "Stress", "Desire"]
    },
    {
      n: 35, topic: 4, speaker: "Kṛṣṇa",
      dev: "श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् ।\nस्वधर्मे निधनं श्रेयः परधर्मो भयावहः ॥",
      iast: "śreyānsvadharmo viguṇaḥ paradharmātsvanuṣṭhitāt\nsvadharme nidhanaṁ śreyaḥ paradharmo bhayāvahaḥ",
      tr: "Better is svadharma (one's own duty) though devoid of merit than paradharma (duty of another) well discharged; better is death in svadharma, paradharma is fraught with fear.",
      gist: "Choose your vocation by your nature. Often quoted, rarely followed.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Svadharma{{/sk}} means 'one's own nature' — constituted of your own vāsanās, manifesting as your inherent tendencies, distinct likes and dislikes, particular choices and preferences.[[/hl]] They show from birth: an early inclination towards engineering or medicine, history or philosophy, painting or music." },
        { k: "concept", t: "[[hl]]{{sk}}Paradharma{{/sk}} literally means 'opposite nature' — that which opposes your natural tendencies.[[/hl]] Choose a paradhārmika vocation and, though you may do well in it, you work against your basic nature: it creates mental agitation, and you neither blossom materially nor evolve spiritually." },
        { k: "concept", t: "So it is [[hl]]better to meet the worst in your svadhārmika activity than to gloat over achievements in a paradhārmika one[[/hl]]. Hence 'fraught with fear'." },
        { k: "story", t: "The common failure is parental. [[hl]]A physician pushes his son into medicine because he has built a clinic and a lucrative practice; parents force children into the family business regardless of natural talent.[[/hl]] Convenient — and disastrous." }
      ],
      calls: [
        {
          k: "note", label: "Note — is this a contradiction of verse 34?",
          t: "Verse 34 condemns actions based on likes and dislikes; this verse tells you to choose a field that conforms to your vāsanās — which cannot help but conform to your likes. [[hl]]On careful scrutiny there is no contradiction.[[/hl]]\n\n[[hl]]Choose the *field* according to your vāsanās. Then act *within* that field guided by your intellect, not your mind.[[/hl]] Reason must propel the actions undertaken in your svadhārmika field."
        }
      ],
      terms: ["svadharma", "paradharma", "vāsanā", "nidhana"],
      refs: ["Gītā 3.34"],
      tags: ["Svadharma", "Work & vocation", "Vāsanā", "Parenting"]
    },

    {
      n: 36, topic: 5, speaker: "Arjuna",
      dev: "अथ केन प्रयुक्तोऽयं पापं चरति पूरुषः ।\nअनिच्छन्नपि वार्ष्णेय बलादिव नियोजितः ॥",
      iast: "atha kena prayukto'yaṁ pāpaṁ carati pūruṣaḥ\nanicchannapi vārṣṇeya balādiva niyojitaḥ",
      tr: "But by what impelled does man commit sin though against his wish O Vārṣṇeya, constrained as it were by force?",
      gist: "The universal question — and it produces the Gītā's definition of sin.",
      points: [
        { k: "concept", t: "[[hl]]The problem confronts everyone.[[/hl]] You know what course you should adopt, you believe you know what is right, you try to keep to it — and something pulls you away by force, as it were, from the path you have chosen." },
        { k: "concept", t: "[[hl]]Sin is not in the action but in the reaction.[[/hl]] When you act against your own conscience your mind becomes disturbed; the action rebounds and hurts you; you suffer regret and remorse. An action creating such a response is a sin." }
      ],
      terms: ["pāpa", "vārṣṇeya"],
      refs: [],
      tags: ["Sin", "Conscience", "Desire"]
    },
    {
      n: 37, topic: 5, speaker: "Kṛṣṇa",
      dev: "काम एष क्रोध एष रजोगुणसमुद्भवः ।\nमहाशनो महापाप्मा विद्ध्येनमिह वैरिणम् ॥",
      iast: "kāma eṣa krodha eṣa rajoguṇasamudbhavaḥ\nmahāśano mahāpāpmā viddhyenamiha vairiṇam",
      tr: "It is desire, it is anger, born of the quality of rajas, all-devouring, all-sinful; know this to be the foe here.",
      gist: "Desire is what stands between man and God — which is why every religion has personified it as the devil.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Kāma{{/sk}} arises out of ignorance of the Self.[[/hl]] The Self is whole, supreme, all-blissful; not realising it, you feel imperfection and a void, and your thoughts run outward to fill it. [[hl]]The streams of thought flowing from you towards the world are desires.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Krodha{{/sk}} anger is a modification of desire — the deflected thought current when another object interrupts the flow. Anger can never arise without a desire supporting it, so to eliminate anger you must eliminate the desire behind it.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Mahāśana{{/sk}} 'great consumer' — indulgence can never appease a desire; the more you feed it the stronger it grows.[[/hl]] The richest person in the world desires more riches; the most powerful desires more power." },
        { k: "concept", t: "[[hl]]{{sk}}Mahāpāpmā{{/sk}} 'all-sinful' — as long as a desire remains unfulfilled it produces mental agitation.[[/hl]] The more powerful the desire, the greater the agitation; the more desires, the more agony." }
      ],
      calls: [
        {
          k: "ref", label: "Reference — desire personified across religions",
          t: "[[hl]]Desire is the barrier between man and God; eradicate all desires and you reach God-realisation.[[/hl]] Hence the scriptures personify desire as the devil obstructing the passage to Godhood.\n\n[[hl]]Christians call it Satan. Muslims refer to it as Śaitān. Buddhists as Māra. Hindus as Asura.[[/hl]]"
        }
      ],
      terms: ["kāma", "krodha", "rajoguṇa", "mahāśana", "mahāpāpmā", "vairin"],
      refs: ["Christian tradition", "Islamic tradition", "Buddhist tradition"],
      tags: ["Desire", "Anger", "Comparative religion", "Sin"]
    },
    {
      n: 38, topic: 5, speaker: "Kṛṣṇa",
      dev: "धूमेनाव्रियते वह्निर्यथादर्शो मलेन च ।\nयथोल्बेनावृतो गर्भस्तथा तेनेदमावृतम् ॥",
      iast: "dhūmenāvriyate vahniryathādarśo malena ca\nyatholbenāvṛto garbhastathā tenedamāvṛtam",
      tr: "As fire is covered by smoke, as a mirror by dust, as an embryo is covered by the womb, so is This covered by it.",
      gist: "Three veils for three grades of desire — and each analogy encodes both how thick the veil is and how much work it takes to remove.",
      points: [
        { k: "concept", t: "[[hl]]Smoke over fire — {{sk}}sāttvika{{/sk}} desires.[[/hl]] The desire to realise the Self, to evolve spiritually, to serve the guru. Divine as they are, they still veil the Self — but thinly. Through smoke the fire is still visible, and [[hl]]a passing breeze removes it: a small help from the guru or a simple experience drives away the last trace.[[/hl]]" },
        { k: "concept", t: "[[hl]]Dust on a mirror — {{sk}}rājasika{{/sk}} desires.[[/hl]] Passionate, gross, egocentric, directed at the world. The coating blurs the image, and [[hl]]a passing breeze will not shift it — you have to put in the effort of wiping. Exhausting these desires requires consistent effort.[[/hl]]" },
        { k: "concept", t: "[[hl]]Womb over embryo — {{sk}}tāmasika{{/sk}} desires.[[/hl]] The grossest, steeped in ignorance and indolence. The womb covers the embryo completely — nothing is seen until it emerges. [[hl]]And the second parallel is time: the baby needs the full nine months. No amount of effort alone changes the tāmasika person; he needs time to grow out of it.[[/hl]]" }
      ],
      terms: ["sāttvika", "rājasika", "tāmasika", "kāma"],
      refs: [],
      tags: ["Three guṇas", "Desire", "Symbolism", "Gradual growth"]
    },
    {
      n: 39, topic: 5, speaker: "Kṛṣṇa",
      dev: "आवृतं ज्ञानमेतेन ज्ञानिनो नित्यवैरिणा ।\nकामरूपेण कौन्तेय दुष्पूरेणानलेन च ॥",
      iast: "āvṛtaṁ jñānametena jñānino nityavairiṇā\nkāmarūpeṇa kaunteya duṣpūreṇānalena ca",
      tr: "O Kaunteya, wisdom is covered by this constant enemy of the wise in the form of desire, as insatiable fire.",
      gist: "Desire does not only hide the Self. It clouds your capacity to think — sometimes fatally.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Nityavairin{{/sk}} 'constant enemy' — constant because of its unrelenting grip. It haunts you from birth to death.[[/hl]]" },
        { k: "concept", t: "The additional damage: [[hl]]desires not only obscure the Self, they veil knowledge. Unfulfilled desires produce agitation, and agitation reduces the intellect's capacity to think.[[/hl]] However wise a person, his desires still affect his knowledge — and lack of application of the intellect, always detrimental, can at times prove fatal." },
        { k: "concept", t: "[[hl]]Like fire, desire is insatiable — no amount of fuel appeases it.[[/hl]] The wealthiest man never feels satisfied with any amount of wealth; the most beautiful woman longs for more beauty; the most knowledgeable craves more knowledge." }
      ],
      calls: [
        {
          k: "ref", label: "Reference — Macbeth",
          t: "In Shakespeare's play, Macbeth desired to usurp the throne from King Duncan, who was his benefactor. [[hl]]The desire grew into a monstrous obsession, completely veiled his wisdom and judgement, and he murdered Duncan.[[/hl]] He then lost his peace of mind, and his mental agony drove him ultimately to his own death. [[hl]]His lust for power proved fatal to himself.[[/hl]]"
        }
      ],
      terms: ["nityavairin", "kāmarūpa", "duṣpūra", "jñāna"],
      refs: ["Shakespeare"],
      tags: ["Desire", "Intellect", "Knowledge & wisdom"]
    },

    {
      n: 40, topic: 6, speaker: "Kṛṣṇa",
      dev: "इन्द्रियाणि मनो बुद्धिरस्याधिष्ठानमुच्यते ।\nएतैर्विमोहयत्येष ज्ञानमावृत्य देहिनम् ॥",
      iast: "indriyāṇi mano buddhirasyādhiṣṭhānamucyate\netairvimohayatyeṣa jñānamāvṛtya dehinam",
      tr: "The senses, mind and intellect are said to be its seat; veiling wisdom through these it deludes the embodied.",
      gist: "The enemy has three hideouts. Leave any one unguarded and it enters there.",
      points: [
        { k: "concept", t: "Kṛṣṇa has now called desire 'enemy' three times — at verses 34, 37 and 39. [[hl]]Arjuna the warrior responds strongly to that framing, and now seems prepared to face the challenge.[[/hl]] So the verse gives the enemy's positions." },
        { k: "concept", t: "[[hl]]Desire can arise at the physical level in any of the senses; at the emotional level in the mind; or at the thought level in the intellect.[[/hl]] You must be alert at all three centres and never let a desire become entrenched into an obsession." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the open window",
          t: "[[hl]]It is like a burglar entering a house. Leave open just one small window and he will enter from there and loot the entire house.[[/hl]]\n\nDrop your guard at any one of the three centres and desire will find its way through whatever loophole you have left. That is where all self-destruction begins."
        }
      ],
      terms: ["adhiṣṭhāna", "indriya", "manas", "buddhi", "dehin"],
      refs: ["Gītā 3.34", "Gītā 3.37", "Gītā 3.39"],
      tags: ["Desire", "Body–Mind–Intellect", "Vigilance"]
    },
    {
      n: 41, topic: 6, speaker: "Kṛṣṇa",
      dev: "तस्मात्त्वमिन्द्रियाण्यादौ नियम्य भरतर्षभ ।\nपाप्मानं प्रजहि ह्येनं ज्ञानविज्ञाननाशनम् ॥",
      iast: "tasmāttvamindriyāṇyādau niyamya bharatarṣabha\npāpmānaṁ prajahi hyenaṁ jñānavijñānanāśanam",
      tr: "Therefore, O Bharatarṣabha, controlling first the senses, indeed kill this sinful destroyer of knowledge and wisdom.",
      gist: "Start at the outermost gate — the senses — because that is where the enemy is weakest.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Ādau{{/sk}} 'first' — the campaign begins at the senses, the outermost and most accessible of the three seats.[[/hl]] Control there is the precondition for dealing with mind and intellect." },
        { k: "concept", t: "Desire is named [[hl]]the destroyer of both {{sk}}jñāna{{/sk}} (knowledge received) and {{sk}}vijñāna{{/sk}} (knowledge assimilated into wisdom)[[/hl]] — it attacks not only what you have learnt but your capacity to make it your own." }
      ],
      terms: ["jñāna", "vijñāna", "pāpmā", "bharatarṣabha"],
      refs: [],
      tags: ["Desire", "Sense control", "Knowledge & wisdom"]
    },
    {
      n: 42, topic: 6, speaker: "Kṛṣṇa",
      dev: "इन्द्रियाणि पराण्याहुरिन्द्रियेभ्यः परं मनः ।\nमनसस्तु परा बुद्धिर्यो बुद्धेः परतस्तु सः ॥",
      iast: "indriyāṇi parāṇyāhurindriyebhyaḥ paraṁ manaḥ\nmanasastu parā buddhiryo buddheḥ paratastu saḥ",
      tr: "The senses are said to be great, greater than the senses is the mind, greater than the mind is the intellect, that which is greater than the intellect is He.",
      gist: "The map of the human personality in one verse, in ascending order of subtlety.",
      points: [
        { k: "concept", t: "The ladder is one of subtlety, and [[hl]]the subtler always governs the grosser[[/hl]]: senses, then mind, then intellect, then the Self beyond the intellect." },
        { k: "concept", t: "[[hl]]This is why the fight against desire cannot be won at the level of the senses alone.[[/hl]] Each layer must be brought under the one above it — and the whole structure finally under the Self, which is beyond all four." },
        { k: "note", t: "The same ladder appears as the chariot allegory at 1.14 — horses, reins, charioteer, rider — and is developed fully in Chapter 6." }
      ],
      terms: ["indriya", "manas", "buddhi", "ātman"],
      refs: ["Kaṭhopaniṣad", "Gītā 1.14"],
      tags: ["Body–Mind–Intellect", "Self / Ātman", "Subtle & gross"]
    },
    {
      n: 43, topic: 6, speaker: "Kṛṣṇa",
      dev: "एवं बुद्धेः परं बुद्ध्वा संस्तभ्यात्मानमात्मना ।\nजहि शत्रुं महाबाहो कामरूपं दुरासदम् ॥",
      iast: "evaṁ buddheḥ paraṁ buddhvā saṁstabhyātmānamātmanā\njahi śatruṁ mahābāho kāmarūpaṁ durāsadam",
      tr: "Thus knowing that which is greater than the intellect and restraining the self by the self O Mahābāho, kill the enemy in the form of desire, hard to conquer.",
      gist: "The chapter closes as it must — with a warrior being told to kill something.",
      points: [
        { k: "concept", t: "[[hl]]'Restraining the self by the self' — the lower self, the body-mind-intellect, is to be steadied by the higher Self.[[/hl]] Knowledge of what lies beyond the intellect is what makes the restraint possible; it is not willpower alone." },
        { k: "concept", t: "[[hl]]{{sk}}Durāsadam{{/sk}} 'hard to conquer' is an honest admission, not a discouragement.[[/hl]] The chapter has spent eight verses establishing why: desire is insatiable, holds three positions at once, and veils the very faculty you would use against it." },
        { k: "note", t: "{{sk}}Mahābāho{{/sk}} once more. [[hl]]The whole chapter has been an argument that a warrior's strength should be turned on the right enemy[[/hl]] — and it ends by naming that enemy precisely." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे कर्मयोगो नाम तृतीयोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the third chapter entitled 'The Yoga of Action'."
        }
      ],
      terms: ["ātman", "kāmarūpa", "durāsada", "mahābāho"],
      refs: ["Upaniṣads"],
      tags: ["Desire", "Self-control", "Self / Ātman"]
    }
  ]
};
