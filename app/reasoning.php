<?php
require_once __DIR__ . '/common.php';
require_login();
page_head('Clarity', 'Clarity');
?>
<div class="section-title-row"><h2>Clarity &amp; Reasoning</h2><?= ibtn('reasoning') ?></div>
<p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:18px;max-width:70ch">
  Agitated, bored, unsure of your duty? Rather than an answer, start with a question — reason your way
  to clarity, grounded in the texts. This is a reflective aid, not a substitute for professional help
  in a genuine crisis.
</p>

<div class="qa-search">
  <input type="search" id="searchBox" placeholder="Search by feeling or word — e.g. anger, boredom, my duty, jealousy…">
  <button class="btn-ghost" onclick="doSearch()">Search</button>
  <button class="btn-ghost" id="backToConcepts" style="display:none" onclick="showConcepts()">← All topics</button>
</div>
<div class="qa-hints" id="qaHints">
  <span style="font-size:0.78rem;color:var(--text-light);align-self:center;margin-right:2px">Try:</span>
</div>

<div id="conceptView">
  <h3 style="margin-bottom:6px">Common situations</h3>
  <p class="card-sub" style="margin-bottom:14px">Tap whatever's closest to what you're feeling — each opens a relevant set of reflections.</p>
  <div class="situation-grid" id="situationGrid"></div>

  <h3 style="margin:26px 0 6px">Or browse by theme</h3>
  <p class="card-sub" style="margin-bottom:14px">What's on your mind?</p>
  <div class="concept-grid" id="conceptGrid">Loading…</div>
</div>

<div id="qaView" style="display:none">
  <h3 id="qaHeading" style="margin-bottom:6px"></h3>
  <p class="card-sub" id="qaSub" style="margin-bottom:18px"></p>
  <div id="qaList"></div>

  <div class="card" style="margin-top:24px">
    <h3>Reflect &amp; note your own conclusion</h3>
    <p class="card-sub">Write the resolution in your own words — this is what actually matters, not the reading.</p>
    <form class="form-stack" onsubmit="return saveReflection(event)">
      <label>What's the situation? <span class="opt">(optional)</span><textarea name="situation"></textarea></label>
      <label>My conclusion<textarea name="conclusion" required></textarea></label>
      <button class="btn btn-accent" type="submit">Save reflection</button>
      <span id="reflectStatus" style="font-size:0.82rem;color:var(--text-muted)"></span>
    </form>
  </div>

  <div class="card" style="margin-top:18px">
    <div class="section-title-row"><h3>Also log this as a Ladder of Fall incident?</h3><?= ibtn('ladder') ?></div>
    <p class="card-sub">Optional — helps the vāsanā ledger track this trigger over time.</p>
    <form class="form-stack" onsubmit="return saveLadder(event)">
      <label>Trigger tag<input type="text" name="trigger" placeholder="traffic, criticism, money…"></label>
      <div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">How far down the ladder?</div>
      <div id="ladderWidget2"></div>
      <input type="hidden" name="depth" value="0">
      <label>Recovery time <span class="opt">(minutes)</span><input type="number" name="recovery" min="0" max="1440"></label>
      <button class="btn-ghost" type="submit">Log incident</button>
      <span id="ladderStatus2" style="font-size:0.82rem;color:var(--text-muted)"></span>
    </form>
  </div>
</div>

<script>
let currentConcept = null;
let selectedQaIds = [];

async function loadConcepts() {
  const r = await api('reasoning_concepts');
  document.getElementById('conceptGrid').innerHTML = r.concepts.map(c => `
    <button class="card concept-card" onclick="openConcept('${c.id}','${c.name.replace(/'/g,"&#39;")}')">
      <h4>${c.name}</h4><p>${c.description || ''}</p>
    </button>`).join('');
}
function showConcepts() {
  document.getElementById('conceptView').style.display = '';
  document.getElementById('qaView').style.display = 'none';
  document.getElementById('backToConcepts').style.display = 'none';
  searchBox.value = '';
}
async function openConcept(id, name) {
  currentConcept = id;
  const r = await api('reasoning_qa', { concept: id });
  renderQa(r.qa, name, `${r.qa.length} reflection${r.qa.length===1?'':'s'} on this theme`);
}
async function doSearch() {
  const q = searchBox.value.trim();
  if (!q) return;
  const r = await api('reasoning_qa', { q });
  renderQa(r.qa, `Search: "${q}"`, `${r.qa.length} result${r.qa.length===1?'':'s'}`);
}
searchBox.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

