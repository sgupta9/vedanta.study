<?php
require_once __DIR__ . '/common.php';
$u = require_login();
$st = db()->prepare('SELECT quest_start_date FROM users WHERE id=?');
$st->execute([$u['id']]);
$questStart = $st->fetchColumn() ?: date('Y-m-d');
$streak = get_streaks($u['id'], $questStart);

// Pañca Kośa prompt deepens with level — same tiering as the Qualities subset,
// but three tiers instead of two, and unscored: this one is meant to be
// noticed, not measured.
if ($streak['day_n'] >= 271) {
  $kosaPrompt = "In your stillest moments this month, was there a sense of anything beyond even the intellect?";
  $kosaTier = 'vairagi-jnani';
} elseif ($streak['day_n'] >= 91) {
  $kosaPrompt = "Where did your sense of 'I' mostly reside this month — in doing, in feeling, or in knowing?";
  $kosaTier = 'yogi-viveki';
} else {
  $kosaPrompt = "When something affected you this month, what actually was affected — body, mind, or intellect?";
  $kosaTier = 'arambhika-sadhaka';
}
page_head('Monthly Review', 'Reviews');
?>
<div class="section-title-row"><h2>Monthly Review</h2><?= ibtn('personality') ?></div>
<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:20px">
  Guṇa trend, a reflective prompt that deepens as you go, and one question about the month.
</p>

<div class="card" style="margin-bottom:20px">
  <h3>Guṇa trend</h3>
  <p class="card-sub">The slowest, most trustworthy signal in the app — is sattva's share actually rising?</p>
  <div id="gunaTrendChart">Loading…</div>
  <a class="btn-ghost" style="margin-top:14px;display:inline-block" href="index.php">Tag this month's personality chart →</a>
</div>

<div class="card" style="margin-bottom:20px">
  <h3>Pañca Kośa</h3>
  <p class="card-sub">Not scored — just noticed. This deepens as you progress on the path.</p>
  <form class="form-stack" onsubmit="return saveReview(event, 'pancha_kosa')">
    <p style="font-family:var(--font-heading);font-style:italic;font-size:1.05rem;color:var(--text);margin:8px 0 14px"><?= htmlspecialchars($kosaPrompt) ?></p>
    <textarea name="conclusion" required placeholder="Whatever comes, in your own words…"></textarea>
    <button class="btn-ghost" type="submit">Save reflection</button>
    <span id="reviewStatuspancha_kosa" style="font-size:0.82rem;color:var(--text-muted)"></span>
  </form>
  <div id="pastReviewspancha_kosa" style="margin-top:16px"></div>
</div>

<div class="card">
  <h3>What shifted this month?</h3>
  <form class="form-stack" onsubmit="return saveReview(event, 'monthly_review')">
    <textarea name="conclusion" required placeholder="In your own words…"></textarea>
    <button class="btn btn-accent" type="submit">Save reflection</button>
    <span id="reviewStatusmonthly_review" style="font-size:0.82rem;color:var(--text-muted)"></span>
  </form>
  <div id="pastReviewsmonthly_review" style="margin-top:16px"></div>
</div>

<script>
async function loadGunaTrend() {
  const r = await api('personality_list');
  svgLine(document.getElementById('gunaTrendChart'), [
    { label:'Sattva', color:'#90C695', values:r.charts.map((c,x)=>({x,y:+c.g_sattva})) },
    { label:'Rajas',  color:'#E57373', values:r.charts.map((c,x)=>({x,y:+c.g_rajas})) },
    { label:'Tamas',  color:'#616161', values:r.charts.map((c,x)=>({x,y:+c.g_tamas})) },
  ], { xlabels: r.charts.map(c => c.chart_date.slice(2,7)) });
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
loadGunaTrend(); loadPastReviews('pancha_kosa'); loadPastReviews('monthly_review');
</script>

<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top"><i class="ti ti-arrow-up" style="font-size:1.1rem"></i></button>
  <button type="button" class="fab-btn fab-save" onclick="document.querySelector('form')?.requestSubmit()" title="Save"><i class="ti ti-device-floppy" style="font-size:1.1rem"></i> Save</button>
</div>

<?php page_foot(); ?>
</body></html>
