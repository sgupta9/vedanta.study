<?php
require_once __DIR__ . '/common.php';
$u = require_login();
$st = db()->prepare('SELECT quest_start_date FROM users WHERE id=?');
$st->execute([$u['id']]);
$questStart = $st->fetchColumn() ?: date('Y-m-d');
$streak = get_streaks($u['id'], $questStart);
page_head('Half-Yearly Review', 'Reviews');

// Qualities subset chosen automatically by current level — Bhakta (relational)
// for Sadhaka through Viveki, Jnani (discriminative) from Vairagi onward.
$subset = $streak['day_n'] >= 271 ? 'jnani' : 'bhakta';

const QUALITY_SETS = [
  'bhakta' => [
    'title' => 'Qualities of a Bhakta', 'sub' => 'relational — from the Gītā\'s portrait of the devotee',
    'items' => [
      'not_hating'   => ['Not hating any being', 'no ill will, even toward those who\'ve wronged you'],
      'compassion'   => ['Compassionate', 'moved by others\' difficulty, not indifferent to it'],
      'non_attach'   => ['Free from attachment', 'engaged with the world without being owned by it'],
      'non_ego'      => ['Free from egoism', 'not needing credit, recognition, or to be seen as right'],
      'balanced'     => ['Balanced in pleasure and pain', 'neither swept up nor shattered by either'],
      'forgiving'    => ['Forgiving', 'able to let a grievance actually go, not just say so'],
      'self_control' => ['Self-controlled', 'senses and mind answering to you, not the reverse'],
      'content'      => ['Content with anything', 'at ease with what the day brings, unasked'],
    ],
  ],
  'jnani' => [
    'title' => 'Qualities of a Jñānī', 'sub' => 'discriminative — from the Gītā\'s portrait of the knower',
    'items' => [
      'humility'     => ['Humility', 'no need to be seen as advanced, even to yourself'],
      'unpretentious'=> ['Unpretentiousness', 'the same person in private as in public'],
      'harmless'     => ['Harmless', 'non-injury in thought, not just in word and deed'],
      'forgiveness'  => ['Forgiveness', 'the strength to release a grievance, not merely tolerate it'],
      'purity'       => ['Purity', 'clarity in thought, word, and motive alike'],
      'steadfast'    => ['Steadfastness', 'consistency in self-knowledge, not just in effort'],
      'self_control' => ['Self-control', 'command over the mind, independent of circumstance'],
      'dispassion'   => ['Dispassion toward sense objects', 'the pull of pleasure and comfort genuinely weakening'],
    ],
  ],
];
$qs = QUALITY_SETS[$subset];
?>
<div class="section-title-row"><h2>Half-Yearly Review</h2><?= ibtn('purushartha') ?></div>
<p style="font-size:0.9rem;color:var(--text-muted);margin:6px 0 20px;max-width:70ch">
  The slowest, most diagnostic instruments in the app — rated roughly every six months,
  because real shifts in how a life is shaped only show up over that kind of span.
</p>

<div class="card" style="margin-bottom:20px">
  <h3>Puruṣārtha — where is your energy actually going?</h3>
  <p class="card-sub">Split 100% across the four traditional aims of life, as honestly as you can</p>
  <form id="purushForm" class="form-stack" onsubmit="return savePurushartha(event)">
    <label style="max-width:220px">Date<input type="date" name="rating_date" value="<?= date('Y-m-d') ?>" required></label>
    <?php foreach ([
      'dharma_pct'=>['Dharma','duty, right action, ethical living'],
      'artha_pct'=>['Artha','wealth, security, material means'],
      'kama_pct'=>['Kāma','desire, pleasure, enjoyment'],
      'moksha_pct'=>['Mokṣa','liberation, the pursuit of the Self'],
    ] as $k=>$lab): ?>
    <div class="param-split-row" style="margin-bottom:4px">
      <label class="mini-num" style="min-width:220px"><b><?= $lab[0] ?></b><span class="sub" style="margin-left:6px"><?= $lab[1] ?></span></label>
    </div>
    <input type="range" name="<?= $k ?>" min="0" max="100" value="25" class="purush-slider" data-key="<?= $k ?>">
    <div style="display:flex;justify-content:flex-end;margin:-6px 0 10px"><output class="purush-out" data-for="<?= $k ?>">25%</output></div>
    <?php endforeach; ?>
    <p class="pill-note" id="purushSum">= 100%</p>
    <button class="btn btn-accent" type="submit">Save allocation</button>
    <p id="purushStatus" style="font-size:0.82rem;color:var(--rajas-color);min-height:1em"></p>
  </form>
</div>

<div class="card" style="margin-bottom:20px">
  <h3>Puruṣārtha over time</h3>
  <div id="purushChart"></div>
</div>

