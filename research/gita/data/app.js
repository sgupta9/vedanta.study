/* ============================================================
   Shared helpers for the Bhagavad Gita section of vedanta.study
   ============================================================ */

function getChapter(num) {
  return GITA_DATA.chapters.find(c => c.num === Number(num));
}

function getVerse(chNum, vNum) {
  const ch = getChapter(chNum);
  if (!ch) return null;
  return ch.verses.find(v => v.num === Number(vNum)) || null;
}

function nextVerseRef(chNum, vNum) {
  const ch = getChapter(chNum);
  if (!ch) return null;
  const idx = ch.verses.findIndex(v => v.num === Number(vNum));
  if (idx > -1 && idx < ch.verses.length - 1) return { c: ch.num, v: ch.verses[idx + 1].num };
  const nextCh = getChapter(Number(chNum) + 1);
  if (nextCh && nextCh.verses.length) return { c: nextCh.num, v: nextCh.verses[0].num };
  return null;
}

function prevVerseRef(chNum, vNum) {
  const ch = getChapter(chNum);
  if (!ch) return null;
  const idx = ch.verses.findIndex(v => v.num === Number(vNum));
  if (idx > 0) return { c: ch.num, v: ch.verses[idx - 1].num };
  const prevCh = getChapter(Number(chNum) - 1);
  if (prevCh && prevCh.verses.length) return { c: prevCh.num, v: prevCh.verses[prevCh.verses.length - 1].num };
  return null;
}

/* Local per-browser storage for a YouTube link against a verse.
   Keeps the site fully static while still letting an editor attach
   a video to any verse page from that verse page itself. */
function ytKey(c, v) { return `gita-yt-${c}-${v}`; }
function getYouTubeLink(c, v) {
  try { return localStorage.getItem(ytKey(c, v)) || ""; } catch (e) { return ""; }
}
function setYouTubeLink(c, v, url) {
  try { localStorage.setItem(ytKey(c, v), url); } catch (e) { /* ignore */ }
}
function extractYouTubeId(url) {
  if (!url) return "";
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : "";
}

/* Search: multi-word "AND" matching across translation, commentary,
   transliteration, Sanskrit, tags, chapter names, and chapter topic
   titles — plus a small synonym table so common alternate spellings
   (bhakta/devotee, jnani/wise, yajna/sacrifice, etc.) find results. */
const SEARCH_SYNONYMS = {
  bhakta: ["devotee"], bhaktas: ["devotees"], devotee: ["bhakta"], devotees: ["bhaktas"],
  jnani: ["wise"], jnanis: ["wise"], wise: ["jnani"],
  yajna: ["sacrifice"], yajnas: ["sacrifices"], sacrifice: ["yajna"], sacrifices: ["yajnas"],
  demoniac: ["demonic"], demonic: ["demoniac"],
  moksha: ["liberation"], liberation: ["moksha"],
  atman: ["soul", "self"],
  varna: ["social", "order", "caste"], varnas: ["social", "orders", "castes"],
  guna: ["quality", "gunas"], gunas: ["qualities"], qualities: ["gunas"],
  vairagya: ["dispassion", "renunciation"],
  sthitaprajna: ["steady", "wisdom"],
  avatar: ["incarnation", "descent"],
  dhyana: ["meditation"],
  sannyasa: ["renunciation"],
  karma: ["action"],
  jnana: ["knowledge", "wisdom"],
  brahman: ["supreme", "absolute"],
  kshetra: ["field"], kshetrajna: ["knower"],
  vishwarupa: ["universal", "cosmic", "form"],
  twelve: ["12"], "12": ["twelve"],
  four: ["4"], "4": ["four"],
  three: ["3"], "3": ["three"], threefold: ["three"],
  eight: ["8"], "8": ["eight"], eightfold: ["eight"]
};
const SEARCH_STOPWORDS = new Set(["of","a","the","and","in","on","is","to","an","for","with","by","as"]);

function chapterTopicFor(ch, verseNum) {
  if (!ch.topics) return null;
  return ch.topics.find(t => verseNum >= t.from && verseNum <= t.to) || null;
}

function searchGita(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  const allWords = q.split(/\s+/).filter(Boolean);
  const words = allWords.filter(w => !SEARCH_STOPWORDS.has(w));
  const searchWords = words.length ? words : allWords;
  if (!searchWords.length) return [];

  const wordMatches = (text, w) => {
    if (!text) return false;
    if (text.includes(w)) return true;
    const syns = SEARCH_SYNONYMS[w];
    return syns ? syns.some(s => text.includes(s)) : false;
  };

  const results = [];
  GITA_DATA.chapters.forEach(ch => {
    ch.verses.forEach(v => {
      const topic = chapterTopicFor(ch, v.num);
      const topicStr = (topic ? topic.title : "").toLowerCase();
      const tagsArr = (v.tags || []).map(t => t.toLowerCase());
      const tagsStr = tagsArr.join(" ");
      const bodyStr = [v.translation, v.commentary, v.translit, v.sanskrit || "", ch.englishName, ch.sanskritName, ch.theme || ""].join(" ").toLowerCase();
      const fullHay = bodyStr + " " + tagsStr + " " + topicStr;

      const allMatch = searchWords.every(w => wordMatches(fullHay, w));
      if (!allMatch) return;

      let score = 1;
      if (fullHay.includes(q)) score += 15;
      searchWords.forEach(w => {
        if (wordMatches(topicStr, w)) score += 4;
        if (wordMatches(tagsStr, w)) score += 4;
        if (wordMatches(bodyStr, w)) score += 1;
      });
      if (topicStr.includes(q)) score += 10;
      results.push({ chapter: ch, verse: v, topic, score });
    });
  });

  results.sort((a, b) => b.score - a.score || a.chapter.num - b.chapter.num || a.verse.num - b.verse.num);
  return results;
}

function verseGist(text, maxLen = 90) {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).replace(/\s+\S*$/, "") + "…";
}
