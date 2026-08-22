/* ============================================================
   Bhagavad Gītā — Chapter 9 : Rāja Vidyā Rāja Guhya Yoga
   Study notes distilled from Swami A. Parthasarathy's commentary.
   Data contract documented in ch01.js
============================================================ */

window.BGITA = window.BGITA || {};

window.BGITA[9] = {
  n: 9,
  title: "The Yoga of Royal Knowledge and Royal Secret",
  devTitle: "राजविद्याराजगुह्ययोगः",
  iastTitle: "Rājavidyārājaguhyayogaḥ",
  verseCount: 34,

  intro: [
    "The knowledge here is called royal because [[hl]]it is the knowledge that illumines all other knowledge[[/hl]] — the Knowing-principle by which you know both what you know and what you do not know. And it is called a secret because, though nearer than anything else, [[hl]]you know your body, mind and intellect but you do not know your Self[[/hl]].",
    "Verses 4 to 10 form one of the most carefully constructed passages in the Gītā. Kṛṣṇa states that all beings dwell in Him and He does not dwell in them; then that beings do *not* dwell in Him either; then that He animates prakṛti; then that He merely presides while prakṛti does the work. [[hl]]The apparent contradictions are deliberate — a teaching method called {{sk}}Arundhatī Nyāya{{/sk}}[[/hl]], leading the student to a subtle truth by stages.",
    "The chapter's centre is verse 22 — [[hl]]the {{sk}}yoga-kṣema{{/sk}} verse, virtually the geometric centre of the Bhagavad Gītā[[/hl]], where God promises the seeker both the attaining and the preserving. It closes with the most encouraging passage in the text: [[hl]]what matters is not where you stand but which direction you are facing[[/hl]]."
  ],

  topics: [
    { t: "Self pervades the world", r: "1–10" },
    { t: "The deluded disregard Self, the wise glorify and seek Self", r: "11–19" },
    { t: "One attains what one strives for", r: "20–28" },
    { t: "Dedicated effort leads seekers, even the unrighteous, to Self-realisation", r: "29–34" }
  ],

  verses: [
    {
      n: 1, topic: 1, speaker: "Kṛṣṇa",
      dev: "इदं तु ते गुह्यतमं प्रवक्ष्याम्यनसूयवे ।\nज्ञानं विज्ञानसहितं यज्ज्ञात्वा मोक्ष्यसेऽशुभात् ॥",
      iast: "idaṁ tu te guhyatamaṁ pravakṣyāmyanasūyave\njñānaṁ vijñānasahitaṁ yajjñātvā mokṣyase'śubhāt",
      tr: "To you who does not cavil, verily, I shall declare the greatest secret — knowledge together with wisdom — which having known you shall be free from evil.",
      gist: "Three loaded words: uncarping, secret, and evil.",
      points: [
        { k: "concept", t: "[[hl]]Carping at knowledge is an impediment to learning.[[/hl]] Those who cavil, find fault, or even doubt the validity of the scripture do not qualify — their minds remain agitated with doubt and indecision, and an agitated mind impedes understanding of any subject." },
        { k: "concept", t: "[[hl]]A 'secret' is simply something unknown. Since the knowledge of Self is unknown, it is rightly called a secret.[[/hl]] Some interpreters take the word literally and keep this sacred knowledge away from devoted souls who thirst for it." },
        { k: "concept", t: "[[hl]]'Evil' ({{sk}}aśubha{{/sk}}) here means vāsanās or desires, which produce mental agitation and sorrow.[[/hl]] Freedom from them is freedom from agitation." }
      ],
      terms: ["guhyatama", "anasūya", "aśubha", "vāsanā"],
      refs: ["Gītā 2.51"],
      tags: ["Teacher–student", "Knowledge & wisdom", "Vāsanā"]
    },
    {
      n: 2, topic: 1, speaker: "Kṛṣṇa",
      dev: "राजविद्या राजगुह्यं पवित्रमिदमुत्तमम् ।\nप्रत्यक्षावगमं धर्म्यं सुसुखं कर्तुमव्ययम् ॥",
      iast: "rājavidyā rājaguhyaṁ pavitramidamuttamam\npratyakṣāvagamaṁ dharmyaṁ susukhaṁ kartumavyayam",
      tr: "The royal knowledge, the royal secret, the supreme purifier is this, directly realisable, righteous, very easy to practise, imperishable.",
      gist: "'Very easy to practise' — and the reason given is that your conscience is already on that side.",
      points: [
        { k: "concept", t: "[[hl]]Royal means the highest and noblest of all knowledges — the absolute knowledge which illumines all other knowledge.[[/hl]] The Self is the pure Awareness which makes you aware of objects, the pure Consciousness which makes you conscious of your perceptions, emotions and thoughts and of your three states. [[hl]]It is the Knowing-principle with which you know both what you know and what you do not know.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Pavitram{{/sk}} the supreme purifier: desires stain the Self like oxide stains a brass pot. The knowledge of Self acts like brass polish — it removes the stain and restores the Self's glory.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Susukhaṁ kartum{{/sk}} 'very easy to practise' — because your conscience already directs you towards the Self and guides you on the righteous path.[[/hl]] By contrast, material and sensual activity has to work *against* the constraints of your own conscience, which is why the mundane path is riddled with worry, anxiety, stress and strain." },
        { k: "concept", t: "[[hl]]{{sk}}Pratyakṣāvagamam{{/sk}} directly realisable — and therefore not delegable.[[/hl]] A guru can help only vicariously; you must experience the Truth on your own. But once experienced it is permanent — you never fall back to mortality." }
      ],
      terms: ["rājavidyā", "rājaguhya", "pavitra", "pratyakṣāvagama", "susukha", "avyaya"],
      refs: ["Gītā 4.10"],
      tags: ["Knowledge & wisdom", "Conscience", "Self-effort", "Sādhanā"]
    },
    {
      n: 3, topic: 1, speaker: "Kṛṣṇa",
      dev: "अश्रद्दधानाः पुरुषा धर्मस्यास्य परन्तप ।\nअप्राप्य मां निवर्तन्ते मृत्युसंसारवर्त्मनि ॥",
      iast: "aśraddadhānāḥ puruṣā dharmasyāsya parantapa\naprāpya māṁ nivartante mṛtyusaṁsāravartmani",
      tr: "O Parantapa, men devoid of śraddhā (faith) in this dharma (supreme Knowledge), without attaining Me, return to the path of the mortal world.",
      gist: "The mortal round described from inside a single lifetime, not across many.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Śraddhā{{/sk}} means not only your mind's devotion to the Self but also your intellect's careful reflection and absorption of the knowledge[[/hl]] until you become one with it." },
        { k: "concept", t: "[[hl]]The cycle operates within one life as much as across lives: when childhood dies adolescence is born; when adolescence dies adulthood is born; adulthood yields to old age; old age to reincarnation.[[/hl]] There can be no birth without death nor death without birth." }
      ],
      terms: ["śraddhā", "saṁsāra", "parantapa", "dharma"],
      refs: ["Gītā 3.31"],
      tags: ["Śraddhā", "Reincarnation", "Intellect"]
    },
    {
      n: 4, topic: 1, speaker: "Kṛṣṇa",
      dev: "मया ततमिदं सर्वं जगदव्यक्तमूर्तिना ।\nमत्स्थानि सर्वभूतानि न चाहं तेष्ववस्थितः ॥",
      iast: "mayā tatamidaṁ sarvaṁ jagadavyaktamūrtinā\nmatsthāni sarvabhūtāni na cāhaṁ teṣvavasthitaḥ",
      tr: "All this world is pervaded by Me in the unmanifested form; all beings dwell in Me and I do not dwell in them.",
      gist: "The ghost and the post — the substratum does not depend on what is superimposed upon it.",
      points: [
        { k: "story", t: "[[hl]]A deluded child superimposes a ghost upon a post in the dark. The post is the substratum of the ghost and pervades every part of it. The ghost's existence depends upon the post — but the post's existence does not depend upon the ghost. The post exists even without the ghost.[[/hl]]" },
        { k: "concept", t: "[[hl]]Similarly Brahman exists without the world, but the world's existence depends upon Brahman.[[/hl]] Hence: all beings exist in Me, but I do not exist in them." },
        { k: "story", t: "[[hl]]Or: the ocean is the source of waves. Waves exist in the ocean but the ocean does not exist in them. There can be no waves without the ocean, but the ocean can remain without waves.[[/hl]]" }
      ],
      terms: ["avyaktamūrti", "adhyāsa", "brahman"],
      refs: [],
      tags: ["Substratum", "Brahman", "Māyā", "Symbolism"]
    },
    {
      n: 5, topic: 1, speaker: "Kṛṣṇa",
      dev: "न च मत्स्थानि भूतानि पश्य मे योगमैश्वरम् ।\nभूतभृन्न च भूतस्थो ममात्मा भूतभावनः ॥",
      iast: "na ca matsthāni bhūtāni paśya me yogamaiśvaram\nbhūtabhṛnna ca bhūtastho mamātmā bhūtabhāvanaḥ",
      tr: "Nor do beings dwell in Me; behold My divine yoga! Bringing forth and supporting beings, My Self does not dwell in them.",
      gist: "A deliberate contradiction of the previous verse — and the contradiction is the teaching.",
      points: [
        { k: "concept", t: "[[hl]]Verse 4 said beings exist in Brahman. This verse denies it. The deliberate contradiction further confirms the non-existence of beings.[[/hl]]" },
        { k: "concept", t: "[[hl]]The 'existence of beings' admitted in verse 4 has only an illusory appearance to the eyes of the deluded. Beings do not actually exist. Brahman alone exists.[[/hl]] The Enlightened One experiences this directly." },
        { k: "story", t: "[[hl]]Just as the dream world folds back into its source, the waker's mind. The one waker's mind brings forth and supports the entire pluralistic dream world — but while dreaming you see no connection between the two.[[/hl]] Only on waking do you understand that your mind alone projected it." }
      ],
      terms: ["bhūtabhṛt", "bhūtastha", "bhūtabhāvana", "aiśvara yoga"],
      refs: ["Gītā 9.4"],
      tags: ["Māyā", "Brahman", "Three states of consciousness", "Method of teaching"]
    },
    {
      n: 6, topic: 1, speaker: "Kṛṣṇa",
      dev: "यथाकाशस्थितो नित्यं वायुः सर्वत्रगो महान् ।\nतथा सर्वाणि भूतानि मत्स्थानीत्युपधारय ॥",
      iast: "yathākāśasthito nityaṁ vāyuḥ sarvatrago mahān\ntathā sarvāṇi bhūtāni matsthānītyupadhāraya",
      tr: "As the mighty wind moving everywhere rests ever in space even so know that all beings rest in Me.",
      gist: "Space accommodates the wind without being disturbed by it.",
      points: [
        { k: "concept", t: "[[hl]]Space is the subtlest of the five elements, and the other four rest in it. In the medium of space the winds move — and even as it accommodates them, space remains unaffected.[[/hl]]" },
        { k: "concept", t: "[[hl]]The supreme Reality is subtler still, even subtler than space, and therefore accommodates everything. All beings exist in Brahman, but Brahman is never contaminated by their presence.[[/hl]]" }
      ],
      terms: ["ākāśa", "vāyu", "pañca mahābhūta"],
      refs: ["Gītā 2.23"],
      tags: ["Brahman", "Five elements", "Symbolism", "Substratum"]
    },
    {
      n: 7, topic: 1, speaker: "Kṛṣṇa",
      dev: "सर्वभूतानि कौन्तेय प्रकृतिं यान्ति मामिकाम् ।\nकल्पक्षये पुनस्तानि कल्पादौ विसृजाम्यहम् ॥",
      iast: "sarvabhūtāni kaunteya prakṛtiṁ yānti māmikām\nkalpakṣaye punastāni kalpādau visṛjāmyaham",
      tr: "O Kaunteya, at the end of a kalpa (time-cycle) all beings enter My prakṛti (nature); at the beginning of a kalpa I bring them forth again.",
      gist: "The cosmic phenomenon repeats exactly as day and night do in a single life.",
      points: [
        { k: "concept", t: "[[hl]]The macrocosmic emanation and dissolution takes place after each passes through billions of years — and it repeats exactly as day and night follow each other in this world.[[/hl]] At daytime an individual's nature is manifested; at night it returns to its unmanifest form." },
        { k: "note", t: "[[hl]]A kalpa is a thousand Mahāyugas — 4.32 billion terrestrial years — being one day of Lord Brahmā, with an equal night.[[/hl]] The four yugas: Satya 1,728,000; Tretā 1,296,000; Dvāpara 864,000; Kali 432,000 years." }
      ],
      terms: ["kalpa", "prakṛti", "mahāyuga", "pralaya"],
      refs: ["Gītā 8.17", "Gītā 8.18"],
      tags: ["Cosmology", "Manifest & unmanifest", "Time & space"]
    },
    {
      n: 8, topic: 1, speaker: "Kṛṣṇa",
      dev: "प्रकृतिं स्वामवष्टभ्य विसृजामि पुनः पुनः ।\nभूतग्राममिमं कृत्स्नमवशं प्रकृतेर्वशात् ॥",
      iast: "prakṛtiṁ svāmavaṣṭabhya visṛjāmi punaḥ punaḥ\nbhūtagrāmamimaṁ kṛtsnamavaśaṁ prakṛtervaśāt",
      tr: "Animating My own prakṛti (nature) I bring forth again and again all this multitude of beings, helpless by the force of prakṛti.",
      gist: "The rope and the snake — and the crucial move is locating the potential for illusion in the rope itself.",
      points: [
        { k: "story", t: "[[hl]]A bucket of water produces no waves. Nor does a pond. But an ocean of water automatically produces them — that is the ocean's nature ({{sk}}prakṛti{{/sk}}).[[/hl]] The ocean can rightly say that waves emanate from it helplessly, over and over." }
      ],
      calls: [
        {
          k: "story", label: "Illustration — the rope and the snake",
          t: "Imagine a rope mistaken for a snake. [[hl]]The misapprehension arises because of the *non*-apprehension of the rope.[[/hl]] When you do not apprehend the rope as a rope, that non-apprehension becomes the cause of several misapprehensions — you could mistake it for a snake or any other creature.\n\n[[hl]]So the rope can declare that the potential for non-apprehension lies in it. As long as a rope exists, one may fail to apprehend it as a rope. That potential is its nature — its {{sk}}prakṛti{{/sk}}.[[/hl]]\n\nSimilarly, [[hl]]the possibility of non-apprehension of Brahman lies in Brahman Itself, and Brahman declares that non-apprehension as Its own prakṛti.[[/hl]] The kaleidoscopic patterns of beings appearing in the world are mere misapprehensions of Brahman. [[hl]]They last as long as you do not apprehend Brahman — the moment you do, all misapprehensions disappear and the worlds vanish.[[/hl]]"
        }
      ],
      terms: ["prakṛti", "avaśa", "bhūtagrāma", "adhyāsa"],
      refs: [],
      tags: ["Māyā", "Brahman", "Symbolism", "Ignorance"]
    },
    {
      n: 9, topic: 1, speaker: "Kṛṣṇa",
      dev: "न च मां तानि कर्माणि निबध्नन्ति धनञ्जय ।\nउदासीनवदासीनमसक्तं तेषु कर्मसु ॥",
      iast: "na ca māṁ tāni karmāṇi nibadhnanti dhanañjaya\nudāsīnavadāsīnamasaktaṁ teṣu karmasu",
      tr: "Nor do these acts, O Dhanañjaya, bind Me, remaining like one unconcerned and unattached to those acts.",
      gist: "The ocean is unaffected by the rise and fall of its own waves.",
      points: [
        { k: "concept", t: "[[hl]]'These acts' refers to the emanation and dissolution of beings. Brahman remains neutral and unaffected by their birth and death — just as the ocean is unaffected by the rise and fall of waves.[[/hl]] Waves are born in the ocean, exist in it and die in it, and the ocean remains just the same." },
        { k: "concept", t: "[[hl]]The verse subtly suggests that seekers turn their focus from the world to Brahman. Identify with the Self and you too become neutral and unaffected by the trials of the world — a {{sk}}sākṣī{{/sk}}, a witness of all that happens here.[[/hl]]" },
        { k: "note", t: "{{sk}}Dhanañjaya{{/sk}} 'winner of wealth' — [[hl]]Kṛṣṇa is appealing to Arjuna to win *this* colossal wealth[[/hl]]." }
      ],
      terms: ["udāsīna", "asakta", "sākṣī", "dhanañjaya"],
      refs: ["Gītā 4.14"],
      tags: ["Witness", "Detachment", "Actionlessness", "Names as meaning"]
    },
    {
      n: 10, topic: 1, speaker: "Kṛṣṇa",
      dev: "मयाध्यक्षेण प्रकृतिः सूयते सचराचरम् ।\nहेतुनानेन कौन्तेय जगद्विपरिवर्तते ॥",
      iast: "mayādhyakṣeṇa prakṛtiḥ sūyate sacarācaram\nhetunānena kaunteya jagadviparivartate",
      tr: "By Me presiding, prakṛti (nature) produces the moving and unmoving; because of this O Kaunteya, the world revolves.",
      gist: "Arundhatī Nyāya — how a teacher points out a tiny star by stages.",
      points: [
        { k: "concept", t: "Trace the development across four verses. [[hl]]Verses 7–8: I generate beings at the beginning of the kalpa and dissolve them at the end, prakṛti being only My instrument. Verse 9: I animate prakṛti to bring about creation and destruction, and remain neutral. Verse 10: I merely preside, and prakṛti is responsible for this world.[[/hl]]" },
        { k: "concept", t: "[[hl]]The responsibility has been shifted, stage by stage, until Brahman stands entirely apart from the phenomenal world.[[/hl]] That is the point being instilled." }
      ],
      calls: [
        {
          k: "story", label: "Arundhatī Nyāya — the method",
          t: "[[hl]]This technique of instilling subtle knowledge through easy steps is called {{sk}}Arundhatī Nyāya{{/sk}}.[[/hl]]\n\n[[hl]]A husband points out a tiny star called Arundhatī to his bride in stages, using the branch of a tree as a pointer[[/hl]] — first the branch, then a bright star near it, then a fainter one, until the eye finally rests on the tiny star itself.\n\nKṛṣṇa adopts exactly this method here to instil the subtle knowledge that [[hl]]Brahman is a silent witness of all that happens[[/hl]]."
        }
      ],
      terms: ["adhyakṣa", "prakṛti", "carācara", "arundhatī nyāya"],
      refs: ["Gītā 9.7", "Gītā 9.8", "Gītā 9.9"],
      tags: ["Method of teaching", "Witness", "Actionlessness", "Brahman"]
    },

    {
      n: 11, topic: 2, speaker: "Kṛṣṇa",
      dev: "अवजानन्ति मां मूढा मानुषीं तनुमाश्रितम् ।\nपरं भावमजानन्तो मम भूतमहेश्वरम् ॥",
      iast: "avajānanti māṁ mūḍhā mānuṣīṁ tanumāśritam\nparaṁ bhāvamajānanto mama bhūtamaheśvaram",
      tr: "Fools disregard Me dwelling in the human form, not knowing My supreme nature, the great Lord of beings.",
      gist: "The disregard is not of a person but of the Divinity already housed in every human being.",
      points: [
        { k: "concept", t: "[[hl]]People do not recognise the supreme Architect of the cosmic phenomenon. Deluded of the Self, they sink into the quagmire of perceptions, emotions and thoughts.[[/hl]]" },
        { k: "concept", t: "[[hl]]The 'human form' is not Kṛṣṇa's body but the Divinity indwelling every human being.[[/hl]] To disregard it is to overlook what one already is." }
      ],
      terms: ["mūḍha", "tanu", "bhūtamaheśvara"],
      refs: ["Gītā 7.24"],
      tags: ["Ignorance", "Self / Ātman", "Human potential"]
    },
    {
      n: 12, topic: 2, speaker: "Kṛṣṇa",
      dev: "मोघाशा मोघकर्माणो मोघज्ञाना विचेतसः ।\nराक्षसीमासुरीं चैव प्रकृतिं मोहिनीं श्रिताः ॥",
      iast: "moghāśā moghakarmāṇo moghajñānā vicetasaḥ\nrākṣasīmāsurīṁ caiva prakṛtiṁ mohinīṁ śritāḥ",
      tr: "Of vain hopes, of vain actions, of vain knowledge, senseless, they verily are possessed of the delusive prakṛti (nature) of rākṣasas and asuras.",
      gist: "Vain at all three levels — hopes, actions, knowledge — because none of them is directed anywhere real.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Mogha{{/sk}} 'vain' is applied three times, to hopes, actions and knowledge — covering mind, body and intellect.[[/hl]] Nothing is wrong with the faculties; everything is wrong with the direction." },
        { k: "note", t: "[[hl]]These deluded people live a purposeless life of vain hopes and aspirations.[[/hl]] The {{sk}}āsura{{/sk}} nature named here is expounded fully in Chapter 16." }
      ],
      terms: ["moghāśā", "rākṣasa", "āsura", "mohinī prakṛti"],
      refs: ["Gītā 16.7"],
      tags: ["Ignorance", "Good & evil", "Desire"]
    },
    {
      n: "13-14", topic: 2, speaker: "Kṛṣṇa",
      dev: "महात्मानस्तु मां पार्थ दैवीं प्रकृतिमाश्रिताः ।\nभजन्त्यनन्यमनसो ज्ञात्वा भूतादिमव्ययम् ॥\nसततं कीर्तयन्तो मां यतन्तश्च दृढव्रताः ।\nनमस्यन्तश्च मां भक्त्या नित्ययुक्ता उपासते ॥",
      iast: "mahātmānastu māṁ pārtha daivīṁ prakṛtimāśritāḥ\nbhajantyananyamanaso jñātvā bhūtādimavyayam\nsatataṁ kīrtayanto māṁ yatantaśca dṛḍhavratāḥ\nnamasyantaśca māṁ bhaktyā nityayuktā upāsate",
      tr: "But Mahātmas (great souls), O Pārtha, possessed of My divine nature, worship Me with unwavering mind, having known Me to be the imperishable Source of beings. Always glorifying Me, striving, firm in vows, prostrating before Me with devotion, ever steadfast, they worship Me.",
      gist: "The counterpart to the previous verse — and here every faculty is engaged, not vain.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Kīrtayantaḥ{{/sk}} glorifying, {{sk}}yatantaḥ{{/sk}} striving, {{sk}}namasyantaḥ{{/sk}} prostrating — speech, effort and devotion together.[[/hl]] The wise engage the whole personality where the deluded waste all three." },
        { k: "concept", t: "[[hl]]{{sk}}Dṛḍhavrata{{/sk}} firm in vows and {{sk}}nityayukta{{/sk}} ever steadfast — the consistency that the deluded lack.[[/hl]] They strive all their lives until they realise the Self." }
      ],
      terms: ["mahātmā", "daivī prakṛti", "dṛḍhavrata", "nityayukta", "upāsanā"],
      refs: ["Gītā 9.12"],
      tags: ["Devotion", "Effort", "Worship", "Sādhanā"]
    },
    {
      n: 15, topic: 2, speaker: "Kṛṣṇa",
      dev: "ज्ञानयज्ञेन चाप्यन्ये यजन्तो मामुपासते ।\nएकत्वेन पृथक्त्वेन बहुधा विश्वतोमुखम् ॥",
      iast: "jñānayajñena cāpyanye yajanto māmupāsate\nekatvena pṛthaktvena bahudhā viśvatomukham",
      tr: "Yet others sacrificing by the yajña (sacrifice) of knowledge worship Me as one, as distinct and as manifold facing all directions.",
      gist: "Three modes of the sacrifice of knowledge — as one, as distinct, as manifold.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Ekatvena{{/sk}} as one — the non-dual vision that Brahman alone is. {{sk}}Pṛthaktvena{{/sk}} as distinct — worshipping the Lord as other than oneself. {{sk}}Bahudhā{{/sk}} as manifold — seeing Him in the endless variety facing all directions.[[/hl]]" },
        { k: "note", t: "[[hl]]{{sk}}Jñāna yajña{{/sk}}, the sacrifice of wisdom, was named at 4.33 as superior to the sacrifice of wealth[[/hl]] — here it appears as a mode of worship in its own right." }
      ],
      terms: ["jñāna yajña", "ekatva", "pṛthaktva", "viśvatomukha"],
      refs: ["Gītā 4.33"],
      tags: ["Yajña", "Worship", "Oneness", "Devotion"]
    },
    {
      n: "16-17", topic: 2, speaker: "Kṛṣṇa",
      dev: "अहं क्रतुरहं यज्ञः स्वधाहमहमौषधम् ।\nमन्त्रोऽहमहमेवाज्यमहमग्निरहं हुतम् ॥\nपिताहमस्य जगतो माता धाता पितामहः ।\nवेद्यं पवित्रमोङ्कार ऋक्साम यजुरेव च ॥",
      iast: "ahaṁ kraturahaṁ yajñaḥ svadhāhamahamauṣadham\nmantro'hamahamevājyamahamagnirahaṁ hutam\npitāhamasya jagato mātā dhātā pitāmahaḥ\nvedyaṁ pavitramoṅkāra ṛksāma yajureva ca",
      tr: "I am kratu (Vedic ritual), I am yajña (sacrifice), I am svadhā (ancestral offerings), I am auṣadha (medicinal herb), I am mantra (chant), I am ājya (clarified butter), I am agni (fire), I am huta (burnt offering). I am the father of this world, mother, sustainer, grandfather, that which is to be known, purifier, the syllable Om and also Ṛk, Sāma and Yajus.",
      gist: "Every element of the ritual and every relation of the family — Brahman is all of them.",
      points: [
        { k: "concept", t: "[[hl]]The first verse names every constituent of the ritual — the rite, the sacrifice, the offering, the herb, the chant, the ghee, the fire, the oblation.[[/hl]] The same move as 4.24, where the offering, the oblation, the fire and the offerer are all Brahman." },
        { k: "concept", t: "[[hl]]The second names every relation — father, mother, sustainer, grandfather — and then the objects of knowledge: the purifier, Om, and the three Vedas.[[/hl]] Nothing in ritual, family or scripture stands outside It." }
      ],
      terms: ["kratu", "svadhā", "auṣadha", "ājya", "huta", "om", "ṛk", "sāma", "yajus"],
      refs: ["Gītā 4.24", "Vedas"],
      tags: ["Brahman", "Yajña", "Immanence", "Om"]
    },
    {
      n: 18, topic: 2, speaker: "Kṛṣṇa",
      dev: "गतिर्भर्ता प्रभुः साक्षी निवासः शरणं सुहृत् ।\nप्रभवः प्रलयः स्थानं निधानं बीजमव्ययम् ॥",
      iast: "gatirbhartā prabhuḥ sākṣī nivāsaḥ śaraṇaṁ suhṛt\nprabhavaḥ pralayaḥ sthānaṁ nidhānaṁ bījamavyayam",
      tr: "The goal, supporter, Lord, witness, abode, shelter, friend, origin, dissolution, substratum, treasure-house, the imperishable seed.",
      gist: "Twelve pointers — and each names a different relation the Self bears to your experience.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Gatiḥ{{/sk}} Goal — the culmination of all human pursuit. {{sk}}Bhartā{{/sk}} Supporter — the 'I' behind every experience: I act, I perceive, I feel, I comprehend; I am the waker, the dreamer, the deep-sleeper.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Prabhuḥ{{/sk}} Lord — It enlivens the body to act, the mind to feel, the intellect to think. {{sk}}Sākṣī{{/sk}} Witness — like petrol in a car: responsible for movement, yet a mere witness, neutral to where the car goes or what it reaches.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Nivāsaḥ{{/sk}} Abode — as the mind is the abode of the dream world. {{sk}}Śaraṇam{{/sk}} Shelter — the harbour of peace where the restless mind finally rests. {{sk}}Suhṛt{{/sk}} Friend — because It supports everything you do, faithfully, whether good or bad.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Nidhānam{{/sk}} Treasure-house — the kingdom of heaven is within you, and you must find this priceless treasure. {{sk}}Bījam avyayam{{/sk}} Imperishable seed — all other seeds have a beginning and an end and perish; Brahman is the primeval cause which remains imperishable even after beings arise out of It.[[/hl]]" }
      ],
      terms: ["gati", "bhartā", "prabhu", "sākṣī", "nivāsa", "śaraṇa", "suhṛd", "nidhāna", "bīja"],
      refs: ["Gītā 5.29"],
      tags: ["Brahman", "Witness", "Substratum", "Self / Ātman"]
    },
    {
      n: 19, topic: 2, speaker: "Kṛṣṇa",
      dev: "तपाम्यहमहं वर्षं निगृह्णाम्युत्सृजामि च ।\nअमृतं चैव मृत्युश्च सदसच्चाहमर्जुन ॥",
      iast: "tapāmyahamahaṁ varṣaṁ nigṛhṇāmyutsṛjāmi ca\namṛtaṁ caiva mṛtyuśca sadasaccāhamarjuna",
      tr: "I give heat, I withhold and send forth rain; I am immortality as well as death, being and non-being, O Arjuna.",
      gist: "Both members of every pair — the changeless substratum and the changing world alike.",
      points: [
        { k: "concept", t: "[[hl]]Brahman imparts heat through the sun, causing water vapour to rise; by withdrawing heat the vapour condenses into clouds and rain falls. Brahman thus controls the entire process.[[/hl]]" },
        { k: "concept", t: "[[hl]]Mortality represents change, and the chain is unbroken: the flower dies, the fruit is born; the fruit dies, the seed is born; the seed dies, the tree is born.[[/hl]] Brahman is the substratum on which these changes occur — [[hl]]and so comprises both the changeless substratum and the changing phenomena.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Sat{{/sk}} the supreme unmanifest Being and {{sk}}asat{{/sk}} the manifest world[[/hl]] — from the unmanifest Reality arises this world of insentient matter and sentient creatures." }
      ],
      terms: ["amṛta", "mṛtyu", "sat", "asat"],
      refs: ["Gītā 2.16"],
      tags: ["Brahman", "Real & unreal", "Pairs of opposites", "Substratum"]
    },

    {
      n: 20, topic: 3, speaker: "Kṛṣṇa",
      dev: "त्रैविद्या मां सोमपाः पूतपापा\nयज्ञैरिष्ट्वा स्वर्गतिं प्रार्थयन्ते ।\nते पुण्यमासाद्य सुरेन्द्रलोक-\nमश्नन्ति दिव्यान्दिवि देवभोगान् ॥",
      iast: "traividyā māṁ somapāḥ pūtapāpā\nyajñairiṣṭvā svargatiṁ prārthayante\nte puṇyamāsādya surendralokam\naśnanti divyāndivi devabhogān",
      tr: "The knowers of the three Vedas, drinkers of soma (herbal juice), purified of pāpas (sins), worshipping Me by yajñas (sacrifices), pray for passage to heaven, they, reaching the holy world of the lord of the gods enjoy the divine pleasures of the gods in heaven.",
      gist: "A sharp ridicule of unintelligent worship — using religion to gain limited goals.",
      points: [
        { k: "concept", t: "[[hl]]The three types of human pursuit: selfish, unselfish and selfless.[[/hl]] Selfish people satisfy egocentric desires and remain agitated and sorrow-ridden. The unselfish pursue a higher goal and gain mental peace. The selfless seek the Self alone and gain eternal bliss." },
        { k: "concept", t: "[[hl]]These verses ridicule unintelligent worship where seekers use religion for gaining limited goals. Such worshippers follow the letter and not the spirit of the scripture[[/hl]] — they learn the three Vedas, the highest spiritual literature, without absorbing the essence, and relegate religion to mechanical ritual." },
        { k: "concept", t: "[[hl]]{{sk}}Pāpa{{/sk}} means mental agitation caused by negative action. An action per se cannot be classified as sinful — only when it produces regret and remorse does it become so. {{sk}}Puṇya{{/sk}} is the beneficial effect of an action performed for a higher cause.[[/hl]]" }
      ],
      terms: ["traividyā", "soma", "puṇya", "pāpa", "svarga", "indra"],
      refs: ["Vedas"],
      tags: ["Ritual vs value", "Worship", "Sin", "Heaven & hell"]
    },
    {
      n: 21, topic: 3, speaker: "Kṛṣṇa",
      dev: "ते तं भुक्त्वा स्वर्गलोकं विशालं\nक्षीणे पुण्ये मर्त्यलोकं विशन्ति ।\nएवं त्रयीधर्ममनुप्रपन्ना\nगतागतं कामकामा लभन्ते ॥",
      iast: "te taṁ bhuktvā svargalokaṁ viśālaṁ\nkṣīṇe puṇye martyalokaṁ viśanti\nevaṁ trayīdharmamanuprapannā\ngatāgataṁ kāmakāmā labhante",
      tr: "They, having enjoyed that vast world of heaven, their puṇya (merit) exhausted, enter the world of mortals; thus abiding by the injunctions of the three (Vedas), desiring objects of desires, they attain the state of going and coming.",
      gist: "Gatāgatam — 'going and coming'. Merit buys a return ticket, not a destination.",
      points: [
        { k: "concept", t: "The three classifications stated plainly: [[hl]]actions prompted by selfish desires result in {{sk}}pāpa{{/sk}}, causing agitation and sorrow. Actions prompted by unselfish desires result in {{sk}}puṇya{{/sk}}, merit deserving the pleasures of heaven. Desireless actions lead to Self-realisation.[[/hl]]" },
        { k: "concept", t: "[[hl]]Those in the second category observe scriptural injunctions mechanically to fulfil particular desires. The desires point to the welfare of the larger society — but they gain merit, not immortality.[[/hl]] Hence they return to the mortal cycle." }
      ],
      terms: ["puṇya", "gatāgata", "kāmakāma", "trayīdharma", "martyaloka"],
      refs: ["Gītā 9.20"],
      tags: ["Reincarnation", "Ritual vs value", "Desire", "Heaven & hell"]
    },
    {
      n: 22, topic: 3, speaker: "Kṛṣṇa",
      dev: "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥",
      iast: "ananyāścintayanto māṁ ye janāḥ paryupāsate\nteṣāṁ nityābhiyuktānāṁ yogakṣemaṁ vahāmyaham",
      tr: "To those persons who worship Me thinking of nothing else, to those ever seeking union I grant them yoga (union) and kṣema (supreme bliss).",
      gist: "Virtually the geometric centre of the Bhagavad Gītā — and the promise has three readings.",
      points: [
        { k: "concept", t: "[[hl]]This verse is virtually the geometric centre of the Bhagavad Gītā, reputed as one of the celebrated verses where God promises human beings the final merger with His immortal Being.[[/hl]]" },
        { k: "concept", t: "[[hl]]Reading 1 — the general sense: {{sk}}yoga{{/sk}} is gaining that which you do not possess; {{sk}}kṣema{{/sk}} is preserving what you have gained.[[/hl]]" },
        { k: "concept", t: "[[hl]]Reading 2 — spiritual and material: yoga as spiritual Enlightenment and kṣema as success in the material world.[[/hl]] The verse serves either way, [[hl]]though its direction for spiritual Enlightenment overrides the material benefits.[[/hl]]" },
        { k: "concept", t: "[[hl]]Reading 3 — stages of the path: yoga as stability in the spiritual pursuit, being firmly established on the way to realisation; kṣema as the ultimate state of Realisation itself.[[/hl]] By unswerving thought you become more established in union, and by continuing you reach the supreme bliss." },
        { k: "note", t: "The conditions attached are exact: [[hl]]{{sk}}ananyāḥ{{/sk}} thinking of nothing else, {{sk}}nityābhiyuktānām{{/sk}} ever seeking union.[[/hl]] The promise is not to the occasional worshipper." }
      ],
      terms: ["yoga", "kṣema", "yogakṣema", "ananya", "nityābhiyukta"],
      refs: ["Gītā 2.45"],
      tags: ["Devotion", "Ideal", "Constant awareness", "Liberation"]
    },
    {
      n: 23, topic: 3, speaker: "Kṛṣṇa",
      dev: "येऽप्यन्यदेवता भक्ता यजन्ते श्रद्धयान्विताः ।\nतेऽपि मामेव कौन्तेय यजन्त्यविधिपूर्वकम् ॥",
      iast: "ye'pyanyadevatā bhaktā yajante śraddhayānvitāḥ\nte'pi māmeva kaunteya yajantyavidhipūrvakam",
      tr: "Even those devotees who, endowed with śraddhā (faith) worship other gods, they also worship Me alone, O Kaunteya, though contrary to traditional practice.",
      gist: "There are no other gods to worship — only limited approaches to the same one.",
      points: [
        { k: "concept", t: "[[hl]]The śāstras speak of one God, known differently as the supreme Self, Ātman, Brahman. The gods and goddesses of the Hindu pantheon merely represent the powers and functions of the unmanifest God in the manifest world.[[/hl]]" },
        { k: "concept", t: "[[hl]]The sages' plan again: the mind infested with desires refuses to turn towards God, so they divinised practically everything — wealth as Lakṣmī, knowledge as Sarasvatī.[[/hl]] The mind is thereby reminded of the Supreme even as it pursues the desired objects." },
        { k: "concept", t: "[[hl]]'Contrary to traditional practice' because these pursuits are mundane and limited, while the śāstras lead you to the Goal of infinite peace and bliss.[[/hl]] The worship is not wrong — its aim is small." }
      ],
      terms: ["anyadevatā", "avidhipūrvaka", "lakṣmī", "sarasvatī", "śraddhā"],
      refs: ["Gītā 7.20"],
      tags: ["Worship", "One God", "Devotion", "Symbolism"]
    },
    {
      n: 24, topic: 3, speaker: "Kṛṣṇa",
      dev: "अहं हि सर्वयज्ञानां भोक्ता च प्रभुरेव च ।\nन तु मामभिजानन्ति तत्त्वेनातश्च्यवन्ति ते ॥",
      iast: "ahaṁ hi sarvayajñānāṁ bhoktā ca prabhureva ca\nna tu māmabhijānanti tattvenātaścyavanti te",
      tr: "I am indeed the Enjoyer and also the Lord of all yajñas (sacrifices) but they do not know Me in reality; hence they fall.",
      gist: "Enjoyer and Lord — two distinct claims, each with its own reason.",
      points: [
        { k: "concept", t: "[[hl]]The Self assumes the state of *enjoyership* by virtue of being the Perceiver in the sense organs, the Feeler in the mind and the Thinker in the intellect.[[/hl]] It is the Experiencer enjoying through those media." },
        { k: "concept", t: "[[hl]]It assumes *Lordship* because It is the enlivening Principle in all action. Yajña means sacrifice, means action — and without the Self there can be no action, no yajña.[[/hl]] All yajñas originate in the Self." }
      ],
      terms: ["bhoktā", "prabhu", "yajña", "tattvena"],
      refs: ["Gītā 5.29"],
      tags: ["Yajña", "Self / Ātman", "Consciousness"]
    },
    {
      n: 25, topic: 3, speaker: "Kṛṣṇa",
      dev: "यान्ति देवव्रता देवान्पितॄन्यान्ति पितृव्रताः ।\nभूतानि यान्ति भूतेज्या यान्ति मद्याजिनोऽपि माम् ॥",
      iast: "yānti devavratā devānpitṝnyānti pitṛvratāḥ\nbhūtāni yānti bhūtejyā yānti madyājino'pi mām",
      tr: "Those who worship the devas (senses) go to devas, the worshippers of ancestors go to ancestors, the worshippers of the elements go to elements and those who worship Me come to Me.",
      gist: "Four kinds of worshipper — and the third turns out to be the scientists.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Devas{{/sk}}, usually translated 'gods', also means 'illuminators' — referring to the senses which illumine perceptions. Deva-worshippers are those who seek sensual pleasure[[/hl]] and are content with mere gratification." },
        { k: "concept", t: "[[hl]]Ancestors symbolise ancient tradition and culture. Those who follow this path imbibe and live those values; they turn traditional and cultural.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Bhūtas{{/sk}}, the elements, refer to nature. Those who direct their attention to nature and investigate its mysteries are the scientists.[[/hl]]" },
        { k: "concept", t: "[[hl]]And the rare one who turns away from the world and pursues the Self with devotion and determination merges with the Self.[[/hl]] God does not interfere with anyone's choice — He supports whatever one seeks." }
      ],
      terms: ["devavrata", "pitṛvrata", "bhūtejya", "madyājī", "deva"],
      refs: [],
      tags: ["Worship", "Free will", "Science & Vedānta", "Ideal"]
    },
    {
      n: 26, topic: 3, speaker: "Kṛṣṇa",
      dev: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥",
      iast: "patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati\ntadahaṁ bhaktyupahṛtamaśnāmi prayatātmanaḥ",
      tr: "Whosoever with devotion offers Me a leaf, a flower, a fruit, water; that devout offering of the striving self I accept.",
      gist: "You take something from God and offer it back to Him. Absurd on its face — and the absurdity is the point.",
      points: [
        { k: "concept", t: "[[hl]]The offerings per se have no meaning. The leaf, flower, fruit or water does not belong to you — they are God's creation. You take something from God and offer it back to Him.[[/hl]] Yet the ritual has a purpose: [[hl]]it develops an attitude of surrender and devotion. It humbles you.[[/hl]]" },
        { k: "concept", t: "[[hl]]The four decoded: a leaf signifies action. Flowers represent some of your vāsanās and desires. Fruit, the aggregate of all your vāsanās. Water indicates crystallisation into form — your physical body.[[/hl]] A Self-realised person offers his body at death, since he takes no further birth." },
        { k: "concept", t: "[[hl]]Note {{sk}}prayatātmanaḥ{{/sk}} — 'of the *striving* self'. Devotion must go hand in hand with your own effort; you cannot pass this responsibility on to Him.[[/hl]]" },
        { k: "story", t: "[[hl]]A university student who prays devotedly for success but does not study cannot get his degree.[[/hl]] Conversely, selfish activity without devotion produces a disturbed mind, and a disturbed mind performs poorly in any field. [[hl]]Only the proper combination of devotion and effort reaches the goal.[[/hl]]" }
      ],
      terms: ["patra", "puṣpa", "phala", "toya", "prayatātmā", "bhāvanā", "sādhanā"],
      refs: [],
      tags: ["Devotion", "Effort", "Symbolism", "Worship"]
    },
    {
      n: 27, topic: 3, speaker: "Kṛṣṇa",
      dev: "यत्करोषि यदश्नासि यज्जुहोषि ददासि यत् ।\nयत्तपस्यसि कौन्तेय तत्कुरुष्व मदर्पणम् ॥",
      iast: "yatkaroṣi yadaśnāsi yajjuhoṣi dadāsi yat\nyattapasyasi kaunteya tatkuruṣva madarpaṇam",
      tr: "Whatever you do, whatever you eat, whatever you offer, whatever you give, whatever austerity you practise, O Kaunteya, do that as an offering to Me.",
      gist: "The devotional half of the practice — everything, without exception, oblated.",
      points: [
        { k: "concept", t: "[[hl]]The repeated {{sk}}yat{{/sk}} 'whatever' sweeps in the whole range of human activity[[/hl]] — doing, eating, offering, giving, practising austerity. Nothing is excluded from the oblation." },
        { k: "concept", t: "[[hl]]The common failing: practitioners seek only limited goals short of realisation. Some practise karma yoga to gain material ends, others bhakti yoga for mental peace and solace, others jñāna yoga for intellectual satisfaction.[[/hl]] Few aspire to discover the Self itself." }
      ],
      terms: ["madarpaṇa", "tapas", "yat"],
      refs: ["Gītā 9.26", "Gītā 3.9"],
      tags: ["Devotion", "Worship", "Constant awareness", "Ideal"]
    },
    {
      n: 28, topic: 3, speaker: "Kṛṣṇa",
      dev: "शुभाशुभफलैरेवं मोक्ष्यसे कर्मबन्धनैः ।\nसंन्यासयोगयुक्तात्मा विमुक्तो मामुपैष्यसि ॥",
      iast: "śubhāśubhaphalairevaṁ mokṣyase karmabandhanaiḥ\nsannyāsayogayuktātmā vimukto māmupaiṣyasi",
      tr: "Thus you shall be freed from the bonds of actions bearing good and evil results; seeking union by sannyāsayoga (yoga of renunciation) liberated, you shall come to Me.",
      gist: "Sannyāsa-yoga is a compound of opposites — and the paradox contains a law of life.",
      points: [
        { k: "concept", t: "[[hl]]Actions bind because of the motives attached to them.[[/hl]] Good motives yield good results, evil motives evil ones — either way you are bound. [[hl]]Directing action to the Self, renouncing both good and bad motives, frees you from the residual effects.[[/hl]]" },
        { k: "concept", t: "[[hl]]{{sk}}Sannyāsayoga{{/sk}} is a compound of two words with opposite meanings — {{sk}}sannyāsa{{/sk}} renunciation and {{sk}}yoga{{/sk}} union.[[/hl]] The connotation rests on a fundamental law: [[hl]]detachment is not possible without attachment. You must attach yourself to the higher before you can detach from the lower.[[/hl]]" },
        { k: "story", t: "[[hl]]Like climbing a ladder: you fix your foot firmly on the higher rung before releasing the other from the lower.[[/hl]] Or: [[hl]]a child will not discard his tricycle until he grows up and identifies with a motorcycle.[[/hl]] So you must study, contemplate and identify with the Self to be liberated from mundane existence. [[hl]]Get attached to Brahman to get detached from the world.[[/hl]]" }
      ],
      terms: ["sannyāsayoga", "karmabandhana", "śubhāśubha", "vimukta"],
      refs: ["Gītā 2.55"],
      tags: ["Renunciation", "Detachment", "Motive & action", "Liberation"]
    },

    {
      n: 29, topic: 4, speaker: "Kṛṣṇa",
      dev: "समोऽहं सर्वभूतेषु न मे द्वेष्योऽस्ति न प्रियः ।\nये भजन्ति तु मां भक्त्या मयि ते तेषु चाप्यहम् ॥",
      iast: "samo'haṁ sarvabhūteṣu na me dveṣyo'sti na priyaḥ\nye bhajanti tu māṁ bhaktyā mayi te teṣu cāpyaham",
      tr: "The same am I in all beings, there is none hateful or dear to Me; but those who worship Me with devotion they are in Me and I am also in them.",
      gist: "There is no favouritism in the Self — only proximity produced by the seeker's own attention.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Samo'ham{{/sk}} 'the same am I in all beings' rules out preference at the outset.[[/hl]] The Self is equally present in the saint and the criminal, as 4.11 established." },
        { k: "concept", t: "[[hl]]The mutual indwelling of the second half is not a reward granted but a closeness produced by the devotee's own focus[[/hl]] — the same reading given to the jñānī being 'dear' at 7.17." }
      ],
      terms: ["sama", "dveṣya", "priya", "bhakti"],
      refs: ["Gītā 4.11", "Gītā 7.17"],
      tags: ["Devotion", "Oneness", "Equal vision", "Self / Ātman"]
    },
    {
      n: 30, topic: 4, speaker: "Kṛṣṇa",
      dev: "अपि चेत्सुदुराचारो भजते मामनन्यभाक् ।\nसाधुरेव स मन्तव्यः सम्यग्व्यवसितो हि सः ॥",
      iast: "api cetsudurācāro bhajate māmananyabhāk\nsādhureva sa mantavyaḥ samyagvyavasito hi saḥ",
      tr: "Even if a very wicked person worships Me with unswerving devotion, he too shall be regarded as righteous indeed for he has rightly resolved.",
      gist: "The most encouraging verse in the Gītā — and the reason is given: he has rightly resolved.",
      points: [
        { k: "concept", t: "[[hl]]A seeker's *direction* on the spiritual path matters more than his spiritual status.[[/hl]] A righteous person may drift towards worldly attractions and devolve; an unrighteous person may take to the spiritual path and evolve." },
        { k: "concept", t: "[[hl]]So in your spiritual life what really matters is not where you are but what direction you choose to take — the path of evolution or devolution.[[/hl]]" },
        { k: "note", t: "[[hl]]The justification is in the verse itself: {{sk}}samyag vyavasitaḥ{{/sk}}, 'he has rightly resolved'. It is the resolve that reclassifies him, not any achievement yet.[[/hl]]" }
      ],
      terms: ["sudurācāra", "ananyabhāk", "sādhu", "samyagvyavasita"],
      refs: ["Gītā 4.36"],
      tags: ["Devotion", "Effort", "Good & evil", "Ideal"]
    },
    {
      n: 31, topic: 4, speaker: "Kṛṣṇa",
      dev: "क्षिप्रं भवति धर्मात्मा शश्वच्छान्तिं निगच्छति ।\nकौन्तेय प्रति जानीहि न मे भक्तः प्रणश्यति ॥",
      iast: "kṣipraṁ bhavati dharmātmā śaśvacchāntiṁ nigacchati\nkaunteya prati jānīhi na me bhaktaḥ praṇaśyati",
      tr: "Soon he becomes righteous and attains eternal peace, O Kaunteya, know for certain that My devotee never perishes.",
      gist: "Kṣipram — 'soon'. The transformation is not slow once the direction has changed.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Kṣipram{{/sk}} 'soon' — once the direction is set right, the transformation follows quickly.[[/hl]] The past does not have to be worked off before progress can begin." },
        { k: "note", t: "[[hl]]{{sk}}Prati jānīhi{{/sk}} 'know for certain' — the same emphatic declaration used at 8.5[[/hl]], one of the three ways Kṛṣṇa communicates knowledge." }
      ],
      terms: ["dharmātmā", "śāśvatī śānti", "bhakta"],
      refs: ["Gītā 6.40", "Gītā 8.5"],
      tags: ["Devotion", "Effort", "Peace", "Sādhanā"]
    },
    {
      n: 32, topic: 4, speaker: "Kṛṣṇa",
      dev: "मां हि पार्थ व्यपाश्रित्य येऽपि स्युः पापयोनयः ।\nस्त्रियो वैश्यास्तथा शूद्रास्तेऽपि यान्ति परां गतिम् ॥",
      iast: "māṁ hi pārtha vyapāśritya ye'pi syuḥ pāpayonayaḥ\nstriyo vaiśyāstathā śūdrāste'pi yānti parāṁ gatim",
      tr: "For those who take refuge in Me, O Pārtha, though of sinful birth — women, vaiśyas even śūdras — they also attain the supreme Goal.",
      gist: "The gate is declared open to everyone the society of the time excluded.",
      points: [
        { k: "concept", t: "[[hl]]The verse names precisely those categories which the ritualistic religion of the day barred from the highest study — and declares the supreme Goal open to them.[[/hl]] It is a repudiation of birth-based exclusion, consistent with 4.13 where caste follows guṇa and action, not birth." },
        { k: "note", t: "[[hl]]Read with verse 30, the principle is uniform: neither conduct nor birth disqualifies anyone. Only direction counts.[[/hl]]" }
      ],
      terms: ["pāpayoni", "parā gati", "vaiśya", "śūdra"],
      refs: ["Gītā 4.13", "Gītā 9.30"],
      tags: ["Caste & guṇa", "Universality", "Devotion", "Liberation"]
    },
    {
      n: 33, topic: 4, speaker: "Kṛṣṇa",
      dev: "किं पुनर्ब्राह्मणाः पुण्या भक्ता राजर्षयस्तथा ।\nअनित्यमसुखं लोकमिमं प्राप्य भजस्व माम् ॥",
      iast: "kiṁ punarbrāhmaṇāḥ puṇyā bhaktā rājarṣayastathā\nanityamasukhaṁ lokamimaṁ prāpya bhajasva mām",
      tr: "How much more then holy brāhmaṇas and devout royal sages! Having reached this transient joyless world you worship Me.",
      gist: "Two words for this world: anitya and asukha — transient, and without joy.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Anityam asukham{{/sk}} — transient and joyless.[[/hl]] The two are connected: it is the transience of every worldly good that empties it of lasting joy, as 5.22 established of contact-born pleasure." },
        { k: "note", t: "[[hl]]The logic is a fortiori — if even those of 'sinful birth' reach the Goal, how much more readily those already born into conducive circumstances.[[/hl]] The argument runs upward from verse 32, not downward." }
      ],
      terms: ["brāhmaṇa", "rājarṣi", "anitya", "asukha"],
      refs: ["Gītā 9.32", "Gītā 5.22"],
      tags: ["Devotion", "Real & unreal", "Detachment"]
    },
    {
      n: 34, topic: 4, speaker: "Kṛṣṇa",
      dev: "मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु ।\nमामेवैष्यसि युक्त्वैवमात्मानं मत्परायणः ॥",
      iast: "manmanā bhava madbhakto madyājī māṁ namaskuru\nmāmevaiṣyasi yuktvaivamātmānaṁ matparāyaṇaḥ",
      tr: "Fix your mind on Me, be devoted to Me, sacrifice to Me, bow down to Me; thus uniting yourself to Me, taking Me as the supreme Goal, you shall come to Me.",
      gist: "Four instructions covering thought, feeling, action and attitude — and the chapter closes on all four.",
      points: [
        { k: "concept", t: "[[hl]]{{sk}}Manmanā{{/sk}} fix the mind — thought. {{sk}}Madbhakta{{/sk}} be devoted — feeling. {{sk}}Madyājī{{/sk}} sacrifice — action. {{sk}}Namaskuru{{/sk}} bow down — attitude.[[/hl]] The whole personality is enlisted, which is why the promise that follows is unconditional." },
        { k: "note", t: "[[hl]]This verse recurs almost verbatim at 18.65[[/hl]], where Kṛṣṇa gives it as his final word — an indication of how much weight it carries." }
      ],
      calls: [
        {
          k: "ref", label: "Colophon",
          t: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे श्रीकृष्णार्जुनसंवादे राजविद्याराजगुह्ययोगो नाम नवमोऽध्यायः ॥\n\nThus, in the Upaniṣads of the glorious Bhagavad Gītā, the science of the Eternal, the scripture of yoga, the dialogue between Śrī Kṛṣṇa and Arjuna, ends the ninth chapter entitled 'The Yoga of Royal Knowledge and Royal Secret'."
        }
      ],
      terms: ["manmanā", "madbhakta", "madyājī", "matparāyaṇa"],
      refs: ["Gītā 18.65", "Upaniṣads"],
      tags: ["Devotion", "Surrender", "Ideal", "Worship"]
    }
  ]
};