const HINT_WORDS = ['anger','fear','jealousy','attachment','boredom','my duty','ego','desire','peace',
  'meditation','forgiveness','loneliness','comparison','guilt','purpose','control','loss','judgement',
  'expectation','patience','pride','humility','change','uncertainty','work stress','family duty',
  'grief','envy','silence','impatience','self-doubt','service'];
document.getElementById('qaHints').insertAdjacentHTML('beforeend',
  HINT_WORDS.map(w => `<button type="button" onclick="searchBox.value='${w}';doSearch()">${w}</button>`).join(''));

const SITUATIONS = [
  ["I feel agitated or on edge right now", "mind-intellect-ego"],
  ["I'm comparing myself to someone else", "attachment-love"],
  ["I feel stuck, bored, or in a rut", "self-realization"],
  ["I don't know what my duty is here", "karma-action"],
  ["Someone criticised me and it stung", "mind-intellect-ego"],
  ["I can't let go of something I've lost", "attachment-love"],
  ["I'm afraid of what might happen", "desire-vasana"],
  ["I feel guilty about something I did", "ethics-relationships"],
  ["I want to feel calmer and more settled", "meditation-sadhana"],
  ["I'm not sure any of this has a point", "self-atman"],
  ["I can't relate to my partner, in-laws, or parents", "ethics-relationships"],
  ["How do I know what my svadharma is?", "karma-action"],
  ["How do I know if an action is evolutionary or not?", "karma-action"],
  ["I'm stressed — what do I do?", "mind-intellect-ego"],
  ["I can't forget my past, it keeps bothering me", "attachment-love"],
  ["How can someone be so rude to me?", "emotions-psychology"],
  ["Why are people so negative?", "gunas"],
  ["How do I develop my intellect?", "mind-intellect-ego"],
  ["What does it actually mean to be spiritual?", "self-realization"],
];
document.getElementById('situationGrid').innerHTML = SITUATIONS.map(([label, cid]) =>
  `<button class="situation-chip" onclick="openConceptById('${cid}')">${label}</button>`).join('');
async function openConceptById(cid) {
  const r = await api('reasoning_concepts');
  const c = r.concepts.find(x => x.id === cid);
  if (c) openConcept(c.id, c.name);
}

function renderQa(items, heading, sub) {
  document.getElementById('conceptView').style.display = 'none';
  document.getElementById('qaView').style.display = '';
  document.getElementById('backToConcepts').style.display = '';
  document.getElementById('qaHeading').textContent = heading;
  document.getElementById('qaSub').textContent = sub;
  selectedQaIds = items.map(i => i.id);
  document.getElementById('qaList').innerHTML = items.map(qa => `
    <div class="qa-item">
      <div class="q">${qa.question}</div>
      <div class="a">${qa.answer}</div>
      ${qa.reference ? `<div class="ref">— ${qa.reference}</div>` : ''}
      ${(qa.tags||[]).length ? `<div class="tags note-tags">${qa.tags.map(t=>`<span>${t}</span>`).join('')}</div>` : ''}
    </div>`).join('') || '<p style="color:var(--text-light)">No entries found — try a different word.</p>';
}

async function saveReflection(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  await api('reasoning_session_save', {}, {
    concept_id: currentConcept, situation: fd.get('situation'),
    conclusion: fd.get('conclusion'), qa_ids: selectedQaIds,
  });
  document.getElementById('reflectStatus').textContent = 'Saved ✓';
  ev.target.reset();
  return false;
}

renderLadder('ladderWidget2', 'depth', 0);
async function saveLadder(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  await api('ladder_save', {}, {
    entry_date: fmtDate(new Date()), trigger_tag: fd.get('trigger'),
    situation: document.querySelector('[name=situation]')?.value || '',
    depth: +fd.get('depth'), recovery_minutes: fd.get('recovery'),
    resolution: document.querySelector('[name=conclusion]')?.value || '',
  });
  document.getElementById('ladderStatus2').textContent = 'Logged ✓';
  ev.target.reset();
  renderLadder('ladderWidget2', 'depth', 0);
  return false;
}

loadConcepts();
</script>
<?php page_foot(); ?>
</body></html>
