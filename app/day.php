<?php
require_once __DIR__ . '/common.php';
$u = require_login();
$date = preg_match('/^\d{4}-\d{2}-\d{2}$/', $_GET['date'] ?? '') ? $_GET['date'] : date('Y-m-d');
/* You can revisit and edit any past day, but not tag one that has not
   happened yet — a future entry would corrupt streaks and averages. */
if ($date > date('Y-m-d')) $date = date('Y-m-d');
page_head('Tag a day', 'Today');

$TAGS = ['attachment','detachment','love','greed','anger','fear','jealousy','arrogance','desire',
 'wealth','enjoyment','equanimity','self-control','karma yoga','bhakti','jnana','meditation',
 'concentration','consistency','judgement','assessment','service','sacrifice','ego','humility',
 'peace','vasanas','svadharma','gunas','moksha','traffic','criticism','money','family','work'];
function chips(string $name, array $opts, bool $multi = false): void {
  $type = $multi ? 'checkbox' : 'radio';
  echo '<div class="chips">';
  foreach ($opts as $val => $lab)
    echo "<label><input type=\"$type\" name=\"$name" . ($multi ? '[]' : '') . "\" value=\"$val\"><span>$lab</span></label>";
  echo '</div>';
}
function slider(string $name, string $label, int $val = 0, string $unit = '%', string $sub = ''): void {
  $subHtml = $sub ? "<span class=\"sub\">$sub</span>" : '';
  echo "<div class=\"slider-row\"><div class=\"slider-head\"><span>$label$subHtml</span><output>{$val}{$unit}</output></div>
        <input type=\"range\" name=\"$name\" min=\"0\" max=\"100\" value=\"$val\" data-unit=\"$unit\"></div>";
}
// Prev/Next footer for a wizard step. Step 0 has no Back; every step but
// the last gets a Next. The last step renders its own footer inline.
function wiz_nav(int $index, int $total): string {
  $back = $index > 0
    ? "<button type=\"button\" class=\"btn-ghost wiz-prev\" data-goto=\"" . ($index - 1) . "\"><i class=\"ti ti-arrow-left\"></i> Back</button>"
    : '<span></span>';
  $next = "<button type=\"button\" class=\"btn-accent wiz-next\" data-goto=\"" . ($index + 1) . "\">Next <i class=\"ti ti-arrow-right\"></i></button>";
  return "<div class=\"wiz-step-foot\">$back$next</div>";
}

// Step wizard metadata — one section shown at a time, pill-stepper up top,
// single floating Save button always reachable (matches the Serene Path
// "Daily Tagging" reference design). Order and field names are unchanged
// from the previous accordion layout.
$STEPS = [
  ['overall',    'Overall',    'ti-list-check',   'Overall Progress',        'Sleep · Study · Reflection'],
  ['body',       'Body',       'ti-run',           'Body',                    'Physical activity'],
  ['action',     'Action',     'ti-target',        'Source of Action',        'Svadharma · Kāma · Avoidance'],
  ['mind',       'Mind',       'ti-brain',         'Mind',                    'State of the mind'],
  ['ladder',     'Ladder',     'ti-stairs-down',   'Ladder of Fall',          'Log an incident'],
  ['intellect',  'Intellect',  'ti-bulb',          'Intellect',               'Qualities applied consciously'],
  ['spiritual',  'Spiritual',  'ti-om',            'Spiritual',               'Shift focus · Peace'],
  ['reflection', 'Reflection', 'ti-notebook',      'Day Reflection',          'Learning from the day · Journal'],
];
?>
<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:20px">
  <a class="btn-ghost" href="index.php?date=<?= htmlspecialchars($date) ?>"><i class="ti ti-arrow-left" style="margin-right:4px"></i> Dashboard</a>
  <h1 class="wiz-page-title"><?= $date === date('Y-m-d') ? 'Daily Tagging' : 'Edit a past day' ?></h1>
  <div style="display:flex;align-items:center;gap:8px;margin-left:auto">
    <a class="btn-ghost" href="day.php?date=<?= date('Y-m-d', strtotime($date . ' -1 day')) ?>">←</a>
    <input type="date" id="entryDate" value="<?= $date ?>" max="<?= date('Y-m-d') ?>"
      style="border:1px solid var(--border);border-radius:100px;padding:9px 16px;background:var(--bg-card)">
