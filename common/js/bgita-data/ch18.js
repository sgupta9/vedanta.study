/* ============================================================
   Bhagavad Gītā — Chapter 18 : Mokṣa Sannyāsa Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[18] = {
  n: 18,
  title: "The Yoga of Liberation through Renunciation",
  devTitle: "मोक्षसंन्यासयोगः",
  iastTitle: "Mokṣasannyāsayogaḥ",
  verseCount: 78,

  intro: [
    "The longest chapter, and a recapitulation. It opens by defining {{sk}}sannyāsa{{/sk}} and {{sk}}tyāga{{/sk}}, then — since both relate to action — [[hl]]dissects action itself: its five causes, its threefold incentive, its three constituents[[/hl]]. Thereafter the {{sk}}guṇa{{/sk}} analysis is applied in turn to knowledge, action, actor, intellect, steadfastness and happiness, giving a complete anatomy of the human personality.",
    "The distinction drawn at verse 4 is worth carrying throughout: [[hl]]{{sk}}tyāga{{/sk}} speaks of a spiritual *practice* while {{sk}}sannyāsa{{/sk}} refers to a spiritual *status*. Tyāga functions as cause, sannyāsa as effect.[[/hl]] That is why Kṛṣṇa elaborates on tyāga at length and lets sannyāsa stand on its definition.",
    "The chapter's most characteristic moment is verse 63. Having delivered the entire Gītā, Kṛṣṇa says: [[hl]]{{sk}}yathā icchasi tathā kuru{{/sk}} — act as you wish.[[/hl]] Swamiji reads this as the Vedāntic principle of education in a single phrase: [[hl]]knowledge is taken, never given. What is forced is never forceful.[[/hl]]"
  ],

  topics: [
    { t: "Sannyāsa renunciation and tyāga relinquishment", r: "1–6" },
    { t: "Tāmasika, rājasika and sāttvika tyāga", r: "7–12" },
    { t: "Causes, incentives and constituents of action", r: "13–18" },
    { t: "Sāttvika, rājasika and tāmasika jñāna, karma and kartā", r: "19–28" },
    { t: "Sāttvika, rājasika and tāmasika buddhi, dhṛti and sukha", r: "29–39" },
    { t: "Four castes and their duties", r: "40–44" },
    { t: "Through action, devotion, knowledge and meditation one reaches Brahman", r: "45–58" },
    { t: "Kṛṣṇa appeals to Arjuna to reach the eternal Abode", r: "59–66" },
    { t: "The Lord assures His teaching will liberate His devotee", r: "67–73" },
    { t: "Sañjaya glorifies Kṛṣṇa and the wonderful dialogue", r: "74–78" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Arjuna",
      dev: "संन्यासस्य महाबाहो तत्त्वमिच्छामि वेदितुम् ।\nत्यागस्य च हृषीकेश पृथक्केशिनिषूदन ॥",
      iast: "sannyāsasya mahābāho tattvamicchāmi veditum\ntyāgasya ca hṛṣīkeśa pṛthakkeśiniṣūdana",
      tr: "I wish to know distinctly O Mahābāho, the truth of sannyāsa renunciation O Hṛṣīkeśa and of tyāga relinquishment O Keśiniṣūdana.",
      gist: "Three proper nouns in one verse — and the reason is a point about ego, not about politeness.",
      points: [
        { k: "concept", t: "[[hl]]An essential quality in a disciple is to enquire, question and clear his ignorance — with respect and reverence for the preceptor.[[/hl]] Arjuna follows this tradition throughout the dialogue." },
        { k: "concept", t: "[[hl]]The liberal use of proper nouns instead of pronouns signifies affection.[[/hl]] Pronouns like 'you' or 'he' tend to point the other as different from 'I', to alienate, to create otherness — an egoistic feeling. [[hl]]When one's ego is not pronounced, the 'I' does not position itself apart from 'you' and 'he', and the free use of names results.[[/hl]]" }
      ],
      terms: ["sannyāsa", "tyāga", "mahābāho", "hṛṣīkeśa", "keśiniṣūdana"],
      refs: ["Gītā 4.34"],
      tags: ["Teacher–student", "Ego", "Names as meaning"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "काम्यानां कर्मणां न्यासं संन्यासं कवयो विदुः ।\nसर्वकर्मफलत्यागं प्राहुस्त्यागं विचक्षणाः ॥",
      iast: "kāmyānāṁ karmaṇāṁ nyāsaṁ sannyāsaṁ kavayo viduḥ\nsarvakarmaphalatyāgaṁ prāhustyāgaṁ vicakṣaṇāḥ",
      tr: "Sages understand sannyāsa to be renunciation of desire-ridden action; the relinquishment of fruit of all action the wise declare as tyāga.",
      gist: "Sannyāsa deals with the past you bring in; tyāga with the future you crave.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Sannyāsa{{/sk}} is renunciation of desire-ridden action propelled by ego. The ego brings in desire from the past; desire propels action.[[/hl]] Sannyāsa is renouncing egocentric desire by dedicating action to the goal of Self-realisation." },
        { k: "concept", t: "[[hl]]Detachment can never arise without attachment. Renunciation amounts to your identification with something higher and consequent detachment from its lower aspects. Renunciation is therefore growth in personality.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Tyāga{{/sk}} is relinquishment of the fruit. You may act without bringing in the past, yet your mind may crave the future — and that craving impedes the very acquisition of fruit.[[/hl]] [[hl]]Anxiety for result spoils the quality of action and impairs the result.[[/hl]]" },
        { k: "concept", t: "[[hl]]Fruit is the effect; action is the cause. People are more concerned with effect than cause. Hardly anyone realises that today's action well done is itself tomorrow's success.[[/hl]]" },
        { k: "note", t: "Kṛṣṇa observes tradition by quoting the ancient sages in His answer — [[hl]]and the sages likewise attribute their knowledge to their masters. Their greatness lies in the absence of ego.[[/hl]]" }
      ],
      terms: ["sannyāsa", "tyāga", "kāmya karma", "karmaphala"],
      refs: ["Gītā 2.47", "Gītā 9.28"],
      tags: ["Renunciation", "Detachment from fruit", "Ego", "Guru–śiṣya paramparā"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "त्याज्यं दोषवदित्येके कर्म प्राहुर्मनीषिणः ।\nयज्ञदानतपःकर्म न त्याज्यमिति चापरे ॥",
      iast: "tyājyaṁ doṣavadityeke karma prāhurmanīṣiṇaḥ\nyajñadānatapaḥkarma na tyājyamiti cāpare",
      tr: "Some philosophers declare thus action should be relinquished as evil; others (declare) that acts of sacrifice, gift and austerity should not be relinquished.",
      gist: "The two schools appear to contradict — until you see that each addresses a different stage of seeker.",
      points: [
        { k: "concept", t: "[[hl]]Kṛṣṇa uses such contradiction elsewhere in the text to draw the student's attention and let him pause and think.[[/hl]] Here it dissolves on closer scrutiny." },
        { k: "concept", t: "[[hl]]'All action must be relinquished' applies to the *advanced* seeker at the verge of Self-realisation, whose only remaining activity is the last thought of Reality — single-pointed meditation on the mantra. He has to drop that last thought as well.[[/hl]]" },
        { k: "concept", t: "[[hl]]'Yajña, dāna and tapa are obligatory' refers to those who have *not* reached the final stage. In the earlier stages a seeker needs these three disciplines to render the mind calm and equanimous[[/hl]] — and they continue to help maintain that purity as he advances." }
      ],
      terms: ["yajña", "dāna", "tapas", "manīṣī", "mantra"],
      refs: ["Gītā 2.53", "Gītā 6.25"],
      tags: ["Method of teaching", "Sādhanā", "Meditation", "Renunciation"]
    },
    {
      n: "4-6", topic: 1, speaker: "Kṛṣṇa",
      dev: "निश्चयं शृणु मे तत्र त्यागे भरतसत्तम ।\nत्यागो हि पुरुषव्याघ्र त्रिविधः सम्प्रकीर्तितः ॥\nयज्ञदानतपःकर्म न त्याज्यं कार्यमेव तत् ।\nयज्ञो दानं तपश्चैव पावनानि मनीषिणाम् ॥\nएतान्यपि तु कर्माणि सङ्गं त्यक्त्वा फलानि च ।\nकर्तव्यानीति मे पार्थ निश्चितं मतमुत्तमम् ॥",
      iast: "niścayaṁ śṛṇu me tatra tyāge bharatasattama\ntyāgo hi puruṣavyāghra trividhaḥ samprakīrtitaḥ\nyajñadānatapaḥkarma na tyājyaṁ kāryameva tat\nyajño dānaṁ tapaścaiva pāvanāni manīṣiṇām\netānyapi tu karmāṇi saṅgaṁ tyaktvā phalāni ca\nkartavyānīti me pārtha niścitaṁ matamuttamam",
      tr: "Hear from Me clearly on tyāga relinquishment O Bharatasattama; tyāga verily has been declared to be threefold O Puruṣavyāghra. The act of sacrifice, gift and austerity should not be relinquished, that indeed should be performed; sacrifice, gift and austerity are indeed purifiers of the wise. But even these actions should be performed relinquishing attachment and fruit is My firm and highest conviction.",
      gist: "Why the chapter elaborates tyāga and not sannyāsa — practice versus status.",
      points: [
        { k: "concept", t: "[[hl]]Arjuna asked about both; Kṛṣṇa defined both; but the subsequent verses elaborate only tyāga. Not without reason. Tyāga speaks of a spiritual *practice* while sannyāsa refers to a spiritual *status*. Tyāga functions as cause, sannyāsa as effect. Tyāga suggests the mode of action; sannyāsa is the result thereof.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Dāna{{/sk}} is giving, sharing, extending help without expecting return. {{sk}}Tapa{{/sk}} is a determined effort to conserve energy otherwise drained by material and sensual living, and to direct it towards a higher ideal. {{sk}}Yajña{{/sk}} is sacrificial work dedicated to a higher ideal — acting without ego and egocentric desire.[[/hl]]" },
        { k: "note", t: "{{sk}}Puruṣavyāghra{{/sk}} 'tiger among men' — [[hl]]indicating that Arjuna was the chief and leader, and dreaded by enemies for his skill and valour[[/hl]]." }
      ],
      terms: ["tyāga", "sannyāsa", "dāna", "tapas", "yajña", "puruṣavyāghra"],
      refs: ["Gītā 18.2", "Gītā 3.9"],
      tags: ["Renunciation", "Yajña", "Sādhanā", "Names as meaning"]
    },

    {
      n: 7, topic: 2, speaker: "Kṛṣṇa",
      dev: "नियतस्य तु संन्यासः कर्मणो नोपपद्यते ।\nमोहात्तस्य परित्यागस्तामसः परिकीर्तितः ॥",
      iast: "niyatasya tu sannyāsaḥ karmaṇo nopapadyate\nmohāttasya parityāgastāmasaḥ parikīrtitaḥ",
      tr: "Verily, renunciation of obligatory action is not proper; tyāga relinquishment of that from delusion is declared tāmasika.",
      gist: "Tāmasika tyāga — throwing away the wrong thing entirely.",
      points: [
        { k: "concept", t: "[[hl]]Every human being is obliged to perform regular routine duties and occasional special duties — as a citizen, a member of a community, the head of a family. Relinquishing these is {{sk}}tāmasika tyāga{{/sk}}.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the handbag in the bin",
          t: "[[hl]]A lady goes out to dispose of garbage, with the garbage-bag in one hand and her handbag in the other. Instead of the garbage she throws the handbag into the bin.[[/hl]]\n\nSuch relinquishment, arising from ignorance, is {{sk}}tāmasika{{/sk}}."
        }
      ],
      terms: ["niyata karma", "tāmasika tyāga", "moha"],
      refs: ["Gītā 3.8"],
      tags: ["Three guṇas", "Duty", "Renunciation", "Ignorance"]
    },
    {
      n: 8, topic: 2, speaker: "Kṛṣṇa",
      dev: "दुःखमित्येव यत्कर्म कायक्लेशभयात्त्यजेत् ।\nस कृत्वा राजसं त्यागं नैव त्यागफलं लभेत् ॥",
      iast: "duḥkhamityeva yatkarma kāyakleśabhayāttyajet\nsa kṛtvā rājasaṁ tyāgaṁ naiva tyāgaphalaṁ labhet",
      tr: "Indeed, he who relinquishes action that is painful, from fear of bodily trouble, thus performing rājasika tyāga relinquishment, he does not obtain the fruit of relinquishment.",
      gist: "Rājasika tyāga — quitting because it hurts, which is not quitting at all.",
      points: [
        { k: "concept", t: "[[hl]]Two causes: physical — giving up action out of inertia or unwillingness to exert; and mental — giving up activity because it disturbs, to avoid strain and sorrow.[[/hl]]" },
        { k: "concept", t: "[[hl]]Relinquishing action due to physical or mental suffering is not true relinquishment. One who does so would take up the action again when the pain ends.[[/hl]]" },
        { k: "concept", t: "[[hl]]The fruit of relinquishment is growth into a higher status, wherein the personality blossoms into greater happiness. That fruit is denied to one who practises rājasika tyāga.[[/hl]]" }
      ],
      terms: ["rājasika tyāga", "kāyakleśa", "tyāgaphala"],
      refs: [],
      tags: ["Three guṇas", "Renunciation", "Effort"]
    },
    {
      n: "9-12", topic: 2, speaker: "Kṛṣṇa",
      dev: "कार्यमित्येव यत्कर्म नियतं क्रियतेऽर्जुन ।\nसङ्गं त्यक्त्वा फलं चैव स त्यागः सात्त्विको मतः ॥\nन द्वेष्ट्यकुशलं कर्म कुशले नानुषज्जते ।\nत्यागी सत्त्वसमाविष्टो मेधावी छिन्नसंशयः ॥\nन हि देहभृता शक्यं त्यक्तुं कर्माण्यशेषतः ।\nयस्तु कर्मफलत्यागी स त्यागीत्यभिधीयते ॥\nअनिष्टमिष्टं मिश्रं च त्रिविधं कर्मणः फलम् ।\nभवत्यत्यागिनां प्रेत्य न तु संन्यासिनां क्वचित् ॥",
      iast: "kāryamityeva yatkarma niyataṁ kriyate'rjuna\nsaṅgaṁ tyaktvā phalaṁ caiva sa tyāgaḥ sāttviko mataḥ\nna dveṣṭyakuśalaṁ karma kuśale nānuṣajjate\ntyāgī sattvasamāviṣṭo medhāvī chinnasaṁśayaḥ\nna hi dehabhṛtā śakyaṁ tyaktuṁ karmāṇyaśeṣataḥ\nyastu karmaphalatyāgī sa tyāgītyabhidhīyate\naniṣṭamiṣṭaṁ miśraṁ ca trividhaṁ karmaṇaḥ phalam\nbhavatyatyāginaṁ pretya na tu sannyāsināṁ kvacit",
      tr: "Whatever obligatory action which ought to be done, indeed performed O Arjuna, relinquishing attachment and also fruit, that is regarded as sāttvika tyāga. The tyāga relinquisher does not hate disagreeable action nor is he attached to agreeable one, being pervaded by sattva purity, intelligent and his doubts cut asunder. Verily, it is not possible for the embodied to relinquish actions totally, but he who relinquishes fruit of action is called a tyāgī. The threefold desirable, undesirable and mixed fruit of action accrues to non-relinquishers atyāgī but never to renunciates sannyāsī.",
      gist: "Sāttvika tyāga begins with the word 'obligatory action' — not with relinquishment at all.",
      points: [
        { k: "concept", t: "[[hl]]What is most fascinating is that the definition of sāttvika tyāga *begins with obligatory action*, {{sk}}kāryaṁ karma{{/sk}} — not with relinquishment, as the definitions of rājasika and tāmasika do.[[/hl]]" },
        { k: "concept", t: "[[hl]]Sāttvika tyāga is ingrained in the actual performance of obligatory action — doing what one ought to do, without polluting it with the mind's attachment or anxiety for fruit. True renunciation means giving up not action but these negative appendages to it.[[/hl]]" },
        { k: "concept", t: "[[hl]]The true relinquisher does not act on impulse or emotion, like or dislike. He operates from his intellect: he neither courts pleasant action nor avoids the unpleasant.[[/hl]] Consequently he acquires no further vāsanās, be they good, bad or indifferent." },
        { k: "note", t: "[[hl]]Attachment to action comes in from the past; anxiety for fruit reaches into the future. Sāttvika tyāga clips both and leaves the present action clean.[[/hl]]" }
      ],
      terms: ["sāttvika tyāga", "tyāgī", "atyāgī", "sannyāsī", "vāsanā"],
      refs: ["Gītā 2.47", "Gītā 3.19"],
      tags: ["Renunciation", "Three guṇas", "Intellect", "Detachment from fruit"]
    },

    {
      n: "13-15", topic: 3, speaker: "Kṛṣṇa",
      dev: "पञ्चैतानि महाबाहो कारणानि निबोध मे ।\nसांख्ये कृतान्ते प्रोक्तानि सिद्धये सर्वकर्मणाम् ॥\nअधिष्ठानं तथा कर्ता करणं च पृथग्विधम् ।\nविविधाश्च पृथक्चेष्टा दैवं चैवात्र पञ्चमम् ॥\nशरीरवाङ्मनोभिर्यत्कर्म प्रारभते नरः ।\nन्याय्यं वा विपरीतं वा पञ्चैते तस्य हेतवः ॥",
      iast: "pañcaitāni mahābāho kāraṇāni nibodha me\nsāṅkhye kṛtānte proktāni siddhaye sarvakarmaṇām\nadhiṣṭhānaṁ tathā kartā karaṇaṁ ca pṛthagvidham\nvividhāśca pṛthakceṣṭā daivaṁ caivātra pañcamam\nśarīravāṅmanobhiryatkarma prārabhate naraḥ\nnyāyyaṁ vā viparītaṁ vā pañcaite tasya hetavaḥ",
      tr: "These five causes for accomplishment of all actions, learn from Me O Mahābāho as declared in Sāṅkhya which is the end of action. The seat (body), doer, distinct types of instruments, distinct and various functions and also Lord, the fifth here. Whatever action a man performs by body, speech and mind, whether right or otherwise, these five are its causes.",
      gist: "Five causes, and the fifth is the one people leave out.",
      points: [
        { k: "concept", t: "[[hl]]The five: {{sk}}adhiṣṭhāna{{/sk}} the body or seat, {{sk}}kartā{{/sk}} the actor, {{sk}}karaṇa{{/sk}} the instruments of action, {{sk}}ceṣṭā{{/sk}} their various functions, and {{sk}}daiva{{/sk}} the Conscious-Principle. These five work coordinately to produce action.[[/hl]]" },
        { k: "concept", t: "[[hl]]The fifth is the decisive one — without the enlivening Consciousness the other four are inert and no action can occur.[[/hl]] Its inclusion is what makes the verse a metaphysical statement rather than a mechanical inventory." },
        { k: "note", t: "[[hl]]The list covers right action and wrong alike — 'whether right or otherwise'. The anatomy is the same in both cases; only the motive differs.[[/hl]]" }
      ],
      terms: ["adhiṣṭhāna", "kartā", "karaṇa", "ceṣṭā", "daiva", "sāṅkhya"],
      refs: ["Gītā 13.20"],
      tags: ["Action", "Spirit & matter", "Consciousness", "Motive & action"]
    },
    {
      n: "16-18", topic: 3, speaker: "Kṛṣṇa",
      dev: "तत्रैवं सति कर्तारमात्मानं केवलं तु यः ।\nपश्यत्यकृतबुद्धित्वान्न स पश्यति दुर्मतिः ॥\nयस्य नाहंकृतो भावो बुद्धिर्यस्य न लिप्यते ।\nहत्वापि स इमाँल्लोकान्न हन्ति न निबध्यते ॥\nज्ञानं ज्ञेयं परिज्ञाता त्रिविधा कर्मचोदना ।\nकरणं कर्म कर्तेति त्रिविधः कर्मसंग्रहः ॥",
      iast: "tatraivaṁ sati kartāramātmānaṁ kevalaṁ tu yaḥ\npaśyatyakṛtabuddhitvānna sa paśyati durmatiḥ\nyasya nāhaṁkṛto bhāvo buddhiryasya na lipyate\nhatvāpi sa imāṁllokānna hanti na nibadhyate\njñānaṁ jñeyaṁ parijñātā trividhā karmacodanā\nkaraṇaṁ karma karteti trividhaḥ karmasaṁgrahaḥ",
      tr: "Such being the case, verily he who due to undeveloped intellect sees the Self alone as doer, he of imperfect judgement sees not. Free from egoistic notion, he whose intellect is not tainted, even by killing these people he kills not, is not bound. Knowledge, known and knower are the threefold impulse to action; while instrument, action and actor are the threefold constituents of action.",
      gist: "The answer, at last, to the question Arjuna asked in Chapter 1.",
      points: [
        { k: "concept", t: "[[hl]]Verse 17 is the direct answer to Arjuna's opening crisis — free from the egoistic notion, even in killing he does not kill and is not bound.[[/hl]] The whole analysis of the five causes exists to establish it." },
        { k: "concept", t: "[[hl]]{{sk}}Jñāna{{/sk}} knowledge, {{sk}}jñeya{{/sk}} the known and {{sk}}parijñātā{{/sk}} the knower are the threefold *impulse* to action — what sets it going.[[/hl]] [[hl]]{{sk}}Karaṇa{{/sk}} instrument, {{sk}}karma{{/sk}} action and {{sk}}kartā{{/sk}} actor are its threefold *constituents* — what it consists of.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Akṛtabuddhitvāt{{/sk}} 'due to undeveloped intellect' — the error of taking the Self to be the doer is one of immaturity, not of wickedness.[[/hl]]" }
      ],
      terms: ["parijñātā", "karmacodanā", "karmasaṁgraha", "ahaṁkṛta bhāva"],
      refs: ["Gītā 2.19", "Gītā 5.8"],
      tags: ["Actionlessness", "Ego", "Intellect", "Action"]
    },

    {
      n: "19-22", topic: 4, speaker: "Kṛṣṇa",
      dev: "ज्ञानं कर्म च कर्ता च त्रिधैव गुणभेदतः ।\nप्रोच्यते गुणसंख्याने यथावच्छृणु तान्यपि ॥\nसर्वभूतेषु येनैकं भावमव्ययमीक्षते ।\nअविभक्तं विभक्तेषु तज्ज्ञानं विद्धि सात्त्विकम् ॥\nपृथक्त्वेन तु यज्ज्ञानं नानाभावान्पृथग्विधान् ।\nवेत्ति सर्वेषु भूतेषु तज्ज्ञानं विद्धि राजसम् ॥\nयत्तु कृत्स्नवदेकस्मिन्कार्ये सक्तमहैतुकम् ।\nअतत्त्वार्थवदल्पं च तत्तामसमुदाहृतम् ॥",
      iast: "jñānaṁ karma ca kartā ca tridhaiva guṇabhedataḥ\nprocyate guṇasaṁkhyāne yathāvacchṛṇu tānyapi\nsarvabhūteṣu yenaikaṁ bhāvamavyayamīkṣate\navibhaktaṁ vibhakteṣu tajjñānaṁ viddhi sāttvikam\npṛthaktvena tu yajjñānaṁ nānābhāvānpṛthagvidhān\nvetti sarveṣu bhūteṣu tajjñānaṁ viddhi rājasam\nyattu kṛtsnavadekasminkārye saktamahaitukam\natattvārthavadalpaṁ ca tattāmasamudāhṛtam",
      tr: "Knowledge, action and actor are also said to be threefold according to the distinction in guṇas qualities in the science of guṇas; hear them also duly. That by which one sees the one indestructible Being in all beings, inseparate in the separate, know that knowledge to be sāttvika. But that knowledge which by differentiation sees distinction and variety in all beings, know that knowledge to be rājasika. Indeed that which clings to a single facet as if the whole, without reason, without foundation in truth and is trivial, that is declared tāmasika.",
      gist: "Note the word left out of verse 22 — 'knowledge'. Tāmasika jñāna is not knowledge at all.",
      points: [
        { k: "concept", t: "[[hl]]There is a shift in the definition. The preceding verses call sāttvika and rājasika jñāna 'knowledge'. Verse 22 drops the word {{sk}}jñāna{{/sk}} — because tāmasika jñāna is based on misconception and is no knowledge at all. Hence the word is subtly left out.[[/hl]]" },
        { k: "concept", t: "[[hl]]Sāttvika jñāna sees unity in diversity; rājasika sees diversity in unity; tāmasika clings obstinately to a part as if it were the whole, without being factual or rational.[[/hl]] It is trivial, superficial belief — [[hl]]a limited perspective, a dogmatic view held with arrogance.[[/hl]]" },
        { k: "story", t: "Examples of tāmasika jñāna: [[hl]]holding a fanatic belief that one's god alone can save the world; condemning a person as grossly vicious on hearsay from one source.[[/hl]] Or: [[hl]]a man lands in Geneva on his first visit to Switzerland; driving from the airport a gust of wind blows dust from a road-work, and he exclaims, \u201cSwitzerland is dirty!\u201d[[/hl]]" }
      ],
      terms: ["guṇasaṁkhyāna", "sāttvika jñāna", "rājasika jñāna", "tāmasika jñāna", "avibhakta"],
      refs: ["Gītā 13.30", "Gītā 14.5"],
      tags: ["Three guṇas", "Knowledge & wisdom", "Oneness", "Discrimination"]
    },
    {
      n: "23-25", topic: 4, speaker: "Kṛṣṇa",
      dev: "नियतं सङ्गरहितमरागद्वेषतः कृतम् ।\nअफलप्रेप्सुना कर्म यत्तत्सात्त्विकमुच्यते ॥\nयत्तु कामेप्सुना कर्म साहङ्कारेण वा पुनः ।\nक्रियते बहुलायासं तद्राजसमुदाहृतम् ॥\nअनुबन्धं क्षयं हिंसामनपेक्ष्य च पौरुषम् ।\nमोहादारभ्यते कर्म यत्तत्तामसमुच्यते ॥",
      iast: "niyataṁ saṅgarahitamarāgadveṣataḥ kṛtam\naphalaprepsunā karma yattatsāttvikamucyate\nyattu kāmepsunā karma sāhaṅkāreṇa vā punaḥ\nkriyate bahulāyāsaṁ tadrājasamudāhṛtam\nanubandhaṁ kṣayaṁ hiṁsāmanapekṣya ca pauruṣam\nmohādārabhyate karma yattattāmasamucyate",
      tr: "An obligatory action executed without attachment, free from like or dislike and not desirous of fruit is called sāttvika. But action done by one longing for desired object or with egoism, again with much effort is declared rājasika. An action undertaken from delusion, regardless of the consequence, loss, injury and ability is called tāmasika.",
      gist: "Sāttvika action is effortless because it goes with your conscience; rājasika needs 'much effort' because it runs against it.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Bahulāyāsam{{/sk}} 'with much effort' is the diagnostic. Sāttvika action goes along with your inner conscience, flows freely, demands less effort. Rājasika action, being selfish, runs against your conscience — so one needs to put in more effort to execute it.[[/hl]]" },
        { k: "concept", t: "[[hl]]Rājasika action is burdened with worry of past (through ego, which is sustained by memory) and anxiety for future (through longing for fruit). That causes strain, stress, fatigue.[[/hl]] [[hl]]An adult with all his strength complains of fatigue; a child with little strength bristles with activity — because the child has neither worry of past nor anxiety for future.[[/hl]]" },
        { k: "concept", t: "Tāmasika karma ignores four things: [[hl]]{{sk}}anubandha{{/sk}} consequence, {{sk}}kṣaya{{/sk}} loss incurred, {{sk}}hiṁsā{{/sk}} injury caused to others or oneself, and {{sk}}pauruṣa{{/sk}} one's own ability to perform it.[[/hl]] [[hl]]Imagine an aged tennis player suddenly inspired to compete at Wimbledon and win the trophy for his country — however devoted and patriotic, he is deluded as to his capacity.[[/hl]]" }
      ],
      terms: ["sāttvika karma", "rājasika karma", "tāmasika karma", "anubandha", "pauruṣa", "bahulāyāsa"],
      refs: ["Gītā 3.8", "Gītā 2.47"],
      tags: ["Three guṇas", "Conscience", "Stress", "Action"]
    },
    {
      n: "26-28", topic: 4, speaker: "Kṛṣṇa",
      dev: "मुक्तसङ्गोऽनहंवादी धृत्युत्साहसमन्वितः ।\nसिद्ध्यसिद्ध्योर्निर्विकारः कर्ता सात्त्विक उच्यते ॥\nरागी कर्मफलप्रेप्सुर्लुब्धो हिंसात्मकोऽशुचिः ।\nहर्षशोकान्वितः कर्ता राजसः परिकीर्तितः ॥\nअयुक्तः प्राकृतः स्तब्धः शठो नैष्कृतिकोऽलसः ।\nविषादी दीर्घसूत्री च कर्ता तामस उच्यते ॥",
      iast: "muktasaṅgo'nahaṁvādī dhṛtyutsāhasamanvitaḥ\nsiddhyasiddhyornirvikāraḥ kartā sāttvika ucyate\nrāgī karmaphalaprepsurlubdho hiṁsātmako'śuciḥ\nharṣaśokānvitaḥ kartā rājasaḥ parikīrtitaḥ\nayuktaḥ prākṛtaḥ stabdhaḥ śaṭho naiṣkṛtiko'lasaḥ\nviṣādī dīrghasūtrī ca kartā tāmasa ucyate",
      tr: "An actor free from attachment, not egoistic, endued with firmness and enthusiasm, unaffected by success and failure is called sāttvika. An actor who is passionate, desirous of fruit of action, greedy, cruel, impure, moved by joy or sorrow is called rājasika. An actor who is not steadfast, is vulgar, stubborn, deceptive, malicious, lazy, despondent and procrastinating is called tāmasika.",
      gist: "Dhṛti and utsāha — consistency and enthusiasm, and both come from having an ideal.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Dhṛti{{/sk}} firmness is consistency of purpose, required for completion of action. {{sk}}Utsāha{{/sk}} is an energetic, enthusiastic attitude towards the action undertaken. A sāttvika actor possesses these *because of his high ideal* — his conviction and determination keep both alive in him.[[/hl]]" },
        { k: "concept", t: "[[hl]]He 'considers himself a spoke in the wheel of life, not the sole architect'.[[/hl]] And he understands that success is the effect while action is the cause — [[hl]]when an action is perfect, success inevitably follows[[/hl]] — so he performs his duty to his best with little interest in the result." },
        { k: "concept", t: "[[hl]]The rājasika actor's cruelty is illustrated concretely: adorning himself with silks drawn from thousands of live worms thrown into boiling water; indulging in perfumes extracted from animals through protracted torture; satisfying the palate by slaughtering millions of innocent creatures.[[/hl]] [[hl]]He can also hurt emotionally by being rude or insulting, and cause intellectual cruelty by stifling others' thought through political, social or religious pressure.[[/hl]]" }
      ],
      terms: ["dhṛti", "utsāha", "muktasaṅga", "anahaṁvādī", "dīrghasūtrī", "prākṛta"],
      refs: ["Gītā 16.2"],
      tags: ["Three guṇas", "Ideal", "Ego", "Values"]
    },

    {
      n: "29-32", topic: 5, speaker: "Kṛṣṇa",
      dev: "बुद्धेर्भेदं धृतेश्चैव गुणतस्त्रिविधं शृणु ।\nप्रोच्यमानमशेषेण पृथक्त्वेन धनञ्जय ॥\nप्रवृत्तिं च निवृत्तिं च कार्याकार्ये भयाभये ।\nबन्धं मोक्षं च या वेत्ति बुद्धिः सा पार्थ सात्त्विकी ॥\nयया धर्ममधर्मं च कार्यं चाकार्यमेव च ।\nअयथावत्प्रजानाति बुद्धिः सा पार्थ राजसी ॥\nअधर्मं धर्ममिति या मन्यते तमसावृता ।\nसर्वार्थान्विपरीतांश्च बुद्धिः सा पार्थ तामसी ॥",
      iast: "buddherbhedaṁ dhṛteścaiva guṇatastrividhaṁ śṛṇu\nprocyamānamaśeṣeṇa pṛthaktvena dhanañjaya\npravṛttiṁ ca nivṛttiṁ ca kāryākārye bhayābhaye\nbandhaṁ mokṣaṁ ca yā vetti buddhiḥ sā pārtha sāttvikī\nyayā dharmamadharmaṁ ca kāryaṁ cākāryameva ca\nayathāvatprajānāti buddhiḥ sā pārtha rājasī\nadharmaṁ dharmamiti yā manyate tamasāvṛtā\nsarvārthānviparītāṁśca buddhiḥ sā pārtha tāmasī",
      tr: "The threefold division of intellect and steadfastness according to guṇas qualities related fully and distinctly, do listen O Dhanañjaya. The intellect which knows activity and renunciation, what ought to be done and what ought not, fear and fearlessness, bondage and liberation, that O Pārtha is sāttvika. The intellect which understands wrongly dharma righteousness and adharma unrighteousness and also what ought to be done and what ought not to be done, that O Pārtha is rājasika. The intellect enveloped in darkness which regards adharma unrighteousness as dharma righteousness and all things perverted, that O Pārtha is tāmasika.",
      gist: "The intellect chooses the course; steadfastness holds it. Both are integral to action.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Buddhi{{/sk}} chooses the course of action; {{sk}}dhṛti{{/sk}} maintains action on the course chosen. Both are integral to action and complete it — which is why they are included in the wider concept of action.[[/hl]]" },
        { k: "concept", t: "[[hl]]On fear and fearlessness, the paradox: 'Fools rush in where angels fear to tread.' The modern man plunges fearlessly into sensual indulgence, emotional entanglement and intellectual prejudice — yet feels reluctant to take to spiritual discipline. The sāttvika intellect sees this inversion and distinguishes the fearless from the fearful.[[/hl]]" },
        { k: "concept", t: "[[hl]]Examples of tāmasika intellect: considering richness to lie in accumulated wealth, whereas richness is wealth exceeding desires; viewing the obese and gross as healthy and the slim as not; interpreting preferential attachment as love; attributing spirituality to superstitious belief or mechanical ritual.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Pravṛtti{{/sk}} and {{sk}}nivṛtti{{/sk}} here relate to {{sk}}svadharma{{/sk}} and {{sk}}paradharma{{/sk}} — the sāttvika intellect chooses the field that accords with one's own nature and rejects what opposes it.[[/hl]]" }
      ],
      terms: ["buddhi", "dhṛti", "pravṛtti", "nivṛtti", "svadharma", "paradharma", "sāttvikī buddhi"],
      refs: ["Gītā 2.41", "Gītā 3.35", "Gītā 16.15"],
      tags: ["Three guṇas", "Intellect", "Discrimination", "Fear"]
    },
    {
      n: "33-35", topic: 5, speaker: "Kṛṣṇa",
      dev: "धृत्या यया धारयते मनःप्राणेन्द्रियक्रियाः ।\nयोगेनाव्यभिचारिण्या धृतिः सा पार्थ सात्त्विकी ॥\nयया तु धर्मकामार्थान्धृत्या धारयतेऽर्जुन ।\nप्रसङ्गेन फलाकाङ्क्षी धृतिः सा पार्थ राजसी ॥\nयया स्वप्नं भयं शोकं विषादं मदमेव च ।\nन विमुञ्चति दुर्मेधा धृतिः सा पार्थ तामसी ॥",
      iast: "dhṛtyā yayā dhārayate manaḥprāṇendriyakriyāḥ\nyogenāvyabhicāriṇyā dhṛtiḥ sā pārtha sāttvikī\nyayā tu dharmakāmārthāndhṛtyā dhārayate'rjuna\nprasaṅgena phalākāṅkṣī dhṛtiḥ sā pārtha rājasī\nyayā svapnaṁ bhayaṁ śokaṁ viṣādaṁ madameva ca\nna vimuñcati durmedhā dhṛtiḥ sā pārtha tāmasī",
      tr: "The steadfastness with which one holds the activities of the mind, prāṇa life-breath and senses unswerving through yoga, that steadfastness O Pārtha is sāttvika. But the steadfastness with which one clings to duty, pleasure and wealth O Arjuna, much attached and desirous of fruit, that steadfastness O Pārtha is rājasika. The steadfastness with which a fool indeed does not give up dreaming, fear, grief, despair and arrogance, that O Pārtha is tāmasika.",
      gist: "Steadfastness in the wrong things is still steadfastness — which is what makes tāmasika dhṛti possible.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Yoga{{/sk}}, from the root {{sk}}yuj{{/sk}} to join, refers to life's mission to realise and merge with the supreme Self — a mission hardly followed. Sāttvika dhṛti is holding mind, prāṇa and senses unswervingly to that.[[/hl]]" },
        { k: "concept", t: "[[hl]]Rājasika dhṛti clings to {{sk}}dharma{{/sk}}, {{sk}}kāma{{/sk}} and {{sk}}artha{{/sk}} — duty, pleasure and wealth — with attachment and desire for fruit.[[/hl]] The consistency is real; the object is limited." },
        { k: "concept", t: "[[hl]]Tāmasika dhṛti is the perverse persistence that will not let go of dreaming, fear, grief, despair and arrogance.[[/hl]] The fool holds fast to precisely what should be dropped." }
      ],
      terms: ["dhṛti", "yuj", "dharma", "artha", "kāma", "durmedhā"],
      refs: ["Gītā 6.35"],
      tags: ["Three guṇas", "Effort", "Sādhanā", "Fear"]
    },
    {
      n: "36-39", topic: 5, speaker: "Kṛṣṇa",
      dev: "सुखं त्विदानीं त्रिविधं शृणु मे भरतर्षभ ।\nअभ्यासाद्रमते यत्र दुःखान्तं च निगच्छति ॥\nयत्तदग्रे विषमिव परिणामेऽमृतोपमम् ।\nतत्सुखं सात्त्विकं प्रोक्तमात्मबुद्धिप्रसादजम् ॥\nविषयेन्द्रियसंयोगाद्यत्तदग्रेऽमृतोपमम् ।\nपरिणामे विषमिव तत्सुखं राजसं स्मृतम् ॥\nयदग्रे चानुबन्धे च सुखं मोहनमात्मनः ।\nनिद्रालस्यप्रमादोत्थं तत्तामसमुदाहृतम् ॥",
      iast: "sukhaṁ tvidānīṁ trividhaṁ śṛṇu me bharatarṣabha\nabhyāsādramate yatra duḥkhāntaṁ ca nigacchati\nyattadagre viṣamiva pariṇāme'mṛtopamam\ntatsukhaṁ sāttvikaṁ proktamātmabuddhiprasādajam\nviṣayendriyasaṁyogādyattadagre'mṛtopamam\npariṇāme viṣamiva tatsukhaṁ rājasaṁ smṛtam\nyadagre cānubandhe ca sukhaṁ mohanamātmanaḥ\nnidrālasyapramādotthaṁ tattāmasamudāhṛtam",
      tr: "And now hear indeed from Me O Bharatarṣabha, the threefold happiness where one by practice rejoices and ends sorrow. What is like poison in the beginning and nectar in the end, that happiness is declared sāttvika, a blessing born from clarity of one's intellect. The happiness arising from contact of sense-organ with object, which in the beginning is like nectar and in the end like poison, that is considered rājasika. The happiness delusive of Self in the beginning and in the sequel, arising from sleep, indolence and heedlessness, that is said to be tāmasika.",
      gist: "Poison first and nectar after, or nectar first and poison after — the ordering is the whole test.",
      points: [
        { k: "concept", t: "[[hl]]Every action is executed only to gain happiness — so the quality of happiness gained reflects the quality of the action.[[/hl]] That is why happiness belongs in this analysis at all." },
        { k: "concept", t: "[[hl]]The test is chronological, not qualitative: sāttvika sukha tastes like poison at the outset and nectar at the end; rājasika sukha is nectar at first and poison in the sequel.[[/hl]] Tāmasika happiness is delusive at both ends — arising from sleep, indolence and heedlessness." },
        { k: "note", t: "[[hl]]{{sk}}Ātmabuddhiprasādajam{{/sk}} — sāttvika happiness is 'born from the clarity of one's own intellect'. It is not delivered by an object.[[/hl]]" }
      ],
      terms: ["sāttvika sukha", "rājasika sukha", "tāmasika sukha", "ātmabuddhiprasāda"],
      refs: ["Gītā 5.22", "Gītā 2.14"],
      tags: ["Three guṇas", "Happiness", "Intellect", "Desire"]
    },

    {
      n: "40-44", topic: 6, speaker: "Kṛṣṇa",
      dev: "न तदस्ति पृथिव्यां वा दिवि देवेषु वा पुनः ।\nसत्त्वं प्रकृतिजैर्मुक्तं यदेभिः स्यात्त्रिभिर्गुणैः ॥\nब्राह्मणक्षत्रियविशां शूद्राणां च परन्तप ।\nकर्माणि प्रविभक्तानि स्वभावप्रभवैर्गुणैः ॥\nशमो दमस्तपः शौचं क्षान्तिरार्जवमेव च ।\nज्ञानं विज्ञानमास्तिक्यं ब्रह्मकर्म स्वभावजम् ॥\nशौर्यं तेजो धृतिर्दाक्ष्यं युद्धे चाप्यपलायनम् ।\nदानमीश्वरभावश्च क्षात्रं कर्म स्वभावजम् ॥\nकृषिगौरक्ष्यवाणिज्यं वैश्यकर्म स्वभावजम् ।\nपरिचर्यात्मकं कर्म शूद्रस्यापि स्वभावजम् ॥",
      iast: "na tadasti pṛthivyāṁ vā divi deveṣu vā punaḥ\nsattvaṁ prakṛtijairmuktaṁ yadebhiḥ syāttribhirguṇaiḥ\nbrāhmaṇakṣatriyaviśāṁ śūdrāṇāṁ ca parantapa\nkarmāṇi pravibhaktāni svabhāvaprabhavairguṇaiḥ\nśamo damastapaḥ śaucaṁ kṣāntirārjavameva ca\njñānaṁ vijñānamāstikyaṁ brahmakarma svabhāvajam\nśauryaṁ tejo dhṛtirdākṣyaṁ yuddhe cāpyapalāyanam\ndānamīśvarabhāvaśca kṣātraṁ karma svabhāvajam\nkṛṣigaurakṣyavāṇijyaṁ vaiśyakarma svabhāvajam\nparicaryātmakaṁ karma śūdrasyāpi svabhāvajam",
      tr: "There is no being on earth nor even in heaven among the gods who is free from these three guṇas born of prakṛti. The actions of brāhmaṇas, kṣatriyas, vaiśyas and śūdras O Parantapa are well classified by guṇas born of their nature. Serenity, self-restraint, austerity, purity, forgiveness, uprightness, also knowledge, wisdom and faith are characteristic of brāhmaṇa born of his nature. Prowess, splendour, steadfastness, dexterity and also not fleeing from battle, charity and lordliness are characteristic of kṣatriya born of his nature. Agriculture, cattle-rearing, trade are characteristic of vaiśya born of his nature and service-orientation is the characteristic of śūdra born of his nature.",
      gist: "Svabhāvajam appears four times — 'born of one's own nature'. Not of birth.",
      points: [
        { k: "concept", t: "[[hl]]The classification of human beings is not a birthright as often misconstrued.[[/hl]] The repeated {{sk}}svabhāvajam{{/sk}} 'born of his own nature' settles it: the castes emerge from the proportions of the three guṇas in a person's temperament." },
        { k: "concept", t: "[[hl]]These classes demonstrate distinct types of character, carriage and conduct — and the duties follow from the temperament, which is what makes them performable willingly.[[/hl]]" },
        { k: "note", t: "[[hl]]The first verse of the group establishes the universality of the guṇas — no being anywhere, on earth or in heaven, is free of them[[/hl]], which is what makes the classification exhaustive." }
      ],
      terms: ["svabhāvaja", "brāhmaṇa", "kṣatriya", "vaiśya", "śūdra", "āstikya", "paricaryā"],
      refs: ["Gītā 4.13", "Gītā 1.41"],
      tags: ["Caste & guṇa", "Three guṇas", "Svadharma", "Work & vocation"]
    },

    {
      n: "45-48", topic: 7, speaker: "Kṛṣṇa",
      dev: "स्वे स्वे कर्मण्यभिरतः संसिद्धिं लभते नरः ।\nस्वकर्मनिरतः सिद्धिं यथा विन्दति तच्छृणु ॥\nयतः प्रवृत्तिर्भूतानां येन सर्वमिदं ततम् ।\nस्वकर्मणा तमभ्यर्च्य सिद्धिं विन्दति मानवः ॥\nश्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् ।\nस्वभावनियतं कर्म कुर्वन्नाप्नोति किल्बिषम् ॥\nसहजं कर्म कौन्तेय सदोषमपि न त्यजेत् ।\nसर्वारम्भा हि दोषेण धूमेनाग्निरिवावृताः ॥",
      iast: "sve sve karmaṇyabhirataḥ saṁsiddhiṁ labhate naraḥ\nsvakarmanirataḥ siddhiṁ yathā vindati tacchṛṇu\nyataḥ pravṛttirbhūtānāṁ yena sarvamidaṁ tatam\nsvakarmaṇā tamabhyarcya siddhiṁ vindati mānavaḥ\nśreyānsvadharmo viguṇaḥ paradharmātsvanuṣṭhitāt\nsvabhāvaniyataṁ karma kurvannāpnoti kilbiṣam\nsahajaṁ karma kaunteya sadoṣamapi na tyajet\nsarvārambhā hi doṣeṇa dhūmenāgnirivāvṛtāḥ",
      tr: "Devoted each to his own characteristic duty man attains complete fulfilment; how one engaged in one's own action attains fulfilment, that do listen. Worshipping Him with one's action, from Whom beings emerge, by Whom all this is pervaded, man attains perfection. Better is svadharma one's own duty, though without merit, than paradharma duty of another well performed; performing action ordained by one's nature one incurs no sin. The action born with oneself O Kaunteya, though faulty, one should not relinquish for all undertakings are fault-ridden as fire by smoke.",
      gist: "Work itself becomes worship — and no work is faultless, so waiting for a faultless one is a mistake.",
      points: [
        { k: "concept", t: "[[hl]]Verse 46 gives the formula for turning work into worship: worship Him *with one's own action*. The action need not change; the dedication does.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Svadharma{{/sk}} restated from 3.35 — better one's own duty though without merit than another's well performed.[[/hl]] Acting according to one's own nature incurs no sin, because it produces no agitation." },
        { k: "concept", t: "[[hl]]'All undertakings are fault-ridden as fire by smoke' — there is no faultless work, so the imperfection of your natural work is no reason to abandon it for someone else's.[[/hl]]" }
      ],
      terms: ["svadharma", "paradharma", "sahaja karma", "saṁsiddhi", "abhyarcya"],
      refs: ["Gītā 3.35", "Gītā 9.27"],
      tags: ["Svadharma", "Work & vocation", "Worship", "Duty"]
    },
    {
      n: "49-53", topic: 7, speaker: "Kṛṣṇa",
      dev: "असक्तबुद्धिः सर्वत्र जितात्मा विगतस्पृहः ।\nनैष्कर्म्यसिद्धिं परमां संन्यासेनाधिगच्छति ॥\nसिद्धिं प्राप्तो यथा ब्रह्म तथाप्नोति निबोध मे ।\nसमासेनैव कौन्तेय निष्ठा ज्ञानस्य या परा ॥\nबुद्ध्या विशुद्धया युक्तो धृत्यात्मानं नियम्य च ।\nशब्दादीन्विषयांस्त्यक्त्वा रागद्वेषौ व्युदस्य च ॥\nविविक्तसेवी लघ्वाशी यतवाक्कायमानसः ।\nध्यानयोगपरो नित्यं वैराग्यं समुपाश्रितः ॥\nअहङ्कारं बलं दर्पं कामं क्रोधं परिग्रहम् ।\nविमुच्य निर्ममः शान्तो ब्रह्मभूयाय कल्पते ॥",
      iast: "asaktabuddhiḥ sarvatra jitātmā vigataspṛhaḥ\nnaiṣkarmyasiddhiṁ paramāṁ sannyāsenādhigacchati\nsiddhiṁ prāpto yathā brahma tathāpnoti nibodha me\nsamāsenaiva kaunteya niṣṭhā jñānasya yā parā\nbuddhyā viśuddhayā yukto dhṛtyātmānaṁ niyamya ca\nśabdādīnviṣayāṁstyaktvā rāgadveṣau vyudasya ca\nviviktasevī laghvāśī yatavākkāyamānasaḥ\ndhyānayogaparo nityaṁ vairāgyaṁ samupāśritaḥ\nahaṅkāraṁ balaṁ darpaṁ kāmaṁ krodhaṁ parigraham\nvimucya nirmamaḥ śānto brahmabhūyāya kalpate",
      tr: "He whose intellect is not attached anywhere, who has conquered his self, liberated from desire, he attains the supreme perfection of actionlessness through renunciation. Also learn from Me briefly O Kaunteya, how one who has attained perfection reaches Brahman, that supreme consummation of Knowledge. Endued with a very pure intellect, having controlled self through firmness, relinquished sound and other sense-objects, renounced love and hatred; living in solitude, eating but a little, with speech, body and mind controlled, ever engaged in yoga of meditation, endued with dispassion; freed from egoism, power, arrogance, desire, anger, covetousness, mineness; being peaceful, one is fit for becoming Brahman.",
      gist: "Twelve qualities of the seeker on the Path of Knowledge — and 'eating but a little' means more than food.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Viviktasevī{{/sk}} living in solitude — with mind and body attuned to the ideal, the seeker becomes self-sufficient and naturally tends to dwell in solitude. Not that he detests company; he simply no longer needs it.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Laghvāśī{{/sk}} 'eating but a little' has a wider connotation — it covers the intake of *all* sense objects, not only food.[[/hl]] [[hl]]It implies regulating the eyes in seeing colour and form, ears in hearing sound, nose in smelling odour.[[/hl]] His introverted nature checks the intake at every gate." },
        { k: "concept", t: "[[hl]]{{sk}}Dhyānayogaparaḥ nityam{{/sk}} 'ever engaged in the yoga of meditation' — not just on the seat of meditation but all day long. A true seeker is attuned to the Self while he perceives and acts, feels and thinks in the world — a practice known as open-eye meditation.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Śāntaḥ{{/sk}} peaceful — when the intellect fixes an ideal the mind follows its direction, and one's likes and dislikes no longer interfere with the determined course. The mind remains calm.[[/hl]]" }
      ],
      terms: ["naiṣkarmyasiddhi", "viviktasevī", "laghvāśī", "dhyānayogapara", "vairāgya", "nirmama", "brahmabhūya"],
      refs: ["Gītā 6.10", "Gītā 6.17", "Gītā 13.8"],
      tags: ["Sādhanā", "Meditation", "Values", "Constant awareness"]
    },
    {
      n: "54-58", topic: 7, speaker: "Kṛṣṇa",
      dev: "ब्रह्मभूतः प्रसन्नात्मा न शोचति न काङ्क्षति ।\nसमः सर्वेषु भूतेषु मद्भक्तिं लभते पराम् ॥\nभक्त्या मामभिजानाति यावान्यश्चास्मि तत्त्वतः ।\nततो मां तत्त्वतो ज्ञात्वा विशते तदनन्तरम् ॥\nसर्वकर्माण्यपि सदा कुर्वाणो मद्व्यपाश्रयः ।\nमत्प्रसादादवाप्नोति शाश्वतं पदमव्ययम् ॥\nचेतसा सर्वकर्माणि मयि संन्यस्य मत्परः ।\nबुद्धियोगमुपाश्रित्य मच्चित्तः सततं भव ॥\nमच्चित्तः सर्वदुर्गाणि मत्प्रसादात्तरिष्यसि ।\nअथ चेत्त्वमहङ्कारान्न श्रोष्यसि विनङ्क्ष्यसि ॥",
      iast: "brahmabhūtaḥ prasannātmā na śocati na kāṅkṣati\nsamaḥ sarveṣu bhūteṣu madbhaktiṁ labhate parām\nbhaktyā māmabhijānāti yāvānyaścāsmi tattvataḥ\ntato māṁ tattvato jñātvā viśate tadanantaram\nsarvakarmāṇyapi sadā kurvāṇo madvyapāśrayaḥ\nmatprasādādavāpnoti śāśvataṁ padamavyayam\ncetasā sarvakarmāṇi mayi sannyasya matparaḥ\nbuddhiyogamupāśritya maccittaḥ satataṁ bhava\nmaccittaḥ sarvadurgāṇi matprasādāttariṣyasi\natha cettvamahaṅkārānna śroṣyasi vinaṅkṣyasi",
      tr: "Becoming Brahman, serene in Self he neither grieves nor desires; alike to all beings he attains supreme devotion to Me. By devotion he knows Me in essence, what and who I am; then knowing Me in essence he forthwith enters into That. Performing all actions always taking refuge in Me, by My grace he reaches the eternal, indestructible Abode. Consciously resigning all actions unto Me, regarding Me as supreme, resorting to yoga of discrimination, fix your mind ever on Me. Fixing the mind on Me you shall by My grace overcome all obstacles, if from egoism you will now not listen you shall perish.",
      gist: "Grace is like sunlight — you cannot bring it in, only remove what blocks it.",
      points: [
        { k: "concept", t: "[[hl]]Devotion to God is not attachment to a deity. Devotion is attunement to the supreme Self. The test of devotion rests in the recognition of Self — a feeling of oneness with all beings.[[/hl]]" },
        { k: "concept", t: "[[hl]]'Grace' seems preferential, but His grace spreads like sunlight everywhere, to everybody. A person can deny himself sunlight by placing an obstacle, and restore it by removing the obstacle — yet he cannot claim to have *brought in* sunlight.[[/hl]] [[hl]]The ignorant has foolishly denied himself the grace of Brahman; when he eliminates his ignorance he merely regains what was always there.[[/hl]]" },
        { k: "concept", t: "[[hl]]The mechanism of obstacles: identify with the body and you become a physical being facing physical problems; with the mind, an emotional being with emotional problems; through the intellect, intellectual ones. Attune with the Self and you are free of all of them.[[/hl]]" },
        { k: "concept", t: "[[hl]]'You shall perish' is no threat or curse but the pronouncement of a law.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the śrutiḥ, once more",
          t: "[[hl]]{{sk}}Buddhi yoga{{/sk}} here suggests awareness of Self — a discipline practised all through life's activity.[[/hl]]\n\n[[hl]]Just as a classical musician concentrates upon the {{sk}}śrutiḥ{{/sk}} background note while he courses through different songs, {{sk}}rāgas{{/sk}} and {{sk}}tālas{{/sk}}, so the seeker keeps his subtle intellect focussed upon the Self while engaging himself in physical, mental and intellectual activity.[[/hl]]"
        }
      ],
      terms: ["brahmabhūta", "prasannātmā", "buddhi yoga", "prasāda", "maccitta"],
      refs: ["Gītā 4.26", "Gītā 12.13", "Gītā 2.49"],
      tags: ["Devotion", "Grace", "Constant awareness", "Oneness"]
    },

    {
      n: "59-62", topic: 8, speaker: "Kṛṣṇa",
      dev: "यदहङ्कारमाश्रित्य न योत्स्य इति मन्यसे ।\nमिथ्यैष व्यवसायस्ते प्रकृतिस्त्वां नियोक्ष्यति ॥\nस्वभावजेन कौन्तेय निबद्धः स्वेन कर्मणा ।\nकर्तुं नेच्छसि यन्मोहात्करिष्यस्यवशोऽपि तत् ॥\nईश्वरः सर्वभूतानां हृद्देशेऽर्जुन तिष्ठति ।\nभ्रामयन्सर्वभूतानि यन्त्रारूढानि मायया ॥\nतमेव शरणं गच्छ सर्वभावेन भारत ।\nतत्प्रसादात्परां शान्तिं स्थानं प्राप्स्यसि शाश्वतम् ॥",
      iast: "yadahaṅkāramāśritya na yotsya iti manyase\nmithyaiṣa vyavasāyaste prakṛtistvāṁ niyokṣyati\nsvabhāvajena kaunteya nibaddhaḥ svena karmaṇā\nkartuṁ necchasi yanmohātkariṣyasyavaśo'pi tat\nīśvaraḥ sarvabhūtānāṁ hṛddeśe'rjuna tiṣṭhati\nbhrāmayansarvabhūtāni yantrārūḍhāni māyayā\ntameva śaraṇaṁ gaccha sarvabhāvena bhārata\ntatprasādātparāṁ śāntiṁ sthānaṁ prāpsyasi śāśvatam",
      tr: "If out of egoism you resolve 'I will not fight' vain is this resolve of yours, your nature will constrain you. Bound by action born of your nature O Kaunteya, that which from delusion you do not like to do, even that helplessly you will perform. The Lord dwells in the hearts of all beings O Arjuna, causing by māyā (illusive nature) all beings to revolve (as if) mounted on a machine. Seek refuge in Him alone with all your being O Bhārata; by His grace you shall attain supreme peace, the eternal Abode.",
      gist: "The puppet show — and the point is who the puppeteer is.",
      points: [
        { k: "concept", t: "[[hl]]Arjuna's inherent nature is to engage in battle, and a righteous war has called for his kṣatriya prowess. He must use this opportunity to exhaust the vāsanā. If he does not, the vāsanā is bound to manifest later — perhaps at an inappropriate time when no such war presents itself.[[/hl]]" },
        { k: "concept", t: "[[hl]]The law of life compels every creature to act according to its nature. A leopard will be a leopard. A lamb, a lamb.[[/hl]] Even if you impulsively digress you gravitate back to your own nature sooner or later." },
        { k: "concept", t: "[[hl]]{{sk}}Māyā{{/sk}} here refers to the vāsanās; {{sk}}yantra{{/sk}} 'machine' refers to the body in which they function. The Self enlivens vāsanās in the body to generate actions; actions in turn produce vāsanās — and the cycle continues until one realises the Self.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Sarvabhāvena{{/sk}} 'with all your being' indicates a confluence of head and heart — your intellectual awareness and your devotional gratitude must both permeate every facet of life.[[/hl]]" }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the puppet show",
          t: "[[hl]]A puppet show enthrals an audience. But the puppets have no movement of their own — the unseen strings fastened to them cause them to dance. The strings too have no motion. The puppeteer behind the scene is the prime mover in the entire show.[[/hl]]\n\n[[hl]]So does the supreme Self enliven the unseen vāsanās (strings) to energise bodies (puppets) in this illusory world (show).[[/hl]]"
        }
      ],
      terms: ["māyā", "yantra", "vāsanā", "svabhāvaja", "sarvabhāvena", "śaraṇa"],
      refs: ["Gītā 3.33", "Gītā 2.32"],
      tags: ["Vāsanā", "Svadharma", "Symbolism", "Surrender"]
    },
    {
      n: "63-66", topic: 8, speaker: "Kṛṣṇa",
      dev: "इति ते ज्ञानमाख्यातं गुह्याद्गुह्यतरं मया ।\nविमृश्यैतदशेषेण यथेच्छसि तथा कुरु ॥\nसर्वगुह्यतमं भूयः शृणु मे परमं वचः ।\nइष्टोऽसि मे दृढमिति ततो वक्ष्यामि ते हितम् ॥\nमन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु ।\nमामेवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ॥\nसर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वा सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥",
      iast: "iti te jñānamākhyātaṁ guhyādguhyataraṁ mayā\nvimṛśyaitadaśeṣeṇa yathecchasi tathā kuru\nsarvaguhyatamaṁ bhūyaḥ śṛṇu me paramaṁ vacaḥ\niṣṭo'si me dṛḍhamiti tato vakṣyāmi te hitam\nmanmanā bhava madbhakto madyājī māṁ namaskuru\nmāmevaiṣyasi satyaṁ te pratijāne priyo'si me\nsarvadharmānparityajya māmekaṁ śaraṇaṁ vraja\nahaṁ tvā sarvapāpebhyo mokṣayiṣyāmi mā śucaḥ",
      tr: "Thus, knowledge most secret has been declared to you by Me, having reflected on this fully act as you will. Hear again My supreme word, the most secret of all; you are dear to Me, so I will speak what is good for you. Fix the mind on Me, be devoted to Me, sacrifice to Me, bow down to Me; truly I promise you shall come to Me alone, you are dear to Me. Relinquishing fully all dharmas take refuge in Me alone, I will liberate you from all sins, grieve not.",
      gist: "'Act as you wish' — the most quoted phrase in the Gītā's pedagogy, and the whole of it in four words.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Iti{{/sk}} 'thus' indicates the end of a quotation — it covers the Lord's entire sermon from Chapter 2 verse 11 to the previous verse.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Yathā icchasi tathā kuru{{/sk}} 'act as you wish' — Kṛṣṇa gives Arjuna the choice of action. A guru follows the principle of education that knowledge is taken, never given; the Vedāntic tradition does not impose knowledge.[[/hl]] [[hl]]Such an appeal reveals humility and liberality.[[/hl]]" },
        { k: "concept", t: "[[hl]]Spiritual development is an art, a skill, a technique. A seeker requires freedom to develop his personality and not be confined by doctrine and dogma. What is forced is never forceful.[[/hl]] [[hl]]The guru merely imparts knowledge and allows the disciple to grow with it — just as an artist or poet needs freedom to express art or poetry.[[/hl]]" },
        { k: "note", t: "[[hl]]Verse 65 repeats 9.34 almost verbatim.[[/hl]] Having granted the freedom to choose, Kṛṣṇa nonetheless offers his final word — and 18.66 is the {{sk}}carama śloka{{/sk}}, the last verse of surrender." }
      ],
      terms: ["yathecchasi tathā kuru", "manmanā", "madbhakta", "sarvadharmān parityajya", "śaraṇa"],
      refs: ["Gītā 9.34", "Gītā 2.11"],
      tags: ["Method of teaching", "Free will", "Surrender", "Devotion"]
    },

    {
      n: "67-71", topic: 9, speaker: "Kṛṣṇa",
      dev: "इदं ते नातपस्काय नाभक्ताय कदाचन ।\nन चाशुश्रूषवे वाच्यं न च मां योऽभ्यसूयति ॥\nय इदं परमं गुह्यं मद्भक्तेष्वभिधास्यति ।\nभक्तिं मयि परां कृत्वा मामेवैष्यत्यसंशयः ॥\nन च तस्मान्मनुष्येषु कश्चिन्मे प्रियकृत्तमः ।\nभविता न च मे तस्मादन्यः प्रियतरो भुवि ॥\nअध्येष्यते च य इमं धर्म्यं संवादमावयोः ।\nज्ञानयज्ञेन तेनाहमिष्टः स्यामिति मे मतिः ॥\nश्रद्धावाननसूयश्च शृणुयादपि यो नरः ।\nसोऽपि मुक्तः शुभाँल्लोकान्प्राप्नुयात्पुण्यकर्मणाम् ॥",
      iast: "idaṁ te nātapaskāya nābhaktāya kadācana\nna cāśuśrūṣave vācyaṁ na ca māṁ yo'bhyasūyati\nya idaṁ paramaṁ guhyaṁ madbhakteṣvabhidhāsyati\nbhaktiṁ mayi parāṁ kṛtvā māmevaiṣyatyasaṁśayaḥ\nna ca tasmānmanuṣyeṣu kaścinme priyakṛttamaḥ\nbhavitā na ca me tasmādanyaḥ priyataro bhuvi\nadhyeṣyate ca ya imaṁ dharmyaṁ saṁvādamāvayoḥ\njñānayajñena tenāhamiṣṭaḥ syāmiti me matiḥ\nśraddhāvānanasūyaśca śṛṇuyādapi yo naraḥ\nso'pi muktaḥ śubhāṁllokānprāpnuyātpuṇyakarmaṇām",
      tr: "This is not to be spoken by you to one devoid of austerity, not devoted, who does not render service or speaks ill of Me. He who shall teach this supreme secret to My devotees, having shown the greatest devotion to Me alone shall doubtless come to Me. There is none among men who does dearer service to Me than he nor shall there be another in the world dearer to Me than he. And he who shall study this sacred dialogue of ours, by him I am worshipped by jñāna yajña sacrifice of wisdom; such is My view. And even the man who listens imbued with śraddhā faith, free from malice and liberated, he too shall attain the worlds of those of meritorious deeds.",
      gist: "Four grades of engagement — teaching, studying, listening — and each has its own result.",
      points: [
        { k: "concept", t: "[[hl]]The Lord emphasises the importance of communicating His message. Both teacher and taught evolve spiritually and free themselves from delusion.[[/hl]]" },
        { k: "concept", t: "[[hl]]The four disqualifications named in verse 67 are precise: without austerity, without devotion, without willingness to serve, and given to speaking ill.[[/hl]] They describe someone who cannot receive rather than someone forbidden to." },
        { k: "concept", t: "[[hl]]Merely studying the dialogue is itself worship by {{sk}}jñāna yajña{{/sk}}, the sacrifice of wisdom — the highest of the twelve yajñas of Chapter 4.[[/hl]] And even listening with śraddhā and without malice carries its own benefit." }
      ],
      terms: ["atapaska", "abhakta", "jñāna yajña", "śraddhāvān", "anasūya"],
      refs: ["Gītā 4.33", "Gītā 9.1"],
      tags: ["Teacher–student", "Yajña", "Śraddhā", "Guru–śiṣya paramparā"]
    },
    {
      n: "72-73", topic: 9, speaker: "Kṛṣṇa / Arjuna",
      dev: "कच्चिदेतच्छ्रुतं पार्थ त्वयैकाग्रेण चेतसा ।\nकच्चिदज्ञानसम्मोहः प्रनष्टस्ते धनञ्जय ॥\nनष्टो मोहः स्मृतिर्लब्धा त्वत्प्रसादान्मयाच्युत ।\nस्थितोऽस्मि गतसन्देहः करिष्ये वचनं तव ॥",
      iast: "kaccidetacchrutaṁ pārtha tvayaikāgreṇa cetasā\nkaccidajñānasammohaḥ pranaṣṭaste dhanañjaya\nnaṣṭo mohaḥ smṛtirlabdhā tvatprasādānmayācyuta\nsthito'smi gatasandehaḥ kariṣye vacanaṁ tava",
      tr: "Has this been heard by you with single-pointed mind O Pārtha? Has the deep delusion of ignorance been destroyed O Dhanañjaya? My delusion is destroyed and understanding restored by your grace O Acyuta, I am firm, with doubt dispelled I will do your bidding.",
      gist: "Smṛtir labdhā — 'memory regained'. Nothing was learnt; something was recovered.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Smṛtiḥ labdhā{{/sk}} literally 'memory has been regained' — not knowledge acquired but recollection restored.[[/hl]] The Self was never absent; the delusion had merely obscured it, exactly as 15.15 states that memory, knowledge and their loss all emanate from the Self." },
        { k: "concept", t: "[[hl]]Kṛṣṇa's question is a teacher's final check — has it been heard *with single-pointed mind*?[[/hl]] Not whether it was heard, but whether it was received." },
        { k: "note", t: "[[hl]]{{sk}}Kariṣye vacanaṁ tava{{/sk}} 'I will do your bidding' — the whole crisis of Chapter 1, where Arjuna cast away his bow, closes in four words.[[/hl]]" }
      ],
      terms: ["smṛti", "gatasandeha", "moha", "acyuta", "ekāgra"],
      refs: ["Gītā 1.47", "Gītā 15.15", "Gītā 2.7"],
      tags: ["Teacher–student", "Realisation", "Discrimination"]
    },

    {
      n: "74-76", topic: 10, speaker: "Sañjaya",
      dev: "इत्यहं वासुदेवस्य पार्थस्य च महात्मनः ।\nसंवादमिममश्रौषमद्भुतं रोमहर्षणम् ॥\nव्यासप्रसादाच्छ्रुतवानेतद्गुह्यमहं परम् ।\nयोगं योगेश्वरात्कृष्णात्साक्षात्कथयतः स्वयम् ॥\nराजन्संस्मृत्य संस्मृत्य संवादमिममद्भुतम् ।\nकेशवार्जुनयोः पुण्यं हृष्यामि च मुहुर्मुहुः ॥",
      iast: "ityahaṁ vāsudevasya pārthasya ca mahātmanaḥ\nsaṁvādamimamaśrauṣamadbhutaṁ romaharṣaṇam\nvyāsaprasādācchrutavānetadguhyamahaṁ param\nyogaṁ yogeśvarātkṛṣṇātsākṣātkathayataḥ svayam\nrājansaṁsmṛtya saṁsmṛtya saṁvādamimamadbhutam\nkeśavārjunayoḥ puṇyaṁ hṛṣyāmi ca muhurmuhuḥ",
      tr: "Thus have I heard this wonderful dialogue between enlightened Vāsudeva and Pārtha which makes the hair stand on end. By the grace of Vyāsa have I heard this secret, the supreme yoga declared directly by the Lord of yoga, Kṛṣṇa Himself. O king, remembering again and again this wonderful and holy dialogue between Keśava and Arjuna, I rejoice again and again.",
      gist: "Sañjaya bows first to Vyāsa — the lineage acknowledged before the ecstasy.",
      points: [
        { k: "concept", t: "[[hl]]Sañjaya bows in gratitude to Vyāsa, whose grace enabled him to hear the holy dialogue.[[/hl]] The acknowledgement of the preceptor before the celebration is itself the tradition the Gītā has been teaching." },
        { k: "concept", t: "[[hl]]{{sk}}Saṁsmṛtya saṁsmṛtya{{/sk}} and {{sk}}muhur muhuḥ{{/sk}} — 'again and again' twice over. The joy is not in the hearing but in the recollection[[/hl]], which is the whole case for {{sk}}manana{{/sk}}, reflection, made at 3.33." },
        { k: "note", t: "[[hl]]Sañjaya's reverence held from the very beginning — he called the chariot 'best of chariots' at 1.24, a transferred epithet born of being overawed[[/hl]] — and it closes the text here." }
      ],
      terms: ["saṁvāda", "vyāsaprasāda", "yogeśvara", "romaharṣaṇa"],
      refs: ["Gītā 1.24", "Gītā 3.33"],
      tags: ["Guru–śiṣya paramparā", "Devotion", "Method of teaching"]
    },
    {
      n: "77-78", topic: 10, speaker: "Sañjaya",
      dev: "तच्च संस्मृत्य संस्मृत्य रूपमत्यद्भुतं हरेः ।\nविस्मयो मे महान् राजन्हृष्यामि च पुनः पुनः ॥\nयत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः ।\nतत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥",
      iast: "tacca saṁsmṛtya saṁsmṛtya rūpamatyadbhutaṁ hareḥ\nvismayo me mahān rājanhṛṣyāmi ca punaḥ punaḥ\nyatra yogeśvaraḥ kṛṣṇo yatra pārtho dhanurdharaḥ\ntatra śrīrvijayo bhūtirdhruvā nītirmatirmama",
      tr: "And remembering again and again that most wonderful form of Hari, great is my wonder O king, and I rejoice again and again. Wherever Kṛṣṇa the Lord of yoga is and Pārtha the archer is, there arises prosperity, victory, glory and sound policy; that is my conviction.",
      gist: "The last verse names the two conditions together — and neither works without the other.",
      points: [
        { k: "concept", t: "[[hl]]The final verse pairs {{sk}}Yogeśvara{{/sk}} Kṛṣṇa, the Lord of yoga, with {{sk}}dhanurdhara{{/sk}} Pārtha, the wielder of the bow — knowledge and action, the Self and the effort.[[/hl]] Where both are present, four things follow: prosperity, victory, glory and sound policy." },
        { k: "concept", t: "[[hl]]That is the Gītā's whole conclusion restated as a formula. Kṛṣṇa alone is the ideal without the instrument; Arjuna alone is the instrument without the ideal. Together they produce success in the world and peace within.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Matir mama{{/sk}} 'that is my conviction' — Sañjaya ends not by reporting but by asserting.[[/hl]] The listener has become a witness who now testifies." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे मोक्षसंन्यासयोगो नाम अष्टादशोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the eighteenth chapter entitled 'The Yoga of Liberation through Renunciation'.\n\n[[hl]]॥ ॐ तत् सत् ॥[[/hl]]"
        }
      ],
      terms: ["yogeśvara", "dhanurdhara", "śrī", "vijaya", "bhūti", "nīti"],
      refs: ["Upaniṣads", "Gītā 2.50"],
      tags: ["Ideal", "Karma yoga", "Realisation", "Work & vocation"]
    }
  ]
};