<div class="card" style="margin-bottom:20px">
  <div class="section-title-row"><h3><?= $qs['title'] ?></h3><?= ibtn('personality') ?></div>
  <p class="card-sub"><?= $qs['sub'] ?> — shown because you're currently at
    <b><?php foreach (LEVELS as $L) if ($streak['day_n'] >= $L[2]) $curName = $L[0]; echo $curName; ?></b></p>
  <form id="qualForm" class="form-stack" onsubmit="return saveQuality(event)">
    <label style="max-width:220px">Date<input type="date" name="rating_date" value="<?= date('Y-m-d') ?>" required></label>
    <?php foreach ($qs['items'] as $k => $lab): ?>
    <div class="slider-row">
      <div class="slider-head"><span><?= $lab[0] ?><span class="sub"><?= $lab[1] ?></span></span><output>5</output></div>
      <input type="range" name="<?= $k ?>" min="0" max="10" value="5">
    </div>
    <?php endforeach; ?>
    <button class="btn btn-accent" type="submit">Save qualities rating</button>
    <p id="qualStatus" style="font-size:0.82rem;color:var(--rajas-color);min-height:1em"></p>
  </form>
</div>

<div class="card" style="margin-bottom:20px">
  <h3>Qualities over time</h3>
  <div id="qualChart"></div>
</div>

<div class="card">
  <h3>Reflect</h3>
  <p class="card-sub">Where is your life's shape actually changing?</p>
  <form class="form-stack" onsubmit="return saveReview(event, 'halfyearly_review')">
    <label>My reflection<textarea name="conclusion" required placeholder="In your own words…"></textarea></label>
    <button class="btn-ghost" type="submit">Save reflection</button>
    <span id="reviewStatushalfyearly_review" style="font-size:0.82rem;color:var(--text-muted)"></span>
  </form>
  <div id="pastReviewshalfyearly_review" style="margin-top:16px"></div>
</div>

<script>
document.querySelectorAll('.purush-slider').forEach(s => {
  s.oninput = () => {
    document.querySelector(`.purush-out[data-for="${s.dataset.key}"]`).textContent = s.value + '%';
    const sum = [...document.querySelectorAll('.purush-slider')].reduce((a,x)=>a+ +x.value,0);
    const out = document.getElementById('purushSum');
    out.textContent = '= ' + sum + '%';
    out.style.background = sum === 100 ? 'var(--sattva-bg)' : 'var(--rajas-bg)';
    out.style.color = sum === 100 ? '#2E5B33' : '#8E2A2A';
  };
});
async function savePurushartha(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  const status = document.getElementById('purushStatus');
  try {
    await api('purushartha_save', {}, Object.fromEntries(fd.entries()));
    status.style.color = 'var(--sattva-color)'; status.textContent = 'Saved ✓';
    loadPurushChart();
  } catch (e) { status.textContent = 'Save failed — please try again.'; }
  return false;
}
async function loadPurushChart() {
  const r = await api('purushartha_list');
  svgLine(document.getElementById('purushChart'), [
    { label:'Dharma', color:'#7D562D', values:r.ratings.map((row,x)=>({x,y:+row.dharma_pct})) },
    { label:'Artha', color:'#8AB4D8', values:r.ratings.map((row,x)=>({x,y:+row.artha_pct})) },
    { label:'Kāma', color:'#E57373', values:r.ratings.map((row,x)=>({x,y:+row.kama_pct})) },
    { label:'Mokṣa', color:'#90C695', values:r.ratings.map((row,x)=>({x,y:+row.moksha_pct})) },
  ], { xlabels: r.ratings.map(row => row.rating_date.slice(2,7)) });
}
async function saveQuality(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  const { rating_date, ...scores } = Object.fromEntries(fd.entries());
  const status = document.getElementById('qualStatus');
  try {
    await api('quality_save', {}, { rating_date, subset: <?= json_encode($subset) ?>, scores });
    status.style.color = 'var(--sattva-color)'; status.textContent = 'Saved ✓';
    loadQualChart();
  } catch (e) { status.textContent = 'Save failed — please try again.'; }
  return false;
}
async function loadQualChart() {
  const r = await api('quality_list');
  const keys = <?= json_encode(array_keys($qs['items'])) ?>;
  const labels = <?= json_encode(array_values(array_map(fn($v)=>$v[0], $qs['items']))) ?>;
  const colors = ['#7D562D','#8AB4D8','#A187C9','#90C695','#D8A24A','#E57373','#7B9E6E','#6B9BD1'];
  const rows = r.ratings.filter(row => row.subset === <?= json_encode($subset) ?>);
  const series = keys.map((k,i) => ({ label: labels[i], color: colors[i],
    values: rows.map((row,x) => ({ x, y: +(row.scores[k]||0) })) }));
  svgLine(document.getElementById('qualChart'), series, { maxY: 10, xlabels: rows.map(row => row.rating_date.slice(2,7)) });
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
loadPurushChart(); loadQualChart(); loadPastReviews('halfyearly_review');
</script>

<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top"><i class="ti ti-arrow-up" style="font-size:1.1rem"></i></button>
  <button type="button" class="fab-btn fab-save" onclick="document.querySelector('form')?.requestSubmit()" title="Save"><i class="ti ti-device-floppy" style="font-size:1.1rem"></i> Save</button>
</div>

<?php page_foot(); ?>
</body></html>