<?php $nextDay = date('Y-m-d', strtotime($date . ' +1 day')); ?>
    <?php if ($nextDay <= date('Y-m-d')): ?>
      <a class="btn-ghost" href="day.php?date=<?= $nextDay ?>">→</a>
    <?php else: ?>
      <span class="btn-ghost" style="opacity:.35;cursor:not-allowed" aria-disabled="true">→</span>
    <?php endif; ?>
  </div>
</div>

<?php if ($date !== date('Y-m-d')): ?>
<div class="card" style="margin-bottom:18px;padding:14px 18px;background:var(--bg-card);
     border-left:4px solid var(--accent);font-size:0.9rem;line-height:1.55">
  <div>You are editing <strong><?= date('l, j F Y', strtotime($date)) ?></strong>, not today <span style="opacity:.35;margin:0 6px">|</span> <a href="day.php" style="color:var(--accent);font-weight:600">Switch to today</a></div>
  <div style="margin-top:4px;color:var(--text-muted);font-size:0.85rem">Changes here update that day’s record and will be reflected in your streaks and averages.</div>
</div>
<?php endif; ?>

<div class="thought-strip" id="dayThoughtStrip"></div>

<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:18px">
  Move through each step at any time of day — sleep and study in the morning, the rest in the evening.
  Saving again overwrites your latest entry for this date. Every field stays filled in as you move between steps; nothing is lost until you leave the page.
</p>

<!-- ═══ STEP-WIZARD PILL NAV ═══ -->
<div class="wiz-stepper-wrap">
  <div class="wiz-stepper no-scrollbar" id="wizStepper">
    <?php foreach ($STEPS as $i => [$key, $label, $icon, , ]): ?>
    <button type="button" class="wiz-pill<?= $i === 0 ? ' active' : '' ?>" data-step="<?= $i ?>">
      <i class="ti <?= $icon ?>"></i><span><?= $label ?></span>
    </button>
    <?php endforeach; ?>
  </div>
</div>

<form id="dayForm" class="form-stack">

<!-- ═══ OVERALL ═══ -->
<section class="wiz-step active" data-step="0" data-key="overall">
  <div class="wiz-step-head"><h2><?= $STEPS[0][3] ?></h2><p class="wiz-step-sub"><span data-step-of="0"></span> · <?= $STEPS[0][4] ?></p><?= ibtn('disciplines') ?></div>
  <div class="section-body">
    <div class="view-tabs" id="overallSubTabs">
      <button type="button" data-sub="sleep" class="active"><i class="ti ti-moon-stars" style="margin-right:5px"></i>Sleep</button>
      <button type="button" data-sub="study"><i class="ti ti-book-2" style="margin-right:5px"></i>Study</button>
    </div>

    <div class="wiz-subtab active" data-sub="sleep">
      <label>Slept at<input type="time" name="sleep_time"></label>
      <label>Woke at<input type="time" name="wake_time"></label>
      <label>Duration <span class="opt">(hours — auto-calculated, editable)</span>
        <input type="number" name="sleep_duration" step="0.25" min="0" max="16"></label>
      <div><div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">How do you feel?</div>
      <?php chips('sleep_feel', ['relaxed'=>'Relaxed','okay'=>'Okay','not_good'=>'Not good','tired'=>'Tired','drowsy'=>'Drowsy']); ?></div>
      <label>Comment <span class="opt">(if any)</span><textarea name="sleep_comment"></textarea></label>
    </div>

    <div class="wiz-subtab" data-sub="study">
      <label>What did you study? <span class="opt">(Gītā Ch/Vs · Upaniṣad · VT · FHI / GBR / HOA topic…)</span>
        <input type="text" name="study_what" placeholder="e.g., Bhagavad Gītā Ch 2, V 47–50"></label>
      <div><div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">Did you know last night what to study?</div>
      <?php chips('study_planned', ['yes'=>'Yes','no'=>'No — decided after waking']); ?></div>
      <label>Study duration <span class="opt">(minutes)</span><input type="number" name="study_minutes" min="0" max="600"></label>
      <label>Reflection duration <span class="opt">(minutes — aim for 60%+ of the total)</span><input type="number" name="reflection_minutes" min="0" max="600"></label>
      <p class="pill-note" id="proportionNote" hidden></p>
      <div><div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">How do you feel about it?</div>
      <?php chips('study_feel', ['satisfied'=>'Satisfied','okay'=>'Okay','could_be_better'=>'Could have been better','not_good'=>'Not good','not_done'=>'Not done']); ?></div>
      <label>Take-away from study <span class="opt">(if any)</span><textarea name="study_takeaway"></textarea></label>
      <label>Tag the take-away <span class="opt">(comma-separated; pick from suggestions)</span>
        <input type="text" name="study_takeaway_tags" list="tagList" placeholder="attachment, equanimity"></label>
    </div>
  </div>
  <?= wiz_nav(0, count($STEPS)) ?>
