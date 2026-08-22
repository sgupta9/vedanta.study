// ============================================================
// vedanta.study — Stories from the Scriptures: Data
// Sources: Upaniṣads (ref: upanishads.org.in/stories),
// Stories from the Bhagavatam (Advaita Ashrama epub),
// Tales & Parables of Sri Ramakrishna, Parables of Rama
// (Swami Rama Tirtha), Stories as told by Swami Ramdas,
// Inspiring Stories (Swami Sivananda), Spiritual Stories as
// told by Ramana Maharshi, teachings of Swami Chinmayananda.
// All summaries are original retellings; duplicated stories
// across sources are merged with cross-references.
// ============================================================

const STORY_DATA = {

categories: [
  { id:"upanishads",  numeral:"I",    eyebrow:"Ātma-Vidyā · Śruti",                      name:"Stories from the Upaniṣads",
    epigraph:{ text:"Uttiṣṭhata jāgrata — Arise, awake, and stop not till the goal is reached.", cite:"Kaṭha Upaniṣad 1.3.14" } },
  { id:"bhagavatam",  numeral:"II",   eyebrow:"Bhakti & Śaraṇāgati · Purāṇa",            name:"Stories from the Śrīmad Bhāgavatam",
    epigraph:{ text:"When all self-effort ends in helplessness, grace begins.", cite:"Theme of the Gajendra episode, Canto 8" } },
  { id:"ramakrishna", numeral:"III",  eyebrow:"Parables · Sri Ramakrishna Paramahamsa",  name:"Tales and Parables of Sri Ramakrishna",
    epigraph:{ text:"God alone is real, and all else is illusory.", cite:"Sri Ramakrishna" } },
  { id:"ramatirtha",  numeral:"IV",   eyebrow:"Practical Vedānta · Swami Rama Tirtha",   name:"Parables of Rama",
    epigraph:{ text:"The Home of Bliss is within you.", cite:"Swami Rama Tirtha, Parables of Rama" } },
  { id:"ramdas",      numeral:"V",    eyebrow:"Rām Nām & Surrender · Swami Ramdas",      name:"Stories as told by Swami Ramdas",
    epigraph:{ text:"God demands of you the full price before He can be yours.", cite:"Swami Ramdas" } },
  { id:"sivananda",   numeral:"VI",   eyebrow:"Divine Life · Swami Sivananda",           name:"Inspiring Stories of Swami Sivananda",
    epigraph:{ text:"Whatever God does is always for our good.", cite:"Refrain of minister Ajit, Inspiring Stories" } },
  { id:"ramana",      numeral:"VII",  eyebrow:"Self-Enquiry · Sri Ramana Maharshi",      name:"Spiritual Stories of Ramana Maharshi",
    epigraph:{ text:"We have not to attain bliss. We are bliss itself.", cite:"Sri Ramana Maharshi" } },
  { id:"chinmaya",    numeral:"VIII", eyebrow:"Vedānta in Daily Life · Swami Chinmayananda", name:"Teaching Stories of Swami Chinmayananda",
    epigraph:{ text:"What you have is His gift to you; what you do with it is your gift to Him.", cite:"Swami Chinmayananda" } },
],

stories: [

/* ================= I. UPANIṢADS ================= */
{ id:"nachiketa", cat:"upanishads", title:"Nachiketa and the Lord of Death",
  source:"Kaṭha Upaniṣad", scripture:"Katha Upanishad", masters:["Upanishads"],
  tags:["self-knowledge","death","discrimination","renunciation","courage"],
  gist:"Watching his father give away old, useless cows in a sacrifice meant to be an offering of everything, the boy Nachiketa asks, stung by the hypocrisy, \"Father, to whom will you give me?\" The irritated father snaps, \"To Death!\" Nachiketa travels to Yama's abode and waits three days unfed. To atone, Death grants three boons. The first two restore his father's peace and teach the fire-sacrifice; for the third, Nachiketa asks what happens to the Self after death. Yama tempts him instead with kingdoms, wealth, long life and celestial pleasures. The boy refuses everything that ends: keep your chariots and dancers — teach me of that which does not die. Won over by such discrimination, Yama reveals the deathless Ātman, smaller than the smallest, greater than the greatest, seated in the heart of all.",
  messages:[
    "Enlightenment begins with the courage to refuse the pleasant (preya) for the good (śreya).",
    "The Self is never born and never dies; only one who stops bargaining with mortality is fit to know it.",
    "Even Death becomes a guru to the student whose sincerity is absolute." ] },

{ id:"svetaketu", cat:"upanishads", title:"Śvetaketu and the Banyan Seed — Tat Tvam Asi",
  source:"Chāndogya Upaniṣad 6", scripture:"Chandogya Upanishad", masters:["Upanishads"],
  tags:["self-knowledge","oneness","guru","humility"],
  gist:"Śvetaketu returns from twelve years of Vedic study swollen with learning. His father Uddālaka gently deflates him: did you learn that by which the unheard becomes heard, the unknown known? He has the boy break open a banyan fruit, then a seed, then the seed's core — \"What do you see?\" — \"Nothing at all, father.\" From that invisible nothing the mighty tree stands. That subtle essence which cannot be seen — the whole universe has that as its Self. \"Tat tvam asi — That thou art, Śvetaketu.\" The teaching is repeated through nine analogies: salt dissolved in water, unseen yet present in every drop; rivers merging into one sea; clay knowing which all clay-pots are known.",
  messages:[
    "The Reality that sustains everything is invisible to the senses but is your very Self.",
    "Education that gathers facts without revealing the knower of facts has missed the point.",
    "One truth, patiently repeated through homely examples, ripens into direct recognition." ] },

{ id:"satyakama", cat:"upanishads", title:"Satyakāma Jābāla — Truth as the Highest Lineage",
  source:"Chāndogya Upaniṣad 4", scripture:"Chandogya Upanishad", masters:["Upanishads"],
  tags:["truthfulness","guru","humility","sincerity"],
  gist:"A boy wishes to study sacred knowledge, but discipleship requires declaring one's lineage. His mother Jabālā tells him honestly: serving in many households in her youth, she does not know his father's line — \"I am Jabālā, you are Satyakāma; say so.\" The boy repeats her words to the sage Gautama without flinching. The sage rises: none but a true brāhmaṇa could speak so plainly — bring the fuel, for you have not departed from truth. Sent to tend four hundred lean cows, Satyakāma returns only when they are a thousand — and on the road, the bull, the fire, the swan and the diver-bird each teach him a quarter of Brahman, for the whole universe instructs the utterly sincere.",
  messages:[
    "Truthfulness, not birth or status, is the real qualification for wisdom.",
    "To the honest and patient heart, all of nature becomes a guru.",
    "Service done faithfully ripens the mind for knowledge no lecture can give." ] },

{ id:"upakosala", cat:"upanishads", title:"Upakosala and the Teaching of the Fires",
  source:"Chāndogya Upaniṣad 4", scripture:"Chandogya Upanishad", masters:["Upanishads"],
  tags:["guru","service","faith","self-knowledge","perseverance"],
  gist:"Upakosala serves his teacher Satyakāma for twelve years, tending the sacrificial fires while other students are taught and sent home. The teacher leaves on a journey without instructing him; grieving, Upakosala refuses food. Then the household fires themselves, moved by his austerity and service, speak: \"Prāṇa is Brahman, joy is Brahman, space is Brahman\" — and each fire teaches him in turn. When Satyakāma returns he sees the boy's face shining like one who knows Brahman: \"Who taught you?\" The fires had — but the teacher completes what they began: the person seen in the eye, the Self, the fearless, the immortal. Whatever is loved anywhere is loved for that.",
  messages:[
    "Devoted service is itself a form of study; the fires teach the one who tends them.",
    "Grace flows toward long, uncomplaining faithfulness.",
    "Nature can begin the teaching, but the guru's word completes it." ] },

{ id:"indra-virochana", cat:"upanishads", title:"Indra, Virochana and the Reflection in Water",
  source:"Chāndogya Upaniṣad 8", scripture:"Chandogya Upanishad", masters:["Upanishads"],
  tags:["self-knowledge","discrimination","body","perseverance"],
  gist:"Hearing that whoever knows the Self conquers all worlds, Indra, king of the gods, and Virochana, king of the demons, come as students to Prajāpati. He tests them: look at yourselves in a pan of water — that person you see is the Self. Virochana is satisfied — the body is the Self! — and returns to teach the demons to pamper and worship the body. Indra, walking home, is troubled: this reflected self decays when the body decays; \"I see no good in this.\" He returns again and again — a hundred and one years of discipleship in all — rejecting the body-self, the dream-self, and even the blank self of deep sleep, until Prajāpati reveals the Self beyond all conditions: the deathless, bodiless witness, the light within.",
  messages:[
    "The seeker differs from the sensualist in the willingness to question a comfortable answer.",
    "Materialism is not wrong because it is evil, but because it stops too soon.",
    "Each deeper 'not this' is paid for in patience; the highest truth is earned by persistence." ] },

{ id:"raikva", cat:"upanishads", title:"Raikva of the Cart and King Jānaśruti",
  source:"Chāndogya Upaniṣad 4", scripture:"Chandogya Upanishad", masters:["Upanishads"],
  tags:["humility","pride","knowledge","charity"],
  gist:"King Jānaśruti, famed for lavish charity, overhears two swans flying by night: one warns the other not to cross the king's radiance; the second laughs — why speak of him as if he were Raikva of the cart? As all lower dice-throws are contained in the highest throw, so all good deeds of all beings are contained in what Raikva knows. The king searches and finds the sage — a poor man scratching himself beneath his cart. Twice the king comes with gifts of cows, gold and chariots; Raikva rebuffs the first offering, seeing the king wants to buy knowledge like goods. Only when Jānaśruti returns in humility does Raikva teach him the samvarga-vidyā: the wind into which all things merge, the prāṇa into which all faculties dissolve.",
  messages:[
    "All charity and ritual together do not equal a fragment of Self-knowledge.",
    "Wisdom may live beneath a cart and royalty may need to bow to reach it.",
    "Knowledge cannot be purchased; it is given to humility, not to wealth." ] },

{ id:"narada-sanatkumara", cat:"upanishads", title:"Nārada's Sorrow — \"I Know Only the Words\"",
  source:"Chāndogya Upaniṣad 7", scripture:"Chandogya Upanishad", masters:["Upanishads"],
  tags:["knowledge","self-knowledge","humility","sorrow"],
  gist:"Nārada, master of every science — the four Vedas, grammar, mathematics, logic, ethics, astronomy, fine arts and more — comes to Sanatkumāra and confesses the confession of every learned person: \"All this I know, yet I am in sorrow. Take me across the ocean of sorrow.\" Sanatkumāra answers that everything he has learned is only name — words about things, not the things themselves. Step by step he leads Nārada up a ladder: speech, mind, will, intelligence, meditation, understanding, strength, food, water, fire, space, memory, hope, prāṇa — each greater than the last — until he reaches the Bhūman, the Infinite: \"Where one sees nothing else, hears nothing else, knows nothing else — that is the Infinite; where one sees another, hears another — that is the small.\" The Infinite alone is happiness; there is no happiness in the finite.",
  messages:[
    "Scholarship without Self-knowledge is a library carried by a mourner.",
    "There is no lasting happiness in anything finite; only the Infinite (Bhūman) is bliss.",
    "The honest admission 'I am in sorrow' is the true beginning of philosophy." ] },

{ id:"yajnavalkya-maitreyi", cat:"upanishads", title:"Yājñavalkya and Maitreyī — Wealth or Immortality",
  source:"Bṛhadāraṇyaka Upaniṣad 2 & 4", scripture:"Brihadaranyaka Upanishad", masters:["Upanishads"],
  tags:["love","renunciation","self-knowledge","wealth"],
  gist:"Preparing to renounce the world, the sage Yājñavalkya offers to divide his wealth between his two wives. Maitreyī asks the immortal question: if this whole earth filled with riches were mine, would I become immortal by it? \"No — your life would be like the life of the rich. There is no hope of immortality through wealth.\" \"Then what shall I do with that by which I cannot become immortal? Tell me what you know.\" Moved, Yājñavalkya reveals the secret of all love: not for the husband's sake is the husband dear, but for the sake of the Self; not for the wife, the children, wealth, the worlds — all is dear for the sake of the Self. The Self is to be seen, heard, reflected on, meditated upon; when the Self is known, all this is known.",
  messages:[
    "Every love in our life is a disguised love for the infinite Self.",
    "Wealth can furnish a life; only Self-knowledge can fulfil it.",
    "A single sincere question — 'will this make me immortal?' — is enough to test every pursuit." ] },

{ id:"gargi", cat:"upanishads", title:"Gārgī's Challenge — The Warp and Woof of the Worlds",
  source:"Bṛhadāraṇyaka Upaniṣad 3", scripture:"Brihadaranyaka Upanishad", masters:["Upanishads"],
  tags:["enquiry","knowledge","courage","brahman"],
  gist:"In King Janaka's great assembly, where a thousand cows with gold-wrapped horns await the wisest, the woman philosopher Gārgī rises twice to question Yājñavalkya. Like an archer with two arrows, she asks: on what is all this woven, warp and woof? Water — and water on air, air on the sky-worlds, upward realm by realm — until she reaches space itself: on what is space woven? Yājñavalkya answers: on the Akṣara, the Imperishable — neither gross nor subtle, neither short nor long, without eyes or ears, within and without everything — at whose command sun and moon, heaven and earth, moments and ages stand apart. Who departs this world without knowing that Imperishable is pitiable; who departs knowing it is a knower of Brahman. Gārgī tells the assembly: none of you will defeat him.",
  messages:[
    "Fearless questioning, pressed to its limit, arrives at the Imperishable.",
    "Everything rests on Brahman as cloth on its unseen warp; the ground of the world is not in the world.",
    "A life spent without knowing the Imperishable, however rich in works, ends in poverty." ] },

{ id:"da-da-da", cat:"upanishads", title:"Da, Da, Da — The Voice of the Thunder",
  source:"Bṛhadāraṇyaka Upaniṣad 5.2", scripture:"Brihadaranyaka Upanishad", masters:["Upanishads"],
  tags:["self-control","charity","compassion","dharma"],
  gist:"Gods, humans and demons all complete their studentship under the creator Prajāpati and ask for a final teaching. To each he speaks a single syllable: \"Da.\" \"Did you understand?\" The gods, prone to enjoyment, hear dāmyata — restrain yourselves. The humans, prone to greed, hear datta — give. The demons, prone to cruelty, hear dayadhvam — be compassionate. \"You have understood,\" says Prajāpati. And the Upaniṣad adds: the heavenly voice of the thunder repeats it still — da, da, da — restrain, give, be kind.",
  messages:[
    "One teaching, rightly heard, addresses each listener's own weakness.",
    "Self-restraint, generosity and compassion are the whole of practical dharma.",
    "Nature itself — even the thunder — keeps repeating the lesson; we have only to listen." ] },

{ id:"kena-yaksha", cat:"upanishads", title:"The Yakṣa and the Gods — Whose Is the Victory?",
  source:"Kena Upaniṣad 3–4", scripture:"Kena Upanishad", masters:["Upanishads"],
  tags:["ego","humility","brahman","grace"],
  gist:"The gods win a great victory over the demons and swell with pride: \"Ours is this victory, ours this glory!\" — forgetting that Brahman won it through them. Brahman appears before them as a mysterious Yakṣa, a spirit they cannot recognize. Agni, god of fire, marches up boasting he can burn anything on earth; the Yakṣa places a blade of grass before him — Agni cannot singe it and retreats abashed. Vāyu, god of wind, who can blow away anything, cannot lift the same straw. Then Indra approaches, and the spirit vanishes; in its place appears Umā, radiant daughter of the Himalayas, who reveals: \"That was Brahman. Through Brahman alone was your victory won.\" Because Indra came nearest to the truth — humbled, seeking — he became first among the gods.",
  messages:[
    "Every power we call ours — burning, moving, thinking — is borrowed from Brahman.",
    "Before the Infinite, omnipotence cannot burn a blade of grass.",
    "Pride blinds even gods; humility is the doorway through which Wisdom (Umā) enters." ] },

{ id:"bhrigu", cat:"upanishads", title:"Bhṛgu and Varuṇa — From Food to Bliss",
  source:"Taittirīya Upaniṣad 3", scripture:"Taittiriya Upanishad", masters:["Upanishads"],
  tags:["enquiry","meditation","perseverance","bliss"],
  gist:"Bhṛgu approaches his father Varuṇa: \"Teach me Brahman.\" Varuṇa gives no answer, only a method: that from which beings are born, by which they live, into which they return — seek to know that; that is Brahman. And one word of counsel: tapasya — burn with concentrated enquiry. Bhṛgu meditates and concludes: food (matter) is Brahman. He returns; his father says only, \"Enquire further.\" He meditates again: prāṇa, life, is Brahman. Again: mind is Brahman. Again: intelligence is Brahman. Each time the same reply — enquire further — until at last Bhṛgu knows: Ānanda, Bliss, is Brahman; from bliss all beings are born, by bliss they live, into bliss they return. This time he does not need to return; the enquiry has ended in the answer.",
  messages:[
    "The best teacher gives a method, not a conclusion — 'enquire further' is the whole pedagogy.",
    "Matter, life, mind and intellect are graded veils; each is true until the deeper one is found.",
    "The final fact of existence is not substance but Bliss — and it is our own nature." ] },

{ id:"prashna", cat:"upanishads", title:"The Six Seekers of Pippalāda",
  source:"Praśna Upaniṣad", scripture:"Prashna Upanishad", masters:["Upanishads"],
  tags:["enquiry","guru","patience","prana"],
  gist:"Six earnest seekers, fuel in hand, approach the sage Pippalāda with the great questions burning in them. The sage does not answer at once: \"Live with me a year in austerity, faith and continence; then ask what you will.\" The year served, each asks his question — Whence are creatures born? Which powers sustain the body, and which is chief among them? Whence comes prāṇa? What is sleep, dream and the dreamer? What is won by meditating on Om? What is the Person of sixteen parts? Question by question the sage leads them inward, from cosmology to the life-force to the mind to the syllable Om to the Puruṣa in whom the sixteen parts dissolve like rivers in the sea, losing name and form. \"So much do I know of the highest Brahman,\" he ends; \"beyond it there is nothing.\"",
  messages:[
    "Questions ripen only in a prepared mind; the year of discipline is part of the answer.",
    "The path runs inward: world, body, breath, mind, Om, Self.",
    "As rivers lose name and form in the sea, the person dissolves into the Puruṣa and becomes That." ] },

{ id:"two-birds", cat:"upanishads", title:"The Two Birds on the Selfsame Tree",
  source:"Muṇḍaka Upaniṣad 3.1 · Śvetāśvatara 4.6 — retold by Swami Ramdas",
  scripture:"Mundaka Upanishad", masters:["Upanishads","Swami Ramdas"],
  tags:["self-knowledge","witness","attachment","sorrow","oneness"],
  gist:"Two birds of beautiful plumage, inseparable companions, sit on the selfsame tree. One eats the fruits — now sweet, now bitter — hopping restlessly from branch to branch, elated and dejected by turns. The other sits above, still, serene, watching without eating. Drowned in sorrow after a bitter fruit, the lower bird looks up and beholds the calm one — the Lord, the Self — and, drawing near, realizes: that glorious one is my own Self. In Swami Ramdas's telling, the moment the lower bird truly sees the upper, it vanishes into it; there were never two. Grief falls away; the seer, freed, attains equality with the Divine.",
  messages:[
    "Within us sit both the restless enjoyer and the silent witness; sorrow belongs only to the first.",
    "Turning the gaze from the fruits to the watcher is the whole of sādhana.",
    "The two birds were always one; separation was a trick of attention." ] },

{ id:"creation", cat:"upanishads", title:"The Story of Creation — Fear, Delight, and the One",
  source:"Bṛhadāraṇyaka Upaniṣad 1.4 (ref: upanishads.org.in)", scripture:"Brihadaranyaka Upanishad", masters:["Upanishads"],
  tags:["oneness","creation","fear","love","brahman"],
  gist:"In the beginning this was the Self alone, in the form of a Person. Looking around, it saw nothing other than itself and first said: \"I am\" — whence came the name 'I'. It was afraid; therefore one who is alone is afraid. Then it reasoned: since nothing exists but me, of what am I afraid? — and fear vanished, for fear arises only from a second. But it found no delight either; therefore one who is alone finds no delight. It desired a companion and became as large as a man and woman embracing, and divided itself in two — husband and wife — and from their union creatures were born, form after form, down to the ants. Then it realized: \"I indeed am this creation, for I produced all this from myself\" — and whoever knows this becomes, in this very creation, a creator.",
  messages:[
    "Fear is born of duality; where the Self sees no second, fear cannot stand.",
    "Loneliness and desire are the engine of multiplicity — the One playing at being many.",
    "The world is not other than its maker; knowing this, one lives as the Self of all." ] },
/* ================= II. ŚRĪMAD BHĀGAVATAM ================= */
{ id:"parikshit", cat:"bhagavatam", title:"King Parīkṣit — Seven Days to Live",
  source:"Śrīmad Bhāgavatam, Cantos 1–2", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["death","satsang","detachment","shravana"],
  gist:"The noble king Parīkṣit, tired and thirsty from hunting, finds the sage Śamīka in deep meditation and, receiving no answer, in a flash of uncharacteristic anger drapes a dead snake around the sage's neck. The sage's young son curses him: in seven days the serpent Takṣaka will end his life. Parīkṣit does not rage or run. He accepts the curse as grace in disguise, hands over his kingdom, sits fasting on the bank of the Ganga, and asks the assembled sages the ultimate question: what should a person do who is about to die? The boy-sage Śukadeva arrives and, for seven days, pours out the Bhāgavata — and hearing it with a whole heart, Parīkṣit loses all fear of the snake and of death itself, and is liberated.",
  messages:[
    "The certainty of death, faced honestly, converts a king into a perfect student in a single day.",
    "What should one about to die do? — and we are all about to die — hear of the Lord, remember Him.",
    "A curse received without resentment became the doorway to liberation." ] },

{ id:"khatvanga", cat:"bhagavatam", title:"King Khaṭvāṅga — One Hour Left",
  source:"Śrīmad Bhāgavatam, Canto 2", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["death","renunciation","time","one-pointedness"],
  gist:"The warrior-king Khaṭvāṅga fights for the gods and helps defeat the demons. Offered a boon, he asks only how long he has to live — and is told: less than one hour. He does not spend it on farewells, pleasures or monuments. In that one muhūrta he renounces every thought of the world, fixes his whole mind on Śrī Hari, and attains the Lord before the hour ends. Śukadeva tells this to Parīkṣit as encouragement: you have seven whole days — Khaṭvāṅga needed less than one hour.",
  messages:[
    "Liberation is a matter of intensity, not duration.",
    "If one hour wholly given to God is enough, no one can plead lack of time.",
    "Knowing the deadline is a blessing; living as if there is none is the real curse." ] },

{ id:"jaya-vijaya", cat:"bhagavatam", title:"Jaya and Vijaya — Enemies by Choice, for Speed",
  source:"Śrīmad Bhāgavatam, Canto 3 & 7", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["grace","hatred","remembrance","liberation"],
  gist:"Jaya and Vijaya, gatekeepers of Vaikuṇṭha, bar the door to the four boy-sages, the Kumāras, mistaking the eternally young knowers of Brahman for children. Cursed to fall to earth, they are given a choice by the Lord: seven births as His devotees, or three births as His enemies — then return. They choose three births of enmity, unable to bear a longer separation. So they become Hiraṇyākṣa and Hiraṇyakaśipu, Rāvaṇa and Kumbhakarṇa, Śiśupāla and Dantavakra — each pair slain by the Lord Himself, each thinking of Him constantly, though in hatred — and are restored to His side.",
  messages:[
    "Constant remembrance, even as an enemy, binds one to God faster than tepid devotion.",
    "The Lord's blows are also His embrace; He personally comes for those who cannot forget Him.",
    "What matters is the intensity of the mind's dwelling on God, not only its flavour — how much more, then, does love accomplish." ] },

{ id:"daksha-sati", cat:"bhagavatam", title:"Dakṣa's Sacrifice and the Death of Satī",
  source:"Śrīmad Bhāgavatam, Canto 4", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["pride","ego","devotion","anger"],
  gist:"Dakṣa, the powerful patriarch, nurses a wound: his son-in-law Śiva did not rise to honour him in the assembly. Swollen with the pride of position, he holds a colossal sacrifice and pointedly excludes Śiva — the very Auspiciousness that all sacrifice serves. His daughter Satī, Śiva's wife, goes uninvited to her father's house, hears her husband reviled, and rather than live in a body born of the offender, yields it to yogic fire. Grief and fury break over the world; Vīrabhadra, born of Śiva's wrath, destroys the sacrifice; Dakṣa's proud head is replaced by a goat's. When Śiva is finally propitiated and the sacrifice completed with him honoured, the lesson is sealed: no rite is complete that excludes the Divine out of wounded vanity.",
  messages:[
    "Religious performance minus reverence is ego wearing ritual dress.",
    "Pride of position blinds a man even to the sacred standing in his own family.",
    "Whatever excludes God — however grand, however 'correct' — ends in ruin." ] },

{ id:"dhruva", cat:"bhagavatam", title:"Dhruva — The Child Who Would Not Settle for Less",
  source:"Śrīmad Bhāgavatam, Canto 4", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["determination","tapas","insult","devotion","one-pointedness"],
  gist:"Five-year-old Dhruva climbs onto his father's lap and is pulled away by his stepmother: you were not born from my womb; you have no right here. Wounded, he goes to his mother, who tells him through tears that only the Lord can grant what the world denies. The child walks alone into the forest. Sage Nārada, sent to dissuade him, becomes his guru instead, giving him the twelve-syllable mantra. In six months of escalating tapas — standing on one foot, breath stilled — the child's concentration presses upon the universe itself until Vishnu appears. And Dhruva, who came for a kingdom, finds the desire fallen away like a shell from a ripe seed; he apologizes for having sought glass while the Lord offered diamonds. He is given the pole star — the one point in the heavens that never wavers.",
  messages:[
    "An insult can be the door to immortality if it turns us inward rather than bitter.",
    "One-pointed determination transmutes even a worldly desire into a spiritual one.",
    "Seek the highest first; lesser things are added — or outgrown." ] },

{ id:"puranjana", cat:"bhagavatam", title:"Purañjana and the City of Nine Gates",
  source:"Śrīmad Bhāgavatam, Canto 4 (Nārada's allegory)", scripture:"Srimad Bhagavatam", masters:["Vyasa","Narada"],
  tags:["allegory","body","attachment","self-forgetfulness","maya"],
  gist:"To turn King Prācīnabarhi from endless ritual, Nārada tells of King Purañjana, who wanders with an unnamed Friend until he finds a splendid city of nine gates and settles there, forgetting the Friend entirely. He falls for a bewitching queen attended by ten servants and a five-hooded serpent, and so identifies with her moods that her joys and sorrows become his own. Years pass in indulgence; the city is attacked by King Fear and his armies, by the daughter of Time who withers all she embraces; the serpent weakens; the city burns; and Purañjana, dying with his mind on his queen, is reborn as a woman. Only lifetimes later does the forgotten Friend — the Self, the Lord — reveal Himself: you were never the city-dweller; you are My own, and We were never apart. The city is the body of nine gates, the queen the intellect, the servants the senses, the serpent the five-fold prāṇa.",
  messages:[
    "The soul's biography: it enters the body-city, falls in love with the mind, and forgets its eternal Friend.",
    "Whatever we constantly identify with, we become — dying thinking of the queen, he became a woman.",
    "The Friend waits through every birth; realization is a reunion, not an acquisition." ] },

{ id:"jada-bharata", cat:"bhagavatam", title:"King Bharata, the Deer, and Jaḍa Bharata",
  source:"Śrīmad Bhāgavatam, Canto 5", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["attachment","rebirth","detachment","self-knowledge","equanimity"],
  gist:"Emperor Bharata renounces a world-spanning kingdom at the height of glory for forest meditation. He rescues a newborn fawn whose mother died in fright at a lion's roar — and slowly, tenderly, fatally, his heart winds itself around it. His meditation shortens; his thoughts follow the deer; his dying moment finds him anxious not for God but for the fawn — and he is reborn a deer, though one who remembers. In his next human birth, as Jaḍa Bharata, he guards the inner flame so fiercely that he feigns dullness, accepting ridicule and menial work without a word. Seized to carry King Rahūgaṇa's palanquin, he steps unevenly to avoid crushing ants; threatened by the king, he finally speaks — and the wisdom of the Self that pours from the 'idiot' brings the monarch to his feet as a disciple.",
  messages:[
    "Attachment does not announce itself as a vice; it arrives dressed as compassion and love.",
    "No progress is ever lost — one life's sādhana sprouts unfailingly in the next.",
    "The wise may hide behind dullness; never measure a soul by its packaging." ] },

{ id:"ajamila", cat:"bhagavatam", title:"Ajāmila — The Power of the Name",
  source:"Śrīmad Bhāgavatam, Canto 6", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["divine-name","grace","redemption","death"],
  gist:"Ajāmila, once a pious brahmin, falls into a degraded life and spends decades in vice. Dying, he sees the terrifying messengers of Yama approach — and in sheer panic calls out to his youngest son, whom he happened to name 'Nārāyaṇa.' The Name, uttered without devotion, even by accident, summons the radiant attendants of Vishnu, who halt Yama's servants. In the debate that follows comes the great teaching: the Lord's name is not a password but a fire — it burns regardless of the intention of the hand that touches it. Spared, Ajāmila is shaken awake by what he witnessed; he renounces everything and this time takes the Name knowingly, attaining liberation.",
  messages:[
    "No fall is final; the sacred works on us even through impure motives.",
    "Grace received accidentally must be completed deliberately — Ajāmila's second act is the real story.",
    "Name the highest in what you love most (he reached God through his son's name); habit becomes salvation." ] },

{ id:"dadhichi", cat:"bhagavatam", title:"Dadhīchi's Gift — Bones for a Thunderbolt",
  source:"Śrīmad Bhāgavatam, Canto 6", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["sacrifice","service","body","fearlessness"],
  gist:"The demon Vṛtra, invincible to every weapon, drives the gods to despair. The Lord directs them to the sage Dadhīchi: only a weapon made from the bones of that austerity-hardened body can slay Vṛtra — if the sage will give it. The gods come begging for, of all alms, his skeleton. Dadhīchi smiles at the request that would terrify anyone else: this body must fall someday, devoured by dogs or worms; blessed is it if its very bones can serve all beings. He yields his life in yoga; from his spine Viśvakarmā fashions the vajra, the thunderbolt; and with it Indra fells Vṛtra. To this day the thunderbolt — symbol of irresistible strength — is made of a giver's bones.",
  messages:[
    "The strongest force in the universe is fashioned from self-sacrifice.",
    "The body is a loan; the wise repay it as service before death forecloses.",
    "Detachment is not indifference to the world but the freedom to give everything to it." ] },

{ id:"prahlada", cat:"bhagavatam", title:"Prahlāda — The Devotee in the House of Hate",
  source:"Śrīmad Bhāgavatam, Canto 7", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["faith","devotion","fearlessness","omnipresence","forgiveness"],
  gist:"Born to Hiraṇyakaśipu, a king at war with God Himself, the boy Prahlāda remembers Nārāyaṇa in every breath. His father tries persuasion, then teachers, then terror: the child is hurled from cliffs, trampled by elephants, poisoned, cast into fire — and remains untouched, unafraid, unresentful. \"Where is your God? Is he in this pillar?\" roars the king, striking it. \"He is in the pillar; He is in the smallest atom,\" says the boy calmly. The pillar bursts and Narasiṁha — neither man nor beast, at twilight, on a threshold, with claws for weapons — emerges through every loophole of the tyrant's boon to end him. Offered any boon, Prahlāda asks only that no desire ever sprout in his heart — and that his father be forgiven.",
  messages:[
    "Faith is not the absence of adversity but equanimity within it.",
    "An omnipresent God needs no defending — only remembering.",
    "True devotion asks nothing, not even safety; it asks for desirelessness, and forgives its persecutor." ] },

{ id:"gajendra", cat:"bhagavatam", title:"Gajendra Mokṣa — The Elephant and the Crocodile",
  source:"Śrīmad Bhāgavatam, Canto 8", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["surrender","grace","ego","helplessness","prayer"],
  gist:"Gajendra, a mighty elephant king, sports in a lotus lake when a crocodile seizes his leg. For a thousand years the struggle rages, strength against strength, and the elephant who never knew defeat slowly exhausts every ounce of power. His herd and family, helpless, drift away. Only when his own might is completely spent does he do the one thing left: he lifts a lotus with his trunk and cries out to the unborn Lord of all with total helplessness. Vishnu does not walk — He rushes on Garuda, and with His discus frees the elephant, and the crocodile too, who regains a celestial form. In water — the crocodile's own element — the world will always defeat us; in the Lord's hands even the captor is freed.",
  messages:[
    "The ego's strength must be fully exhausted before surrender becomes real.",
    "Grace is never late; it waits only for 'I can manage alone' to dissolve.",
    "One flower offered in true helplessness outweighs a thousand years of struggle." ] },

{ id:"churning", cat:"bhagavatam", title:"The Churning of the Ocean — Poison Before Nectar",
  source:"Śrīmad Bhāgavatam, Canto 8", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["perseverance","sadhana","poison","grace","cooperation"],
  gist:"Gods and demons, deadlocked, agree to churn the ocean of milk for the nectar of immortality: Mount Mandara the churning rod, the serpent Vāsuki the rope, the Lord Himself as the tortoise Kūrma bearing the mountain on His back. First rises not nectar but the hālāhala — world-scorching poison — and the enterprise nearly ends in universal death until Śiva drinks it, holding it in his throat, which turns blue. Then, one by one, the treasures emerge: the wish-cow, the celestial tree, Lakṣmī herself — each claimed, each a distraction — until at last Dhanvantari rises with the pot of nectar. The demons snatch it; the Lord as the enchantress Mohinī beguiles them into handing it back and serves it to the gods; Rāhu, sneaking a sip, is beheaded — deathless head, dead body — becoming the eclipse that still swallows sun and moon.",
  messages:[
    "In every deep churning — of a life, a mind, a sādhana — poison rises before nectar; do not stop at the poison.",
    "Someone with the strength of Śiva must absorb the world's venom without swallowing or spitting it — that is greatness.",
    "The treasures along the way are the seeker's tests; only one prize was the point." ] },

{ id:"bali-vamana", cat:"bhagavatam", title:"Bali and Vāmana — Three Steps of a Dwarf",
  source:"Śrīmad Bhāgavatam, Canto 8", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["surrender","generosity","ego","truthfulness","grace"],
  gist:"The demon-king Bali, virtuous and invincible, conquers the three worlds. To restore balance the Lord comes to his sacrifice as Vāmana, a radiant dwarf brahmin boy, and asks for just three paces of land measured by his own small feet. Bali laughs at the modest request; his guru Śukrāchārya, seeing through the disguise, forbids the gift — and Bali, choosing his word over his advantage and even over his guru's command, pours the water of donation. The dwarf grows cosmic: one stride covers the earth, the second the heavens — and there is nowhere left for the third. Bali, stripped of everything, unbowed in truth, offers his own head. The Lord's foot rests on it, pressing him to the netherworld — where the vanquished king finds the Lord Himself standing guard at his door forever.",
  messages:[
    "God comes small and asking; the ego's empire is lost in the moment it condescends to give 'a little.'",
    "When everything is taken, offer the head — the ego itself; that is the third step.",
    "Whoever gives all to the Lord finds the Lord becoming his doorkeeper: surrender enslaves God." ] },

{ id:"ambarisha", cat:"bhagavatam", title:"Ambarīṣa and Durvāsā — The Disc That Guards Devotees",
  source:"Śrīmad Bhāgavatam, Canto 9", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["humility","forbearance","devotion","anger","grace"],
  gist:"King Ambarīṣa rules an empire yet lives as the Lord's servant, every limb engaged in devotion. Completing a year-long vow, he must break his Ekādaśī fast within a sacred hour — but the fiery sage Durvāsā arrives as guest and delays at his bath. Trapped between insulting a guest and breaking the vow, the king takes only a sip of water. Durvāsā, enraged at this 'insult,' tears out a hair and hurls a demoness at him; the king does not move or defend himself. The Lord's own Sudarśana disc incinerates the demoness and turns on the sage, who flees across the universe — to Indra, to Brahmā, to Śiva — none can help. Vishnu Himself declares: I am bound by my devotees; I have given them my heart — seek pardon from Ambarīṣa. The sage falls at the feet of the king, who has been fasting and praying for the sage's welfare all along.",
  messages:[
    "The forbearance of the humble is mightier than the fury of the powerful.",
    "God declares Himself the servant of His servants; devotion binds the Almighty.",
    "Ambarīṣa's greatness: he prayed for the man who tried to destroy him." ] },

{ id:"rantideva", cat:"bhagavatam", title:"Rantideva — The Last Cup of Water",
  source:"Śrīmad Bhāgavatam, Canto 9", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["compassion","charity","seeing-god-in-all","selflessness"],
  gist:"After forty-eight days without food or water, King Rantideva — who has given away everything — receives at last some rice pudding, wheat and water for his starving family. As they sit to eat, a brahmin guest arrives; seeing the Lord dwelling in him, Rantideva serves him first. Then a labourer comes; he receives Rantideva's own portion. Then a hunter with his hungry dogs; the remaining scraps go to them. Only a little water is left, and as the king raises it to his lips a parched outcaste begs for it. Rantideva gives the water with the prayer that made him immortal: I do not ask for the eight powers, nor even for liberation — only to live in all beings and take on their sufferings so that they may be free of misery. Then Māyā's veil falls away, and the trinity of gods stand revealed as his testers.",
  messages:[
    "Compassion at its summit prefers others' relief to its own liberation.",
    "To see the Lord in the guest — brahmin, labourer, hunter, outcaste alike — is worship beyond ritual.",
    "The final gift, given from utter emptiness, is the one that reveals God." ] },

{ id:"damodara", cat:"bhagavatam", title:"Yaśodā Binds the Infinite — and Sees the Universe in His Mouth",
  source:"Śrīmad Bhāgavatam, Canto 10", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["love","devotion","maya","motherhood","grace"],
  gist:"Twice the cowherd mother Yaśodā glimpses who her child is — and twice love mercifully veils it. When little Krishna is accused of eating mud, she commands him to open his mouth: within it she sees the whole universe — sky, stars, oceans, time, herself holding the child in whose mouth she is looking — until the Lord casts His māyā over her and she simply gathers her boy into her lap. Later, churning butter, she catches the butter-thief and decides to bind him to a mortar. Her rope falls short by two fingers; she joins another, and another — every rope in Gokula — always two fingers short, for no rope can bind the Infinite. But seeing His mother sweating, flowers slipping from her hair, the Lord lets Himself be bound — by love, and by her effort. He is called Dāmodara: He whose belly bears the mark of the rope.",
  messages:[
    "The Infinite cannot be bound by any means — but binds Himself for love plus effort (the two missing fingers: grace and grit).",
    "God prefers the lap of loving simplicity to the awe of cosmic vision.",
    "The universe in the child's mouth: the whole of Vedānta hidden in a nursery scene." ] },

{ id:"kaliya", cat:"bhagavatam", title:"The Taming of Kāliya",
  source:"Śrīmad Bhāgavatam, Canto 10", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["ego","poison","grace","transformation"],
  gist:"The serpent Kāliya poisons a bend of the Yamunā until birds fall dead flying over it and trees wither on its banks. The boy Krishna leaps from a kadamba tree into the deadly water. Kāliya coils around him; Gokula despairs on the bank — until the Lord expands, breaks free, and rises dancing on the serpent's hoods, His feet beating time on head after head, humbling each hood as it rears. The serpent, blood-flecked and broken of pride, and his wives with him, surrender: we are born venomous, it is our nature — but your foot's touch is on our head. Krishna does not kill him; he banishes him to the sea, marked with the imprint of divine feet, safe forever from his old enemy Garuda by that very mark.",
  messages:[
    "The ego is not destroyed but danced upon — humbled hood by hood, and then redeemed.",
    "Even inherited poison ('it is our nature') is no bar to grace once pride bows.",
    "The mark left by God's discipline becomes lifelong protection." ] },

{ id:"govardhana", cat:"bhagavatam", title:"Lifting Mount Govardhana",
  source:"Śrīmad Bhāgavatam, Canto 10", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["faith","refuge","pride","nature","grace"],
  gist:"Krishna persuades the cowherds to redirect their annual sacrifice from Indra, god of rain, to Govardhana hill, the cows and the brahmins — the visible givers of their livelihood. Indra, stung in his pride, unleashes the clouds of universal destruction on Vraja. The seven-year-old boy lifts the mountain on the little finger of his left hand and holds it — for seven days and nights, without food or rest — a living umbrella under which every man, woman, child and cow of Vraja shelters, watching His face. The deluge exhausts itself against a hill held on a child's finger; Indra, shamed, descends to beg forgiveness from the boy he tried to drown.",
  messages:[
    "Worship what actually sustains you; gratitude belongs to the near and visible as much as the high and far.",
    "Under grace, the immovable becomes light — one finger of God outweighs the fury of heaven.",
    "Take shelter and keep your eyes on Him; the storm is His problem." ] },

{ id:"muchukunda", cat:"bhagavatam", title:"Muchukunda's Long Sleep — and the Glance That Burned",
  source:"Śrīmad Bhāgavatam, Canto 10", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["grace","dispassion","time","strategy"],
  gist:"The ancient king Muchukunda, exhausted after ages of defending the gods, asks for only one boon: long, undisturbed sleep — with the rider that whoever wakes him will be burnt to ashes by his first glance. Ages later, Krishna, pursued by the barbarian Kālayavana whom no weapon of the Yadus may slay, seems to flee the battlefield (earning the name Raṇchoḍ, 'deserter of battle') and slips into that very cave, laying His yellow scarf over the sleeper. Kālayavana, storming in, kicks the sleeping figure awake — and the opening glance of Muchukunda reduces him to ash. The king then beholds the Lord he served across the ages, asks nothing but freedom from further entanglement, and goes north for tapas.",
  messages:[
    "What looks like God's retreat is strategy; His 'flight' placed the enemy exactly where destiny waited.",
    "Lifetimes of unrewarded service are never forgotten; the Lord walks into the cave Himself.",
    "Offered anything, the weary wise ask only for dispassion and His remembrance." ] },

{ id:"sudama", cat:"bhagavatam", title:"Sudāmā's Handful of Beaten Rice",
  source:"Śrīmad Bhāgavatam, Canto 10 (Śrīdāmā/Sudāmā)", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["friendship","poverty","love","grace","asking"],
  gist:"Sudāmā, Krishna's boyhood schoolmate, lives in cheerful destitution until his wife persuades him to visit his old friend, now Lord of Dwārakā. Ashamed of his gift — a rag of beaten rice flattened by a neighbour's charity — he hides it. Krishna runs to embrace the ragged brahmin, seats him on His own bed, washes his feet with His queens fanning him, and then, spying the hidden bundle, snatches it with delight: 'What have you brought me?' He eats one handful of the dry rice as the wealth of the worlds; Rukmiṇī stays His hand at the second. Sudāmā, too shy to ask for anything, walks home empty-handed and rich in love — to find his hut transformed into a palace. He lives on in it unattached, having learned that the Lord gives most to those who ask least.",
  messages:[
    "God measures the gift by the love in it, not the market in it — one handful of rice bought two worlds.",
    "True friendship ignores the distance between palace and hut.",
    "Sudāmā never asked; grace answers the unspoken need of one who comes only for love." ] },

{ id:"avadhuta", cat:"bhagavatam", title:"The Avadhūta and His Twenty-Four Gurus",
  source:"Śrīmad Bhāgavatam, Canto 11 (Uddhava Gītā) — retold by Sri Ramakrishna", scripture:"Srimad Bhagavatam", masters:["Vyasa","Sri Ramakrishna"],
  tags:["learning","humility","nature","discrimination","detachment"],
  gist:"King Yadu meets a radiant wandering sage and asks the source of his joy. The avadhūta answers: I have twenty-four gurus. The earth taught me forbearance; air, to move untainted through all things; the sky, that the Self is untouched by clouds passing through it; water, purity; fire, to consume everything offered yet remain itself. The moon's phases taught that change belongs to the body, not the Self; the python, to be content with what comes unsought; the sea, to stay full and unmoved whether rivers pour in or fail. The moth diving into flame warned him against the eyes' greed; the honey-gatherer against hoarding; the elephant against lust; the deer against the snare of sweet sound; the fish against the tongue. A maiden removing her jangling bangles till one remained silent taught solitude; the arrow-maker so absorbed he missed a royal procession taught concentration; the pigeon destroyed by attachment to its family taught the cost of clinging.",
  messages:[
    "For an alert mind, the whole world is faculty — every creature and element carries a lesson.",
    "Wisdom is gathered like honey, a little from many flowers, without burdening any.",
    "Most lessons are warnings written in others' fates; the wise read them without paying the fee themselves." ] },

{ id:"markandeya", cat:"bhagavatam", title:"Mārkaṇḍeya and the Vision of the Deluge",
  source:"Śrīmad Bhāgavatam, Canto 12", scripture:"Srimad Bhagavatam", masters:["Vyasa"],
  tags:["maya","time","vision","tapas"],
  gist:"The immortal sage Mārkaṇḍeya, having conquered death by devotion to Śiva, performs tapas so long that the Lord offers him a boon: he asks to see the Lord's māyā. Soon the cosmic deluge breaks: the seven seas swallow the worlds; alone in the roaring dark, the sage is tossed for what feels like millions of years — until he sees a banyan leaf, and on it an infant, radiant, sucking its own toe. Drawn near, he is swept into the child's breath — and inside sees the entire universe restored: heavens, sages, his own hermitage. Breathed out again into the black waters, he strains toward the child, who vanishes at his touch — and the sage finds himself sitting in his āśrama as before, the deluge only a moment of the Lord's play.",
  messages:[
    "Aeons of terror and the whole cosmos can be contained in one breath of the Infinite.",
    "Māyā is real enough to drown in and unreal enough to vanish at a touch.",
    "Asking to 'see māyā' is asking to be humbled; even deathless sages cannot fathom His play." ] },

/* ================= III. SRI RAMAKRISHNA ================= */
{ id:"grass-tiger", cat:"ramakrishna", title:"The Grass-Eating Tiger",
  source:"Tales & Parables of Sri Ramakrishna — retold by Swami Vivekananda, Swami Ramdas", scripture:"Parable", masters:["Sri Ramakrishna","Swami Vivekananda"],
  tags:["self-knowledge","identity","guru","fearlessness","conditioning"],
  gist:"A tigress dies leaping upon a flock of goats, leaving her newborn cub behind. Raised by goats, the cub eats grass, bleats and trembles like a goat — it has never known anything else. One day a great tiger attacks the flock and stops, astonished, at the sight of a grass-eating tiger. He drags the cub to a pool: look — your face and mine, the same! He forces meat between its jaws; the cub resists, whimpers — then tastes blood, and something ancient stirs. The body straightens, the eyes change, and from its throat comes at last not a bleat but a roar. Vivekananda would end the telling with a challenge: you are lions dreaming you are sheep.",
  messages:[
    "Our weakness is a case of mistaken identity; the soul is a tiger that forgot itself among the timid.",
    "The guru gives nothing new — he shows us our own face in the water.",
    "One taste of the Real undoes a lifetime of conditioning." ] },

{ id:"salt-doll", cat:"ramakrishna", title:"The Salt Doll That Went to Fathom the Ocean",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["samadhi","ego","brahman","dissolution"],
  gist:"A doll made of salt set out to measure the depth of the ocean, meaning to come back and report exactly how deep the waters were. The moment it stepped in, it began to dissolve — legs, body, arms — and before it could fathom anything there was no doll left to bring back the news. Sri Ramakrishna told this when asked what one experiences in the highest samādhi: the 'I' that would describe Brahman melts in Brahman. Who remains to report?",
  messages:[
    "The Infinite cannot be measured by the finite — only entered.",
    "The ego that wants to 'know God' as an object must be willing to dissolve into what it seeks.",
    "The price of the ultimate answer is the questioner." ] },

{ id:"hiss-dont-bite", cat:"ramakrishna", title:"Hiss You May, But Bite You Shall Not",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["ahimsa","discrimination","boundaries","strength"],
  gist:"A venomous snake terrorized a village path until a holy man gave it a mantra and taught it not to harm any creature. The snake obeyed completely. Soon the village boys discovered it was harmless and stoned it, dragged it, left it half-dead in its hole. When the sage returned he found the snake battered and starving and asked what had happened. Hearing the tale he said: I told you not to bite — but who told you not to hiss? Frighten them off when they trouble you; only never inject the poison.",
  messages:[
    "Non-violence is not helplessness; goodness must not become an invitation to be trampled.",
    "Renounce the poison — the intent to harm — but keep the hiss: firmness and protective strength.",
    "Virtue without discrimination injures the virtuous." ] },

{ id:"elephant-mahut", cat:"ramakrishna", title:"The Elephant God and the Mahut God",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["seeing-god-in-all","common-sense","discrimination"],
  gist:"A student is taught that God dwells in all beings. Walking through town he sees a mad elephant charging, its mahut shouting from above: get out of the way! The student reasons — the elephant is Nārāyaṇa; why should I flee from God? — stands his ground, bows, and is picked up by the trunk and flung aside, badly hurt. 'Didn't you teach me God is in everything?' he groans to his guru. 'Yes, my child — God was in the elephant. But God was also in the mahut who warned you. Why did you not listen to the mahut Nārāyaṇa?'",
  messages:[
    "Spiritual truth without common sense becomes folly.",
    "The Divinity that fills all beings also speaks through warnings, teachers and circumstance.",
    "Seeing God everywhere includes seeing Him in the voice of caution." ] },

{ id:"go-forward", cat:"ramakrishna", title:"The Woodcutter — \"Go Forward!\"",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["perseverance","sadhana","depth","contentment"],
  gist:"A poor woodcutter met a holy man who told him only two words: go forward. Venturing deeper into the forest than ever before, he found a grove of sandalwood and grew prosperous. Days later he remembered — the sage said go forward, not stop — and pressing on found a silver mine; further still, gold; further yet, diamonds and wealth beyond reckoning. So too the inner life: a little japa brings peace and the seeker thinks he has arrived. Whatever you attain, do not halt there; beyond your first blessings lie mines you cannot yet imagine.",
  messages:[
    "The greatest obstacle to the highest is satisfaction with the good.",
    "Every spiritual experience is a milestone, not a destination.",
    "Depth rewards persistence — keep going until the forest ends in the Infinite." ] },

{ id:"seven-jars", cat:"ramakrishna", title:"The Seven Jars of Gold",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["greed","desire","contentment","wealth"],
  gist:"A barber passing a haunted tree hears a voice: will you accept seven jars of gold? Greed leaps up; he cries yes, runs home, and finds the jars there — six full, the seventh only half-full. The half-empty jar becomes a wound. He melts his ornaments into it; it stays half-full. He starves his family, begs a raise from the king, doubles his income — the jar swallows everything and remains exactly half-full, while the once-cheerful barber grows haggard and miserable. The king, noticing, asks: have you by any chance accepted the seven jars? The gold of the yakṣa, he explains, is not for spending but for hoarding — and the seventh jar is desire itself, which can never be filled. The barber returns the jars and recovers his peace with his poverty.",
  messages:[
    "Desire is the seventh jar: pour in the whole world and it remains half-empty.",
    "Wealth that cannot be enjoyed or shared owns its owner.",
    "The misery on the face reveals the jar accepted in secret; contentment returns the moment it is renounced." ] },

{ id:"kalpataru", cat:"ramakrishna", title:"The Wish-Fulfilling Tree — and the Tiger Behind Its Joys",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["desire","thought-power","fear","worldliness"],
  gist:"An exhausted traveller rests in the shade of a tree, not knowing it is the kalpataru, the celestial wish-fulfilling tree. He idly wishes for a soft bed — one appears. For a maiden to stroke his tired legs — she appears. For a feast — it appears. Then a thought crosses him: what if a tiger should come out of this jungle and devour me? — and it does. The world, said Sri Ramakrishna, is that tree: it grants what we persistently think. Ask carelessly and the last wish — fear — eats the wisher.",
  messages:[
    "Mind is the wish-tree; thoughts are prayers, and all of them are answered.",
    "Worldly boons carry a tiger in their shadow — enjoyment ends in fear and loss.",
    "Guard the imagination: what you dwell on, you summon." ] },

{ id:"pumpkin-cutter", cat:"ramakrishna", title:"Elder, the Pumpkin-Cutter",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["worldliness","purpose","mediocrity"],
  gist:"In many households lives an elderly man with nothing particular to do. He sits in the parlour smoking his hubble-bubble, entertains the children, and now and then is called to the inner court for his one duty — cutting a pumpkin, since the women send for him whenever one must be cut. Hence his nickname: Elder, the pumpkin-cutter. He is neither a man of the world nor a devotee of God — and that, said Sri Ramakrishna, is not good. Better to burn for something.",
  messages:[
    "A life of comfortable drift serves neither the world nor God.",
    "Half-heartedness is its own tragedy; choose an aim and pour yourself into it.",
    "Usefulness that costs nothing amounts to a nickname, not a life." ] },

{ id:"hamba-tuhu", cat:"ramakrishna", title:"From 'Hamba' to 'Tuhu' — From I to Thou",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["ego","surrender","suffering","humility"],
  gist:"The cow cries 'hamba' — which in Bengali wordplay means 'I'. And see how it suffers for that I: yoked to the plough in sun and rain, then the butcher, then shoes from its hide, then drums from its skin, mercilessly beaten still. Its troubles end only at the last: when strings made from its entrails are strung on the carder's bow, the sound they make is 'tuhu, tuhu' — 'Thou, Thou.' Only when I becomes Thou is the suffering over. O Lord, I am the servant, Thou art the Master; I am the child, Thou art the Mother.",
  messages:[
    "Egotism is the cause of all suffering; the world beats the 'I' out of us blow by blow.",
    "Surrender voluntarily what life will otherwise extract painfully.",
    "The whole of sādhana is one change of pronoun: from I to Thou." ] },

{ id:"sankara-disciple", cat:"ramakrishna", title:"Śaṅkarāchārya and the Imitating Disciple",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["imitation","realization","humility","knowledge"],
  gist:"The great Śaṅkara had a foolish disciple who imitated his Master in everything. Śaṅkara uttered 'Śivo'ham' — I am Śiva — and the disciple parroted 'Śivo'ham.' To cure him, Śaṅkara one day stopped at a smithy, drank a pot of molten iron, and invited the disciple to do the same. The disciple could not — and from that day gave up saying 'Śivo'ham.' The words of the realized are receipts for an experience; on other lips they are only echoes.",
  messages:[
    "Do not mimic the statements of the illumined without their attainment.",
    "The test of 'I am Śiva' is what one can bear, not what one can pronounce.",
    "Humility about one's actual state is safer than borrowed heights." ] },

{ id:"pandit-swim", cat:"ramakrishna", title:"The Pandit Who Could Not Swim",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["knowledge","practicality","pride","liberation"],
  gist:"Crossing the Ganges by boat, a pandit parades his erudition before a quiet fellow-passenger: do you know the Vedānta? No, revered sir. The Sāṁkhya, the Pātañjala? No, revered sir. Have you read no philosophy whatsoever? No, revered sir. Then a storm rises and the boat begins to sink. The passenger asks: sir, can you swim? No, gasps the pandit. 'I don't know Sāṁkhya or Pātañjala,' says the man, 'but I can swim.' The one thing needful is to know how to cross the river of the world.",
  messages:[
    "Scholarship about the water is no substitute for the ability to swim it.",
    "Judge knowledge by what it saves you from, not by what it lets you display.",
    "One practical realization outweighs six systems of philosophy in a storm." ] },

{ id:"boy-fed-god", cat:"ramakrishna", title:"The Boy Who Actually Fed God",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["faith","devotion","innocence","prayer"],
  gist:"A brahmin leaving on business tells his young son: give the offering to the Deity today; see that God is fed. The boy places the food before the image and waits. The image neither eats nor speaks. Again and again the boy pleads: O Lord, come down and eat; it is already late. Nothing. At last he bursts into tears: my father asked me to feed you — why won't you eat from my hands? And drawn by that guileless longing, the Deity, smiling, came down from the altar in human form, sat before the meal, and ate it. When the family asked the boy to bring away the offering, he answered in perfect innocence: God has eaten everything.",
  messages:[
    "Faith that has never learned that 'it cannot happen' is precisely the faith to which it happens.",
    "God hungers not for the food but for the longing behind it.",
    "Weeping sincerity accomplishes what perfect ritual cannot." ] },

{ id:"pot-of-curds", cat:"ramakrishna", title:"The Widow's Pot of Curds",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["faith","guru","grace","humility"],
  gist:"For a festival at his house a guru's disciples pledge provisions, each by his means. A poor widow with one cow brings a single jar of milk. The guru, expecting her to supply all the milk and curd, throws it away in anger and snaps: go and drown yourself. The widow accepts even this as her teacher's command and walks to the river — where God, pleased with her guileless faith, appears and gives her an inexhaustible pot of curds: the more you pour, the more will come. The guru, dumbstruck, goes to the river himself declaring he will drown unless she shows him God. God appears — but the guru cannot see Him. The widow pleads for her teacher, and the answer exposes everything: the faith that obeyed even an angry word made God visible; the pride that commanded could not see Him standing there.",
  messages:[
    "Faith takes even harshness as sacred and turns it to grace.",
    "God is visible to guilelessness and invisible to self-importance — position guarantees nothing.",
    "The vessel of trust is inexhaustible; the more it gives, the more it holds." ] },

{ id:"chameleon", cat:"ramakrishna", title:"The Chameleon on the Tree",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["harmony","religions","brahman","dogmatism"],
  gist:"A man reports seeing a beautiful red creature on a certain tree. Another insists it is green — he saw it himself. A third swears it is yellow; others arrive claiming grey, violet, blue — until they are quarrelling outright. They go to the tree and find a man sitting beneath it who settles everything: I live under this tree and know the animal well. All your descriptions are true — it is a chameleon. Sometimes red, sometimes green, sometimes yellow; and sometimes it has no colour at all. So with God: He has attributes and again He has none; only one who lives under the tree — who dwells on Him constantly — knows the forms He takes and the formlessness beyond them.",
  messages:[
    "Sectarian quarrels are eyewitness reports of different moments of the same Truth.",
    "God is with form, beyond form, and beyond both — as the seeker's state determines.",
    "Live under the tree: constant communion, not occasional glimpses, yields the whole picture." ] },

{ id:"tub-of-dye", cat:"ramakrishna", title:"The Man with the Tub of Dye",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["brahman","forms","wonder","devotion"],
  gist:"A dyer kept one tub of solution. Whatever colour a customer asked — red, yellow, blue — he dipped the cloth in the same tub and out it came in exactly that colour. One customer watched in amazement as colour after colour emerged from the single vat. When his turn came and the dyer asked what colour he wanted, he answered: brother, dye my cloth the colour of the dye in your tub. So God, the one solution, reveals Himself in whatever form His devotees ask; and the rare discerning soul asks not for any one form but for God as He is in Himself.",
  messages:[
    "One Reality yields every form that love sincerely asks of it.",
    "The forms are true — and the source of all forms is truer.",
    "The wisest prayer: show me not my chosen colour, but Your own." ] },

{ id:"ant-sugar-hill", cat:"ramakrishna", title:"The Ant at the Sugar Hill",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["humility","brahman","knowledge","infinity"],
  gist:"An ant went to a hill of sugar. One grain filled its stomach; taking another grain in its mouth for the road, it thought: next time I shall carry home the whole hill. So think shallow minds who claim to have understood Brahman fully. However great the sage — Śukadeva himself — he is at best a bigger ant carrying eight or ten grains. The hill remains.",
  messages:[
    "Brahman is beyond words and thought; every realization is a few grains of an infinite hill.",
    "Claims of complete knowledge measure the smallness of the claimant.",
    "Let the taste of the sugar produce humility, not inventory." ] },

{ id:"homa-bird", cat:"ramakrishna", title:"The Homa Bird",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["nitya-siddha","renunciation","world","aspiration"],
  gist:"The Vedas speak of the homa bird, which lives so high in the sky that the mother lays her egg in mid-air. The egg falls for days and hatches while falling; the chick falls on, growing eyes as it drops. Nearing the earth it suddenly sees the ground rushing up — certain death — and with a shrill cry shoots straight back up toward its mother, looking at nothing else. Such are the souls born with God-consciousness: coming near the world, they see at once what it is, turn, and fly without a backward glance toward the Mother.",
  messages:[
    "Some souls recognize the world's danger on first sight and turn Godward from childhood.",
    "The earth means death to what is highest in us; the ascent is a return to our native altitude.",
    "When the goal is seen clearly, the flight is single-pointed — it 'doesn't look anywhere else.'" ] },

{ id:"eat-mangoes", cat:"ramakrishna", title:"Count Not Leaves — Eat Mangoes",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["practicality","enjoyment-of-god","intellect","devotion"],
  gist:"Two friends enter an orchard. One, full of worldly wisdom, begins counting the trees, estimating the leaves and mangoes and calculating the orchard's value. The other makes friends with the owner, walks to a tree, and at his host's invitation plucks the fruit and eats. Which is the wiser? What is gained by calculations? The vain intellect busies itself with the why and wherefore of creation; the humble lover makes friends with the Creator and enjoys the gift of supreme bliss.",
  messages:[
    "You were brought to the orchard to eat, not to audit.",
    "Befriend the Owner — devotion — and the fruit is freely given.",
    "Metaphysical curiosity, unchecked, can starve a soul standing in an orchard." ] },

{ id:"be-drowned", cat:"ramakrishna", title:"\"Be Drowned!\" — The Fly and the Syrup",
  source:"Tales & Parables of Sri Ramakrishna (to Narendra/Vivekananda)", scripture:"Parable", masters:["Sri Ramakrishna","Swami Vivekananda"],
  tags:["surrender","immersion","fear","bliss"],
  gist:"Sri Ramakrishna asked young Narendra: God is the ocean of bliss — suppose there is a cup of syrup and you are a fly; where will you sit to sip? Narendra, prudent, answered: on the edge, sticking my head out — go far in and I drown and die. And the Master replied: my child, this is the ocean of Satchidānanda; there is no fear of death in it. It is the ocean of immortality — by plunging into it a man does not die, he becomes deathless. One does not lose consciousness by being mad about God.",
  messages:[
    "Prudence, so wise about worldly syrup, is the one error before the ocean of God.",
    "Half-measures at the edge yield sips; only the drowned receive the ocean.",
    "In God, losing oneself is the finding of oneself." ] },

{ id:"dig-one-well", cat:"ramakrishna", title:"Dig One Well — Stick to Your Own Path",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["perseverance","faith","religions","steadiness"],
  gist:"A man set out to sink a well. Advised of a good spot, he dug fifteen cubits — no water — and gave up in disgust. A second adviser laughed at the first choice and pointed elsewhere; he dug twenty cubits there. A third spot: thirty cubits. A fourth adviser promised a place where water would gush at a touch of the spade. Chasing ever-better advice, he ended with a field full of pits and not one drop — when digging fifty cubits in any one spot would have given him water long ago. So with those who taste every path a little: change of method is no substitute for depth of practice.",
  messages:[
    "Depth in one place succeeds where breadth across many places fails.",
    "Every path reaches the water; abandoning each at the first dry spell reaches nothing.",
    "Beware the adviser who promises water without digging." ] },

{ id:"ahalya-boon", cat:"ramakrishna", title:"What to Pray For — Ahalyā's Boon",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["prayer","love","devotion","desirelessness"],
  gist:"When Rāma redeemed Ahalyā from her long curse and offered her a boon, she asked for neither heaven nor honour: only this — that whatever body I am born in, even a pig's, my mind may always meditate on your lotus feet. And Sri Ramakrishna joined his own prayer to hers, the prayer he offered the Divine Mother: here is Thy knowledge and here is Thy ignorance — take them both and give me only pure love for Thee; here is Thy holiness and here is Thy unholiness, Thy good and Thy evil — take them all, and give me only pure love.",
  messages:[
    "Ask not for circumstances but for remembrance within any circumstance.",
    "Even knowledge and holiness are offered back; love alone is kept.",
    "The quality of a prayer reveals the quality of a soul — pray for love, and everything is prayed for." ] },

{ id:"physician-molasses", cat:"ramakrishna", title:"The Physician and His Jars of Molasses",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["teaching","renunciation","integrity","example"],
  gist:"A physician prescribed medicine and told the patient to return another day for instructions about diet. The patient, who lived far away, made the long second journey and was told simply: avoid molasses. A bystander protested — why not have said so the first day and spared him the trip? The physician smiled: that day I had jars of molasses sitting in my room. Had I forbidden molasses then, he would have thought, 'he keeps so many jars, it can't be so bad,' and lost faith in my words. Today the jars are hidden; now the advice will work. One who would teach renunciation must first be seen to renounce.",
  messages:[
    "Precept draws its power from the visible practice of the preceptor.",
    "A teacher's inconsistency quietly cancels his instruction.",
    "Delay that protects faith is better than promptness that destroys it." ] },

{ id:"king-magician", cat:"ramakrishna", title:"The King and the Magician",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["maya","brahman","analysis","reality"],
  gist:"A magician performs before a king. Moving aside, he shows a horseman approaching — brilliantly arrayed, weapons flashing. The king and courtiers begin to analyze what in the apparition is real. Not the horse; not the robes; not the armour — conjured, all of it. At last, beyond the shadow of doubt, they find that the rider alone is there. And as you go nearer to God, said the Master, you see fewer and fewer of His upādhis, His costumes: the ten-armed Mother, then six arms, then the two-armed Gopāla, and at last, face to face, only Light without attribute. Brahman alone is real; nothing whatsoever of the show remains if you analyze.",
  messages:[
    "The world's pageant, analyzed to the end, leaves only the one Rider — Brahman.",
    "Forms are real as appearances, not as substance; nearness dissolves them one by one.",
    "Discrimination is the king's method: keep asking 'what here is real?'" ] },

{ id:"lighted-lantern", cat:"ramakrishna", title:"The Man with the Lighted Lantern",
  source:"Tales & Parables of Sri Ramakrishna", scripture:"Parable", masters:["Sri Ramakrishna"],
  tags:["happiness-within","seeking","self-knowledge"],
  gist:"A man craving a smoke went at dead of night to a neighbour's house to light his charcoal. He knocked and knocked until someone came down and opened the door. Seeing him, the neighbour asked what the matter was. 'Can't you guess? You know how fond I am of smoking; I have come to light my charcoal.' The neighbour burst out laughing: you took all this trouble — and you have a lighted lantern in your hand! What a man seeks is very near him; still he wanders from place to place.",
  messages:[
    "The light we beg from door to door is already burning in our own hand.",
    "Seeking outward is not wrong in direction only — it is unnecessary.",
    "The comedy of the spiritual search: the seeker is the sought." ] },

/* ================= IV. SWAMI RAMA TIRTHA ================= */
{ id:"shahjahan", cat:"ramatirtha", title:"Shahjahan in Prison — The Emperor's Old Habit",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["self-knowledge","identity","ambition","atman"],
  gist:"Emperor Shahjahan, imprisoned by his son Aurangzeb, wrote from his cell asking for a few students to teach. The son sneered: hear this fellow — after ruling so many years he still cannot give up the habit of ruling; now he wants to rule over students! Rama Tirtha turns the sneer into scripture: your real Self is Shāh-e-Jahān, Emperor of the Universe — the name means exactly that — and you have locked Him in the black-hole of the body, the quarantine of the little self. How can the Emperor forget His nature? Even in prison He wants to possess the whole world. All ambition, all avarice, is the imprisoned Infinite remembering its throne.",
  messages:[
    "Ambition is misdirected divinity — the Emperor of the Universe pacing a cell.",
    "No one can jump out of his own nature; the Self will claim the whole because it is the Whole.",
    "Free the prisoner: claim infinity as Self-knowledge, and the craving to possess dissolves." ] },

{ id:"snares-of-99", cat:"ramatirtha", title:"The Snares of Ninety-Nine",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["greed","contentment","happiness-within","wealth"],
  gist:"A poor labourer and his wife lived in their hut in perfect cheer — hard work, plain food, songs in the evening — while their wealthy neighbour, possessed by his possessions, never knew a happy hour. A monk pointed out the contrast, and the rich man decided to test it: by the monk's counsel he secretly threw ninety-nine rupees into the poor man's house. That night, for the first time, no fire was lit there; the couple starved — counting, planning, scheming how to make the ninety-nine a round hundred. Song left the hut; anxiety moved in. The snare of ninety-nine had caught them: not poverty, but the almost-complete sum that demands one more.",
  messages:[
    "Happiness ends not when money is absent but when the craving for 'one more' begins.",
    "Ninety-nine is more restless than zero; near-completeness is desire's sharpest hook.",
    "Contentment is wealth that arithmetic cannot touch." ] },

{ id:"lost-needle", cat:"ramatirtha", title:"The Lost Needle — Searching in the Street",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["happiness-within","seeking","senses"],
  gist:"A woman lost her needle inside her house. Too poor to afford a lamp indoors, she went out and searched the street. A passer-by asked what she sought. My needle. Where did you lose it? In the house. Then why hunt in the street? Because, she said, there is no light in the house — and there is a lantern in the street; I must hunt where I can. Exactly so, says Rama: the Heaven, the home of bliss, is within you — lost there, and hunted for out among the sense-objects, only because the street happens to be lit.",
  messages:[
    "We search where the light is convenient, not where the treasure was lost.",
    "Pleasure-hunting in objects is a search in the wrong street for a needle dropped within.",
    "Kindle the inner lamp — meditation — and search where the loss occurred." ] },

{ id:"crazy-feast", cat:"ramatirtha", title:"The Crazy Man's Feast",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["imagination","desire","maya","worldliness"],
  gist:"A crazy man told the street boys that the Mayor was holding a grand feast for children — candies, sweets, all invited. The boys raced to the Mayor's house and found nothing; the story was his invention. But among the crowd of running children they found the crazy man himself, panting along. Why did you come, when you knew you made it up? He answered: lest there be a real feast — lest my story be true and I miss it. So do we all: by our own imagination we gild the objects of the world, make them desirable — and then run after our own decoration, afraid to miss the feast we ourselves invented.",
  messages:[
    "The world's attractions are our own imagination reflected back at us.",
    "We chase the feast we announced; desire is self-hypnosis in motion.",
    "See the mechanism and the running stops of itself." ] },

{ id:"mirror-house-dog", cat:"ramatirtha", title:"The Dog in the House of Mirrors",
  source:"Parables of Rama (Rama Tirtha) · also told by Swami Ramdas", scripture:"Parable", masters:["Swami Rama Tirtha","Swami Ramdas"],
  tags:["oneness","enmity","self-knowledge","fear"],
  gist:"A dog wandered into a hall walled and roofed with mirrors. To its right — an army of dogs advancing; it wheeled left — thousands more; the third wall, the fourth, the ceiling — everywhere rivals crouching to spring. It barked; every dog barked back, the sound rebounding from all sides. It leapt; they leapt. It fought its reflections until it fell dead of exhaustion on the spot. This world, says Vedānta, is a mirror-house: all these bodies are mirrors, and the one Self is reflected on every side. The ignorant man snarls at his own reflections — 'that man will ruin me, that one will devour me' — and dies fighting himself; the wise man recognizes every face as his own and loves all equally.",
  messages:[
    "All enmity is the Self snarling at its own reflection.",
    "Fight the world and you fight yourself to exhaustion; recognize it and the war ends instantly.",
    "See yourself in all beings — the one cure for fear and hatred alike." ] },

{ id:"moses-snake", cat:"ramatirtha", title:"Moses and the Snake — Grasp the Fearful",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["fear","courage","truth","fearlessness"],
  gist:"When Moses heard the voice in the bush, a hissing snake lay beside him and he was frightened out of his wits. The voice cried: fear not — catch the snake, hold it fast, dare! Trembling, he obeyed — and in his grip the serpent became a splendid staff. The snake, says Rama, is Truth, the coiled Final Reality that terrifies from a distance. Grasped boldly — by putting yourself in the position of the wielder of Divine Law, realizing oneness with Divinity — the terror becomes the sceptre in your hand.",
  messages:[
    "The world is a dreadful dragon to one who fears it, and a faithful staff to one who grasps it with Self-knowledge.",
    "What we flee rules us; what we face serves us.",
    "Courage is the conversion rate between terror and power." ] },

{ id:"want-of-time", cat:"ramatirtha", title:"\"No Time for God\" — A Groundless Complaint",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["time","practice","excuses","remembrance"],
  gist:"Everyone pleads want of time for the spiritual life — the merchant his ledgers, the mother her children, the student his examinations. Rama dismantles the complaint: no one lacks time to breathe, however busy the day; and God is to be made the breath of the soul, not one more appointment in the diary. The miser thinks of his hoard while buying, selling, even sleeping — does he set aside office hours for greed? The lover carries the beloved through every task. Attach the mind to the Real as they attach theirs to their idols, and every moment of work becomes worship; the complaint of time was only the confession of a missing love.",
  messages:[
    "We find time for whatever we truly love; 'no time for God' means 'no love yet.'",
    "Remembrance is carried like breath, not scheduled like a meeting.",
    "Turn the current of habitual thought Godward and the whole day is sādhana." ] },

{ id:"laila-majnun", cat:"ramatirtha", title:"Laila and Majnun — \"Look with My Eyes\"",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["love","projection","beauty","self"],
  gist:"Majnun pined for Laila till his body was a skeleton. The king summoned them both and, finding Laila plain, paraded the fair damsels of his court: choose any of these. Majnun answered: O king, do not make a fool of yourself. Love makes a man blind — you have no eyes to see. Look at her with my eyes, and then say whether she is fair. This, says Rama, is the secret of every charm in the world: you yourself shed your lustre on the object, and then fall in love with your own light.",
  messages:[
    "Beauty is in the beholder because the beholder lends it — objects shine with reflected Self.",
    "All attraction is the Self greeting its own projected radiance.",
    "Withdraw the lending and the world is plain; know the Lender and everything is beautiful rightly." ] },

{ id:"hide-and-seek", cat:"ramatirtha", title:"The Prince at Hide-and-Seek",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["lila","maya","play","world"],
  gist:"A boy prince played hide-and-seek with the noblemen's children and hunted laboriously for the hiders. A bystander scoffed: why all this fuss, when one word of princely authority would summon them out instantly? Because, comes the answer, the game would lose its relish; exercising authority checkmates the play. Just so: you are in reality the omniscient Ruler, but having opened, in fun, the great hide-and-seek of the world, it would not be fair play to assert the authority that ends the game. The world lasts as play only so long as attachment does not make it earnest — and Self-assertion, whenever chosen, ends it.",
  messages:[
    "The world is the Self's game of hide-and-seek with itself.",
    "Attachment turns play into bondage; the game was meant to be relished, not suffered.",
    "At any moment the player may stand up — assert the Self — and the seeking ends." ] },

{ id:"cold-snake", cat:"ramatirtha", title:"The Cold-Stricken Snake — Two Ways to Still the Mind",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["mind-control","desire","meditation","discrimination"],
  gist:"A boy walking over snow found a snake stiff with cold, thought it dead, and carried it home. Before the hearth-fire the snake warmed, stretched — and bit him fatally: the venom had never left. Most people's concentration, says Rama, is only the mind's snake coiled and cold-stricken: the desires seem dead in trance, but the fangs remain, and the warmth of daily life — family, rivals, praise, provocation — revives the serpent with its poison intact. The other way is the snake-charmer's: charm the mind with knowledge, grip it with skill, and draw the fangs — uproot the desires themselves. Then handle the world freely; the snake is toothless.",
  messages:[
    "Suppression freezes desire; discrimination extracts it — only the second is safe.",
    "A stillness that depends on favourable temperature will bite when life warms up.",
    "Test your peace in the marketplace, not only in the cave." ] },

{ id:"wicked-servant", cat:"ramatirtha", title:"The Good Man and His Wicked Servant",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["obstacles","equanimity","strength","gratitude"],
  gist:"A good master kept a servant whose wrong-headed ways would upset the most serious man, yet treated him always charmingly. A guest demanded the man's dismissal. The master's answer was strange: I keep him because he is unfaithful. He is the only person in my world who disobeys and thwarts me; all others flatter and comply. On him alone can I practise patience, forgiveness and evenness of temper; he is my daily gymnasium. Business suffers a little — character profits immensely. Obstacles, concludes Rama, are the paid trainers of the soul; welcome the person who tries you most.",
  messages:[
    "Your most difficult person is your most valuable spiritual equipment.",
    "Virtue untested by opposition is theory; obstacles turn it into muscle.",
    "Do not pray for a smooth world; pray for strength — and recognize its trainers." ] },

{ id:"dream-lion", cat:"ramatirtha", title:"The Dream Lion — The Thought That Eats Itself",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["maya","knowledge","awakening","vedanta"],
  gist:"A dreamer wandered through fairy landscapes — rivers, mountains, gardens — all mere ideas, mere imagination. Then a lion appeared in the dream. This lion too was only a thought; yet it was a wonderful thought, for it did what no other could: it startled the dreamer awake. In waking, the lion devoured all the other dream-objects — landscapes, rivers, forests, gone — and at the same stroke devoured itself; it was seen no more. Such, says Rama, is Vedāntic knowledge: itself arising within the dream of the world, it is the tiger-idea that eats up all false imagination and then consumes its own self, landing you where all thought and language stop.",
  messages:[
    "The world is a dream; Vedānta is the lion dreamt inside it to end it.",
    "True knowledge destroys ignorance and then dissolves itself — no doctrine survives awakening.",
    "Fear in the dream can be grace: what startles you may be what wakes you." ] },

{ id:"rama-truth", cat:"ramatirtha", title:"Rama and Truth — When Nature Takes Your Side",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["truthfulness","perseverance","nature","dharma"],
  gist:"When Śrī Rāmachandra went forth to regain Truth, all nature enlisted: monkeys formed his army, squirrels helped build the bridge, stones forgot their nature and floated on the sea saying, we shall float that the cause of Truth may advance; winds and fire fought on his side. The wind and wave, runs the proverb, are always for the brave. Persist in standing by Truth through the first seeming difficulties, says Rama, and you will find you live in no ordinary world: the whole of Nature is bound to co-operate with and serve the one who stands by Truth.",
  messages:[
    "Stand by Truth and stones will float for you; the universe conspires with integrity.",
    "The struggle is front-loaded — overcome the primitive difficulties and Nature enlists.",
    "Miracles are ordinary events in the life of one who will not leave the Truth." ] },

{ id:"sweepress-pearls", cat:"ramatirtha", title:"The Sweepress and the Fallen Pearls",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["beauty","longing","brahman","world"],
  gist:"A sweepress who cleaned the king's palace picked up, over the years, pearls and flecks of gold fallen from the queen's dress, until her hut glittered with them. Her son, returning after fifteen years abroad, asked where such treasure came from. These, she said, are only the pearls fallen from the queen. The son stood thunderstruck: if the fallen pearls are so beautiful, what must the queen herself be! — and was lost in longing to see her. The stars, the moon, the shining rivers, the world's beauties, says Rama, are but pearls fallen from that Reality. If the droppings so enchant us, what of the Source? Pick up pearls if you must — but let them make you mad to see the Queen.",
  messages:[
    "Every beauty in the world is a fallen pearl from the dress of the Infinite.",
    "Let enjoyment become evidence — reason from the pearl to the Queen.",
    "The world rightly used is an invitation, wrongly used a substitute." ] },

{ id:"shepherd-moses", cat:"ramatirtha", title:"The Shepherd Boy and Moses",
  source:"Parables of Rama (from Maulana Rumi), Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["devotion","sincerity","forms","dogmatism","love"],
  gist:"An illiterate shepherd prayed on the mountain in the only language he had: O Lord, show me your face — I have brought milk of my best goat; I will wash your hair with curd, shampoo your feet, pick the thorns from your soles, fan you, take the lice from your hair — only be kind and show yourself. Moses, passing, struck him in fury: infidel! Has God lice? Do thorns prick His feet? Your cursed soul shall never meet God! The shepherd went away broken. But the divine voice rebuked Moses: I sent you to unite hearts to Me, not to sever them. I look not at the tongue but at the heart within the words. His 'blasphemy' was purer worship than your theology. Moses ran to the wilderness to beg the shepherd's pardon.",
  messages:[
    "God reads the love in a prayer, not its grammar.",
    "Correct theology with a cold heart offends heaven more than warm-hearted 'error.'",
    "Never break a sincere heart in the name of purifying its worship." ] },

{ id:"tateri-ocean", cat:"ramatirtha", title:"The Tateri Bird Against the Ocean",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["faith","determination","inner-strength","atman"],
  gist:"The ocean swept away the eggs of the tiny tateri bird. She reasoned: it will do the same to others — the ocean must be taught a lesson — and the birds began emptying the sea beak by beak. A ṛṣi, watching the absurdity, told them to stop the nonsense. They answered: how can you, a ṛṣi, teach atheism? You see only our bodies and miss our inner strength, our firm resolve. Struck by the reply, the sage himself turned on the ocean in anger and demanded the eggs — and the ocean returned them. Faith in the Ātman, the strength within, concludes Rama, makes the smallest creature more than a match for the sea.",
  messages:[
    "Measure resolve by the Self behind it, never by the size of the body holding it.",
    "Determination without calculation of odds enlists powers beyond calculation.",
    "The ocean yields — eventually — to the beak that will not stop." ] },

{ id:"maid-kings-hand", cat:"ramatirtha", title:"The Maid Who Asked for the King Himself",
  source:"Parables of Rama, Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["prayer","devotion","asking","grace"],
  gist:"On his birthday a king promised his servants whatever they asked; some took money, some promotions, and all were granted. In a corner stood a maid-servant in soiled clothes, downcast amid the rejoicing. Pressed by the king to ask like the rest, she warned him he might not grant it; he swore he would. Then she caught his extended hand: your Majesty, I ask only your hand in marriage — nothing else. Bound by his word, the king married her — and she who asked for nothing but the giver obtained, with him, everything the others had asked for and everything they had not. Ask of God, says Rama, neither wealth nor heaven but God Himself.",
  messages:[
    "Ask for the boons and you get boons; ask for the Giver and all boons follow uninvited.",
    "The lowliest may aim highest — the audacity of love outranks the modesty of merit.",
    "God is caught by the prayer that will accept nothing less than Him." ] },

{ id:"musk-deer", cat:"ramatirtha", title:"The Musk Deer — Hunting Its Own Fragrance",
  source:"Illustration beloved of Swami Rama Tirtha", scripture:"Parable", masters:["Swami Rama Tirtha"],
  tags:["happiness-within","seeking","bliss","self"],
  gist:"The musk deer, intoxicated by a haunting fragrance, runs frantically through forests and over hills searching for its source — tearing through thickets, exhausting itself, ever more desperate as the scent seems always near yet never found — never suspecting that the musk lies in a gland within its own body. So humanity chases happiness through wealth, honours, relationships and lands, growing wearier with each pursuit, while the bliss it hunts is the very nature of the Self it carries everywhere.",
  messages:[
    "Happiness is not found — it is uncovered; the fragrance you seek is the seeker.",
    "Every outer pleasure is only a momentary quieting of desire through which inner bliss briefly shines.",
    "Stop running; turn the nose inward." ] },

{ id:"rama-badshah", cat:"ramatirtha", title:"Rama Bādshāh — The Penniless Emperor",
  source:"From the life of Swami Rama Tirtha", scripture:"Biography", masters:["Swami Rama Tirtha"],
  tags:["renunciation","freedom","fearlessness","wealth"],
  gist:"A brilliant professor of mathematics in Lahore, Tirtha Rama renounced everything and became Swami Rama Tirtha. He travelled to Japan and America without money, organization, or a single letter of introduction — and when asked who he was, replied laughing: I am Rama Bādshāh, Rama the Emperor. Emperor of what, penniless monk? Of the whole world. Emperors possess their lands with anxiety and lose them with grief; I possess the sun, the mountains, the ocean and the stars without fear of taxation or theft. Having renounced everything, everything is mine. Audiences in San Francisco could not refute the laughing monk who owned nothing and lacked nothing.",
  messages:[
    "Ownership is a mental act — and so is renunciation.",
    "Wealth is a fraction whose denominator is desire; shrink the denominator and the poorest is richest.",
    "Fearlessness and laughter are the natural scent of one who has found the unlosable property — the Self." ] },

/* ================= V. SWAMI RAMDAS ================= */
{ id:"yudhishthira-bell", cat:"ramdas", title:"Bhīma Rings the Victory Bell — Do Your Good Acts Now",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["charity","time","death","action"],
  gist:"A poor man asked King Yudhiṣṭhira for help and was told: come tomorrow, I will give you what you want. Overhearing this, Bhīma ran to the great bell rung only for mighty victories and set it clanging. The whole city gathered in confusion, and Yudhiṣṭhira demanded an explanation. Bhīma answered: we have gained a great victory today — victory over death for twenty-four hours! Dharmarāja asked that man to come tomorrow; it means he is certain he will not die till then. Is that not a triumph over death? Yudhiṣṭhira was awakened; he called the poor man back and gave him what he needed without waiting for the morrow.",
  messages:[
    "'Tomorrow' presumes a victory over death that no one has won.",
    "Postponed goodness is goodness gambled against mortality.",
    "Do the good act now — the only hour guaranteed to you is this one." ] },

{ id:"name-vs-scholarship", cat:"ramdas", title:"Twelve Years of Sanskrit — God's Name Alone Saves",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["divine-name","knowledge","devotion","simplicity"],
  gist:"A seeker asked a sādhu how to realize God and was told: repeat God's Name and think of Him constantly. The advice seemed too simple; surely one must first master Sanskrit, the Vedas and Śāstras. He left for a scholarly teacher, tended the āśrama cows, and studied — for twelve years — becoming a great scholar. But God remained unrealized, and he asked his teacher why. The answer: mere scholarship and learning do not lead to God-realization; one must love Him intensely and remember Him ceaselessly through His Name. He had circled twelve years back to the first sādhu's simple word, with the precious years spent on the detour.",
  messages:[
    "The simplest instruction — remember God — is usually rejected precisely because it is simple.",
    "Learning about God and loving God are different journeys; only the second arrives.",
    "Do not let the impressive postpone the essential." ] },

{ id:"narada-farmer", cat:"ramdas", title:"Nārada and the Farmer — Who Is the Greatest Devotee?",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["pride","remembrance","devotion","humility"],
  gist:"Nārada, chanting the Name all twenty-four hours, grew proud and asked Vishnu who His greatest devotee was — expecting the obvious answer. The Lord directed him to a poor farmer who uttered the Name just twice a day, on waking and before sleep. Disappointed and puzzled, Nārada returned to protest. Vishnu handed him a bowl brimming with oil: carry it around the world without spilling a drop. Nārada did — every step absorbed in the balancing. 'How many times did you remember Me on the way?' Not once, Lord; the oil took all my mind. 'That farmer, crushed under his day's burdens, still remembers Me twice daily — never missing, never proud. Judge now who is the greater devotee.'",
  messages:[
    "Devotion is measured against one's burdens, not by one's leisure.",
    "Remembrance that survives a hard life outweighs remembrance that fills an easy one.",
    "The moment devotion counts itself, it has already spilled the oil." ] },

{ id:"devil-pole", cat:"ramdas", title:"The Devil and the Pole",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["mind-control","divine-name","japa","ego"],
  gist:"A man mastered a mantra that summoned a devil who would serve him — on one condition: keep me working every moment, or I devour you. A palace: built in minutes. A road, a whole town: done, and the devil back demanding more, faster than orders could be invented. Terrified, the man ran to a holy man, who advised: plant a bamboo pole and order the devil to climb up and down until further notice. Bound to obey, the devil climbed and descended without rest until, disgusted, it fled. The mind, said Ramdas, is that devil — serve it work or be devoured — and Rām Nām is the pole: give the ego the Name to climb until, exhausted, it disappears.",
  messages:[
    "The unemployed mind turns on its owner; it must be given a task or it consumes you.",
    "Japa is the pole — endless, harmless, ego-exhausting work for the restless mind.",
    "The ego must be made to disappear by its own labour." ] },

{ id:"impostor-guest", cat:"ramdas", title:"The Impostor Guest — Is There an Ego?",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["ego","enquiry","self-knowledge","illusion"],
  gist:"An adventurer who learned of a son-in-law's invitation boarded the same train, rode in the same car from the station, and settled into the father-in-law's house. The host took him for the guest's friend; the guest took him for the host's; and on that double mistake the impostor feasted first, raided the kitchen, and wore the son-in-law's shirts and shoes — each side too polite to question the other's presumed friend. At last, fed up, host and guest compared notes: do you know him? No — do you? At the first direct enquiry into who he really was, the impostor slipped out and vanished. The ego, said Ramdas, is that guest: belonging neither to the body nor the Self, it enjoys the house on unexamined credentials — and cannot survive one honest look.",
  messages:[
    "The ego lives on our failure to ask who it actually is.",
    "Enquiry does not fight the impostor; exposure alone makes it flee.",
    "Ask 'to whom does this I belong?' and the feast is over." ] },

{ id:"alexander-empty", cat:"ramdas", title:"Alexander's Empty Hands",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["impermanence","wealth","death","detachment"],
  gist:"Alexander the Great, richest and most powerful of his age, amassed his wealth through wars and plunder. As death approached, he reflected on the evil done for riches he now could not carry, and gave his courtiers one last order: when my body is borne to the grave, let my two hands hang stretched out, palms open and fully exposed, while the rest is covered — so that my subjects may see that I, the great king, the richest man in the world, went on my final journey empty-handed, unable to take a single coin.",
  messages:[
    "You bring nothing into the world and take nothing out; all that is earned is left behind.",
    "The mightiest hoard buys no luggage allowance on the last journey.",
    "Store what travels — character, devotion, the Name — not what stays." ] },

{ id:"yogi-humbled", cat:"ramdas", title:"The Yogi, the Housewife and the Butcher",
  source:"Stories as told by Swami Ramdas (from the Mahābhārata)", scripture:"Mahabharata", masters:["Swami Ramdas"],
  tags:["duty","service","pride","occult-powers"],
  gist:"A sannyāsī's meditation was disturbed by a bird's droppings; he looked up in anger and the bird burned to ashes. Swollen with his new power, he went begging and called out angrily when a housewife kept him waiting. From inside, tending her sick husband, she answered: I am not a bird to be burnt by your glance. Staggered — how did she know? — he was sent by her to a butcher for further instruction. The butcher greeted him by name, knew who had sent him, and explained: I serve my old parents with all love; they are to me the images of God. Duty done as worship had given the housewife and the butcher a sight that the forest yogi's austerities had only counterfeited.",
  messages:[
    "Powers gained in solitude can be outranked by duties done with love at home.",
    "Service of those given to us — husband, parents, the near — is a complete yoga.",
    "Anger spends in a glance what austerity gathered in years." ] },

{ id:"full-price", cat:"ramdas", title:"The Pearl Necklace — Pay the Full Price",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["surrender","devotion","totality"],
  gist:"A merchant priced a pearl necklace at one thousand rupees. The customer haggled — seven hundred and fifty, nine hundred, nine sixty, nine seventy-five, at last nine hundred and ninety-nine. The merchant would not part with it for one rupee less: I cannot give you the necklace without payment of its full price. To have it, the buyer paid in full. So God, said Ramdas: verily He is priceless, and none can have Him without paying the full price — your entire being in all its aspects. And even that is a bargain: millions of lives offered to Him are meagre recompense for the freedom, peace and joy He returns.",
  messages:[
    "God cannot be had at 999 out of 1000; the last withheld rupee — the reserved corner of self — blocks the sale.",
    "Surrender is total or it is negotiation.",
    "What is paid is finite; what is received is infinite — the full price is the discount." ] },

{ id:"boy-and-bull", cat:"ramdas", title:"The Boy Who Became the Bull",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["thought-power","concentration","meditation","identity"],
  gist:"A schoolboy sat inattentive, his mind on the bull he loved at home. The wise teacher sent him to a hill: sit there and think of your bull as long as you like. For seven days the boy thought of nothing else. Done at last, he came and stood outside the classroom — and when called in, answered that he could not pass through the door: his horns were too long. Constant thought of the bull had made him the bull. Such is the power of concentrated thought — and a man, whose real nature is already divine, attains Divinity far more easily by fixing his mind on God.",
  messages:[
    "You become what you steadily think — the mind takes the shape of its object.",
    "The same law that grew horns grows divinity; only the object differs.",
    "Meditation is not effortful strain but love allowed to dwell." ] },

{ id:"brahmin-cow-indra", cat:"ramdas", title:"The Brahmin, the Cow, and Indra — Whose Hand Was It?",
  source:"Stories as told by Swami Ramdas", scripture:"Parable", masters:["Swami Ramdas"],
  tags:["ego","karma","honesty","pride"],
  gist:"A brahmin, enraged at a cow damaging his beloved garden, struck it dead — then consoled himself: my right hand is the instrument of Indra; Indra, not I, is responsible for the cow's death. Indra came in the guise of an old man, admired the garden, and asked who had reared it with such skill. 'I did — everything with my own hands,' said the brahmin proudly. The visitor resumed his celestial form: so all the good you do, for which men praise you, is done by your own hands — but the killing of the cow alone rests with Indra, and the sin goes to him! Many in the world, added Ramdas, keep exactly these books.",
  messages:[
    "We claim authorship of our virtues and assign our sins to fate, God, or circumstance.",
    "Honest accounting owns both hands — credit and blame alike.",
    "Either surrender all doership to God, or accept all of it; the split ledger is self-deception." ] },

{ id:"coconut-thief", cat:"ramdas", title:"The Coconut Thief and Mother Krishnabai",
  source:"Stories as told by Swami Ramdas (Anandashram)", scripture:"Biography", masters:["Swami Ramdas"],
  tags:["compassion","transformation","love","forgiveness"],
  gist:"At two past midnight, āśrama workers caught a young man red-handed with eleven stolen coconuts and hauled him before Mother Krishnabai. She had him kept till daybreak — then served him a full breakfast, presented him with eight of the eleven coconuts, and sent him off with mild, motherly advice. Caught again days later, he was brought to Ramdas, who asked for his word that he would steal no more. The man offered a lawyer's promise: I will not steal coconuts from the Ashram compound. Ramdas refused it — promise for everywhere, or nothing. After a long silence, the thief gave his word for good. Punishment had never entered the treatment.",
  messages:[
    "Love reforms where punishment merely relocates the crime.",
    "Grace disarms: breakfast and gifts did what watchmen could not.",
    "Accept no partial repentance — the heart converts entirely or not at all." ] },

{ id:"shivaji-frogs", cat:"ramdas", title:"Shivaji's Pride and the Frogs in the Rock",
  source:"Stories as told by Swami Ramdas · also in Sivananda's Inspiring Stories", scripture:"Parable", masters:["Swami Ramdas","Swami Sivananda"],
  tags:["pride","providence","humility","doership"],
  gist:"Inspecting the thousands of workmen building his new fort, Shivaji felt a swell of pride: I feed all these men. At that psychological moment his guru Samarth Ramdas arrived, read his disciple's face, and asked him to have a huge boulder nearby broken open. Inside the solid rock were water-filled hollows — and living frogs in them. The guru asked: Shivaji, are you feeding and looking after these frogs too, who reside inside the stone? The king's pride broke with the rock; he fell at his guru's feet and begged pardon for his conceit.",
  messages:[
    "He who feeds frogs inside solid rock needs no king's payroll to sustain His creatures.",
    "The feeling 'I provide' is the subtlest theft — of God's providence.",
    "A true guru strikes at the precise moment pride crests." ] },

/* ================= VI. SWAMI SIVANANDA ================= */
{ id:"load-of-sins", cat:"sivananda", title:"The Load of Sins — Parvati and the Fisherwoman",
  source:"Inspiring Stories, Swami Sivananda", scripture:"Parable", masters:["Swami Sivananda"],
  tags:["ego","attachment","karma","non-attachment"],
  gist:"Parvati prided herself on a spotless life — not one sin — until her broom accidentally killed a cockroach. Half-mad with guilt, she ran about with the corpse, and lectured the fish-vendor Savitri, killer of millions of fish, on her terrible destiny. Savitri laughed: don't worry — throw your one cockroach into my basketful of fish-sin; it will make no difference to me, and you'll be free instantly. Relieved, Parvati handed it over. Both died the same day: a heavenly chariot came for the fisherwoman, hell's messengers for Parvati. The explanation: Savitri killed for her livelihood without ego, laying no claim to the acts; Parvati, hoarding the pride of sinlessness, owned every deed — and one owned cockroach outweighs a basket of unowned fish.",
  messages:[
    "It is not the act but the egoistic claim on the act that binds.",
    "Pride in virtue is itself the heaviest sin in the load.",
    "Work without attachment leaves no residue; work hugged by 'I' and 'mine' compounds daily." ] },

{ id:"narada-hanuman", cat:"sivananda", title:"Nārada's Music Pride Quelled by Hanumān",
  source:"Inspiring Stories, Swami Sivananda", scripture:"Parable", masters:["Swami Sivananda"],
  tags:["pride","devotion","art","humility"],
  gist:"Proud of his veena, Nārada performed at Krishna's durbar to universal head-shaking ecstasy. The Lord then asked Hanumān — 'the monkey chief' — for his opinion, and Nārada burned at the insult. Krishna pressed the veena into Hanumān's hands. The moment Hanumān sang with it, melting devotion poured out; the very rocks of the hall softened and flowed, and the veena Nārada had set down sank into the liquefying stone. When the song ended the rock hardened again — with the instrument embedded. Krishna turned to Nārada: if your music can melt the stone and free your veena, take it. Nārada could not. Art with ego decorates; art with devotion melts stone.",
  messages:[
    "Skill entertains; devotion transforms — even rocks know the difference.",
    "The measure of music is what it melts, not what applause it draws.",
    "God engineers our humiliations exactly where our pride lives." ] },

{ id:"wise-mongoose", cat:"sivananda", title:"The Wisdom of the Mongoose",
  source:"Inspiring Stories, Swami Sivananda", scripture:"Parable", masters:["Swami Sivananda"],
  tags:["satsang","world","antidote","vigilance"],
  gist:"Completing his studies, young Vivekamati asked his guru how to survive the onslaught of worldliness once he left the sheltered āśrama. The guru led him to a forest glade where a mongoose fought a venomous serpent. Bitten in the struggle, the mongoose would dart into the thicket and return fresh and fearless, again and again, until the snake lay dead. Examining the thicket they found the secret: a medicinal herb — the mongoose's antidote — to which it ran the moment poison entered, neutralizing the venom before rejoining battle. Live in the world and fight its serpent, said the guru, but know your herb and run to it at every bite: satsaṅga, the company of the holy, the Name, the shrine of daily sādhana.",
  messages:[
    "The world's poison is survivable if you keep an antidote and use it immediately.",
    "Daily sādhana and holy company are the herb; visit them at every wound, not yearly.",
    "Courage in battle comes from knowing where the medicine grows." ] },

{ id:"magic-seat", cat:"sivananda", title:"The Magic Seat",
  source:"Inspiring Stories, Swami Sivananda", scripture:"Parable", masters:["Swami Sivananda"],
  tags:["thought-power","desire","fear","mind-control"],
  gist:"Lazy old Vittal Jadhao begged a yogi for effortless wealth and received a magic seat: sit on it purified, think of what you wish, and it materializes. He wished a palace — it stood before him; feasts, servants, gardens — all appeared. Living in idle luxury, his mind, unemployed, began to wander — and one day the thought crossed it: what if a tiger came and ate me? The seat did not distinguish wishes from fears. Everything the mind holds, it grants. The tiger came.",
  messages:[
    "The mind is the magic seat: it materializes fears as faithfully as wishes.",
    "An idle mind drifts to disaster; unguarded imagination is a signed order.",
    "Think only what you are willing to meet." ] },

{ id:"ajit-minister", cat:"sivananda", title:"\"Whatever God Does Is for the Best\" — Minister Ajit",
  source:"Inspiring Stories, Swami Sivananda", scripture:"Parable", masters:["Swami Sivananda"],
  tags:["faith","providence","equanimity","surrender"],
  gist:"Minister Ajit met every event with one refrain: whatever God does is always for our good. When King Vikram cut his finger, Ajit said it — and the offended king, egged on by his scheming brother, jailed him. Ajit smiled: it is all for the good. Hunting alone, the king was captured by forest tribals for a human sacrifice — then released at the altar when the priests found his body blemished by the cut finger: an imperfect offering. Shaken, Vikram freed Ajit: your saying proved true of my finger — but what good was your imprisonment? Ajit laughed: Majesty, had I not been in jail, I would have been at your side on the hunt — and I have no cut on my body. The sacrifice would have taken me.",
  messages:[
    "The setback you curse today may be the escape you cannot yet see.",
    "Faith in providence is vindicated on a timeline longer than our complaints.",
    "Equanimity in prison is possible only to one who trusts the Warden of the universe." ] },

{ id:"pillow-treasure", cat:"sivananda", title:"The Treasure Beneath the Thief's Own Pillow",
  source:"Inspiring Stories, Swami Sivananda", scripture:"Parable", masters:["Swami Sivananda"],
  tags:["happiness-within","desire","seeking","surrender"],
  gist:"A stranger befriended a wealthy pilgrim who travelled alone, counting his thousands openly each morning yet locking them nowhere. Night after night the stranger searched the sleeping pilgrim's clothes, bags, bed, everywhere — nothing; and every morning the money reappeared in the pilgrim's hands. Terrified at last that the man must be a yogi, the thief confessed and asked where the money had been hidden. The pilgrim laughed: my friend, I knew your intentions — so every night I kept it beneath your own pillow. You never looked there. The thieving mind ransacks the world of objects for a bliss that God has kept, all along, under its own pillow — in the Self.",
  messages:[
    "Happiness is hidden in the one place the desiring mind never searches: within the searcher.",
    "The world can be ransacked forever without yielding what was never stored there.",
    "Confession and surrender end the night-searching; then the treasure is simply shown." ] },

{ id:"shadow-substance", cat:"sivananda", title:"Shadow and Substance — Burying the Ego",
  source:"Inspiring Stories, Swami Sivananda", scripture:"Parable", masters:["Swami Sivananda"],
  tags:["ego","humility","surrender","pride"],
  gist:"A man resolved to be rid of his shadow. He dug a deep pit, saw the shadow at the bottom, and gleefully shovelled earth on it — and found it lying on top of every layer he threw. He ran from it — away from the sun — and it raced ahead of him, unovertakable. He turned and ran toward the sun and got ahead of it — but it followed at his heels, undestroyed. At last he lay down flat, facing the sky — and looked left, looked right: the shadow was gone. So the ego: bury it with austerities and it sits on top of the austerity as pride; flee it and it precedes you; chase it down and it trails you — pride of learning, pride of service, pride of humility itself. Only in total prostration — full surrender to God — does it find nowhere to fall.",
  messages:[
    "Every technique for killing the ego becomes the ego's new perch.",
    "Pride shape-shifts: it can be proud even of humility.",
    "Lie flat — complete surrender — and the shadow has no ground to stand on." ] },

/* ================= VII. SRI RAMANA MAHARSHI ================= */
{ id:"janaka-stirrup", cat:"ramana", title:"King Janaka, Aṣṭāvakra, and the Stirrup",
  source:"Spiritual Stories as told by Ramana Maharshi", scripture:"Ashtavakra Gita (frame)", masters:["Ramana Maharshi"],
  tags:["realization","guru","surrender","instantaneity"],
  gist:"King Janaka heard the court pandit read that a rider with one foot in the stirrup could realize the Self before lifting the other foot — realization comes in an instant. He demanded proof; the pandit confessed himself a bookworm without practical wisdom, yet would not let the text be called false — so the king imprisoned the scholars until someone could demonstrate it. The boy-sage Aṣṭāvakra, eight-times deformed and utterly fearless, had them released and rode with Janaka to a lonely forest. The king, one foot in the stirrup, demanded the proof. Aṣṭāvakra asked first whether this was the posture of a disciple before a master; Janaka understood, surrendered himself and all he possessed — and in the moment of total surrender, foot still in the stirrup, the truth of the text was proved in him. Ramana told it to a devotee who feared realization was far away: why impede yourself by anticipating failure? It comes to the earnest in a trice.",
  messages:[
    "Realization is instantaneous; it is the readiness that takes time.",
    "The text was proved not by argument but by surrender.",
    "Do not anticipate failure — the expectation of difficulty is the difficulty." ] },

{ id:"immature-pot", cat:"ramana", title:"Nāmdev and the Immature Pot",
  source:"Spiritual Stories as told by Ramana Maharshi", scripture:"Bhakta Vijayam", masters:["Ramana Maharshi"],
  tags:["realization","humility","guru","devotion"],
  gist:"At a feast of saints, the potter-saint Gorā Kumbhār was playfully asked to test which of the assembled 'pots' were fully baked. Tapping each saint's head with his testing stick, he declared them sound — until he came to Nāmdev, the celebrated devotee who spoke and sang with the Lord Viṭṭhala face to face. 'This pot is immature,' said Gorā, and the assembly laughed. Nāmdev, humiliated, ran to his beloved Viṭṭhala — who agreed with the potter and sent him to a guru: the god one talks with is still an object before one; go learn from the sage in the ruined temple who will show you the Self that is no object. Nāmdev found the sage asleep with his feet on a Śiva-liṅga; asked to move them where God is not, he could find no such place — and awoke to the God who is not one being among others but the Self of all.",
  messages:[
    "Even visions of God face-to-face are not the final maturity; the seer must know the Self.",
    "The Lord Himself sends His dearest devotee to a guru — grace completes itself through instruction.",
    "Point the feet where God is not: there is no such place." ] },

{ id:"ganapati-race", cat:"ramana", title:"Going Round the Self — Gaṇapati's Race",
  source:"Spiritual Stories as told by Ramana Maharshi", scripture:"Puranic tale", masters:["Ramana Maharshi"],
  tags:["self-knowledge","wisdom","devotion","pradakshina"],
  gist:"Śiva held up a fruit and promised it to whichever son first circled the whole world. Subrahmaṇya shot off on his peacock, glancing back in confidence at his brother — for what could pot-bellied Gaṇapati do on a mouse? Gaṇapati simply walked around his father and mother, Śiva and Pārvatī, and claimed the fruit: you are the universe; going round you, I have gone round all the worlds. He received it, the race half-run by his brother still circling continents. Ramana told it when a devotee, unable to walk around Arunachala hill, walked around Bhagavan instead — and was told with a smile: go round yourself; that will be Ātma-pradakṣiṇā.",
  messages:[
    "The longest journey circles the globe; the wisest circles its own Source.",
    "Wisdom wins in one step what speed cannot finish in a lifetime.",
    "All pilgrimage is rehearsal for the pradakṣiṇā of the Self." ] },

{ id:"bhagiratha-alms", cat:"ramana", title:"Alms for a King — Bhagīratha's Test of Egolessness",
  source:"Spiritual Stories as told by Ramana Maharshi", scripture:"Yoga Vasishtam", masters:["Ramana Maharshi"],
  tags:["renunciation","ego","humility","dispassion"],
  gist:"Burdened by empire and burning with Self-enquiry, Bhagīratha gave away all his wealth on the pretext of a sacrifice — and when no one would take the empire itself, gifted it to a waiting enemy king and slipped away at midnight to live as an unknown beggar in foreign lands. When at last he felt his mind free of egoism, he set himself the final test: he returned to beg in the streets of his own former capital. Recognized at the palace gate, he was implored by the new king to take back his kingdom. Bhagīratha declined all of it and asked only: will you give me alms or not? — took the alms, and went away highly pleased. Later, when thrones came back to him unsought, he ruled vast lands as mere duty, unbound — the emperor who had proved he could beg at his own gate.",
  messages:[
    "Renunciation is tested where the ego was enthroned — beg at your own palace.",
    "One who can take alms where he once gave commands is free to rule without bondage.",
    "First empty the heart of kingship; then kingdoms cannot burden it." ] },

{ id:"ahalya-indra-yv", cat:"ramana", title:"One-Pointedness — The Mind Merged Is Beyond Pain",
  source:"Spiritual Stories as told by Ramana Maharshi", scripture:"Yoga Vasishtam", masters:["Ramana Maharshi"],
  tags:["concentration","mind","one-pointedness","bliss"],
  gist:"Asked how to turn the mind from sense-pleasures to the bliss beyond them, Ramana answered: make the mind merge in That which is higher, and the attractions fall away of themselves — we are not to attain bliss; bliss is our very nature. He then cited the Yoga Vasishtam's startling illustration: a queen named Ahalyā and a man named Indra, absorbed in each other, were put by the king to cruel tortures — and showed not a twitch of pain, smiling blissfully through everything. Asked their secret, they said: so engrossed are we in each other that our minds have no room for anything else — including your tortures. If even wrong-directed one-pointedness annuls the body's pain, what can the mind merged in the one Reality not transcend?",
  messages:[
    "A fully absorbed mind has no vacancy for suffering.",
    "The power is in the one-pointedness; sanctify the object and it becomes liberation.",
    "Bliss is not manufactured by concentration — concentration only stops the leak." ] },

/* ================= VIII. SWAMI CHINMAYANANDA & CLASSICAL VEDĀNTA ================= */
{ id:"tenth-man", cat:"chinmaya", title:"The Tenth Man",
  source:"Classical Vedānta story, a favourite of Swami Chinmayananda", scripture:"Vedanta Prakriya", masters:["Swami Chinmayananda"],
  tags:["self-knowledge","guru","recognition","grief"],
  gist:"Ten pilgrims ford a swollen river. Safely across, the leader counts heads — and counts nine. Each counts in turn: nine, always nine. They collapse on the bank, weeping for their drowned companion. A traveller sees ten men and understands: each has counted everyone but himself. 'Your tenth man is not lost,' he says, lining them up and tapping each shoulder — one, two … nine — 'and you are the tenth.' The tenth man was never missing, never wet, never dead — only overlooked; and the finding required no journey, only a word from one who saw.",
  messages:[
    "The Self is never lost — only left out of our counting; we grieve for what we are.",
    "Liberation is recognition, not acquisition.",
    "The guru's whole function is one sentence: 'You are the tenth.'" ] },

{ id:"rope-snake", cat:"chinmaya", title:"The Rope and the Snake",
  source:"Vedānta's master-analogy, central to Swami Chinmayananda's teaching", scripture:"Vedanta Prakriya", masters:["Swami Chinmayananda","Adi Shankaracharya"],
  tags:["maya","illusion","knowledge","fear"],
  gist:"A man walking at dusk sees a snake coiled on the path and leaps back — heart pounding, sweat breaking. His fear is real, his trembling real, his misery real. But the snake is not: a friend brings a lamp, and in its light lies only a rope. Where did the snake go? Nowhere — it never came; born of dim light, it died in bright light, having lived only in the perceiver. The rope never became a snake, yet fully supported the snake-experience; likewise Brahman never becomes the anxious world, yet supports our entire experience of it. Remove the dusk of ignorance, and saṁsāra is not destroyed — it is discovered never to have been.",
  messages:[
    "Sufferings are real as experiences, unreal in fact — errors of perception upon the Real.",
    "The world of fear is not to be fought but seen through.",
    "No snake was ever killed by a lamp; no bondage survives right knowledge." ] },

{ id:"luggage-on-head", cat:"chinmaya", title:"The Man Who Carried His Luggage on His Head",
  source:"Teaching story often told by Swami Chinmayananda", scripture:"Parable", masters:["Swami Chinmayananda"],
  tags:["worry","surrender","trust","anxiety"],
  gist:"A villager on his first train journey buys his ticket, finds his seat — and stands with his heavy trunk balanced on his head. Put your luggage down, brother! 'Oh no,' he says, sweating under the load, 'I paid only for my own ticket; how can I ask the train to carry my luggage too?' The passengers laugh: foolish man — on your head or on the floor, the same train carries it all; why suffer for nothing? And Chinmayananda would ask his audience: what are you carrying on your head — anxieties of the past, worries of the future — while seated in the lap of the Lord who already carries you, your family, and the universe?",
  messages:[
    "Worry is voluntary; the power sustaining the cosmos sustains your load whether you fret or not.",
    "Surrender is simply setting the trunk down — the journey was never ours to power.",
    "Do your duty, buy your ticket, and let the Lord carry the luggage." ] },

]};
