<?php
require_once __DIR__ . '/common.php';
$u = require_login();
page_head('Annual Review', 'Reviews');

// Bhagavad Gītā Ch. XVI — ten trait-pairs, each a single 0-10 scale from the
// demoniac pole (0) to the divine pole (10). One scale per trait rather than
// tracking both poles separately: it's honestly one spectrum, not two lists.
const DD_ITEMS = [
  'fearlessness' => ['Fearlessness', 'abhaya', 'living from steadiness vs. living from anxiety'],
  'purity'       => ['Purity of heart', 'sattva-śuddhi', 'a clean motive vs. a hidden agenda'],
  'self_control' => ['Self-control', 'dama', 'senses answering to you vs. running the show'],
  'non_violence' => ['Non-violence', 'ahiṃsā', 'harmlessness in thought, word, deed vs. willingness to harm'],
  'truthfulness' => ['Truthfulness', 'satya', 'speech that matches fact vs. convenient distortion'],
  'freedom_anger'=> ['Freedom from anger', 'akrodha', 'staying steady when provoked vs. quick to rage'],
  'renunciation' => ['Renunciation', 'tyāga', 'holding things loosely vs. grasping and hoarding'],
  'compassion'   => ['Compassion', 'dayā', "moved by others' suffering vs. indifferent to it"],
  'freedom_envy' => ['Freedom from envy', 'adroha', "at ease with others' good fortune vs. begrudging it"],
  'humility'     => ['Humility', 'amānitva', 'no need to be seen as important vs. pride and conceit'],
];
?>
<div class="section-title-row"><h2>Annual Review</h2><?= ibtn('purushartha') ?></div>
<p style="font-size:0.9rem;color:var(--text-muted);margin:6px 0 20px;max-width:70ch">
  Bhagavad Gītā Chapter XVI — the fullest-cycle instrument in the app, rated once a year.
  Each trait is one spectrum: 0 sits at the demoniac pole, 10 at the divine.
  There's no shame in a low number — only information about where the next year's
  work might go.
</p>

<div class="card" style="margin-bottom:20px">
  <h3>Rate yourself today</h3>
  <p class="card-sub">Ten trait-pairs, each 0 (demoniac pole) to 10 (divine pole)</p>
  <form id="ddForm" class="form-stack" onsubmit="return saveDD(event)">
    <label style="max-width:220px">Date<input type="date" name="rating_date" value="<?= date('Y-m-d') ?>" required></label>
    <?php foreach (DD_ITEMS as $k => $lab): ?>
    <div class="slider-row">
      <div class="slider-head"><span><?= $lab[0] ?> — <i><?= $lab[1] ?></i><span class="sub"><?= $lab[2] ?></span></span><output>5</output></div>
      <input type="range" name="<?= $k ?>" min="0" max="10" value="5">
    </div>
    <?php endforeach; ?>
    <button class="btn btn-accent" type="submit">Save annual rating</button>
    <p id="ddStatus" style="font-size:0.82rem;color:var(--rajas-color);min-height:1em"></p>
  </form>
</div>

<div class="card" style="margin-bottom:20px">
  <h3>Trend, year over year</h3>
  <div id="ddChart">Loading…</div>
</div>

<div class="card" style="margin-bottom:20px">
  <h3>Full-year guṇa drift</h3>
  <p class="card-sub">Every personality chart entry you've ever tagged, in one view</p>
  <div id="fullGunaChart">Loading…</div>
</div>

<div class="card">
  <h3>Reflect</h3>
  <p class="card-sub">What identification loosened this year?</p>
  <form class="form-stack" onsubmit="return saveReview(event, 'annual_review')">
    <textarea name="conclusion" required placeholder="In your own words…"></textarea>
    <button class="btn-ghost" type="submit">Save reflection</button>
    <span id="reviewStatusannual_review" style="font-size:0.82rem;color:var(--text-muted)"></span>
  </form>
  <div id="pastReviewsannual_review" style="margin-top:16px"></div>
</div>

<script>
async function saveDD(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  const { rating_date, ...scores } = Object.fromEntries(fd.entries());
  const status = document.getElementById('ddStatus');
  try {
    await api('dd_save', {}, { rating_date, scores });
    status.style.color = 'var(--sattva-color)'; status.textContent = 'Saved ✓';
    loadDDChart();
  } catch (e) { status.textContent = 'Save failed — please try again.'; }
  return false;
}
async function loadDDChart() {
  const r = await api('dd_list');
  const keys = <?= json_encode(array_keys(DD_ITEMS)) ?>;
  const labels = <?= json_encode(array_values(array_map(fn($v)=>$v[0], DD_ITEMS))) ?>;
  const colors = ['#7D562D','#8AB4D8','#A187C9','#90C695','#D8A24A','#E57373','#7B9E6E','#6B9BD1','#C9A24A','#B08AD1'];
  const series = keys.map((k,i) => ({ label: labels[i], color: colors[i],
    values: r.ratings.map((row,x) => ({ x, y: +(row.scores[k]||0) })) }));
  svgLine(document.getElementById('ddChart'), series, { maxY: 10, xlabels: r.ratings.map(row => row.rating_date.slice(0,4)) });
}
async function loadFullGuna() {
  const r = await api('personality_list');
  svgLine(document.getElementById('fullGunaChart'), [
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
loadDDChart(); loadFullGuna(); loadPastReviews('annual_review');
</script>

<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top"><i class="ti ti-arrow-up" style="font-size:1.1rem"></i></button>
  <button type="button" class="fab-btn fab-save" onclick="document.querySelector('form')?.requestSubmit()" title="Save"><i class="ti ti-device-floppy" style="font-size:1.1rem"></i> Save</button>
</div>

<?php page_foot(); ?>
</body></html>