</section>

<!-- ═══ BODY ═══ -->
<section class="wiz-step" data-step="1" data-key="body">
  <div class="wiz-step-head"><h2><?= $STEPS[1][3] ?></h2><p class="wiz-step-sub"><span data-step-of="1"></span> · <?= $STEPS[1][4] ?></p><?= ibtn('body') ?></div>
  <div class="section-body">
    <label>Time spent in physical activities like Yoga, Gym, Walking, Jogging etc <span class="opt">(minutes)</span><input type="number" name="body_minutes" min="0" max="300"></label>
    <div><div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">How do you feel?</div>
    <?php chips('body_feel', ['good'=>'Good','okay'=>'Okay','tired'=>'Tired','not_done'=>'Not done']); ?></div>
  </div>
  <?= wiz_nav(1, count($STEPS)) ?>
</section>

<!-- ═══ SOURCE OF ACTION ═══ -->
<section class="wiz-step" data-step="2" data-key="action">
  <div class="wiz-step-head"><h2><?= $STEPS[2][3] ?></h2><p class="wiz-step-sub"><span data-step-of="2"></span> · <?= $STEPS[2][4] ?></p><?= ibtn('action_source') ?></div>
  <div class="section-body">
    <p style="font-size:0.85rem;color:var(--text-muted)">Roughly how did today's actions split across these three sources? Doesn't need to be exact — the three should add up close to 100%.</p>
    <?php slider('action_svadharma', 'Svadharma-driven', 34, '%', 'one\'s own duty, offered without clinging to outcome'); ?>
    <?php slider('action_kama', 'Kāma-driven', 33, '%', 'personal desire — gain, recognition, pleasure'); ?>
    <?php slider('action_avoidance', 'Avoidance / inertia', 33, '%', 'duty postponed or dodged'); ?>
    <?php slider('action_clarity', 'Ideal clarity', 50, '%', 'did you know what higher ideal you were acting from today?'); ?>
  </div>
  <?= wiz_nav(2, count($STEPS)) ?>
</section>

<!-- ═══ MIND ═══ -->
<section class="wiz-step" data-step="3" data-key="mind">
  <div class="wiz-step-head"><h2><?= $STEPS[3][3] ?></h2><p class="wiz-step-sub"><span data-step-of="3"></span> · <?= $STEPS[3][4] ?></p><?= ibtn('mind') ?></div>
  <div class="section-body">
    <h4>Control on the mind <span class="opt" style="font-weight:400">(lower agitation = more control)</span></h4>
    <?php slider('mind_worry', 'Worries through the day'); ?>
    <?php slider('mind_anxiety', 'Anxiety through the day'); ?>
    <?php slider('mind_excitement', 'Excitement through the day'); ?>
    <?php slider('mind_stress', 'Stress — affectation from the world'); ?>
    <?php slider('mind_ideal_pct', 'Ideal-driven (vs desire-ridden) action', 50); ?>

    <h4>Fear</h4>
    <?php chips('mind_fear', ['no'=>'No','a_bit'=>'Yes — a bit','omg'=>'OMG']); ?>
    <label>What was fearful — is there a solution? <span class="opt">(if any)</span><textarea name="mind_fear_comment"></textarea></label>

    <h4>Anger</h4>
    <?php chips('mind_anger', ['no'=>'No outburst','yes'=>'Had an outburst']); ?>
    <div><div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">How did you address it? <span class="opt">(choose all that apply)</span></div>
    <?php chips('mind_anger_response', ['reacted'=>'Reacted to it','felt_deep'=>'Felt it deep','left'=>'Left the scene',
      'still_feeling'=>'Still feeling it','momentary'=>'Momentary — back to work in minutes','resolved'=>'Resolved the thought after some time'], true); ?></div>
    <label>What triggered it? <span class="opt">(if any)</span><textarea name="mind_anger_comment"></textarea></label>

    <h4>Greed · Jealousy · Arrogance</h4>
    <?php slider('mind_negative_pct', 'Share of the day with these negative emotions'); ?>
    <?php chips('mind_negative_now', ['comparing'=>'Still comparing myself','felt_forgot'=>'Felt deep but forgot about it','reasoned'=>'Reasoned it and got over it']); ?>

    <h4>Love · Identification</h4>
    <?php slider('mind_positive_pct', 'Share of the day with these positive emotions'); ?>
    <?php chips('mind_positive_now', ['momentary'=>'Momentarily — got emotional','general'=>'Generally — kept functioning normally','none'=>'No — nothing in particular']); ?>
  </div>
  <?= wiz_nav(3, count($STEPS)) ?>
