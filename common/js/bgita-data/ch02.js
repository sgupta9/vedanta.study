/* ============================================================
   Bhagavad Gītā — Chapter 2 : Sāṅkhya Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[2] = {
  n: 2,
  title: "The Yoga of Knowledge",
  devTitle: "सांख्ययोगः",
  iastTitle: "Sāṅkhyayogaḥ",
  verseCount: 72,

  intro: [
    "The chapter is called {{sk}}Sāṅkhya Yoga{{/sk}} because it expounds the knowledge of the Self in detail. But note the timing: Arjuna is in no condition to receive advice. He is distraught, and he regards Kṛṣṇa as a friend rather than as a teacher. So Kṛṣṇa waits.",
    "When he does begin, at verse 11, he opens with [[hl]]the highest philosophy — not primarily to impart that knowledge, but to overwhelm Arjuna with the sheer scale of it[[/hl]]. While Arjuna registers the profundity of what he is hearing, he also gets time to come out of his stupor. He stirs a little at verse 54, asking a question irrelevant to his predicament. Only his practical question in Chapter 3 confirms full recovery — and only then does Kṛṣṇa begin the systematic course of action that leads through to meditation in Chapter 6.",
    "Two great movements make up the chapter. Verses 11–30 establish [[hl]]the indestructibility of the Self[[/hl]]; verses 31–53 turn to [[hl]]duty and desireless action[[/hl]], introducing {{sk}}buddhi yoga{{/sk}}. The last eighteen verses — the portrait of the {{sk}}sthitaprajña{{/sk}}, the one of steady wisdom — are acclaimed a masterpiece of scriptural literature."
  ],

  topics: [
    { t: "Arjuna's despondent condition", r: "1–10" },
    { t: "Indestructibility of the embodied", r: "11–30" },
    { t: "Your duty to act", r: "31–40" },
    { t: "Desire-ridden actions", r: "41–44" },
    { t: "Desireless actions lead to Self-realisation", r: "45–53" },
    { t: "Description of an enlightened Soul", r: "54–72" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Sañjaya",
      dev: "तं तथा कृपयाविष्टमश्रुपूर्णाकुलेक्षणम् ।\nविषीदन्तमिदं वाक्यमुवाच मधुसूदनः ॥",
      iast: "taṁ tathā kṛpayāviṣṭamaśrupūrṇākulekṣaṇam\nviṣīdantamidaṁ vākyamuvāca madhusūdanaḥ",
      tr: "To him who was thus overcome with pity, whose eyes were filled with tears, who was agitated and despondent, Madhusūdana spoke these words.",
      gist: "The chapter opens by naming precisely how far Arjuna has fallen — because the point is what he will be lifted out of.",
      points: [
        { k: "concept", t: "Vyāsa has spent a whole chapter building the background of despondency and depression. The effect is deliberate: [[hl]]the philosophy of the Gītā can revive even a person fallen this far[[/hl]]. From verse 11 to the end of the text, Kṛṣṇa speaks and lifts him out of it." },
        { k: "idea", t: "Kṛṣṇa is again called {{sk}}Madhusūdana{{/sk}}, slayer of the demon Madhu who had tyrannised the celestials. Sañjaya seems to be warning Dhṛtarāṣṭra of the destruction awaiting his own tyrannical sons — hoping the old king may yet make peace." }
      ],
      terms: ["madhusūdana"],
      refs: [],
      tags: ["Emotion", "Names as meaning"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "कुतस्त्वा कश्मलमिदं विषमे समुपस्थितम् ।\nअनार्यजुष्टमस्वर्ग्यमकीर्तिकरमर्जुन ॥",
      iast: "kutastvā kaśmalamidaṁ viṣame samupasthitam\nanāryajuṣṭamasvargyamakīrtikaramarjuna",
      tr: "Whence has this dejection come upon you in a crisis, unworthy of an Āryan, attaining neither heaven nor fame, O Arjuna.",
      gist: "Kṛṣṇa's first words in the Gītā — after forty-seven verses of silence.",
      points: [
        { k: "concept", t: "From Dhṛtarāṣṭra's opening question to this verse, either Sañjaya or Arjuna speaks for forty-seven verses. [[hl]]Kṛṣṇa says nothing — a silence which pronounces supreme poise and objectivity.[[/hl]] He breaks it only now." },
        { k: "concept", t: "{{sk}}Anārya{{/sk}} — the Āryan race dedicated itself to spiritual emancipation ({{sk}}mokṣa{{/sk}}), to be reached through the Path of Action. Arjuna's cowardice prevents him from acting at all, [[hl]]opposing the central ideal of the culture he belongs to[[/hl]]." },
        { k: "concept", t: "The two losses named are precise. [[hl]]'Heaven' symbolises benefits accruing in the future from good works; 'fame', the glories of the present.[[/hl]] Arjuna's stance will earn him nothing now and nothing later — it is not even shrewd." }
      ],
      terms: ["mokṣa", "ārya", "kaśmala"],
      refs: [],
      tags: ["Silence", "Objectivity", "Duty"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "क्लैब्यं मा स्म गमः पार्थ नैतत्त्वय्युपपद्यते ।\nक्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप ॥",
      iast: "klaibyaṁ mā sma gamaḥ pārtha naitattvayyupapadyate\nkṣudraṁ hṛdayadaurbalyaṁ tyaktvottiṣṭha parantapa",
      tr: "Yield not to unmanliness, O Pārtha, it does not befit you. Casting off this mean weakness of heart, arise O Parantapa.",
      gist: "Two names, two levers — his mother's charge and his own record of valour.",
      points: [
        { k: "story", t: "{{sk}}Pārtha{{/sk}} — son of Pṛthā, better known as Kuntī. Kuntī had earlier sent Arjuna a message *through Kṛṣṇa* urging the Pāṇḍavas to establish their claim by war. [[hl]]The name recalls his mother's own charge to him.[[/hl]]" },
        { k: "story", t: "{{sk}}Parantapa{{/sk}} — 'scorcher of enemies', a name he earned by vanquishing demons such as Nivātakavaca. Kṛṣṇa is using it to draw him out of faintheartedness." }
      ],
      calls: [
        {
          k: "ref", label: "Reference — the prophets call to battle",
          t: "Practically every spiritual master has appealed to aspirants in the language of fighting. Jehovah in the Old Testament: gird up thy loins like a man. Jesus Christ: [[hl]]he came not to send peace, but a sword[[/hl]]. The Buddha: arise, thou hero, conqueror in battle. Zoroaster: fight for God and right against the forces of darkness. Prophet Mohammed likewise called his followers to fight the infidel, with recompense for obedience and chastisement for disobedience."
        }
      ],
      terms: ["pārtha", "parantapa", "klaibya"],
      refs: ["Old Testament", "New Testament", "Buddhist tradition", "Zoroastrian tradition", "Islamic tradition"],
      tags: ["Names as meaning", "Duty", "Comparative religion"]
    },
    {
      n: 4, topic: 1, speaker: "Arjuna",
      dev: "कथं भीष्ममहं सङ्ख्ये द्रोणं च मधुसूदन ।\nइषुभिः प्रति योत्स्यामि पूजार्हावरिसूदन ॥",
      iast: "kathaṁ bhīṣmamahaṁ saṅkhye droṇaṁ ca madhusūdana\niṣubhiḥ prati yotsyāmi pūjārhāvarisūdana",
      tr: "How shall I, O Madhusūdana, fight with arrows against Bhīṣma and Droṇa in battle, they who are worthy of worship, O Arisūdana?",
      gist: "No action is good or bad in itself. The motive behind it makes it so.",
      points: [
        { k: "idea", t: "Both names Arjuna chooses — {{sk}}Madhusūdana{{/sk}} (slayer of Madhu) and {{sk}}Arisūdana{{/sk}} (destroyer of enemies) — symbolise the destruction of evil. He is asking how such a one can order the destruction of the *good*." },
        { k: "concept", t: "Arjuna's reasoning points entirely outward. He is depressed and dejected, [[hl]]yet attributes the whole problem to external factors and makes no reference to his inner weakness even as a contributing cause[[/hl]]. This is a typical human weakness: everyone blames circumstances, environment, other people. Very rarely does one admit the problem lies within — yet the cause of human suffering arises out of one's own mental and intellectual make-up." },
        { k: "concept", t: "The deeper error: [[hl]]Arjuna believes actions are in themselves good or bad. No action is inherently either — the motive or intention behind it renders it so.[[/hl]] An apparently virtuous action may carry a vicious motive; a seemingly vicious action may rest on a virtuous intention. Killing one's own guru and grandsire is the second case: the act becomes virtuous through the noble intention of re-establishing righteousness." }
      ],
      terms: ["arisūdana"],
      refs: [],
      tags: ["Motive & action", "Self-deception", "Objectivity"]
    },
    {
      n: 5, topic: 1, speaker: "Arjuna",
      dev: "गुरूनहत्वा हि महानुभावान्\nश्रेयो भोक्तुं भैक्ष्यमपीह लोके ।\nहत्वार्थकामांस्तु गुरूनिहैव\nभुञ्जीय भोगान् रुधिरप्रदिग्धान् ॥",
      iast: "gurūnahatvā hi mahānubhāvān\nśreyo bhoktuṁ bhaikṣyamapīha loke\nhatvārthakāmāṁstu gurūnihaiva\nbhuñjīya bhogān rudhirapradigdhān",
      tr: "Better indeed is to live on alms in this world than to slay the most noble teachers; but by slaying them all my enjoyments of wealth and desires even here will be stained with blood.",
      gist: "He offers to live by begging and speaks of enjoyments in the same breath. The offer is not real.",
      points: [
        { k: "concept", t: "Beggary is the lowest of occupations, and for a prince far more demeaning than for most. Arjuna has not remotely reached the state of sacrifice he claims. [[hl]]His offer of renunciation is pharisaical — it stems from emotional entanglement, and the words are empty.[[/hl]]" },
        { k: "concept", t: "The proof is in the verse itself. [[hl]]A man genuinely contemplating beggary does not speak of 'enjoyments' in the same breath.[[/hl]] Arjuna is not a man of renunciation; he has his share of desires for wealth and pleasure. What he actually fears is that those enjoyments will be stained with the blood of his elders — that a guilty conscience will spoil them." }
      ],
      terms: ["bhaikṣya", "guru"],
      refs: [],
      tags: ["False renunciation", "Self-deception", "Attachment"]
    },
    {
      n: 6, topic: 1, speaker: "Arjuna",
      dev: "न चैतद्विद्मः कतरन्नो गरीयो\nयद्वा जयेम यदि वा नो जयेयुः ।\nयानेव हत्वा न जिजीविषाम-\nस्तेऽवस्थिताः प्रमुखे धार्तराष्ट्राः ॥",
      iast: "na caitadvidmaḥ kataranno garīyo\nyadvā jayema yadi vā no jayeyuḥ\nyāneva hatvā na jijīviṣāmas\nte'vasthitāḥ pramukhe dhārtarāṣṭrāḥ",
      tr: "Nor do we know which is better for us, that we should conquer them or they should conquer us. The very sons of Dhṛtarāṣṭra, whom having slain we do not wish to live, stand facing us.",
      gist: "The first flicker of doubt — and doubt is the opening through which knowledge enters.",
      points: [
        { k: "concept", t: "[[hl]]One of man's greatest shortcomings is not his ignorance, but his belief that he knows something when he does not. Intellectual arrogance impedes the intake of knowledge.[[/hl]] Arjuna has been eloquently certain since the first chapter. Kṛṣṇa has waited, a silent witness, for exactly this moment of admitted uncertainty." },
        { k: "note", t: "The doubt does not last long — he immediately reverts to certainty about not wishing to live after slaying them." }
      ],
      calls: [
        {
          k: "concept", label: "The three intellects",
          t: "The human intellect falls into three types. The [[hl]]{{sk}}sāttvika{{/sk}}[[/hl]] intellect, of the highest quality, clearly knows the paths of action and renunciation — what ought and ought not to be done. The [[hl]]{{sk}}rājasika{{/sk}}[[/hl]] intellect understands them wrongly and reaches erroneous conclusions. The [[hl]]{{sk}}tāmasika{{/sk}}[[/hl]], lowest of the three, sees everything perverted and takes the unrighteous to be righteous.\n\nArjuna's long monologue exposes a typical {{sk}}rājasika{{/sk}} intellect: he has concluded wrongly that he ought not to fight, and he is a warrior who does not know whether he should conquer or be conquered. Kṛṣṇa's intellect is {{sk}}sāttvika{{/sk}} — and it spells out the right course clearly, once Arjuna surrenders and asks. (Developed fully at 18.30–32.)"
        }
      ],
      terms: ["sāttvika", "rājasika", "tāmasika", "buddhi"],
      refs: ["Gītā 18.30–32"],
      tags: ["Intellect", "Three guṇas", "Discrimination", "Silence"]
    },
    {
      n: 7, topic: 1, speaker: "Arjuna",
      dev: "कार्पण्यदोषोपहतस्वभावः\nपृच्छामि त्वां धर्मसंमूढचेताः ।\nयच्छ्रेयः स्यान्निश्चितं ब्रूहि तन्मे\nशिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम् ॥",
      iast: "kārpaṇyadoṣopahatasvabhāvaḥ\npṛcchāmi tvāṁ dharmasaṁmūḍhacetāḥ\nyacchreyaḥ syānniścitaṁ brūhi tanme\nśiṣyaste'haṁ śādhi māṁ tvāṁ prapannam",
      tr: "My nature is overpowered by the taint of pity. With my mind confused as to duty I ask thee: Tell me decisively which is good for me. I am thy disciple. Instruct me who has taken refuge in thee.",
      gist: "The turning point of the whole text: Arjuna stops arguing and becomes a student.",
      points: [
        { k: "concept", t: "[[hl]]For the first time Arjuna turns his attention towards himself[[/hl]] and admits that something has gone wrong within — that his own nature has been soiled by weak pity and his mind is confused as to his obligatory duty." },
        { k: "concept", t: "[[hl]]When a person humbles himself to admit his ignorance, he clears the passage for the first rays of knowledge.[[/hl]] The surrender here is complete: I am your disciple, I take refuge in you, tell me decisively." },
        { k: "concept", t: "Kṛṣṇa had waited precisely for this. [[hl]]A true guru gives advice only when the disciple is prepared to receive it. Knowledge is taken, not given.[[/hl]] Surface emotions exhausted, intellect emerging from confusion, mind developing devotion — only now does Arjuna qualify." }
      ],
      terms: ["śiṣya", "prapanna", "kārpaṇya", "śreyas"],
      refs: [],
      tags: ["Teacher–student", "Surrender", "Discrimination"]
    },
    {
      n: 8, topic: 1, speaker: "Arjuna",
      dev: "न हि प्रपश्यामि ममापनुद्याद्\nयच्छोकमुच्छोषणमिन्द्रियाणाम् ।\nअवाप्य भूमावसपत्नमृद्धं\nराज्यं सुराणामपि चाधिपत्यम् ॥",
      iast: "na hi prapaśyāmi mamāpanudyād\nyacchokamucchoṣaṇamindriyāṇām\navāpya bhūmāvasapatnamṛddhaṁ\nrājyaṁ surāṇāmapi cādhipatyam",
      tr: "I do not see that which can remove the grief which is drying up my senses even on obtaining prosperous and unrivalled kingdom on earth and lordship over the gods.",
      gist: "He has surrendered, and the grief is still there. Depression does not lift because you have asked for help.",
      points: [
        { k: "idea", t: "Even unrivalled sovereignty over the earth and lordship over the gods in heaven, he believes, cannot quench the fire within." },
        { k: "concept", t: "When emotions overpower a person they sap his energy and reduce him to helplessness. He sees no way out." }
      ],
      calls: [
        {
          k: "ref", label: "Reference — Shakespeare's tragic heroes",
          t: "In the Shakespearean tragedies, great heroes like Hamlet, Othello and King Lear saw no hope in their tormented lives; they sank lower and lower into agony, [[hl]]never to rise again[[/hl]]. Arjuna had sunk to the same state — with one difference. He had the Gītā. The knowledge imparted lifted him out of that abyss, gave him a new vision and energy, and he rose again to lead his forces.\n\nThere is the message for everyone: [[hl]]the Vedānta philosophy in the Gītā enables you to face your challenges and relieve mental tension[[/hl]], and thereby to play your part in the world and fulfil your obligations."
        }
      ],
      terms: ["śoka"],
      refs: ["Shakespeare"],
      tags: ["Stress", "Emotion", "Purpose of the Gītā"]
    },
    {
      n: 9, topic: 1, speaker: "Sañjaya",
      dev: "एवमुक्त्वा हृषीकेशं गुडाकेशः परन्तप ।\nन योत्स्य इति गोविन्दमुक्त्वा तूष्णीं बभूव ह ॥",
      iast: "evamuktvā hṛṣīkeśaṁ guḍākeśaḥ parantapa\nna yotsya iti govindamuktvā tūṣṇīṁ babhūva ha",
      tr: "Having spoken thus to Hṛṣīkeśa, Guḍākeśa, the destroyer of foes, said to Govinda, \u201cI will not fight\u201d and became silent.",
      gist: "\u201cI will not fight\u201d is where self-centred activity always ends.",
      points: [
        { k: "concept", t: "[[hl]]This verse depicts the end of self-centred activity.[[/hl]] When a person works only for his own interests he gradually loses enthusiasm, develops emotional and intellectual fatigue, and eventually stops acting altogether." },
        { k: "concept", t: "Most people face this. They develop a nausea for work; they give up a business or profession, or opt for premature retirement. Those who continue working for themselves alone [[hl]]look forward to holidays and vacations — a clear indication of shirking work[[/hl]]." },
        { k: "concept", t: "The contrast: [[hl]]a person who works for a higher ideal remains ever enthusiastic and energetic. He revels in whatever he does.[[/hl]] Kṛṣṇa's whole remedy is to instil a selfless goal in place of egocentric desire — after which Arjuna fought and won." }
      ],
      terms: ["guḍākeśa", "govinda"],
      refs: [],
      tags: ["Ideal", "Work & vocation", "Names as meaning"]
    },
    {
      n: 10, topic: 1, speaker: "Sañjaya",
      dev: "तमुवाच हृषीकेशः प्रहसन्निव भारत ।\nसेनयोरुभयोर्मध्ये विषीदन्तमिदं वचः ॥",
      iast: "tamuvāca hṛṣīkeśaḥ prahasanniva bhārata\nsenayorubhayormadhye viṣīdantamidaṁ vacaḥ",
      tr: "To him who was despondent in the midst of the two armies, Hṛṣīkeśa, smiling as it were, spoke these words, O Bhārata.",
      gist: "The smile of a physician who has just recognised the disease and knows the cure.",
      points: [
        { k: "idea", t: "Kṛṣṇa may be smiling at the disparity between Arjuna's reputation as the supreme warrior of his age and his conduct as an unmanly coward." },
        { k: "concept", t: "The likelier reason: Arjuna has surrendered completely, and [[hl]]Kṛṣṇa has a ready and specific cure for his mental paralysis[[/hl]]. The inner satisfaction of knowing the remedy brings the smile." }
      ],
      calls: [
        {
          k: "concept", label: "Why between the two armies",
          t: "Chapter 1 verses 21 and 24, and this verse, all insist on the chariot's position [[hl]]between the two forces[[/hl]]. The Pāṇḍavas and Kauravas represent the good and bad in a human being — and good and bad alike are merits acquired by desire-ridden activity. Actions propelled by good desires produce good {{sk}}vāsanās{{/sk}} and mould you into a good person; actions propelled by bad desires make you a bad one.\n\n[[hl]]Only when you extricate yourself from the influence of both good and bad desires and surrender to the higher intellect — the charioteer Kṛṣṇa — do you gain knowledge of the Self.[[/hl]] That is why the Gītā was imparted between the two armies."
        }
      ],
      terms: ["vāsanā"],
      refs: ["Gītā 1.21", "Gītā 1.24"],
      tags: ["Symbolism", "Vāsanā", "Good & evil"]
    },

    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "अशोच्यानन्वशोचस्त्वं प्रज्ञावादांश्च भाषसे ।\nगतासूनगतासूंश्च नानुशोचन्ति पण्डिताः ॥",
      iast: "aśocyānanvaśocastvaṁ prajñāvādāṁśca bhāṣase\ngatāsūnagatāsūṁśca nānuśocanti paṇḍitāḥ",
      tr: "You have been grieving for those that should not be grieved for and you speak words of wisdom. The wise grieve neither for the living nor for the dead.",
      gist: "The sermon opens with a striking truth — and with the observation that Arjuna's eloquence was not wisdom.",
      points: [
        { k: "concept", t: "[[hl]]Outstanding teachers often open with a striking truth.[[/hl]] {{sk}}Gatāsūn{{/sk}} — those whose breath has gone; {{sk}}agatāsūn{{/sk}} — those whose breath has not. The wise accept birth and death as part and parcel of life: birth does not excite them, death does not deject them." },
        { k: "concept", t: "The rebuke is exact: Arjuna's grief indicates a lack of wisdom, [[hl]]and yet he speaks 'words of wisdom'[[/hl]]. At the very commencement Kṛṣṇa points out the pettiness of the lengthy arguments that have made up the text so far." },
        { k: "idea", t: "Worse, he grieves for those who do not deserve the emotion. The Kauravas led an unethical life, usurped a kingdom by foul means and brought unrighteousness to the country. Arjuna grieves for them — because [[hl]]his emotion is egocentric attachment to kith and kin, not moral judgement[[/hl]]." }
      ],
      terms: ["gatāsūn", "agatāsūn", "paṇḍita"],
      refs: [],
      tags: ["Attachment", "Objectivity", "Wisdom"]
    },
    {
      n: 12, topic: 2, speaker: "Kṛṣṇa",
      dev: "न त्वेवाहं जातु नासं न त्वं नेमे जनाधिपाः ।\nन चैव न भविष्यामः सर्वे वयमतः परम् ॥",
      iast: "na tvevāhaṁ jātu nāsaṁ na tvaṁ neme janādhipāḥ\nna caiva na bhaviṣyāmaḥ sarve vayamataḥ param",
      tr: "Never indeed was I not, nor you, nor these rulers of men; also none of us will cease to be hereafter.",
      gist: "The 'I am' that persists through child, youth and old man — and through waking, dream and sleep — is the Self.",
      points: [
        { k: "concept", t: "A human being is Spirit and matter. The Spirit is {{sk}}Ātman{{/sk}}; matter is the body-mind-intellect — body of gross matter, mind and intellect of subtle matter. [[hl]]These are inert and insentient by themselves; on contacting Ātman they gain sentiency.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the bulb and electricity",
          t: "A bulb by itself has no light. Nor does electricity. [[hl]]But a bulb making contact with electricity produces a brilliant expression of light.[[/hl]] Similarly the material components have no life, nor does Ātman — but the combination brings about a scintillating expression of life."
        },
        {
          k: "concept", label: "Illustration — 'I am' through the three ages",
          t: "As a child, asked who you are, you say [[hl]]I am a child[[/hl]]. Later, [[hl]]I am a youth[[/hl]]. Towards the end, [[hl]]I am an old man[[/hl]]. The child is not the youth; the youth is not the old man. Yet you equate all three to 'I am'. That persisting 'I am' is your real Self — Ātman. Childhood, youth and old age merely condition it."
        },
        {
          k: "story", label: "Story — King Janaka and Aṣṭāvakra",
          t: "Run the same argument through the three states of consciousness. Awake you declare, 'I am Gupta, a married man, well settled.' Dreaming you swear, 'I am Thomas, a poor bachelor.' In deep sleep, 'I am nothing.' You accept without reservation that Gupta and Thomas are different and neither is nothing — [[hl]]yet you equate all three to your Self. How can one Self equal three unequal factors?[[/hl]]\n\nKing Janaka, renowned for his spiritual greatness, dreamt one night that he was a beggar in penury and starvation, and woke terrified. Summoning the wise men of his kingdom he asked: [[hl]]Am I King Janaka who dreamt he was a beggar, or a beggar now dreaming he is a king?[[/hl]] Sage Aṣṭāvakra answered: you are neither the king nor the beggar. You are the Self."
        }
      ],
      terms: ["ātman", "jīva"],
      refs: ["Aṣṭāvakra Gītā"],
      tags: ["Self / Ātman", "Body–Mind–Intellect", "Three states of consciousness", "Spirit & matter"]
    },
    {
      n: 13, topic: 2, speaker: "Kṛṣṇa",
      dev: "देहिनोऽस्मिन्यथा देहे कौमारं यौवनं जरा ।\nतथा देहान्तरप्राप्तिर्धीरस्तत्र न मुह्यति ॥",
      iast: "dehino'sminyathā dehe kaumāraṁ yauvanaṁ jarā\ntathā dehāntaraprāptirdhīrastatra na muhyati",
      tr: "Just as the embodied (passes through) childhood, youth and old age in this body, so does it pass into another body; there the wise one is not grieved.",
      gist: "At death the Self does not go anywhere. The mind-intellect does.",
      points: [
        { k: "concept", t: "Ātman is all-pervading. [[hl]]Being everywhere already, It has nowhere to move — therefore It is immovable.[[/hl]] The common belief that Ātman departs the body at death is not true." },
        { k: "concept", t: "[[hl]]What leaves at death is the mind-intellect, not the Ātman.[[/hl]] Its transference from one physical body to another *is* the death of the old body and the birth of the new — and the whole phenomenon occurs within the medium of the all-pervading Ātman." },
        { k: "concept", t: "The core is identical in every being; [[hl]]the heterogeneous variety of beings arises from the heterogeneous variety of material equipments[[/hl]], not from any variety in the Self." },
        { k: "concept", t: "The engine of the process is {{sk}}vāsanā{{/sk}} — [[hl]]desire in unmanifest form[[/hl]]. The mind-intellect uses a body to exhaust existing vāsanās; when this body can no longer serve, it finds another. Birth and death repeat until the last vāsanā is exhausted and the mind-intellect merges with Ātman." }
      ],
      terms: ["vāsanā", "dehin", "ātman"],
      refs: [],
      tags: ["Reincarnation", "Vāsanā", "Self / Ātman"]
    },
    {
      n: 14, topic: 2, speaker: "Kṛṣṇa",
      dev: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥",
      iast: "mātrāsparśāstu kaunteya śītoṣṇasukhaduḥkhadāḥ\nāgamāpāyino'nityāstāṁstitikṣasva bhārata",
      tr: "The sense contacts, O Kaunteya, which cause heat and cold, pleasure and pain, they come and go, they are impermanent; endure them, O Bhārata.",
      gist: "Titikṣā — not resignation, but the cheerful capacity to bear what cannot be corrected.",
      points: [
        { k: "idea", t: "{{sk}}Kaunteya{{/sk}} (son of the virtuous Kuntī) and {{sk}}Bhārata{{/sk}} (of the great land of Bhārat) both point to ancestry — [[hl]]suggesting Arjuna's competence to receive the high knowledge that follows[[/hl]]." },
        { k: "concept", t: "The world is made of endless pairs of opposites — war and peace, birth and death, profit and loss, honour and dishonour. [[hl]]Neither member of any pair is permanent; no experience is permanent.[[/hl]] Life is a continuous flow of transitory opposites." },
        { k: "concept", t: "[[hl]]{{sk}}Titikṣā{{/sk}} means endurance, patience, forbearance — the capacity to put up with difficulty cheerfully.[[/hl]] Understand the undesirable as an inevitable facet of life. Correct whatever can be corrected; where it cannot, practise titikṣā with the outlook, [[hl]]even this will pass away[[/hl]]." }
      ],
      terms: ["titikṣā", "kaunteya", "dvandva"],
      refs: [],
      tags: ["Pairs of opposites", "Equanimity", "Titikṣā"]
    },
    {
      n: 15, topic: 2, speaker: "Kṛṣṇa",
      dev: "यं हि न व्यथयन्त्येते पुरुषं पुरुषर्षभ ।\nसमदुःखसुखं धीरं सोऽमृतत्वाय कल्पते ॥",
      iast: "yaṁ hi na vyathayantyete puruṣaṁ puruṣarṣabha\nsamaduḥkhasukhaṁ dhīraṁ so'mṛtatvāya kalpate",
      tr: "The man whom, verily, these afflict not, O Puruṣarṣabha, balanced in pain and pleasure, steadfast, he is fit for immortality.",
      gist: "Not the absence of pain and pleasure — the absence of being overthrown by them.",
      points: [
        { k: "concept", t: "The extrovert fixes on the senses and their contacts, breeds endless desires, and suffers agitation. The introvert attends more to the inner Self, moves steadfastly towards realisation, and [[hl]]is not affected by sense objects[[/hl]]." },
        { k: "concept", t: "An important qualification: [[hl]]this does not mean he is devoid of pain and pleasure. He experiences them like anyone else.[[/hl]] The difference is that others are drowned in dejection or excited into elation, while he maintains equipoise in and through the experience. A mind so balanced qualifies for meditation — the final gateway to immortality." },
        { k: "story", t: "{{sk}}Puruṣarṣabha{{/sk}} — 'bull among men'. The bull is held sacred in India because [[hl]]it lives the principle of service and sacrifice[[/hl]]. Arjuna lived the same principle, and his lifelong service earned him that acclaim. Being among the best of men, he qualifies to rise above pleasure and pain." }
      ],
      terms: ["amṛtatva", "puruṣarṣabha", "dhīra"],
      refs: [],
      tags: ["Equanimity", "Introversion", "Names as meaning"]
    },
    {
      n: 16, topic: 2, speaker: "Kṛṣṇa",
      dev: "नासतो विद्यते भावो नाभावो विद्यते सतः ।\nउभयोरपि दृष्टोऽन्तस्त्वनयोस्तत्त्वदर्शिभिः ॥",
      iast: "nāsato vidyate bhāvo nābhāvo vidyate sataḥ\nubhayorapi dṛṣṭo'ntastvanayostattvadarśibhiḥ",
      tr: "The unreal has no existence, the real never ceases to be, the truth about both these indeed has been seen by the seers of truth.",
      gist: "The world is neither real nor unreal. It is mithyā — and that third category is the whole of Vedānta.",
      points: [
        { k: "concept", t: "[[hl]]Reality is that which existed in the past, exists in the present and will exist in the future[[/hl]] — persisting in all periods of time, eternal and unchanging. [[hl]]Unreality is that which never exists at all[[/hl]]: the standard example is 'the horns of a man'. Some animals have horns; a man never does." },
        { k: "concept", t: "The waking world fits neither definition. [[hl]]It cannot be real: it is transient, and it disappears every night in deep sleep, and is replaced by the dream world while you dream.[[/hl]] It cannot be unreal either, because the unreal never exists at all — and this world does exist while you are awake." },
        { k: "concept", t: "Hence the third category: [[hl]]{{sk}}māyā{{/sk}}, {{sk}}mithyā{{/sk}} — an illusion.[[/hl]] Arjuna is caught in it, not understanding the play of real and unreal, and is grief-stricken. The wise recognise the truth beyond the world and do not identify with it." }
      ],
      terms: ["sat", "asat", "māyā", "mithyā", "tattvadarśī"],
      refs: [],
      tags: ["Real & unreal", "Māyā", "Three states of consciousness"]
    },
    {
      n: 17, topic: 2, speaker: "Kṛṣṇa",
      dev: "अविनाशि तु तद्विद्धि येन सर्वमिदं ततम् ।\nविनाशमव्ययस्यास्य न कश्चित्कर्तुमर्हति ॥",
      iast: "avināśi tu tadviddhi yena sarvamidaṁ tatam\nvināśamavyayasyāsya na kaścitkartumarhati",
      tr: "Know indeed That to be indestructible by which all this is pervaded, none can cause the destruction of this Imperishable.",
      gist: "Tat and idam — 'That' is the transcendental Reality, 'this' the terrestrial world.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Tat{{/sk}} 'that' refers to the transcendental Reality; {{sk}}idam{{/sk}} 'this' to the terrestrial world.[[/hl]] The Reality is permanent, ever the same, imperishable; the world is impermanent, changing, perishable. The layman knows the Reality as God — {{sk}}Brahman{{/sk}} in Sanskrit." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — clay and pots",
          t: "Pots of every form are made of formless clay; clay is the integral aspect of every pot. [[hl]]The pots have a beginning and an end. The clay existed before the pot and will exist even if the pot is shattered.[[/hl]]\n\nSimilarly, Brahman is the substratum of the world. The worlds of waking, dream and deep sleep arise out of Brahman, exist in Brahman, and merge back into Brahman. The worlds come and go and perish; Brahman is imperishable, and nothing can cause Its destruction."
        }
      ],
      terms: ["brahman", "tat", "idam"],
      refs: [],
      tags: ["Brahman", "Substratum", "Real & unreal"]
    },
    {
      n: 18, topic: 2, speaker: "Kṛṣṇa",
      dev: "अन्तवन्त इमे देहा नित्यस्योक्ताः शरीरिणः ।\nअनाशिनोऽप्रमेयस्य तस्माद्युध्यस्व भारत ॥",
      iast: "antavanta ime dehā nityasyoktāḥ śarīriṇaḥ\nanāśino'prameyasya tasmādyudhyasva bhārata",
      tr: "These bodies of the Embodied, which is eternal, indestructible, immeasurable, are said to have an end. Therefore fight, O Bhārata.",
      gist: "A point of grammar carries the philosophy: 'bodies' is plural, 'Embodied' is singular.",
      points: [
        { k: "concept", t: "[[hl]]The word 'bodies' is plural while 'Embodied' is singular.[[/hl]] The Embodied is the one all-pervading Ātman; 'bodies' are the innumerable equipments through which It expresses as individual human beings. Electricity is one; its manifestations vary with the bulbs through which it functions." },
        { k: "concept", t: "The analogy extends. [[hl]]Bulbs have a beginning and an end and burn out; electricity always exists without change, and remains whole and intact when bulbs are destroyed.[[/hl]] So with bodies and Ātman." },
        { k: "concept", t: "The three adjectives are exact: [[hl]]eternal in terms of time, immeasurable in terms of space, indestructible in terms of causation[[/hl]]. Together they indicate Its infinite nature." },
        { k: "idea", t: "Hence {{sk}}tasmāt{{/sk}} — 'therefore, fight'. Given the perishable nature of bodies and the eternal Being within, grief has no ground; and a {{sk}}kṣatriya{{/sk}}'s highest obligatory duty is to fight a righteous war when it presents itself." }
      ],
      terms: ["śarīrin", "aprameya", "tasmāt", "kṣatriya"],
      refs: [],
      tags: ["Self / Ātman", "Duty", "Spirit & matter"]
    },
    {
      n: 19, topic: 2, speaker: "Kṛṣṇa",
      dev: "य एनं वेत्ति हन्तारं यश्चैनं मन्यते हतम् ।\nउभौ तौ न विजानीतो नायं हन्ति न हन्यते ॥",
      iast: "ya enaṁ vetti hantāraṁ yaścainaṁ manyate hatam\nubhau tau na vijānīto nāyaṁ hanti na hanyate",
      tr: "He who regards This as slayer and he who thinks This is slain, both of them are ignorant. This neither slays nor is slain.",
      gist: "Ātman is the source of all action and has nothing to do with any of it.",
      points: [
        { k: "ref", t: "[[hl]]This verse is a direct quotation from the Kaṭhopaniṣad (I.ii.19).[[/hl]] Several such quotations appear in the Gītā from the Upaniṣads, which are the primary philosophical literature." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — petrol and the car",
          t: "Petrol provides the energy for movement in every car; no car runs without it. [[hl]]Yet petrol has nothing to do with the car's movement.[[/hl]] It has no desire to go anywhere — the driver chooses the destination. It does not decide the direction — the driver does. It does not determine the car's power — the engine does. Whether the car is driven safely or crashes, petrol has nothing to do with it. It remains totally neutral, and is yet the very 'soul' of the car.\n\nSimilarly Ātman is the primeval source of all human activity — [[hl]]without Ātman there can be no action; yet Ātman has no desire for action, no bearing on its direction or quality, and is not affected by it[[/hl]]. It neither acts nor can be acted upon; It neither slays nor can be slain."
        }
      ],
      terms: ["ātman"],
      refs: ["Kaṭhopaniṣad I.ii.19"],
      tags: ["Self / Ātman", "Actionlessness", "Upaniṣadic quotation"]
    },
    {
      n: 20, topic: 2, speaker: "Kṛṣṇa",
      dev: "न जायते म्रियते वा कदाचि-\nन्नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे ॥",
      iast: "na jāyate mriyate vā kadācin\nnāyaṁ bhūtvā bhavitā vā na bhūyaḥ\najo nityaḥ śāśvato'yaṁ purāṇo\nna hanyate hanyamāne śarīre",
      tr: "This is not born nor does It die, nor having been will ever again cease to be; This is unborn, eternal, changeless, ancient, It is not killed when the body is killed.",
      gist: "Four words for the Self, each ruling out one way of being finite.",
      points: [
        { k: "ref", t: "Also taken directly from the [[hl]]Kaṭhopaniṣad (I.ii.18)[[/hl]]. Ātman lies beyond the limitations of language; words can only suggest, and this verse is an approximation at best." },
        { k: "concept", t: "[[hl]]{{sk}}Ajaḥ{{/sk}} Unborn[[/hl]] — not born when you are born, not dead when you die. Anything born must necessarily die and is therefore finite; being unborn and not subject to death, Ātman is infinite." },
        { k: "concept", t: "[[hl]]{{sk}}Nityaḥ{{/sk}} Eternal[[/hl]] — compare the ocean and its waves. Waves are born, exist a while and die; the ocean never ceases to be. So with beings and Ātman." },
        { k: "concept", t: "[[hl]]{{sk}}Śāśvataḥ{{/sk}} Changeless[[/hl]] — the one changeless entity with reference to which all change is registered. Morning dies giving birth to evening, evening to night, night to morning: in that chain the day changes. Childhood dead, youth born; youth dead, manhood born: in that chain you change. Not subject to birth and death, Ātman does not change." },
        { k: "concept", t: "[[hl]]{{sk}}Purāṇaḥ{{/sk}} Ancient[[/hl]] — just as It will never cease in the future, It has continued from time immemorial." }
      ],
      terms: ["aja", "nitya", "śāśvata", "purāṇa"],
      refs: ["Kaṭhopaniṣad I.ii.18"],
      tags: ["Self / Ātman", "Upaniṣadic quotation", "Eternity"]
    },
    {
      n: 21, topic: 2, speaker: "Kṛṣṇa",
      dev: "वेदाविनाशिनं नित्यं य एनमजमव्ययम् ।\nकथं स पुरुषः पार्थ कं घातयति हन्ति कम् ॥",
      iast: "vedāvināśinaṁ nityaṁ ya enamajamavyayam\nkathaṁ sa puruṣaḥ pārtha kaṁ ghātayati hanti kam",
      tr: "He who knows This to be indestructible, eternal, unborn, immutable, how can that man, O Pārtha slay anyone or cause anyone to be slain?",
      gist: "Arjuna believes he is the killer because he has confused himself with his equipment.",
      points: [
        { k: "concept", t: "The Self neither initiates nor performs action, is not responsible for action and is not affected by it. The bodies enveloping it are born, grow, die, act, and are affected." },
        { k: "concept", t: "[[hl]]Arjuna believes he is killing his kinsmen because he identifies with body, mind and intellect rather than with the true Self.[[/hl]] That wrong identification with the material layers is the actual source of his agitation and grief." }
      ],
      terms: ["avyaya"],
      refs: [],
      tags: ["Self / Ātman", "Identification", "Actionlessness"]
    },
    {
      n: 22, topic: 2, speaker: "Kṛṣṇa",
      dev: "वासांसि जीर्णानि यथा विहाय\nनवानि गृह्णाति नरोऽपराणि ।\nतथा शरीराणि विहाय जीर्णा-\nन्यन्यानि संयाति नवानि देही ॥",
      iast: "vāsāṁsi jīrṇāni yathā vihāya\nnavāni gṛhṇāti naro'parāṇi\ntathā śarīrāṇi vihāya jīrṇāny\nanyāni saṁyāti navāni dehī",
      tr: "Just as a man casting off worn-out garments puts on new ones, so the embodied casting off worn-out bodies enters new ones.",
      gist: "The 'embodied' that changes bodies is not the Self — it is the subtle and causal bodies.",
      points: [
        { k: "concept", t: "A human being has [[hl]]three bodies: causal, subtle and gross[[/hl]]. The gross is the physical body. The subtle comprises mind and intellect. [[hl]]The causal consists of the inherent seeds of one's personality, the {{sk}}vāsanās{{/sk}}.[[/hl]] All are enlivened by Ātman." },
        { k: "concept", t: "Since the all-pervading Ātman cannot move, [[hl]]the 'embodied' here can only mean the subtle and causal bodies[[/hl]]. At death the mind-intellect with its vāsanās leaves and enters another body — the transference taking place in the medium of the all-pervading Ātman." },
        { k: "concept", t: "The word 'worn-out' ({{sk}}jīrṇāni{{/sk}}) carries the point that [[hl]]the wearer decides when a change is needed[[/hl]]. The subtle body determines the change of the gross body: when the physical body can no longer fulfil its desires, it takes another. The cycle continues until all desires are exhausted." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the sun reflected in mirrors",
          t: "There is one sun above, and its rays are all-pervading. But in each reflecting surface below there appears a reflected sun — [[hl]]and the reflection takes on the properties of the reflecting medium[[/hl]]. Seen through a blue mirror the sun appears blue; through a dirty mirror, dirty. The sun above remains immaculate and unconditioned.\n\nSo there is one all-pervading Ātman. The mind-intellect acts as the mirror; the {{sk}}vāsanās{{/sk}} are like the metal film coating its back, giving the mirror its character; the physical body is the frame in which the mirror rests. [[hl]]Ātman then appears through it as an individual human being who takes on the properties of the mind-intellect-vāsanās, while Ātman remains ever pure.[[/hl]]\n\nWhen a mirror is removed from one frame and mounted on another, the reflected sun disappears from the old and appears in the new. So when the subtle and causal bodies move from one gross body to another, the first dies and the second is born — and it merely *appears* that Ātman has moved. Hence the common belief that the soul travels at death."
        }
      ],
      terms: ["vāsanā", "dehī", "sthūla śarīra", "sūkṣma śarīra", "kāraṇa śarīra"],
      refs: [],
      tags: ["Three bodies", "Reincarnation", "Vāsanā", "Self / Ātman"]
    },
    {
      n: 23, topic: 2, speaker: "Kṛṣṇa",
      dev: "नैनं छिन्दन्ति शस्त्राणि नैनं दहति पावकः ।\nन चैनं क्लेदयन्त्यापो न शोषयति मारुतः ॥",
      iast: "nainaṁ chindanti śastrāṇi nainaṁ dahati pāvakaḥ\nna cainaṁ kledayantyāpo na śoṣayati mārutaḥ",
      tr: "Weapons do not cleave This, nor fire burns This, nor water wets This, nor wind dries.",
      gist: "The gross cannot affect the subtle — and the Self is subtler than the subtlest element.",
      points: [
        { k: "concept", t: "The material layers are made of the five elements — space, air, fire, water, earth. [[hl]]The Self is subtler than all of them and transcends them; the gross cannot affect the subtle.[[/hl]]" },
        { k: "concept", t: "The reasoning is worked out element by element. [[hl]]Even space, subtlest of the five, cannot be destroyed by weapons or fire — how then the Self, far subtler than space?[[/hl]] Water wets what is porous; Ātman fills all quarters and cannot be porous. Drying is the removal of water molecules; Ātman being all-pervasive leaves no space for them." }
      ],
      calls: [
        {
          k: "ref", label: "Reference — Lovelace",
          t: "As the saying goes, [[hl]]stone walls do not a prison make, nor iron bars a cage[[/hl]]. The walls of a prison can arrest the movement of your body but not your thoughts."
        }
      ],
      terms: ["pañca mahābhūta", "pāvaka", "māruta"],
      refs: ["Richard Lovelace"],
      tags: ["Self / Ātman", "Five elements", "Subtle & gross"]
    },
    {
      n: 24, topic: 2, speaker: "Kṛṣṇa",
      dev: "अच्छेद्योऽयमदाह्योऽयमक्लेद्योऽशोष्य एव च ।\nनित्यः सर्वगतः स्थाणुरचलोऽयं सनातनः ॥",
      iast: "acchedyo'yamadāhyo'yamakledyo'śoṣya eva ca\nnityaḥ sarvagataḥ sthāṇuracalo'yaṁ sanātanaḥ",
      tr: "This cannot be cut, nor burnt, nor wetted, nor dried. This is eternal, all-pervading, stable, immovable and ancient.",
      gist: "Verse 23 in the passive voice — plus five adjectives that distinguish the Self from space.",
      points: [
        { k: "concept", t: "Verse 23 said in the active voice what this says in the passive. The repetition is deliberate: [[hl]]it is not the lack of adequate weapons in the present that makes the Self indestructible[[/hl]] — no future means could ever destroy It either, because the Self is above destruction." },
        { k: "concept", t: "The first four qualities apply equally to space. [[hl]]The five adjectives that follow are added precisely to distinguish the Self from space[[/hl]] and place It beyond it." },
        { k: "concept", t: "[[hl]]{{sk}}Nityaḥ{{/sk}} Eternal[[/hl]] — time and space are concepts of the intellect; the Self is what enables the intellect to conceive them at all, and existed before the intellect. At the final dissolution the world is destroyed and time ceases with it; the Self does not." },
        { k: "concept", t: "[[hl]]{{sk}}Sarvagataḥ{{/sk}} All-pervading[[/hl]] — It pervades macrocosm and microcosm, is transcendent and immanent, and pervades waking, dream and deep sleep. Space fails this test: the individual has no awareness of space in deep sleep, yet the Self enlivens the deep-sleeper." },
        { k: "concept", t: "[[hl]]{{sk}}Sthāṇuḥ{{/sk}} Stable and {{sk}}Acalaḥ{{/sk}} Immovable[[/hl]] — movement is of two kinds: within a place, and from place to place. A tree is stable at its base but moves within that spot; an animal has both. The Self has neither, because [[hl]]an object can only move from where it is to where it is not — and there is nowhere the Self is not[[/hl]]." },
        { k: "concept", t: "[[hl]]{{sk}}Sanātanaḥ{{/sk}} Ancient[[/hl]] — before time. Time is the interval between two experiences, as distance is the interval between two points; so time begins only at the *second* experience. Perhaps that is why the unit of time is called a second. The Self existed even at the first." }
      ],
      terms: ["nitya", "sarvagata", "sthāṇu", "acala", "sanātana", "ākāśa"],
      refs: [],
      tags: ["Self / Ātman", "Time & space", "Five elements"]
    },
    {
      n: 25, topic: 2, speaker: "Kṛṣṇa",
      dev: "अव्यक्तोऽयमचिन्त्योऽयमविकार्योऽयमुच्यते ।\nतस्मादेवं विदित्वैनं नानुशोचितुमर्हसि ॥",
      iast: "avyakto'yamacintyo'yamavikāryo'yamucyate\ntasmādevaṁ viditvainaṁ nānuśocitumarhasi",
      tr: "This is said to be unmanifest, This is inconceivable, This is unchangeable; therefore, knowing This as such, you should not grieve.",
      gist: "The third adjective is the crucial one — it is what separates the Self from the vāsanās.",
      points: [
        { k: "concept", t: "This verse sums up the philosophy stated from verse 11. [[hl]]Senses perceive only the manifest, and the Self is unmanifest. The intellect can conceive the world but not the Self — because the Self is the subject that enables the intellect to conceive at all.[[/hl]]" },
        { k: "concept", t: "The Self is like [[hl]]a viewer observing a landscape through a telescope: the instrument shows him everything except himself[[/hl]]. Hence inconceivable." },
        { k: "concept", t: "Why the third adjective matters: [[hl]]{{sk}}vāsanās{{/sk}} also are unmanifest and inconceivable[[/hl]]. They form the causal body, causing the subtle body (mind and intellect) and the gross body (sense organs) — so being their very cause, they cannot be perceived, felt or conceived. Vāsanās share two of the three properties. [[hl]]But vāsanās change; only the Self is unchangeable. That is what distinguishes them.[[/hl]]" },
        { k: "note", t: "This verse closes the deep philosophical argument. From here to verse 29 Kṛṣṇa gives a layman's view of birth and death, before drawing the final conclusion in verse 30." }
      ],
      terms: ["avyakta", "acintya", "avikārya", "vāsanā", "kāraṇa śarīra"],
      refs: [],
      tags: ["Self / Ātman", "Vāsanā", "Three bodies"]
    },
    {
      n: 26, topic: 2, speaker: "Kṛṣṇa",
      dev: "अथ चैनं नित्यजातं नित्यं वा मन्यसे मृतम् ।\nतथापि त्वं महाबाहो नैनं शोचितुमर्हसि ॥",
      iast: "atha cainaṁ nityajātaṁ nityaṁ vā manyase mṛtam\ntathāpi tvaṁ mahābāho nainaṁ śocitumarhasi",
      tr: "But if you think This as constantly being born and constantly dying, even then, O Mahābāho, you should not grieve like this.",
      gist: "Grant the layman's premise entirely — the conclusion still doesn't follow.",
      points: [
        { k: "concept", t: "The layman believes the Self is born when beings are born and dies when they die. [[hl]]Direct perception alone determines his vision: the world is nothing but a series of births and deaths, with nothing existing before birth or after death.[[/hl]] Because of unintelligent attachment to certain people, he grieves at their death." },
        { k: "idea", t: "{{sk}}Mahābāho{{/sk}} 'mighty-armed' — a reminder, at the moment of a concession to weaker reasoning, of Arjuna's own strength." }
      ],
      terms: ["mahābāho"],
      refs: [],
      tags: ["Attachment", "Names as meaning"]
    },
    {
      n: 27, topic: 2, speaker: "Kṛṣṇa",
      dev: "जातस्य हि ध्रुवो मृत्युर्ध्रुवं जन्म मृतस्य च ।\nतस्मादपरिहार्येऽर्थे न त्वं शोचितुमर्हसि ॥",
      iast: "jātasya hi dhruvo mṛtyurdhruvaṁ janma mṛtasya ca\ntasmādaparihārye'rthe na tvaṁ śocitumarhasi",
      tr: "Certain, indeed, is death for the born and certain is birth for the dead; therefore you should not grieve over the inevitable.",
      gist: "Grief at the inevitable is grief at the terms on which existence is offered.",
      points: [
        { k: "concept", t: "Creation, sustenance and destruction are a continuous cycle — mirrored in the trinity of [[hl]]Brahmā the creator, Viṣṇu the sustainer and Śiva the destroyer[[/hl]], and in the daily round of morning, noon, evening and night. Through such changes the individual is maintained. [[hl]]Why grieve over what is structural to existence?[[/hl]]" },
        { k: "concept", t: "Sorrow of this kind arises from unending hopes and expectations infesting the mind — [[hl]]from either a failure to assess a situation or a refusal to accept it[[/hl]]." }
      ],
      calls: [
        {
          k: "ref", label: "Reference — Swami Rāma Tīrtha",
          t: "Rāma Tīrtha put the point sharply: [[hl]]all grumbling is tantamount to asking why the law of the universe should not be suspended for my convenience[[/hl]]."
        }
      ],
      terms: ["dhruva"],
      refs: ["Swami Rāma Tīrtha"],
      tags: ["Acceptance", "Equanimity", "Trinity"]
    },
    {
      n: 28, topic: 2, speaker: "Kṛṣṇa",
      dev: "अव्यक्तादीनि भूतानि व्यक्तमध्यानि भारत ।\nअव्यक्तनिधनान्येव तत्र का परिदेवना ॥",
      iast: "avyaktādīni bhūtāni vyaktamadhyāni bhārata\navyaktanidhanānyeva tatra kā paridevanā",
      tr: "Beings are unmanifest in their origin, manifest in their middle, unmanifest again in their end, O Bhārata, what is there to grieve about?",
      gist: "Beings are waves: unmanifest ocean before, unmanifest ocean after, visible only in between.",
      points: [
        { k: "concept", t: "Beings emerge from the unmanifest, are manifest for a middle stretch, and return to the unmanifest. [[hl]]You grieve only over that brief manifest middle — as though the waves were the whole of the ocean.[[/hl]]" },
        { k: "story", t: "The ocean is the supreme Reality, the all-pervading Brahman; the world is the ocean's surface and individuals are the waves. [[hl]]A wave rises out of the ocean, is briefly manifest, and returns to its unmanifest condition[[/hl]] — having never for a moment been anything other than water." }
      ],
      terms: ["avyakta", "vyakta", "brahman"],
      refs: [],
      tags: ["Manifest & unmanifest", "Brahman", "Substratum"]
    },
    {
      n: 29, topic: 2, speaker: "Kṛṣṇa",
      dev: "आश्चर्यवत्पश्यति कश्चिदेन-\nमाश्चर्यवद्वदति तथैव चान्यः ।\nआश्चर्यवच्चैनमन्यः शृणोति\nश्रुत्वाप्येनं वेद न चैव कश्चित् ॥",
      iast: "āścaryavatpaśyati kaścidenam\nāścaryavadvadati tathaiva cānyaḥ\nāścaryavaccainamanyaḥ śṛṇoti\nśrutvāpyenaṁ veda na caiva kaścit",
      tr: "One sees This as a wonder so also another speaks of This as a wonder, another hears of This as a wonder; and though having heard, none knows This at all.",
      gist: "God remains a wonder because the equipment we would know Him with is not built for it.",
      points: [
        { k: "ref", t: "The content of this verse comes from the [[hl]]Kaṭhopaniṣad (I.ii.7)[[/hl]]." },
        { k: "concept", t: "Why the wonder never resolves: [[hl]]the human senses cannot perceive the Self, the mind cannot feel It, the intellect cannot conceive It.[[/hl]] The equipment is the wrong equipment. So one sees It as a wonder, another speaks of It, another hears of It — and having heard, none knows It." }
      ],
      terms: ["āścarya"],
      refs: ["Kaṭhopaniṣad I.ii.7"],
      tags: ["Self / Ātman", "Limits of knowledge", "Upaniṣadic quotation"]
    },
    {
      n: 30, topic: 2, speaker: "Kṛṣṇa",
      dev: "देही नित्यमवध्योऽयं देहे सर्वस्य भारत ।\nतस्मात्सर्वाणि भूतानि न त्वं शोचितुमर्हसि ॥",
      iast: "dehī nityamavadhyo'yaṁ dehe sarvasya bhārata\ntasmātsarvāṇi bhūtāni na tvaṁ śocitumarhasi",
      tr: "This Indweller in the bodies of all is ever indestructible, O Bhārata; therefore you should not grieve for any creature.",
      gist: "The conclusion of the argument begun at verse 11: grieve for no creature at all.",
      points: [
        { k: "concept", t: "Kṛṣṇa opened at verse 11 with the statement that the wise grieve neither for the living nor for the dead. Twenty verses later he closes the bracket: [[hl]]therefore you should not grieve for any creature[[/hl]]. The reasoning is complete and the conclusion is universal, not confined to Arjuna's kinsmen." },
        { k: "concept", t: "[[hl]]The one Self dwells in all. The bodies are many; the Ātman in them is one and the same.[[/hl]]" }
      ],
      terms: ["dehī", "avadhya"],
      refs: [],
      tags: ["Self / Ātman", "Oneness"]
    },

    {
      n: 31, topic: 3, speaker: "Kṛṣṇa",
      dev: "स्वधर्ममपि चावेक्ष्य न विकम्पितुमर्हसि ।\nधर्म्याद्धि युद्धाच्छ्रेयोऽन्यत्क्षत्रियस्य न विद्यते ॥",
      iast: "svadharmamapi cāvekṣya na vikampitumarhasi\ndharmyāddhi yuddhācchreyo'nyatkṣatriyasya na vidyate",
      tr: "Further, looking at your own duty you should not waver, for there is nothing better for a kṣatriya than a righteous war.",
      gist: "The argument shifts from metaphysics to duty — from what you are to what you must do.",
      points: [
        { k: "concept", t: "Verses 11–30 established that the Self never perishes. [[hl]]Kṛṣṇa now turns from the philosophical ground to the practical obligation[[/hl]] — Arjuna's {{sk}}svadharma{{/sk}} as a {{sk}}kṣatriya{{/sk}}, whose duty is to fight and not to waver." },
        { k: "note", t: "Not every war is righteous. The Mahābhārata war qualifies because its purpose was the restoration of righteousness after every peaceful means had been exhausted." }
      ],
      terms: ["svadharma", "kṣatriya", "dharmya"],
      refs: [],
      tags: ["Svadharma", "Duty"]
    },
    {
      n: 32, topic: 3, speaker: "Kṛṣṇa",
      dev: "यदृच्छया चोपपन्नं स्वर्गद्वारमपावृतम् ।\nसुखिनः क्षत्रियाः पार्थ लभन्ते युद्धमीदृशम् ॥",
      iast: "yadṛcchayā copapannaṁ svargadvāramapāvṛtam\nsukhinaḥ kṣatriyāḥ pārtha labhante yuddhamīdṛśam",
      tr: "Happy are the kṣatriyas, O Pārtha, who get such a battle that comes unsought as an open door to heaven.",
      gist: "The word is 'unsought' — a kṣatriya does not manufacture wars, he meets the one that comes.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yadṛcchayā{{/sk}} 'unsought' is the key word.[[/hl]] It does not mean a warrior seeks enmity or engenders hatred. It means the occasion has arrived unbidden, and he must act according to his nature and fulfil his obligation to society." },
        { k: "concept", t: "Arjuna, presented with exactly such an opportunity, responds with depression and refusal. [[hl]]Heaven and hell are not geographical places but states of mind[[/hl]] — the 'open door to heaven' is the inner state that follows a duty rightly discharged." }
      ],
      terms: ["yadṛcchayā", "svarga"],
      refs: [],
      tags: ["Svadharma", "Duty", "Heaven & hell"]
    },
    {
      n: 33, topic: 3, speaker: "Kṛṣṇa",
      dev: "अथ चेत्त्वमिमं धर्म्यं सङ्ग्रामं न करिष्यसि ।\nततः स्वधर्मं कीर्तिं च हित्वा पापमवाप्स्यसि ॥",
      iast: "atha cettvamimaṁ dharmyaṁ saṅgrāmaṁ na kariṣyasi\ntataḥ svadharmaṁ kīrtiṁ ca hitvā pāpamavāpsyasi",
      tr: "Now, if you will not wage this righteous war, then having abandoned your duty and fame you will incur sin.",
      gist: "Arjuna feared sin in fighting. Kṛṣṇa locates the sin precisely in not fighting.",
      points: [
        { k: "concept", t: "In right action you fulfil your {{sk}}svadharma{{/sk}}; in wrong action you disregard it. So [[hl]]sin is determined not by the outward act but by whether it accords with one's own nature and obligation[[/hl]] — one man may perform an act without disturbance and incur no sin, while another performing the same act with disturbance does." },
        { k: "note", t: "This directly answers Arjuna at 1.36, where he claimed that sin alone would accrue from killing the sons of Dhṛtarāṣṭra." }
      ],
      terms: ["svadharma", "pāpa", "kīrti"],
      refs: ["Gītā 1.36"],
      tags: ["Svadharma", "Motive & action", "Sin"]
    },
    {
      n: 34, topic: 3, speaker: "Kṛṣṇa",
      dev: "अकीर्तिं चापि भूतानि कथयिष्यन्ति तेऽव्ययाम् ।\nसम्भावितस्य चाकीर्तिर्मरणादतिरिच्यते ॥",
      iast: "akīrtiṁ cāpi bhūtāni kathayiṣyanti te'vyayām\nsambhāvitasya cākīrtirmaraṇādatiricyate",
      tr: "People also will recount your perpetual dishonour and to the honoured, dishonour is worse than death.",
      gist: "A teacher meets the student where the student actually is — and Arjuna values reputation.",
      points: [
        { k: "concept", t: "[[hl]]Even a teacher of Kṛṣṇa's stature must pitch the argument to the listener's own reactions and capacity for absorption.[[/hl]] Arjuna is not yet ready for pure philosophy, so Kṛṣṇa reaches for what moves him." },
        { k: "concept", t: "[[hl]]The honoured man does not lose his name and fame in death. He loses it in dishonour.[[/hl]] That is why {{sk}}akīrti{{/sk}} strikes harder than death for someone of Arjuna's standing." },
        { k: "note", t: "There is a general law here: every rise is followed by a fall, and when it comes an ill-prepared personality crashes with it, missing the height it once held." }
      ],
      terms: ["akīrti", "sambhāvita"],
      refs: [],
      tags: ["Teacher–student", "Reputation", "Duty"]
    },
    {
      n: 35, topic: 3, speaker: "Kṛṣṇa",
      dev: "भयाद्रणादुपरतं मंस्यन्ते त्वां महारथाः ।\nयेषां च त्वं बहुमतो भूत्वा यास्यसि लाघवम् ॥",
      iast: "bhayādraṇāduparataṁ maṁsyante tvāṁ mahārathāḥ\nyeṣāṁ ca tvaṁ bahumato bhūtvā yāsyasi lāghavam",
      tr: "The great chariot-warriors will think that you have withdrawn from the battle out of fear and you that were highly esteemed by them will be lightly held.",
      gist: "Kṛṣṇa uses a weakness — Arjuna's exaggerated regard for reputation — to lever him back to duty.",
      points: [
        { k: "concept", t: "[[hl]]Arjuna has an exaggerated value for worldly reputation, and Kṛṣṇa makes deliberate use of that weakness[[/hl]] to revive him: the very warriors who esteem you will read your withdrawal as flight from fear." },
        { k: "note", t: "Almost no one is free of either the superiority or the inferiority complex — and a teacher who understands this can work with it rather than against it." }
      ],
      terms: ["mahāratha", "lāghava"],
      refs: [],
      tags: ["Teacher–student", "Reputation", "Fear"]
    },
    {
      n: 36, topic: 3, speaker: "Kṛṣṇa",
      dev: "अवाच्यवादांश्च बहून्वदिष्यन्ति तवाहिताः ।\nनिन्दन्तस्तव सामर्थ्यं ततो दुःखतरं नु किम् ॥",
      iast: "avācyavādāṁśca bahūnvadiṣyanti tavāhitāḥ\nnindantastava sāmarthyaṁ tato duḥkhataraṁ nu kim",
      tr: "And your enemies will say many unbecoming words cavilling your prowess. What indeed could be more painful than that?",
      gist: "Not merely lost esteem among friends — active slander from Duryodhana, Duḥśāsana and Karṇa.",
      points: [
        { k: "idea", t: "Kṛṣṇa presses the ignominy further: it will not stop at silent disregard. [[hl]]Duryodhana, Duḥśāsana, Karṇa and the rest will slander his prowess openly[[/hl]] — and for a warrior of his standing nothing could be more painful." }
      ],
      terms: ["sāmarthya"],
      refs: [],
      tags: ["Reputation", "Duty"]
    },
    {
      n: 37, topic: 3, speaker: "Kṛṣṇa",
      dev: "हतो वा प्राप्स्यसि स्वर्गं जित्वा वा भोक्ष्यसे महीम् ।\nतस्मादुत्तिष्ठ कौन्तेय युद्धाय कृतनिश्चयः ॥",
      iast: "hato vā prāpsyasi svargaṁ jitvā vā bhokṣyase mahīm\ntasmāduttiṣṭha kaunteya yuddhāya kṛtaniścayaḥ",
      tr: "Either slain you will attain heaven or victorious you will enjoy the earth, therefore arise O Kaunteya, determined to fight.",
      gist: "Both outcomes are gains. There is no branch of this decision in which fighting loses.",
      points: [
        { k: "idea", t: "Kṛṣṇa had warned that withdrawal would yield neither present fame nor future merit. Here the mirror image: [[hl]]slain, he attains the state called heaven; victorious, he enjoys the earth. In either case he reaps something valuable.[[/hl]]" },
        { k: "note", t: "{{sk}}Tasmāt{{/sk}} 'therefore' again — and this time the conclusion genuinely follows the arguments, unlike Arjuna's use of it at 1.37." }
      ],
      terms: ["tasmāt", "kṛtaniścaya"],
      refs: ["Gītā 1.37"],
      tags: ["Duty", "Intellect"]
    },
    {
      n: 38, topic: 3, speaker: "Kṛṣṇa",
      dev: "सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ ।\nततो युद्धाय युज्यस्व नैवं पापमवाप्स्यसि ॥",
      iast: "sukhaduḥkhe same kṛtvā lābhālābhau jayājayau\ntato yuddhāya yujyasva naivaṁ pāpamavāpsyasi",
      tr: "Treating alike pleasure and pain, gain and loss, victory and defeat, then get ready for battle, thus you will not incur sin.",
      gist: "Sin is what an action leaves behind in you — the vāsanā it deposits.",
      points: [
        { k: "concept", t: "Arjuna had claimed at 1.36 and 1.39 that fighting would bring sin. Kṛṣṇa answers it fully here: [[hl]]fought in this spirit, the righteous war incurs none[[/hl]]." },
        { k: "concept", t: "The mechanism is {{sk}}vāsanā{{/sk}}. [[hl]]Actions dedicated to a higher ideal, performed without craving for their fruit, leave no binding residue.[[/hl]] Arjuna has the ideal opportunity — a war for a noble cause — to act in exactly this way." }
      ],
      terms: ["vāsanā", "samatva"],
      refs: ["Gītā 1.36", "Gītā 1.39"],
      tags: ["Vāsanā", "Equanimity", "Sin", "Ideal"]
    },
    {
      n: 39, topic: 3, speaker: "Kṛṣṇa",
      dev: "एषा तेऽभिहिता साङ्ख्ये बुद्धिर्योगे त्विमां शृणु ।\nबुद्ध्या युक्तो यया पार्थ कर्मबन्धं प्रहास्यसि ॥",
      iast: "eṣā te'bhihitā sāṅkhye buddhiryoge tvimāṁ śṛṇu\nbuddhyā yukto yayā pārtha karmabandhaṁ prahāsyasi",
      tr: "This is the wisdom of sāṅkhya taught to you, now listen to the wisdom of yoga, endowed with which O Pārtha, you shall cast off the bond of action.",
      gist: "The hinge of the chapter: from knowledge of what is, to the discipline of what to do.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Sāṅkhya{{/sk}} means a sequence of logical thought arriving at a conclusion[[/hl]] — here the discrimination between the body and the Soul, the unreal and the Real, the changing and the changeless. That was verses 11–38." },
        { k: "concept", t: "[[hl]]{{sk}}Yoga{{/sk}} here is the Path of Action[[/hl]] — action propelled by the subtle intellect rather than by the mind's desires. This is the first mention of {{sk}}buddhi yoga{{/sk}}, developed at verse 49." },
        { k: "concept", t: "The promise is specific: endowed with this wisdom [[hl]]you shall cast off the bond of action[[/hl]]. Vāsanās otherwise manifest forcibly as desires and actions; the Path of Action lets one perform the right type of action and dissolve that self-inflicted bondage." }
      ],
      terms: ["sāṅkhya", "yoga", "buddhi yoga", "karmabandha"],
      refs: [],
      tags: ["Sāṅkhya & Yoga", "Buddhi yoga", "Vāsanā"]
    },
    {
      n: 40, topic: 3, speaker: "Kṛṣṇa",
      dev: "नेहाभिक्रमनाशोऽस्ति प्रत्यवायो न विद्यते ।\nस्वल्पमप्यस्य धर्मस्य त्रायते महतो भयात् ॥",
      iast: "nehābhikramanāśo'sti pratyavāyo na vidyate\nsvalpamapyasya dharmasya trāyate mahato bhayāt",
      tr: "In this there is no loss of effort nor is there production of contrary result. Even very little of this discipline protects one from great fear.",
      gist: "Unlike worldly ventures, nothing invested on this path is ever lost.",
      points: [
        { k: "concept", t: "Two guarantees: [[hl]]no effort is wasted, and no contrary result is produced[[/hl]]. And even a little progress on this path protects from great fear." },
        { k: "concept", t: "Action falls into three kinds: [[hl]]performed with selfish and egocentric desires; performed with unselfish desires; performed without desire.[[/hl]] Fixing the mind on an unselfish goal reduces fatigue and releases far greater power into the action itself." },
        { k: "concept", t: "The common objection — that without attachment and involvement there can be no progress — is exactly backwards. [[hl]]Selfish, egocentric activity produces sorrow and misery in proportion to its selfishness; dropping the little self is what makes action powerful.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the cow and the horse",
          t: "Why does even a little of this discipline remove fear? [[hl]]The cow gives milk; the horse serves humanity. They are far from destructive — and they have no fear.[[/hl]] Fear tracks destructiveness, as the carnivore and herbivore showed at 1.10. A {{sk}}yogī{{/sk}} works constructively for the welfare of others and fulfils his obligations — so even a little of this way of acting removes great fear."
        }
      ],
      terms: ["abhikrama", "pratyavāya", "dharma"],
      refs: ["Gītā 1.10"],
      tags: ["Karma yoga", "Fear", "Ideal", "Work & vocation"]
    },

    {
      n: 41, topic: 4, speaker: "Kṛṣṇa",
      dev: "व्यवसायात्मिका बुद्धिरेकेह कुरुनन्दन ।\nबहुशाखा ह्यनन्ताश्च बुद्धयोऽव्यवसायिनाम् ॥",
      iast: "vyavasāyātmikā buddhirekeha kurunandana\nbahuśākhā hyanantāśca buddhayo'vyavasāyinām",
      tr: "In this the intellect is resolute and one-pointed O Kurunandana; many-branched and endless indeed are the thoughts of the irresolute.",
      gist: "One resolute intellect, or endless branching desires. There is no third option.",
      points: [
        { k: "concept", t: "The intellect is single and resolute; the mind is many-branched and endless. [[hl]]Sorrow follows from letting the mind, not the intellect, determine action.[[/hl]] {{sk}}Kurunandana{{/sk}} — 'joy of the Kurus'." },
        { k: "concept", t: "The practical rule: [[hl]]act on the direction of your intellect, not the whims and fancies of your mind. The intellect must examine each desire and determine whether to act on it.[[/hl]]" },
        { k: "concept", t: "[[hl]]The role of the intellect in today's world is alarmingly low.[[/hl]] The vast majority of people are led by the mind." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the diabetic and the sweet",
          t: "A diabetic sees a sweet. [[hl]]His intellect prohibits eating it — but his intellect is not strong enough to withstand the mind's demand.[[/hl]] He eats the sweet and suffers later. The knowledge was present and correct; the intellect simply lacked the strength to enforce it. That, and not ignorance, is the ordinary human predicament."
        }
      ],
      terms: ["vyavasāyātmikā buddhi", "kurunandana", "manas"],
      refs: [],
      tags: ["Intellect", "Mind", "Discrimination", "Self-development"]
    },
    {
      n: "42-44", topic: 4, speaker: "Kṛṣṇa",
      dev: "यामिमां पुष्पितां वाचं प्रवदन्त्यविपश्चितः ।\nवेदवादरताः पार्थ नान्यदस्तीति वादिनः ॥\nकामात्मानः स्वर्गपरा जन्मकर्मफलप्रदाम् ।\nक्रियाविशेषबहुलां भोगैश्वर्यगतिं प्रति ॥\nभोगैश्वर्यप्रसक्तानां तयापहृतचेतसाम् ।\nव्यवसायात्मिका बुद्धिः समाधौ न विधीयते ॥",
      iast: "yāmimāṁ puṣpitāṁ vācaṁ pravadantyavipaścitaḥ\nvedavādaratāḥ pārtha nānyadastīti vādinaḥ\nkāmātmānaḥ svargaparā janmakarmaphalapradām\nkriyāviśeṣabahulāṁ bhogaiśvaryagatiṁ prati\nbhogaiśvaryaprasaktānāṁ tayāpahṛtacetasām\nvyavasāyātmikā buddhiḥ samādhau na vidhīyate",
      tr: "The unwise utter flowery speech, rejoicing in the letter of the Vedas O Pārtha, saying, \u201cThere is nothing else than this.\u201d Obsessed with desires, with heaven as the ultimate goal of birth and action, (they prescribe) many specific rites for attainment of pleasure and power. Those who are attached to pleasure and power, whose minds are drawn away by that (flowery speech), have no determined intellect fixed in samādhi.",
      gist: "A direct attack on ritualism — made by the author of the Vedic tradition's own great epic.",
      points: [
        { k: "concept", t: "Four Vedas — Ṛg, Yajur, Sāma, Atharvaṇa — each in four sections: [[hl]]{{sk}}Mantras{{/sk}} (lyrical chants eulogising the beauty of nature), {{sk}}Brāhmaṇas{{/sk}} (injunctions for diverse rituals), {{sk}}Āraṇyakas{{/sk}} (methods of subjective worship), and {{sk}}Upaniṣads{{/sk}} (the sublime philosophical teaching of the supreme Reality).[[/hl]]" },
        { k: "concept", t: "The {{sk}}Brāhmaṇas{{/sk}} form the bulk of the Vedas, and by the time of the Mahābhārata [[hl]]people were lost in that ritual portion — the {{sk}}karma kāṇḍa{{/sk}} — mistaking rites for religion[[/hl]]. Sage Vyāsa, author of the Gītā, introduces this criticism deliberately." },
        { k: "concept", t: "The same fault persists. [[hl]]Religion has come to mean either mechanical rites or nothing at all[[/hl]]; few follow the clear path to the transcendental Reality." },
        { k: "concept", t: "They also misconstrue heaven as [[hl]]a geographical place for supra-sensuous enjoyment[[/hl]]. By contrast a {{sk}}karma yogī{{/sk}} dedicates action to a higher ideal, works without ego and egocentric desire, and so cleanses the mind for concentration ({{sk}}dhāraṇā{{/sk}}) and meditation ({{sk}}dhyāna{{/sk}})." }
      ],
      terms: ["karma kāṇḍa", "samādhi", "dhāraṇā", "dhyāna", "mantra", "brāhmaṇa", "āraṇyaka", "upaniṣad"],
      refs: ["Ṛg Veda", "Yajur Veda", "Sāma Veda", "Atharvaṇa Veda", "Upaniṣads"],
      tags: ["Ritual vs value", "Vedic structure", "Karma yoga", "Desire"]
    },

    {
      n: 45, topic: 5, speaker: "Kṛṣṇa",
      dev: "त्रैगुण्यविषया वेदा निस्त्रैगुण्यो भवार्जुन ।\nनिर्द्वन्द्वो नित्यसत्त्वस्थो निर्योगक्षेम आत्मवान् ॥",
      iast: "traiguṇyaviṣayā vedā nistraiguṇyo bhavārjuna\nnirdvandvo nityasattvastho niryogakṣema ātmavān",
      tr: "The Vedas deal with the three guṇas (attributes). Be thou free, O Arjuna, from the three guṇas, free from the pairs of opposites, remain ever in sattva (purity), free from acquisition and preservation and established in the Self.",
      gist: "Five instructions in one verse — and the last one makes the other four possible.",
      points: [
        { k: "concept", t: "The three {{sk}}guṇas{{/sk}} constitute the thought-textures of human beings: [[hl]]{{sk}}tamas{{/sk}} (inactive), {{sk}}rajas{{/sk}} (active) and {{sk}}sattva{{/sk}} (trans-active)[[/hl]]. The rājasika person, involved in the world's affairs, bristles with desire-prompted activity; through contemplation and meditation one rises to the sāttvika state and finally to Self-realisation." },
        { k: "concept", t: "[[hl]]{{sk}}Nirdvandva{{/sk}}[[/hl]] — free from the pairs of opposites: gain and loss, good and bad, joy and sorrow, honour and dishonour." },
        { k: "concept", t: "[[hl]]{{sk}}Niryogakṣema{{/sk}}[[/hl]] — {{sk}}yoga{{/sk}} is acquisition of what one does not have, {{sk}}kṣema{{/sk}} is preservation of what one has. The world will never fully cater to your likes, so the obsession with acquiring and preserving is endless." },
        { k: "concept", t: "[[hl]]{{sk}}Ātmavān{{/sk}} — establishment in the Self is what provides freedom from that obsession.[[/hl]] The Self is supreme, whole, all-blissful. Established in It, you need nothing from the world to complete you." }
      ],
      terms: ["traiguṇya", "sattva", "rajas", "tamas", "nirdvandva", "yogakṣema", "ātmavān"],
      refs: [],
      tags: ["Three guṇas", "Pairs of opposites", "Self / Ātman", "Desire"]
    },
    {
      n: 46, topic: 5, speaker: "Kṛṣṇa",
      dev: "यावानर्थ उदपाने सर्वतः सम्प्लुतोदके ।\nतावान्सर्वेषु वेदेषु ब्राह्मणस्य विजानतः ॥",
      iast: "yāvānartha udapāne sarvataḥ samplutodake\ntāvānsarveṣu vedeṣu brāhmaṇasya vijānataḥ",
      tr: "To an enlightened Brāhmaṇa all the Vedas are of as much use as a pond is where there is a flood of water everywhere.",
      gist: "The scriptures are indispensable — until they are not.",
      points: [
        { k: "story", t: "The image is exact. [[hl]]A pond is invaluable in ordinary times and superfluous when the whole land is under flood.[[/hl]] One needs the Upaniṣads to reach the ultimate truth; having reached it, one has the whole of what the Vedas were pointing to." },
        { k: "concept", t: "The enlightened one has arrived at knowledge, peace and bliss directly. [[hl]]The prescribed disciplines have done their work and are no longer needed.[[/hl]]" }
      ],
      terms: ["brāhmaṇa", "udapāna"],
      refs: ["Upaniṣads"],
      tags: ["Scripture", "Realisation"]
    },
    {
      n: 47, topic: 5, speaker: "Kṛṣṇa",
      dev: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
      iast: "karmaṇyevādhikāraste mā phaleṣu kadācana\nmā karmaphalaheturbhūrmā te saṅgo'stvakarmaṇi",
      tr: "Your right is in action only, never to the fruits; let not the fruit of action be your motive nor let your attachment be to inaction.",
      gist: "The most quoted verse of the Gītā — and it begins by ruling out inertia, not ambition.",
      points: [
        { k: "concept", t: "The first instruction is to rise up from inertia. [[hl]]Action is the insignia of life; the law of life proclaims that none can remain inactive. If you choose to remain idle you putrefy.[[/hl]] Since you must act, perform right action." },
        { k: "concept", t: "Take up intermediate goals which lead to the highest, [[hl]]but always concentrate on the action at hand, making it most effective. Do not mar the action by concentrating on its future results.[[/hl]]" },
        { k: "concept", t: "The motto Swamiji draws from this: [[hl]]to strive, to struggle and not to succeed[[/hl]] — meaning your business is with your duty only, never with the reward accruing from it." },
        { k: "concept", t: "The paradox that follows: [[hl]]work performed in this spirit of renunciation produces mental peace *and* the results of the undertaking[[/hl]] — while self-centred craving for fruit produces agitation and, generally, failure to reach the end sought." },
        { k: "idea", t: "Work taken up without an axe to grind becomes a pleasure — the way a sportsman takes to his sport. [[hl]]Pleasure lies in the garb of work.[[/hl]]" }
      ],
      terms: ["adhikāra", "karmaphala", "akarma"],
      refs: [],
      tags: ["Karma yoga", "Detachment from fruit", "Work & vocation"]
    },
    {
      n: 48, topic: 5, speaker: "Kṛṣṇa",
      dev: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय ।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥",
      iast: "yogasthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya\nsiddhyasiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate",
      tr: "Steadfast in yoga, perform actions O Dhanañjaya, renouncing attachment and being the same in success and failure; evenness is called yoga.",
      gist: "Yoga defined once: evenness of mind. The definition arrives after the method that produces it.",
      points: [
        { k: "concept", t: "Most people's problems come from entangling themselves in worldly affairs — clinging to objects and actions, chasing success and shunning failure, [[hl]]minds torn between attachment to the past and hopes for the future[[/hl]]." },
        { k: "concept", t: "The trap is built early and by everyone. As a child you form likes and dislikes; [[hl]]parents and friends feed the likes and support the dislikes[[/hl]]; spouse and children later cater to the same. [[hl]]These grow into a powerful motor driving all your activity[[/hl]] — you do what you like, avoid what you dislike, and disregard both your obligations and your own development." },
        { k: "concept", t: "The way out is an ideal. [[hl]]An ideal is a noble cause, a common purpose, a higher goal beyond your personal likes and dislikes[[/hl]] — the highest being Self-realisation. Work for it with consistency and you are practising yoga: [[hl]]yoga is union with the goal[[/hl]]." },
        { k: "concept", t: "Pursue that line without attachment to the action or craving for its fruit and you gain mental equanimity. [[hl]]That equanimity, acquired through right action, is what is called yoga.[[/hl]]" }
      ],
      terms: ["samatva", "yoga", "dhanañjaya", "rāga", "dveṣa"],
      refs: [],
      tags: ["Karma yoga", "Ideal", "Equanimity", "Likes & dislikes"]
    },
    {
      n: 49, topic: 5, speaker: "Kṛṣṇa",
      dev: "दूरेण ह्यवरं कर्म बुद्धियोगाद्धनञ्जय ।\nबुद्धौ शरणमन्विच्छ कृपणाः फलहेतवः ॥",
      iast: "dūreṇa hyavaraṁ karma buddhiyogāddhanañjaya\nbuddhau śaraṇamanviccha kṛpaṇāḥ phalahetavaḥ",
      tr: "Far inferior to yoga of knowledge is action O Dhanañjaya. Seek refuge in knowledge; wretched are they whose motive is fruit.",
      gist: "Buddhi yoga — Vyāsa's reform of a tradition that had collapsed into mechanical ritual.",
      points: [
        { k: "concept", t: "[[hl]]Sage Vyāsa introduces {{sk}}buddhi yoga{{/sk}} at verse 39 of this chapter.[[/hl]] The term means karma yoga, the Yoga of Action, though {{sk}}buddhi{{/sk}} itself means 'intellect'." },
        { k: "concept", t: "The historical point: [[hl]]by the time of the Mahābhārata, karma yoga had deteriorated into mechanical rituals based on superstitious belief. Vyāsa denounced those practices and impregnated karma with a new meaning[[/hl]] — the practice of action in conjunction with the use of the intellect." },
        { k: "concept", t: "The mechanism: [[hl]]the intellect pitches up a high ideal, the mind surrenders to that ideal, and the body executes the action to achieve it.[[/hl]] The highest ideal available is Self-realisation." },
        { k: "concept", t: "Opposed to it are self-centred, desire-ridden actions. [[hl]]The mind produces desires, drives the body to act for their fulfilment, and craves the enjoyment of the fruit — and the process never ends because nothing can satiate the mind.[[/hl]] Hence the mind is often compared to fire: however much you feed it, it consumes everything. Extroverted pursuits never pacify the mind; they inflame it." }
      ],
      terms: ["buddhi yoga", "buddhi", "kṛpaṇa"],
      refs: ["Gītā 2.39"],
      tags: ["Buddhi yoga", "Intellect", "Desire", "Ideal", "Ritual vs value"]
    },
    {
      n: 50, topic: 5, speaker: "Kṛṣṇa",
      dev: "बुद्धियुक्तो जहातीह उभे सुकृतदुष्कृते ।\nतस्माद्योगाय युज्यस्व योगः कर्मसु कौशलम् ॥",
      iast: "buddhiyukto jahātīha ubhe sukṛtaduṣkṛte\ntasmādyogāya yujyasva yogaḥ karmasu kauśalam",
      tr: "United to knowledge, one sheds here both good and bad deeds, therefore devote yourself to yoga; skill in action is yoga.",
      gist: "The Gītā's second definition of yoga — and it completes the first.",
      points: [
        { k: "concept", t: "Two paths confront you throughout life: [[hl]]the path of desire-motivated action, which takes you away from Reality, and the path of yoga, which brings you to the Self[[/hl]]. Desires are precisely what separate an individual from Reality." },
        { k: "concept", t: "[[hl]]Human beings alone are endowed with a choice of action.[[/hl]] All other creatures tread a pre-ordained path. That gift of choice is what makes the whole teaching possible." },
        { k: "concept", t: "[[hl]]Verse 48 said evenness of mind is yoga; this verse says skill in action is yoga. So yoga has two parts — skilful action and mental equanimity.[[/hl]] The combination is the point." }
      ],
      calls: [
        {
          k: "concept", label: "Why the combination matters",
          t: "The two halves are commonly found apart. [[hl]]One part of the world is dynamic, productive and prosperous but lacking peace of mind. Another lives peaceful, satisfied, contented lives while remaining inactive, unproductive and poverty-stricken.[[/hl]] People are generally either active or peaceful — rarely both.\n\n[[hl]]The Bhagavad Gītā gives the blueprint for being both at once.[[/hl]] That is what 'skill in action' plus 'evenness of mind' amounts to."
        }
      ],
      terms: ["kauśala", "sukṛta", "duṣkṛta"],
      refs: ["Gītā 2.48"],
      tags: ["Karma yoga", "Equanimity", "Free will", "Work & vocation"]
    },
    {
      n: 51, topic: 5, speaker: "Kṛṣṇa",
      dev: "कर्मजं बुद्धियुक्ता हि फलं त्यक्त्वा मनीषिणः ।\nजन्मबन्धविनिर्मुक्ताः पदं गच्छन्त्यनामयम् ॥",
      iast: "karmajaṁ buddhiyuktā hi phalaṁ tyaktvā manīṣiṇaḥ\njanmabandhavinirmuktāḥ padaṁ gacchantyanāmayam",
      tr: "The wise, united to knowledge, renouncing the fruit of action, liberated from the bond of birth, indeed reach the state beyond evil.",
      gist: "'Evil' here has a technical meaning — it is the vāsanās themselves.",
      points: [
        { k: "concept", t: "[[hl]]'Evil' ({{sk}}anāmaya{{/sk}} — beyond evil) refers to the {{sk}}vāsanās{{/sk}}.[[/hl]] They constitute one's inherent nature and form the seed of the personality, creating individuality. [[hl]]They are called evil because they are what reduce the infinite Reality to a finite being.[[/hl]] When they are exhausted, individuality merges into Totality — as a river merges with the ocean." },
        { k: "concept", t: "The full mechanism: [[hl]]vāsanās form the causal body; the causal body manifests as the subtle body of thoughts and desires; the subtle body determines the gross body and environment needed to fulfil them.[[/hl]] When body and environment become inadequate, the subtle body takes a new gross body — which is death of the old and birth of the new. With vāsanās exhausted, the cycle ends." },
        { k: "idea", t: "The state reached is the fourth, beyond waking, dream and deep sleep." }
      ],
      terms: ["vāsanā", "anāmaya", "manīṣī", "kāraṇa śarīra", "turīya"],
      refs: [],
      tags: ["Vāsanā", "Liberation", "Three bodies", "Reincarnation"]
    },
    {
      n: 52, topic: 5, speaker: "Kṛṣṇa",
      dev: "यदा ते मोहकलिलं बुद्धिर्व्यतितरिष्यति ।\nतदा गन्तासि निर्वेदं श्रोतव्यस्य श्रुतस्य च ॥",
      iast: "yadā te mohakalilaṁ buddhirvyatitariṣyati\ntadā gantāsi nirvedaṁ śrotavyasya śrutasya ca",
      tr: "When your intellect will cross the mire of delusion then you will grow to what has been heard and what is yet to be heard.",
      gist: "The three stages of a seeker, and this verse marks the second.",
      points: [
        { k: "concept", t: "[[hl]]Stage one:[[/hl]] a person entangled in the world, full of desires, having lost sight of the Self and fallen into the mire of delusion. He needs {{sk}}karma yoga{{/sk}} to reduce the bulk of his desires." },
        { k: "concept", t: "[[hl]]Stage two — described in this verse:[[/hl]] with desires reduced he develops disinterest in the world, a dispassion towards its objects and beings, a sense of renunciation. He turns introverted, and his mind begins to seek the divinity within." },
        { k: "concept", t: "[[hl]]Stage three:[[/hl]] deeper contemplation and meditation, culminating in Self-realisation." },
        { k: "concept", t: "'Hearing' here stands for all five sensual experiences, and in a broader sense for mental feeling and intellectual thinking too. [[hl]]The indifference described is an essential prerequisite for plunging into meditation.[[/hl]]" }
      ],
      terms: ["nirveda", "moha", "vairāgya"],
      refs: [],
      tags: ["Stages of the seeker", "Dispassion", "Karma yoga"]
    },
    {
      n: 53, topic: 5, speaker: "Kṛṣṇa",
      dev: "श्रुतिविप्रतिपन्ना ते यदा स्थास्यति निश्चला ।\nसमाधावचला बुद्धिस्तदा योगमवाप्स्यसि ॥",
      iast: "śrutivipratipannā te yadā sthāsyati niścalā\nsamādhāvacalā buddhistadā yogamavāpsyasi",
      tr: "When your intellect, perplexed by what has been heard, shall stand immovable and steady in meditation then you will attain yoga (Self-realisation).",
      gist: "The technique of meditation, stated compactly — and it ends in the intellect being stunned into silence.",
      points: [
        { k: "concept", t: "[[hl]]The mind has two movements: from object to object, and wavering while fixed on one point.[[/hl]] Both must be checked. Karma yoga stops the first by reducing desires; meditation stops the second by training the mind to hold a single thought." }
      ],
      calls: [
        {
          k: "concept", label: "The technique of meditation",
          t: "[[hl]]The strategy of meditation is to converge the mind to a single-pointed thought and ultimately crush it out of existence.[[/hl]]\n\nIn meditation the mind chants a {{sk}}mantra{{/sk}} (word-symbol) while the intellect observes and witnesses the chant. The mind will slip into other thoughts and ramble; the intellect pulls it back. [[hl]]Meditation is the art of maintaining the mind in sharp focus upon a chosen thought to the exclusion of all others, under the supervision of the intellect.[[/hl]]\n\nOnce the mind is held aloft in single-pointed focus, the chant is gradually reduced to mental whispers and allowed to die away in silence — the intellect remaining aware throughout. [[hl]]In that silence the mind has become extinct, because the thought-flow has ceased. The intellect is consequently perplexed, stunned, transfixed. And that silence reveals the pure Self.[[/hl]]"
        }
      ],
      terms: ["samādhi", "mantra", "dhyāna", "śruti"],
      refs: [],
      tags: ["Meditation", "Mind", "Intellect", "Realisation"]
    },

    {
      n: 54, topic: 6, speaker: "Arjuna",
      dev: "स्थितप्रज्ञस्य का भाषा समाधिस्थस्य केशव ।\nस्थितधीः किं प्रभाषेत किमासीत व्रजेत किम् ॥",
      iast: "sthitaprajñasya kā bhāṣā samādhisthasya keśava\nsthitadhīḥ kiṁ prabhāṣeta kimāsīta vrajeta kim",
      tr: "What is the description of one of steady wisdom merged in the super-conscious state O Keśava? How does one of steady wisdom speak, how sit, how walk?",
      gist: "Arjuna's first words since verse 7 — four questions that look trivial and are not.",
      points: [
        { k: "concept", t: "Arjuna has been silent from verse 11 to 53. [[hl]]That he speaks at all — and asks something irrelevant to his own predicament — is the first sign that he is recovering.[[/hl]] The next eighteen verses are acclaimed a masterpiece of scriptural literature." },
        { k: "concept", t: "Three words for the perfect individual: [[hl]]{{sk}}Sthitaprajña{{/sk}}[[/hl]], one of steady wisdom; [[hl]]{{sk}}Samādhistha{{/sk}}[[/hl]], one whose mind is in absolute tranquillity; [[hl]]{{sk}}Sthitadhīḥ{{/sk}}[[/hl]], one whose intellect is firmly established in Reality." }
      ],
      calls: [
        {
          k: "concept", label: "What the four questions really ask",
          t: "The {{sk}}śāstras{{/sk}} commonly carry such broadly intended verses, and Kṛṣṇa's answers only make sense on the wider reading.\n\n[[hl]]1. What is his nature?[[/hl]] — describe the Self-realised person. Answered in verse 55.\n\n[[hl]]2. How does he speak?[[/hl]] — 'speech', one of the organs of action, stands for all the organs of action. So: how does the Infinite, with which his individuality has merged, express through a finite form? How does he conduct himself? Answered in verse 58.\n\n[[hl]]3. How does he sit?[[/hl]] — when one sits, one is with oneself rather than moving in the world. The question is about his inner personality: what happens within him? Answered in verse 56.\n\n[[hl]]4. How does he walk?[[/hl]] — 'walk' symbolises contact with the things and beings of the world. How does he react to external environments and events? Answered in verse 57."
        }
      ],
      terms: ["sthitaprajña", "samādhistha", "sthitadhī", "śāstra"],
      refs: [],
      tags: ["Sthitaprajña", "Realisation", "Scripture"]
    },
    {
      n: 55, topic: 6, speaker: "Kṛṣṇa",
      dev: "प्रजहाति यदा कामान्सर्वान्पार्थ मनोगतान् ।\nआत्मन्येवात्मना तुष्टः स्थितप्रज्ञस्तदोच्यते ॥",
      iast: "prajahāti yadā kāmānsarvānpārtha manogatān\nātmanyevātmanā tuṣṭaḥ sthitaprajñastadocyate",
      tr: "When one completely casts off, O Pārtha, all desires of the mind and is satisfied in the Self, then one is said to be of steady wisdom.",
      gist: "The two halves of this verse must be read together — and the damage done by reading only the first has been enormous.",
      points: [
        { k: "concept", t: "Two achievements are named: [[hl]]ridding the mind of all desires, and total fulfilment in revelling in the Self by the Self[[/hl]]. The mind becomes free of desire only to the extent one identifies with the Self." },
        { k: "concept", t: "[[hl]]This verse has been poorly interpreted and seekers badly misguided.[[/hl]] In the guise of renunciation people have abruptly abandoned their stations and activities and given up their duties. [[hl]]The first half has no meaning without the second: you cannot give up desires by physical abstinence.[[/hl]]" },
        { k: "concept", t: "How desires actually go: [[hl]]desires belonging to any stage of life fall off only when you move up to the next higher stage.[[/hl]] As a child you cannot give up your toys — have them or not, you still want them. Grown older, you simply have different desires; the toys are no longer of interest. You did not renounce them; your thoughts moved on." },
        { k: "concept", t: "Most people never educate themselves in higher values and stagnate at one level — [[hl]]entertaining the same desires for name, fame, power, position, status, money and family. These are the toys that make their joys[[/hl]], and they can never be dropped until higher values are taken up." },
        { k: "concept", t: "So the definition of renunciation reverses: [[hl]]in renunciation you do not give up anything. You only take up higher values — and the lower ones are automatically renounced.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the flower and the fruit",
          t: "It is like a flower shedding its petals. [[hl]]When a flower grows into a fruit, the petals fall away.[[/hl]] You cannot reverse the process: if you pluck the petals to accelerate the growth, the fruit will never emerge. [[hl]]The growth of the flower causes the petals to drop.[[/hl]] Similarly, the growth of your spiritual personality is what causes the renunciation of your desires."
        }
      ],
      terms: ["kāma", "sthitaprajña", "tuṣṭa"],
      refs: [],
      tags: ["Renunciation", "Desire", "Sthitaprajña", "Self-development"]
    },
    {
      n: 56, topic: 6, speaker: "Kṛṣṇa",
      dev: "दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः ।\nवीतरागभयक्रोधः स्थितधीर्मुनिरुच्यते ॥",
      iast: "duḥkheṣvanudvignamanāḥ sukheṣu vigataspṛhaḥ\nvītarāgabhayakrodhaḥ sthitadhīrmunirucyate",
      tr: "He whose mind is not agitated by sorrow nor excited by joy, who is free from desire, fear and anger, he is called a sage of steady wisdom.",
      gist: "Answers 'how does he sit?' — the inner personality. And it is not the death of feeling.",
      points: [
        { k: "concept", t: "[[hl]]Critics condemn this verse for inculcating callousness and destroying human feeling. The criticism is baseless.[[/hl]] The verse does not idealise the lack of emotion. Your mind would still feel joy and suffer sorrow — but your intellect would not allow those feelings to victimise you." },
        { k: "concept", t: "The formulation is precise: [[hl]]you would have emotions but never turn emotional.[[/hl]] To have emotions is a virtue; to let them interfere with intellectual judgement and awareness is spiritual weakness. Emotionalism destroys balance and poise." },
        { k: "concept", t: "[[hl]]Desire is the root of all emotion.[[/hl]] Desire arises from a sense of imperfection, incompleteness, unfulfilment. One who feels complete entertains no desire. Until Self-realisation you feel a void, and your thoughts run outward to fill it. [[hl]]Desire is the stream of thought flowing from you to an object.[[/hl]]" },
        { k: "concept", t: "Two modifications of desire are named here. [[hl]]{{sk}}Krodha{{/sk}} anger — when another object or being interrupts the flow of thought towards the desired object, the deflected currents are anger. {{sk}}Bhaya{{/sk}} fear — when the desire is fulfilled, you begin to fear losing what you have gained.[[/hl]]" }
      ],
      terms: ["muni", "sthitadhī", "rāga", "bhaya", "krodha", "kāma"],
      refs: [],
      tags: ["Sthitaprajña", "Emotion", "Desire", "Intellect"]
    },
    {
      n: 57, topic: 6, speaker: "Kṛṣṇa",
      dev: "यः सर्वत्रानभिस्नेहस्तत्तत्प्राप्य शुभाशुभम् ।\nनाभिनन्दति न द्वेष्टि तस्य प्रज्ञा प्रतिष्ठिता ॥",
      iast: "yaḥ sarvatrānabhisnehastattatprāpya śubhāśubham\nnābhinandati na dveṣṭi tasya prajñā pratiṣṭhitā",
      tr: "He who is everywhere without attachment, who having met good or evil neither rejoices nor hates, his wisdom is established.",
      gist: "Answers 'how does he walk?' — and corrects the impression that a sage is inactive.",
      points: [
        { k: "concept", t: "The previous two verses might suggest the perfect one is inactive and insensitive. Kṛṣṇa corrects it with a single word. [[hl]]{{sk}}Sarvatra{{/sk}} 'everywhere' means he is dynamic, active in every field, very much in contact with the world.[[/hl]]" },
        { k: "concept", t: "[[hl]]The difference is not in activity but in the mode of contact.[[/hl]] Both he and the ordinary person are active and move about. He contacts objects and beings without developing the least attachment; most people develop attachment wherever they go, whatever they do." },
        { k: "concept", t: "The crucial reframing: [[hl]]the world does not produce sorrow in your life. Your wrong relationship with it does.[[/hl]] The moment you drop clinging attachment you live in peace." },
        { k: "concept", t: "The word {{sk}}yaḥ{{/sk}} 'he who, whoever' recurs throughout the Gītā. [[hl]]It implies the message is universal — it includes all individuals irrespective of caste or creed, community or country.[[/hl]] Whoever fits the description is an enlightened soul." }
      ],
      terms: ["sarvatra", "anabhisneha", "prajñā", "yaḥ"],
      refs: [],
      tags: ["Sthitaprajña", "Attachment", "Universality"]
    },
    {
      n: 58, topic: 6, speaker: "Kṛṣṇa",
      dev: "यदा संहरते चायं कूर्मोऽङ्गानीव सर्वशः ।\nइन्द्रियाणीन्द्रियार्थेभ्यस्तस्य प्रज्ञा प्रतिष्ठिता ॥",
      iast: "yadā saṁharate cāyaṁ kūrmo'ṅgānīva sarvaśaḥ\nindriyāṇīndriyārthebhyastasya prajñā pratiṣṭhitā",
      tr: "When like the tortoise drawing in its limbs on all sides, he withdraws his senses from sense objects, then his wisdom is established.",
      gist: "Answers 'how does he speak?' — meaning, how does he act. Six protrusions, one shell.",
      points: [
        { k: "concept", t: "The tortoise carries a hard shell, always exposed to the sky above, while contacting the earth with four legs, head and tail. [[hl]]It moves carefully, sure of every step — and at the slightest threat withdraws all six protrusions under the shell.[[/hl]]" },
        { k: "concept", t: "The parallel is exact. [[hl]]One of steady wisdom also has six means of contacting the world — the five senses and the mind — while his intellect stays ever attuned to the Self above.[[/hl]] Whenever senses or mind are drawn to worldly enchantment he brings them under the suzerainty of the intellect." },
        { k: "concept", t: "[[hl]]The withdrawal is automatic, at the first sign of danger.[[/hl]] That is what makes him an unaffected master of any situation — while most people let the senses run free, let the mind crave everything it contacts, and are destroyed by desires that quickly grow insatiable." }
      ],
      terms: ["kūrma", "indriya", "indriyārtha"],
      refs: [],
      tags: ["Sthitaprajña", "Sense control", "Intellect"]
    },
    {
      n: 59, topic: 6, speaker: "Kṛṣṇa",
      dev: "विषया विनिवर्तन्ते निराहारस्य देहिनः ।\nरसवर्जं रसोऽप्यस्य परं दृष्ट्वा निवर्तते ॥",
      iast: "viṣayā vinivartante nirāhārasya dehinaḥ\nrasavarjaṁ raso'pyasya paraṁ dṛṣṭvā nivartate",
      tr: "The sense objects turn away from an abstinent man but not the relish; even his relish turns away on seeing the Supreme.",
      gist: "Objects follow demand. Cut the demand and they stop arriving — but the taste for them lingers longer.",
      points: [
        { k: "concept", t: "Verse 58 might suggest permanent withdrawal is the only remedy — which would be negative and impractical, since temptations never cease. This verse answers that objection." },
        { k: "concept", t: "[[hl]]As long as a person desires sense objects and indulges in them, the objects appear in his environment. When he abstains in a sincere effort to gain mastery, the objects stop coming to tempt him.[[/hl]] This is the practical law of supply and demand: your demands attract objects towards you." },
        { k: "concept", t: "But the honest qualification: [[hl]]the {{sk}}rasa{{/sk}} — the relish, the taste — may linger even after the objects have gone. It disappears only on reaching the supreme state.[[/hl]] Abstinence handles the objects; only Realisation handles the taste." }
      ],
      terms: ["rasa", "viṣaya", "nirāhāra"],
      refs: [],
      tags: ["Sense control", "Desire", "Realisation"]
    },
    {
      n: 60, topic: 6, speaker: "Kṛṣṇa",
      dev: "यततो ह्यपि कौन्तेय पुरुषस्य विपश्चितः ।\nइन्द्रियाणि प्रमाथीनि हरन्ति प्रसभं मनः ॥",
      iast: "yatato hyapi kaunteya puruṣasya vipaścitaḥ\nindriyāṇi pramāthīni haranti prasabhaṁ manaḥ",
      tr: "O Kaunteya, the turbulent senses of even a wise man while striving, indeed forcibly carry away his mind.",
      gist: "Senses push, objects pull, and you are torn between them — even if you are wise and striving.",
      points: [
        { k: "concept", t: "[[hl]]The senses push the individual towards objects; the objects pull the individual towards the world. You are torn by this push and pull.[[/hl]] The eye courts beautiful sights, the ear pleasing sounds, the nose sweet smells, the tongue flavour, the skin pleasant touch." },
        { k: "concept", t: "The chain of loss runs further than this verse states. [[hl]]Senses carry away the mind; the mind in turn carries away the intellect; and when the intellect is lost, everything is lost.[[/hl]] The loss of intellect is stated at verse 67 — the intervening verses deliberately pause to establish the importance of the intellect." },
        { k: "concept", t: "Why the intellect matters that much: [[hl]]it is what makes a human being the masterpiece of creation. Without it he has less power or ability than any mammal.[[/hl]]" },
        { k: "note", t: "The verse is aimed at a specific delusion: the average person believes he can give up sensual indulgence any time he chooses, and boasts of it." }
      ],
      calls: [
        {
          k: "story", label: "Story — Viśvāmitra and Menakā",
          t: "The great sage Viśvāmitra was meditating in a jungle. Menakā, a heavenly temptress, was sent to entice him with her dance. [[hl]]Even after years of severe austerity he fell under her enchantment and succumbed.[[/hl]]\n\nIn reality Viśvāmitra was spiritually fortified enough to resist any worldly temptation. [[hl]]The choice of so great a sage is deliberate: the story consciously sacrifices an eminent reputation to teach the strength of the senses.[[/hl]] If such an ascetic can fall so easily, how careful must an average person be?"
        },
        {
          k: "ref", label: "Reference — Śaṅkarācārya, Vivekacūḍāmaṇi",
          t: "Ādi Śaṅkarācārya gives five creatures destroyed by weakness for a single sense. [[hl]]The moth, weak for sight, embraces a flame and perishes. The fish, weak in tongue, bites the angler's bait and dies. The deer, succumbing to its ear, hears the drum, runs into the snare and dies. The elephant is caught in a pit through its weakness for mating. The bee enters deep into a flower's crevice and is trapped.[[/hl]]\n\nA weakness for just one sense destroys a creature — and human beings suffer from weakness for all five."
        }
      ],
      terms: ["indriya", "manas", "buddhi", "pramāthī"],
      refs: ["Vivekacūḍāmaṇi", "Purāṇic tradition"],
      tags: ["Sense control", "Intellect", "Mind", "Desire"]
    },
    {
      n: 61, topic: 6, speaker: "Kṛṣṇa",
      dev: "तानि सर्वाणि संयम्य युक्त आसीत मत्परः ।\nवशे हि यस्येन्द्रियाणि तस्य प्रज्ञा प्रतिष्ठिता ॥",
      iast: "tāni sarvāṇi saṁyamya yukta āsīta matparaḥ\nvaśe hi yasyendriyāṇi tasya prajñā pratiṣṭhitā",
      tr: "Having controlled them all, he should sit focussed on Me as supreme, his wisdom is established indeed whose senses are under control.",
      gist: "Sense control is the prerequisite for meditation, not an alternative to it.",
      points: [
        { k: "concept", t: "[[hl]]One cannot plunge into meditation before gaining control over the senses.[[/hl]] An agitated mind cannot be brought to single-pointed concentration; the agitations render it unfit. [[hl]]To attempt meditation without this preparation is not only futile but detrimental — as is any repeated, regular repression of the mind.[[/hl]]" },
        { k: "concept", t: "Meditation is a scientific technique which exhausts all your desires and thoughts and exposes your real Self. [[hl]]But its prerequisite is a calm mind: the intellect can direct only a relatively calm mind to focus single-pointedly.[[/hl]]" }
      ],
      calls: [
        {
          k: "concept", label: "On the word 'Me'",
          t: "Kṛṣṇa uses the first person singular 'Me' to mean the Self, the Godhead in all beings. [[hl]]In fact all prophets used 'Me' to indicate the unifying Self in everyone.[[/hl]]\n\nThe followers took it literally, to mean the individual prophet, and developed fanatical attachment to a personality. [[hl]]The misunderstanding of this one pronoun has caused colossal damage to religion[[/hl]] — people segregating into creeds and sects, and bitterness and battles paving the path of human history."
        }
      ],
      terms: ["yukta", "matpara", "saṁyama", "dhyāna"],
      refs: [],
      tags: ["Meditation", "Sense control", "Comparative religion", "Universality"]
    },
    {
      n: "62-63", topic: 6, speaker: "Kṛṣṇa",
      dev: "ध्यायतो विषयान्पुंसः सङ्गस्तेषूपजायते ।\nसङ्गात्सञ्जायते कामः कामात्क्रोधोऽभिजायते ॥\nक्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः ।\nस्मृतिभ्रंशाद् बुद्धिनाशो बुद्धिनाशात्प्रणश्यति ॥",
      iast: "dhyāyato viṣayānpuṁsaḥ saṅgasteṣūpajāyate\nsaṅgātsañjāyate kāmaḥ kāmātkrodho'bhijāyate\nkrodhādbhavati sammohaḥ sammohātsmṛtivibhramaḥ\nsmṛtibhraṁśād buddhināśo buddhināśātpraṇaśyati",
      tr: "A man musing on objects develops attachment for them, from attachment arises desire, from desire arises anger. From anger arises delusion, from delusion confusion of memory, from confusion of memory loss of intellect, from loss of intellect he perishes.",
      gist: "The ladder of fall — eight rungs from an idle thought to the destruction of a personality.",
      points: [
        { k: "concept", t: "The cause is universal: [[hl]]a lack of spiritual fulfilment leaves you feeling a void all your life. However much life brings, something is still missing.[[/hl]] To fill it you begin thinking of worldly objects and beings — and that thinking is the fall." },
        { k: "concept", t: "[[hl]]Attachment[[/hl]] — if the intellect fails to scrutinise and reject the thought, a thin stream of thoughts grows out of it and flows towards the object. [[hl]]That initial thought-flow connecting you to the object is attachment.[[/hl]]" },
        { k: "concept", t: "[[hl]]Desire[[/hl]] — continuing to nurture the thought strengthens the flow into a more substantial and forceful stream. [[hl]]Desire is a thicker stream of thoughts flowing from you towards an object.[[/hl]]" },
        { k: "concept", t: "[[hl]]Anger[[/hl]] — if another object or being interrupts the flow, the thoughts are deflected towards the interruption. [[hl]]Those deflected thought currents are anger. Anger cannot arise without a desire — so to eradicate anger permanently, locate the underlying desire and eliminate it.[[/hl]]" },
        { k: "concept", t: "Then the collapse: [[hl]]the greater the desire interrupted, the greater the anger. Mounting anger loses you control of the mind — delusion. Delusion leads to loss of memory: you forget what is right and wrong, your position, your obligations, your relationship with the world. Loss of memory leads to loss of intellect. When the intellect is lost, you perish.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — Tom, Elizabeth and John",
          t: "Tom loves Elizabeth: a thick stream of his thoughts flows constantly towards her. Then John appears and threatens Tom's previously clear field. [[hl]]This deflects Tom's thought-flow towards John — and Tom develops anger for John.[[/hl]] Anger is thus a modification of desire, never an independent thing."
        },
        {
          k: "story", label: "Illustration — the Gaṅgā",
          t: "The momentum of indiscriminate thought is like water in a river. [[hl]]The Gaṅgā begins at the peak of the Himālayas, and its source is incredibly insignificant[[/hl]] — trickles gathering into a small stream. Descending, more trickles thicken it; in the valleys it gathers momentum; it reaches the plains as a torrential flow.\n\nSuch is your mind. [[hl]]The intellect must supervise every thought and avoid unnecessary thought-flow — failing which the mind develops a force too great for the intellect to control[[/hl]], takes its own course, and leads the personality to ruin."
        }
      ],
      terms: ["saṅga", "kāma", "krodha", "sammoha", "smṛti", "buddhināśa"],
      refs: [],
      tags: ["Ladder of fall", "Desire", "Anger", "Intellect", "Attachment"]
    },
    {
      n: 64, topic: 6, speaker: "Kṛṣṇa",
      dev: "रागद्वेषवियुक्तैस्तु विषयानिन्द्रियैश्चरन् ।\nआत्मवश्यैर्विधेयात्मा प्रसादमधिगच्छति ॥",
      iast: "rāgadveṣaviyuktaistu viṣayānindriyaiścaran\nātmavaśyairvidheyātmā prasādamadhigacchati",
      tr: "But the self-controlled man, free from likes and dislikes, moving among objects with his senses under control attains peace.",
      gist: "Everyone recommends self-control. This verse actually says how it works — in two parts.",
      points: [
        { k: "concept", t: "The phrase {{sk}}viṣayān caran{{/sk}} — 'moving among the sense objects' — settles a common confusion. [[hl]]Self-control does not mean giving up possession and enjoyment, nor withdrawing to seclusion.[[/hl]] King Janaka possessed a rich kingdom and thoroughly enjoyed the world's pleasures, and was a man of perfect self-control." },
        { k: "concept", t: "Two wrong approaches: one indiscriminately indulges; the other avoids sense objects in the name of self-control, considering them dangerous, refraining with fear in his heart. [[hl]]Both are on the wrong track. The middle path is intelligent use and even enjoyment — with mastery maintained and no enslavement to enchantment.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Rāga{{/sk}} and {{sk}}dveṣa{{/sk}} — like and dislike. Vedāntic philosophy revolves around this expression[[/hl]], which recurs throughout the Gītā. From childhood you pick up what you like and discard what you dislike; parents, relatives and friends nurture both indiscriminately; they grow into a great force determining the course of your life." },
        { k: "concept", t: "[[hl]]First facet of self-control:[[/hl]] do not act merely because you like to, nor refrain merely because you dislike. [[hl]]Examine your likes and dislikes with the discerning intellect and do what reason bids.[[/hl]] What you like to do may be opposed to what you ought to do." },
        { k: "concept", t: "[[hl]]Second facet:[[/hl]] restrain the growth of *fresh* likes and dislikes. Even where the intellect sanctions an action, [[hl]]if you linger mentally in the pleasure or displeasure afterwards you produce a new like or dislike. Learn to end perception with perception[[/hl]] — enjoy the experience without letting the mind lag behind in its memory." },
        { k: "concept", t: "The two facets are named in the verse itself: [[hl]]{{sk}}ātmavaśyaiḥ{{/sk}} and {{sk}}vidheyātmā{{/sk}}[[/hl]] — not letting likes and dislikes initiate your actions, and not letting your actions generate fresh ones." }
      ],
      terms: ["rāga", "dveṣa", "ātmavaśya", "vidheyātmā", "prasāda"],
      refs: [],
      tags: ["Self-control", "Likes & dislikes", "Intellect", "Discrimination"]
    },
    {
      n: 65, topic: 6, speaker: "Kṛṣṇa",
      dev: "प्रसादे सर्वदुःखानां हानिरस्योपजायते ।\nप्रसन्नचेतसो ह्याशु बुद्धिः पर्यवतिष्ठते ॥",
      iast: "prasāde sarvaduḥkhānāṁ hānirasyopajāyate\nprasannacetaso hyāśu buddhiḥ paryavatiṣṭhate",
      tr: "In peace all his sorrows are destroyed, the intellect of the tranquil-minded soon becomes steady.",
      gist: "Self-control delivers both of humanity's pursuits at once — happiness and prosperity.",
      points: [
        { k: "concept", t: "In peace the mind is rid of sorrow and you gain happiness. And [[hl]]in a tranquil mind the intellect becomes steady and sharp — so you also become more efficient, productive and prosperous[[/hl]]. Verses 64 and 65 together are the formula for peace within and prosperity without." },
        { k: "concept", t: "[[hl]]Happiness is the ratio of desires fulfilled to desires unfulfilled.[[/hl]] It increases by raising the numerator, lowering the denominator, or both." },
        { k: "concept", t: "The catch: [[hl]]when you fulfil a desire without practising self-control, many more spring up — so the level of happiness often *reduces* with the fulfilment of a desire.[[/hl]] Living a life of self-control makes the denominator fall, and happiness rises." }
      ],
      terms: ["prasāda", "prasannacetas", "sukha"],
      refs: [],
      tags: ["Self-control", "Happiness", "Desire", "Intellect"]
    },
    {
      n: 66, topic: 6, speaker: "Kṛṣṇa",
      dev: "नास्ति बुद्धिरयुक्तस्य न चायुक्तस्य भावना ।\nन चाभावयतः शान्तिरशान्तस्य कुतः सुखम् ॥",
      iast: "nāsti buddhirayuktasya na cāyuktasya bhāvanā\nna cābhāvayataḥ śāntiraśāntasya kutaḥ sukham",
      tr: "There is neither knowledge nor meditation for the unsteady and to the unmeditative there is no peace; to the peaceless how can there be happiness?",
      gist: "The yukta and the ayukta — and the virtuous circle that separates them.",
      points: [
        { k: "concept", t: "[[hl]]A {{sk}}yukta{{/sk}} is one whose senses are under control and whose attention is fixed on the Self within.[[/hl]] An {{sk}}ayukta{{/sk}} lacks discrimination and concentration, does not practise self-control, and runs after likes and dislikes without a higher goal." },
        { k: "concept", t: "The virtuous circle for the yukta: [[hl]]the intellect controls likes and dislikes, so the mind gains peace; with the mind peaceful the intellect acquires sharpness. The intellect promotes peace, and peace in turn promotes the intellect[[/hl]] — and a stronger intellect makes action more dynamic and productive." },
        { k: "concept", t: "The ayukta has [[hl]]neither prosperity nor internal peace — and without the guidance of the intellect he is lost in the world[[/hl]]. The next verse shows the end of it." }
      ],
      terms: ["yukta", "ayukta", "bhāvanā", "śānti"],
      refs: [],
      tags: ["Self-control", "Intellect", "Happiness"]
    },
    {
      n: 67, topic: 6, speaker: "Kṛṣṇa",
      dev: "इन्द्रियाणां हि चरतां यन्मनोऽनुविधीयते ।\nतदस्य हरति प्रज्ञां वायुर्नावमिवाम्भसि ॥",
      iast: "indriyāṇāṁ hi caratāṁ yanmano'nuvidhīyate\ntadasya harati prajñāṁ vāyurnāvamivāmbhasi",
      tr: "For the mind which follows the roving senses, carries away his intellect as the wind (carries away) a boat on water.",
      gist: "The sequence from verse 60 is completed: senses take the mind, and the mind takes the intellect.",
      points: [
        { k: "concept", t: "Verse 60 said the turbulent senses carry away the mind. [[hl]]Here the mind, drawn by the senses, carries away the intellect.[[/hl]] The six intervening verses were spent establishing why that final loss is fatal." }
      ],
      calls: [
        {
          k: "concept", label: "Decoding the boat metaphor",
          t: "Vedāntic texts use this metaphor often, and a metaphor is only understood when its parallels are equated. [[hl]]The boat is the individual. The ocean is the world he lives in. The winds are the passions of his mind. The captain of the boat is his intellect. The mariner's compass is the scriptures that guide him[[/hl]] — towards the harbour of meditation and peace, from which he steps directly onto the shore of Reality.\n\nA boat without captain or compass is entirely at the mercy of the winds: tossed helter-skelter, it loses direction and destination and is ultimately destroyed. [[hl]]Similarly, if you do not use your intellect and take spiritual guidance, you are at the mercy of your feelings and emotions, your whims and fancies, your likes and dislikes[[/hl]] — and they will toss you in all directions until you meet your destruction."
        }
      ],
      terms: ["prajñā", "manas", "indriya"],
      refs: ["Gītā 2.60"],
      tags: ["Intellect", "Mind", "Scripture", "Sense control"]
    },
    {
      n: 68, topic: 6, speaker: "Kṛṣṇa",
      dev: "तस्माद्यस्य महाबाहो निगृहीतानि सर्वशः ।\nइन्द्रियाणीन्द्रियार्थेभ्यस्तस्य प्रज्ञा प्रतिष्ठिता ॥",
      iast: "tasmādyasya mahābāho nigṛhītāni sarvaśaḥ\nindriyāṇīndriyārthebhyastasya prajñā pratiṣṭhitā",
      tr: "Therefore, O Mahābāho, his wisdom is established whose senses are completely restrained from sense objects.",
      gist: "Human perfection can be measured by one thing: control over the senses.",
      points: [
        { k: "concept", t: "[[hl]]The word {{sk}}tasmāt{{/sk}} 'therefore', appearing throughout the Gītā, indicates that its message rests on logic and reason.[[/hl]] The conclusion here follows a chain: verse 60, senses drag the mind; verses 61–66, the role and importance of the intellect; verse 67, the mind draws the intellect away; and when the intellect perishes, total disaster." },
        { k: "concept", t: "So: [[hl]]weakness for sensual indulgence causes all human degradation and destruction — and human perfection can therefore be measured by one's control over the senses in a world full of sense objects.[[/hl]]" },
        { k: "idea", t: "{{sk}}Mahābāho{{/sk}} 'mighty-armed' — a reminder of Arjuna's great power, and a subtle suggestion that he apply it to subduing his senses." }
      ],
      terms: ["tasmāt", "mahābāho", "nigṛhīta"],
      refs: [],
      tags: ["Sense control", "Intellect", "Names as meaning"]
    },
    {
      n: 69, topic: 6, speaker: "Kṛṣṇa",
      dev: "या निशा सर्वभूतानां तस्यां जागर्ति संयमी ।\nयस्यां जाग्रति भूतानि सा निशा पश्यतो मुनेः ॥",
      iast: "yā niśā sarvabhūtānāṁ tasyāṁ jāgarti saṁyamī\nyasyāṁ jāgrati bhūtāni sā niśā paśyato muneḥ",
      tr: "That which is night to all beings, therein the self-controlled one keeps awake; that in which beings are awake is night to the sage who sees.",
      gist: "Two worlds, exactly inverted. What is real to one is invisible to the other.",
      points: [
        { k: "concept", t: "Such seemingly inconsistent statements appear elsewhere in the Gītā too. [[hl]]They heighten the listener's attention and mark an important point.[[/hl]]" },
        { k: "concept", t: "[[hl]]The experiences of the worldly and the enlightened are as widely divergent as night and day.[[/hl]] The sage, awakened to the supreme Consciousness, lives a life of infinite knowledge and bliss — of which the beings of the world know nothing." },
        { k: "concept", t: "Conversely, ordinary life — [[hl]]caught up in perceptions and actions of the body, feelings and emotions of the mind, thoughts and ideas of the intellect[[/hl]], fettered with limitation and suffering agitation and sorrow — is dark to the liberated soul, who does not know the bondage of worldly involvement." }
      ],
      terms: ["saṁyamī", "muni", "niśā"],
      refs: [],
      tags: ["Sthitaprajña", "Realisation", "Two worlds"]
    },
    {
      n: 70, topic: 6, speaker: "Kṛṣṇa",
      dev: "आपूर्यमाणमचलप्रतिष्ठं\nसमुद्रमापः प्रविशन्ति यद्वत् ।\nतद्वत्कामा यं प्रविशन्ति सर्वे\nस शान्तिमाप्नोति न कामकामी ॥",
      iast: "āpūryamāṇamacalapratiṣṭhaṁ\nsamudramāpaḥ praviśanti yadvat\ntadvatkāmā yaṁ praviśanti sarve\nsa śāntimāpnoti na kāmakāmī",
      tr: "As the waters enter the ocean which, filled from all sides, remains undisturbed, likewise he, in whom all objects of enjoyment enter, attains peace, not the desirer of objects.",
      gist: "The rivers keep arriving. The ocean does not rise.",
      points: [
        { k: "ref", t: "[[hl]]The simile is taken from the Muṇḍaka Upaniṣad.[[/hl]] It completes the description of the sage begun at verse 55." },
        { k: "concept", t: "Enormous quantities of water pour in and [[hl]]the ocean remains unaffected. Both are water — but rivers have form and separateness while the ocean knows no boundaries.[[/hl]] Each river has a distinct nature, its own individuality; on reaching the ocean, that individuality merges into totality." },
        { k: "concept", t: "The application: [[hl]]each human being rushes to the world seeking infinite happiness, but worldly happiness is finite. So he continues to seek — until he reaches the infinite happiness of the Self.[[/hl]] Thereafter worldly enjoyments provide him nothing further: they are to him as river waters are to the ocean." },
        { k: "concept", t: "The contrast is stated in the same verse: [[hl]]the desirer of worldly objects ({{sk}}kāmakāmī{{/sk}}) has no peace, because unfulfilled desires produce agitation, suffering and sorrow.[[/hl]]" }
      ],
      terms: ["kāmakāmī", "samudra", "śānti"],
      refs: ["Muṇḍaka Upaniṣad"],
      tags: ["Sthitaprajña", "Desire", "Peace", "Oneness"]
    },
    {
      n: 71, topic: 6, speaker: "Kṛṣṇa",
      dev: "विहाय कामान्यः सर्वान्पुमांश्चरति निःस्पृहः ।\nनिर्ममो निरहङ्कारः स शान्तिमधिगच्छति ॥",
      iast: "vihāya kāmānyaḥ sarvānpumāṁścarati niḥspṛhaḥ\nnirmamo nirahaṅkāraḥ sa śāntimadhigacchati",
      tr: "That man, who abandons all desires and moves about without yearning, without the sense of 'I' and 'mine', he attains peace.",
      gist: "The summary verse — each phrase gathering up one of the qualities described earlier.",
      points: [
        { k: "concept", t: "[[hl]]Free from all desires[[/hl]] — his senses and mind contact the world but his intellect remains fixed on the Self, so sense objects cannot disturb him. This is the tortoise of verse 58." },
        { k: "concept", t: "[[hl]]{{sk}}Niḥspṛha{{/sk}}, without yearning[[/hl]] — his inner nature knows no wanting or craving for any acquisition or enjoyment the world can offer. This is the inner personality of verse 56." },
        { k: "concept", t: "[[hl]]{{sk}}Nirmama nirahaṅkāra{{/sk}}, without 'I' and 'mine'[[/hl]] — he contacts the world free from egoism and attachment. This is the outward conduct of verse 57. The average person develops a selfish, possessive relationship with objects and beings and suffers accordingly." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the actor on stage",
          t: "[[hl]]An actor retains his true identity while acting on stage; he cannot afford to forget who he is while playing his roles.[[/hl]] With that constant self-awareness he has no yearning for anything on the stage, and develops no ego about the happenings there. He plays his roles to the best of his ability.\n\nSuch is the life of a perfected being: [[hl]]he treats the whole wide world as one big stage and plays his part with neither ego nor yearning for anything the world can offer.[[/hl]]"
        }
      ],
      terms: ["niḥspṛha", "nirmama", "nirahaṅkāra", "ahaṅkāra"],
      refs: ["Gītā 2.56", "Gītā 2.57", "Gītā 2.58"],
      tags: ["Sthitaprajña", "Ego", "Peace", "Detachment"]
    },
    {
      n: 72, topic: 6, speaker: "Kṛṣṇa",
      dev: "एषा ब्राह्मी स्थितिः पार्थ नैनां प्राप्य विमुह्यति ।\nस्थित्वास्यामन्तकालेऽपि ब्रह्मनिर्वाणमृच्छति ॥",
      iast: "eṣā brāhmī sthitiḥ pārtha naināṁ prāpya vimuhyati\nsthitvāsyāmantakāle'pi brahmanirvāṇamṛcchati",
      tr: "This is the state of Brahman O Pārtha; attaining this none is deluded. Being established therein, even at the end of life, one attains oneness with Brahman.",
      gist: "The chapter ends on jīvanmukti — that the Self can be realised while alive.",
      points: [
        { k: "concept", t: "[[hl]]The {{sk}}brāhmī sthiti{{/sk}} is the transcendental state, beyond waking, dream and deep sleep.[[/hl]] In those three you assume the personalities of waker, dreamer and deep-sleeper — conditioned states, none of them your real one. Your real state is unconditioned Consciousness." },
        { k: "concept", t: "In the three conditioned states you remain in delusion: [[hl]]you do not know who you are, where you have come from, where you are going, or the purpose of your existence.[[/hl]] On realising the Self the delusion disappears instantly." },
        { k: "concept", t: "[[hl]]The declaration conforms to the concept of {{sk}}jīvanmukti{{/sk}} — that the Self can be realised in one's own lifetime.[[/hl]] Without accepting this, the entire Vedic literature would be the theories of unrealised teachers rather than inspired declarations arising from intimate subjective experience." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे सांख्ययोगो नाम द्वितीयोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the second chapter entitled 'The Yoga of Knowledge'."
        }
      ],
      terms: ["brāhmī sthiti", "brahmanirvāṇa", "jīvanmukti", "turīya"],
      refs: ["Upaniṣads"],
      tags: ["Liberation", "Three states of consciousness", "Brahman", "Realisation"]
    }
  ]
};
