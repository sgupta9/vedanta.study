<?php
require_once __DIR__ . '/common.php';
$u = require_login();
$st = db()->prepare('SELECT quest_start_date FROM users WHERE id=?');
$st->execute([$u['id']]);
$questStart = $st->fetchColumn() ?: date('Y-m-d');
$streak = get_streaks($u['id'], $questStart);
page_head('Quarterly Review', 'Reviews');

const CATUSHTAYA_ITEMS = [
  'viveka'      => ['Viveka', 'Discrimination', 'Telling the eternal from the fleeting, in the moment — not just in theory'],
  'vairagya'    => ['Vairāgya', 'Dispassion', 'How readily the world\'s pull loosens once you notice it'],
  'shama'       => ['Śama', 'Mind control', 'Whether the mind settles when you ask it to, or keeps running'],
  'dama'        => ['Dama', 'Sense control', 'Restraint at the level of the senses — before a thought even forms'],
  'uparati'     => ['Uparati', 'Withdrawal', 'Ease in stepping back from the non-essential, without a fight'],
  'titiksha'    => ['Titikṣā', 'Endurance', 'Bearing discomfort — heat, cold, praise, blame — without being moved'],
  'shraddha'    => ['Śraddhā', 'Faith', 'Trust in the teaching and the teacher, held without blind belief'],
  'samadhana'   => ['Samādhāna', 'Settled focus', 'The mind\'s ability to stay gathered on one thing, undistracted'],
  'mumukshutva' => ['Mumukṣutva', 'Longing for freedom', 'How much you actually want liberation, versus merely study it'],
];
?>
<div class="section-title-row"><h2>Quarterly Review</h2><?= ibtn('catushtaya') ?></div>
<p style="font-size:0.9rem;color:var(--text-muted);margin:6px 0 20px;max-width:70ch">
  Sādhana Catuṣṭaya — the tradition's own instrument for gauging readiness on the path.
  Rate each honestly, roughly every three months. What matters most isn't the average —
  it's noticing which one lags behind the rest.
</p>

<div class="card" style="margin-bottom:20px">
  <h3>Rate yourself today</h3>
  <p class="card-sub">Each item, 0 (not present) to 10 (fully established)</p>
  <form id="catushtayaForm" class="form-stack" onsubmit="return saveCatushtaya(event)">
    <label style="max-width:220px">Date<input type="date" name="rating_date" value="<?= date('Y-m-d') ?>" required></label>
    <?php foreach (CATUSHTAYA_ITEMS as $k => $lab): ?>
    <div class="slider-row">
      <div class="slider-head"><span><?= $lab[0] ?> — <?= $lab[1] ?><span class="sub"><?= $lab[2] ?></span></span><output>5</output></div>
      <input type="range" name="<?= $k ?>" min="0" max="10" value="5" data-unit="">
    </div>
    <?php endforeach; ?>
    <button class="btn btn-accent" type="submit">Save quarterly rating</button>
    <p id="catushtayaStatus" style="font-size:0.82rem;color:var(--rajas-color);min-height:1em"></p>
  </form>
</div>

<div class="card" style="margin-bottom:20px">
  <h3>Trend across quarters</h3>
  <p class="card-sub">Which of the nine is lagging behind the rest?</p>
  <div id="catushtayaChart"></div>
</div>

<div class="card" style="margin-bottom:20px">
  <div class="section-title-row"><h3>Vāsanā ledger — this quarter</h3><?= ibtn('ladder_review') ?></div>
  <p class="card-sub">Are the same triggers pulling less far, and are you recovering faster?</p>
  <div id="ladderReviewQ">Loading…</div>
</div>

<div class="card">
  <h3>Reflect</h3>
  <p class="card-sub">How has your readiness actually changed this quarter?</p>
  <form class="form-stack" onsubmit="return saveReview(event, 'quarterly_review')">
    <label>My reflection<textarea name="conclusion" required placeholder="In your own words…"></textarea></label>
    <button class="btn-ghost" type="submit">Save reflection</button>
    <span id="reviewStatusquarterly_review" style="font-size:0.82rem;color:var(--text-muted)"></span>
  </form>
  <div id="pastReviewsquarterly_review" style="margin-top:16px"></div>
</div>

<script>
async function saveCatushtaya(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  const status = document.getElementById('catushtayaStatus');
  try {
    await api('catushtaya_save', {}, Object.fromEntries(fd.entries()));
    status.style.color = 'var(--sattva-color)';
    status.textContent = 'Saved ✓';
    loadCatushtayaChart();
  } catch (e) { status.textContent = 'Save failed — please try again.'; }
  return false;
}
async function loadCatushtayaChart() {
  const r = await api('catushtaya_list');
  const keys = <?= json_encode(array_keys(CATUSHTAYA_ITEMS)) ?>;
  const labels = <?= json_encode(array_values(array_map(fn($v)=>$v[0], CATUSHTAYA_ITEMS))) ?>;
  const colors = ['#7D562D','#8AB4D8','#A187C9','#90C695','#D8A24A','#E57373','#7B9E6E','#6B9BD1','#C9A24A'];
  const series = keys.map((k,i) => ({ label: labels[i], color: colors[i],
    values: r.ratings.map((row,x) => ({ x, y: +row[k] })) }));
  svgLine(document.getElementById('catushtayaChart'), series, { maxY: 10, xlabels: r.ratings.map(row => row.rating_date.slice(2,7)) });
}
async function loadLadderReviewQ() {
  const r = await api('ladder_review');
  const el = document.getElementById('ladderReviewQ');
  if (!r.review.length) { el.innerHTML = '<p style="color:var(--text-light)">No tagged triggers yet.</p>'; return; }
  el.innerHTML = r.review.map(g => `<div class="note-item">
      <div class="nt"><b>${g.trigger}</b> <span style="color:var(--text-light);font-size:0.8rem">(${g.count}×)</span></div>
      <div class="bar-row"><span>Depth: early → recent</span><span class="val">${g.depth_early} → ${g.depth_recent}</span></div>
      ${g.recovery_early ? `<div class="bar-row"><span>Recovery: early → recent</span><span class="val">${g.recovery_early}m → ${g.recovery_recent}m</span></div>` : ''}
    </div>`).join('');
}
async function saveReview(ev, marker) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  const status = document.getElementById('reviewStatus' + marker);
  try {
    await api('reasoning_session_save', {}, { concept_id: marker, conclusion: fd.get('conclusion') });
    status.style.color = 'var(--sattva-color)'; status.textContent = 'Saved ✓';
    ev.target.reset();
    loadPastReviews(marker);
  } catch (e) { status.textContent = 'Save failed — please try again.'; }
  return false;
}
async function loadPastReviews(marker) {
  const r = await api('review_sessions', { marker });
  const el = document.getElementById('pastReviews' + marker);
  if (!r.sessions.length) { el.innerHTML = ''; return; }
  el.innerHTML = '<h4 style="margin-bottom:8px">Past reflections</h4>' + r.sessions.map(s =>
    `<div class="note-item"><div class="nd">${niceDate(s.session_date)}</div><div class="nt">${(s.conclusion||'').replace(/</g,'&lt;')}</div></div>`).join('');
}
loadCatushtayaChart(); loadLadderReviewQ(); loadPastReviews('quarterly_review');
</script>

<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top"><i class="ti ti-arrow-up" style="font-size:1.1rem"></i></button>
  <button type="button" class="fab-btn fab-save" onclick="document.querySelector('form')?.requestSubmit()" title="Save"><i class="ti ti-device-floppy" style="font-size:1.1rem"></i> Save</button>
</div>

<?php page_foot(); ?>
</body></html>