</section>

<!-- ═══ LADDER OF FALL ═══ -->
<section class="wiz-step" data-step="4" data-key="ladder">
  <div class="wiz-step-head"><h2><?= $STEPS[4][3] ?></h2><p class="wiz-step-sub"><span data-step-of="4"></span> · <?= $STEPS[4][4] ?></p><?= ibtn('ladder') ?></div>
  <div class="section-body">
    <p style="font-size:0.85rem;color:var(--text-muted)">Gītā 2.62–63. Only log this if something today pulled you off balance — not every day needs an entry.</p>
    <label>What happened? <span class="opt">(the bare situation)</span><textarea name="ladder_situation"></textarea></label>
    <label>Trigger tag <span class="opt">(so this can be tracked over time — e.g. "traffic", "criticism")</span>
      <input type="text" name="ladder_trigger" list="tagList" placeholder="traffic, criticism, money…"></label>
    <div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">How far down the ladder did it take you?</div>
    <div id="ladderWidget"></div>
    <input type="hidden" name="ladder_depth" value="0">
    <label>Recovery time <span class="opt">(minutes back to equanimity, roughly)</span>
      <input type="number" name="ladder_recovery" min="0" max="1440"></label>
    <label>What was actually being clung to? <span class="opt">(an outcome, a self-image, others' opinion, comfort, being right…)</span>
      <input type="text" name="ladder_clinging"></label>
    <label>Source of the disturbance
      <select name="ladder_tapa">
        <option value="">— not sure —</option>
        <option value="adhyatmika">Myself — body / mind</option>
        <option value="adhibhautika">Other people</option>
        <option value="adhidaivika">Circumstance / natural forces</option>
      </select>
    </label>
    <label>Resolution — what's the svadharma response? <span class="opt">(one line, in your own words)</span><textarea name="ladder_resolution"></textarea></label>
    <button type="button" class="btn-ghost" onclick="saveLadderIncident()">Log this incident</button>
    <span id="ladderSaveStatus" style="font-size:0.8rem;color:var(--text-muted)"></span>
  </div>
  <?= wiz_nav(4, count($STEPS)) ?>
</section>

<!-- ═══ INTELLECT ═══ -->
<section class="wiz-step" data-step="5" data-key="intellect">
  <div class="wiz-step-head"><h2><?= $STEPS[5][3] ?></h2><p class="wiz-step-sub"><span data-step-of="5"></span> · <?= $STEPS[5][4] ?></p><?= ibtn('intellect') ?></div>
  <div class="section-body">
    <?php slider('int_conscious', 'Conscious action during the day'); ?>
    <?php slider('int_ideal', 'Ideal-driven action'); ?>
    <?php slider('int_equanimity', 'Equanimity'); ?>
    <?php slider('int_selfcontrol', 'Self-control — thoughts directed to the chosen ideal'); ?>
  </div>
  <?= wiz_nav(5, count($STEPS)) ?>
</section>

<!-- ═══ SPIRITUAL ═══ -->
<section class="wiz-step" data-step="6" data-key="spiritual">
  <div class="wiz-step-head"><h2><?= $STEPS[6][3] ?></h2><p class="wiz-step-sub"><span data-step-of="6"></span> · <?= $STEPS[6][4] ?></p><?= ibtn('spiritual') ?></div>
  <div class="section-body">
    <?php slider('sp_shift', 'Shifted thought from terrestrial to transcendental'); ?>
    <div><div class="slider-head" style="font-size:0.86rem;font-weight:500;margin-bottom:6px">Method used <span class="opt">(if any — choose all that apply)</span></div>
    <?php chips('sp_method', ['chanting'=>'Chanting','mantra'=>'Repetition of mantra','wallpaper'=>'Reminder as wallpaper','study'=>'Study recall','other'=>'Other'], true); ?></div>
    <?php slider('sp_peace', 'Peace without depending on the world'); ?>
  </div>
  <?= wiz_nav(6, count($STEPS)) ?>
</section>

<!-- ═══ DAY REFLECTION ═══ -->
<section class="wiz-step" data-step="7" data-key="reflection">
  <div class="wiz-step-head"><h2><?= $STEPS[7][3] ?></h2><p class="wiz-step-sub"><span data-step-of="7"></span> · <?= $STEPS[7][4] ?></p></div>
  <div class="section-body">
    <label>Learning from the day <span class="opt">(if any)</span><textarea name="day_learning"></textarea></label>
    <label>Tag the learning <span class="opt">(comma-separated)</span>
      <input type="text" name="day_learning_tags" list="tagList" placeholder="judgement, wealth"></label>
    <label>What went well today?<textarea name="ref_went_well"></textarea></label>
    <label>Where I slipped<textarea name="ref_slipped"></textarea></label>
    <label>What's working<textarea name="ref_working"></textarea></label>
    <label>What I want to change<textarea name="ref_change"></textarea></label>
    <label>Something new I noticed<textarea name="ref_noticed"></textarea></label>
    <label>Tomorrow's resolve<textarea name="ref_resolve"></textarea></label>
    <label>Journal entry<textarea name="journal" style="min-height:130px"></textarea></label>
  </div>
  <?php /* Last step: no "Next" — the save-bar below is the natural end */ ?>
  <div class="wiz-step-foot"><button type="button" class="btn-ghost wiz-prev" data-goto="6"><i class="ti ti-arrow-left"></i> Back</button></div>
</section>

<datalist id="tagList"><?php foreach ($TAGS as $t) echo "<option value=\"$t\">"; ?></datalist>

<div class="save-bar">
  <button type="submit" class="btn btn-accent">Save entry</button>
  <span class="save-status" id="saveStatus"></span>
  <span class="save-status" id="scorePreview" style="margin-left:auto"></span>
</div>
</form>

<script>
/* ── Step wizard: show one .wiz-step at a time, pill-stepper + Prev/Next drive it ── */
const WIZ_TOTAL = <?= count($STEPS) ?>;
let wizStep = 0;
function goToStep(n) {
  wizStep = Math.max(0, Math.min(WIZ_TOTAL - 1, n));
  document.querySelectorAll('.wiz-step').forEach(s => s.classList.toggle('active', +s.dataset.step === wizStep));
  document.querySelectorAll('.wiz-pill').forEach(p => p.classList.toggle('active', +p.dataset.step === wizStep));
  document.querySelectorAll('[data-step-of]').forEach(el => el.textContent = `Step ${wizStep + 1} of ${WIZ_TOTAL}`);
  const activePill = document.querySelector(`.wiz-pill[data-step="${wizStep}"]`);
  if (activePill) activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  window.scrollTo({ top: document.getElementById('wizStepper').getBoundingClientRect().top + window.scrollY - 74, behavior: 'smooth' });
}
document.querySelectorAll('.wiz-pill').forEach(p => p.onclick = () => goToStep(+p.dataset.step));
document.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => goToStep(+b.dataset.goto));

/* Sleep / Study sub-tabs within the Overall step — same pill-tab pattern
   as reviews.php's Take-aways/Learnings toggle. Both panes' fields stay in
   the DOM either way, so nothing about what gets saved changes. */
document.querySelectorAll('#overallSubTabs button').forEach(b => b.onclick = () => {
  const sub = b.dataset.sub;
  document.querySelectorAll('#overallSubTabs button').forEach(x => x.classList.toggle('active', x === b));
  document.querySelectorAll('.wiz-subtab').forEach(p => p.classList.toggle('active', p.dataset.sub === sub));
});
goToStep(0);

if (document.getElementById('ladderWidget')) renderLadder('ladderWidget', 'ladder_depth', 0);
const entryDate = document.getElementById('entryDate');
entryDate.onchange = () => location.href = 'day.php?date=' + entryDate.value;
const form = document.getElementById('dayForm');

(async () => {
  const r = await api('thought_by_date', { date: entryDate.value });
  const t = r?.thought;
  const strip = document.getElementById('dayThoughtStrip');
  if (!strip) return;
  if (!t) { strip.style.display = 'none'; return; }
  strip.style.display = 'block';
  const theme = t.theme;
  const rest = [t.main_category, t.sub_category, t.topic].filter(Boolean);
  const metaHtml = (theme ? `<div class="tm-theme">${theme}</div>` : '')
    + (rest.length ? `<div class="tm-line">${rest.join(' <span class="tm-sep">|</span> ')}</div>` : '');
  const cleanThought = (t.thought || '').replace(/^[“"']+|[”"']+$/g, '').trim();
  strip.innerHTML = `
    <div class="td-eyebrow">THOUGHT FOR THE DAY</div>
    ${metaHtml ? `<div class="td-meta">${metaHtml}</div>` : ''}
    <div style="font-size:.68rem;color:var(--text-light);margin:3px 0 6px">Day ${r.ordinal} of 366</div>
    <blockquote class="td-text">“${cleanThought}”</blockquote>
    ${t.reference ? `<div class="td-ref">— ${t.reference}</div>` : ''}`;
})();

function calcSleep() {
  const s = form.sleep_time.value, w = form.wake_time.value;
  if (!s || !w) return;
  let [sh, sm] = s.split(':').map(Number), [wh, wm] = w.split(':').map(Number);
  let mins = (wh * 60 + wm) - (sh * 60 + sm);
  if (mins <= 0) mins += 24 * 60;
  form.sleep_duration.value = (mins / 60).toFixed(2);
}
form.sleep_time.onchange = form.wake_time.onchange = calcSleep;

function proportion() {
  const st = +form.study_minutes.value || 0, rf = +form.reflection_minutes.value || 0;
  const note = document.getElementById('proportionNote');
  if (!st && !rf) { note.hidden = true; return; }
  const share = Math.round(rf / (st + rf) * 100);
  note.hidden = false;
  note.textContent = share >= 60
    ? `Reflection is ${share}% of the total — ideal proportion (60%+). 🙏`
    : `Reflection is ${share}% of the total — aim for 60% or more reflection.`;
  note.style.background = share >= 60 ? 'var(--sattva-bg)' : 'var(--rajas-bg)';
  note.style.color = share >= 60 ? '#2E5B33' : '#8E2A2A';
}
form.study_minutes.oninput = form.reflection_minutes.oninput = proportion;

form.querySelectorAll('input[type=range]').forEach(r => {
  const updateOut = () => {
    const out = r.closest('.slider-row')?.querySelector('output');
    if (out) {
      const cmp = out.querySelector('[data-cmp]');
      out.textContent = r.value + (r.dataset.unit || '%');
      if (cmp) out.appendChild(cmp);
    }
  };
  r.addEventListener('input', updateOut);
});

function collect() {
  const data = {};
  new FormData(form).forEach((v, k) => {
    if (k.endsWith('[]')) { const key = k.slice(0, -2); (data[key] = data[key] || []).push(v); }
    else if (v !== '') data[k] = v;
  });
  for (const k in data) if (Array.isArray(data[k])) data[k] = data[k].join(',');
  return data;
}
function hydrate(data) {
  form.reset();
  if (!data) return;
  for (const [k, v] of Object.entries(data)) {
    const els = form.querySelectorAll(`[name="${k}"], [name="${k}[]"]`);
    els.forEach(el => {
      if (el.type === 'radio') el.checked = String(el.value) === String(v);
      else if (el.type === 'checkbox') el.checked = String(v).split(',').includes(String(el.value));
      else el.value = v;
    });
  }
  form.querySelectorAll('input[type=range]').forEach(r => {
    const out = r.closest('.slider-row')?.querySelector('output');
    if (out) out.textContent = r.value + (r.dataset.unit || '%');
    paintRangeFill(r);
  });
  proportion();
}

(async () => {
  const dateVal = entryDate.value;
  const r = await api('get_entry', { date: dateVal });
  hydrate(r.data);

  // ── Load yesterday's COMPUTED scores and inject ↑/↓ badges ──
  const prevDate = (() => {
    const dt = new Date(dateVal + 'T00:00:00'); dt.setDate(dt.getDate() - 1);
    return dt.toISOString().slice(0, 10);
  })();
  // Also load today's computed scores (from entries API)
  const [todayR, prevR] = await Promise.all([
    api('entries', { from: dateVal, to: dateVal }),
    api('entries', { from: prevDate, to: prevDate }),
  ]);
  const todayE = todayR?.entries?.[0] || null;
  const prevE  = prevR?.entries?.[0] || null;
  if (todayE && prevE) {
    const CMP = [
      ['sleep_pct',    'sleep_pct'],
      ['study_minutes','study_minutes'],
      ['svadharma_pct','svadharma_pct'],
      ['mind_pct',     'mind_pct'],
      ['intellect_pct','intellect_pct'],
      ['shift_pct',    'shift_pct'],
      ['overall_pct',  'overall_pct'],
    ];
    CMP.forEach(([sliderName, dbField]) => {
      const cur = +todayE[dbField] || 0;
      const pre = +prevE[dbField]  || 0;
      if (!cur && !pre) return;
      const delta = Math.round(cur - pre);
      if (delta === 0) return;
      const up = delta > 0;
      const unit = dbField === 'study_minutes' ? ' min' : '%';
      const badge = document.createElement('span');
      badge.setAttribute('data-cmp', '1');
      badge.style.cssText = `display:inline-flex;align-items:center;gap:2px;font-size:.7rem;font-weight:700;padding:1px 7px;border-radius:100px;margin-left:7px;vertical-align:middle;${up ? 'color:#1A6630;background:#E3F5E7' : 'color:#8B2020;background:#FFECEC'}`;
      badge.textContent = (up ? '↑' : '↓') + ' ' + Math.abs(delta) + unit;
      // Try slider output first, then any label output near the field
      const inp = form.querySelector(`[name="${sliderName}"]`) || form.querySelector(`[name="${dbField}"]`);
      if (!inp) return;
      const row = inp.closest('.slider-row');
      const out = row?.querySelector('output') || inp.closest('label')?.querySelector('output');
      if (out) { out.appendChild(badge); return; }
      // Fallback: insert after the input's parent label heading
      const head = row?.querySelector('.slider-head') || inp.previousElementSibling;
      if (head && !head.querySelector('[data-cmp]')) head.appendChild(badge);
    });
  }
})();

form.onsubmit = async ev => {
  ev.preventDefault();
  document.getElementById('saveStatus').textContent = 'Saving…';
  const r = await api('save_entry', {}, { date: entryDate.value, data: collect() });
  document.getElementById('saveStatus').textContent = 'Saved ✓ ' + new Date().toLocaleTimeString();
  if (r.scores) document.getElementById('scorePreview').textContent = `Overall day: ${r.scores.overall_pct}%`;
};

async function saveLadderIncident() {
  const trig = form.ladder_trigger.value.trim();
  await api('ladder_save', {}, {
    entry_date: entryDate.value,
    trigger_tag: trig, situation: form.ladder_situation.value,
    depth: +form.ladder_depth.value, recovery_minutes: form.ladder_recovery.value,
    clinging_to: form.ladder_clinging.value, tapa_traya: form.ladder_tapa.value,
    resolution: form.ladder_resolution.value,
  });
  document.getElementById('ladderSaveStatus').textContent = 'Logged ✓';
  ['ladder_situation','ladder_trigger','ladder_recovery','ladder_clinging','ladder_resolution']
    .forEach(n => form[n].value = '');
  form.ladder_tapa.value = '';
  renderLadder('ladderWidget', 'ladder_depth', 0);
}
// Trigger form submit from floating save button
function triggerSaveForm(){
  if(form)form.requestSubmit();
}
</script>

<!-- Floating Action Buttons -->
<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top">
    <i class="ti ti-arrow-up" style="font-size:1.1rem"></i>
  </button>
  <button type="button" class="fab-btn fab-save" onclick="triggerSaveForm()" title="Save entry">
    <i class="ti ti-device-floppy" style="font-size:1.1rem"></i> Save
  </button>
</div>

<?php page_foot(); ?>
</body></html>
