<?php
require_once __DIR__ . '/common.php';
$user = require_login();

// Load fresh user data from DB
$st = db()->prepare('SELECT id, username, full_name FROM users WHERE id=?');
$st->execute([$user['id']]);
$uRow = $st->fetch();
$username = htmlspecialchars($uRow['username'] ?? $user['username'] ?? '');
$fullName = htmlspecialchars($uRow['full_name'] ?? '');
$displayName = $fullName ?: $username;

$appName  = APP_NAME;
$helpJson = help_json();
$v        = ASSET_VERSION;

page_head('Today', 'Today');
?>

<!-- ── Section 1: Hero / Greeting & Streak Banner ───────── -->
<div class="dash-hero">
  <div class="greeting-row">
    <div>
      <h2 class="greeting-name">Namaste, <?= $displayName ?></h2>
      <p class="journey-meta" id="streakLine">Loading your journey…</p>
    </div>
    <div class="hero-actions">
      <button class="icon-btn" onclick="openCustomize()" title="Customise dashboard" aria-label="Customise dashboard">
        <i class="ti ti-sparkles" style="font-size:1.1rem"></i>
      </button>
    </div>
  </div>
  <div class="day-nav-bar">
    <div class="day-nav-center">
      <button class="icon-btn nav-arrow" id="prevDayBtn" aria-label="Previous day"><i class="ti ti-chevron-left"></i></button>
      <div class="day-info">
        <div class="day-date" id="dayContextDate">Loading…</div>
        <div class="day-status" id="dayContextNote"></div>
      </div>
      <button class="icon-btn nav-arrow" id="nextDayBtn" aria-label="Next day"><i class="ti ti-chevron-right"></i></button>
    </div>
    <div class="day-nav-right">
      <button class="icon-btn" title="Jump to date" onclick="document.getElementById('dayJumpInput').showPicker?document.getElementById('dayJumpInput').showPicker():document.getElementById('dayJumpInput').focus()">
        <i class="ti ti-calendar" style="font-size:1.1rem"></i>
      </button>
      <input type="date" id="dayJumpInput" style="width:1px;height:1px;opacity:0;position:fixed;left:-9999px;top:-9999px;border:0;padding:0">
      <a class="action-pill" id="tagDayBtn" href="day.php">
        <i class="ti ti-edit" style="font-size:0.9rem"></i>
        <span id="tagDayLabel">Tag today</span>
      </a>
    </div>
  </div>
</div>

<!-- ── Section 2: Thought for the Day (With Left Padding) ─ -->
<div class="thought-card">
  <div class="thought-eyebrow" id="thoughtEyebrow">
    <span>Thought for the Day</span>
    <button class="ibtn" onclick="showHelp('thought')" title="About"><i class="ti ti-info-circle"></i></button>
  </div>
  <div class="thought-meta" id="thoughtMeta"></div>
  <div class="thought-day-n" id="thoughtDayN"></div>
  <blockquote class="thought-text" id="thoughtText" style="padding-left:12px">…</blockquote>
  <div class="thought-ref" id="thoughtRef" style="padding-left:12px"></div>
  <div class="thought-nav" style="padding-left:12px">
    <span id="thoughtLabel"></span>
    <button id="thoughtToday" class="thought-today-btn" style="display:none">← Back to today</button>
  </div>
</div>

<!-- ── Section 3: Daily Practice Metrics Grid ───────────── -->
<?php
$METRICS=[
  // [key, label, unit, helpKey, colourVar, field, maxY, iconClass, widgetTier]
  ['overall',  'Overall day',    '%',  'disciplines','#5FA777','overall_pct',  100, 'ti ti-dashboard',        'widget-wide'],
  ['sleep',    'Sleep',          '%',  'disciplines','#6A9FD8','sleep_pct',    100, 'ti ti-moon-stars',       'widget-wide'],
  ['study',    'Study',          'min','disciplines','#C87040','study_minutes',240, 'ti ti-book-2',          'widget-wide'],
  ['svadharma','Svadharma',      '%',  'action_source','#3A8248','svadharma_pct',100, 'ti ti-compass',         'widget-wide'],
  ['mind',     'Mind',           '%',  'mind',       '#8A68C0','mind_pct',     100, 'ti ti-brain',           'widget-wide'],
  ['intellect','Intellect',      '%',  'intellect',  '#B89020','intellect_pct',100, 'ti ti-bulb',            'widget-wide'],
  ['shift',    'Shift focus',    '%',  'spiritual',  '#7D562D','shift_pct',    100, 'ti ti-infinity',        'widget-wide'],
];
$rSvg='<i class="ti ti-arrows-maximize" style="font-size:0.75rem"></i>';
$iSvg='<i class="ti ti-info-circle" style="font-size:0.75rem"></i>';
?>
<div class="metrics-grid" id="metricsGrid">
<?php foreach($METRICS as [$key,$label,$unit,$helpKey,$color,$field,$maxY,$iconCls,$wTier]):
  $tid=ucfirst($key==='svadharma'?'Svad':($key==='overall'?'Overall':($key==='intellect'?'Intellect':($key==='shift'?'Shift':ucfirst($key)))));
?>
  <div class="metric-card mc-wide <?= $wTier ?>" data-metric="<?= $key ?>" data-field="<?= $field ?>" data-maxy="<?= $maxY ?>" onclick="openTrend('<?= $key ?>')">
    <!-- Decorative watermark icon — anchored to the card itself (top-right
         corner), not .mc-body, so it doesn't drift down/behind the value
         text: .mc-body starts below .mc-header, so an absolute position
         inside it was never actually anchored to the card's own corner. -->
    <div class="mc-glyph" style="color:<?= $color ?>"><i class="<?= $iconCls ?>"></i></div>
    <div class="mc-header">
      <span class="mc-label"><i class="<?= $iconCls ?>" style="margin-right:4px"></i><?= $label ?></span>
      <div class="mc-top-btns">
        <button class="ibtn" onclick="event.stopPropagation();showHelp('<?= $helpKey ?>')" title="About"><?= $iSvg ?></button>
        <button class="mc-resize" onclick="event.stopPropagation();cycleCardMode('<?= $key ?>')" title="Cycle size"><?= $rSvg ?></button>
      </div>
    </div>
    <div class="mc-body">
      <!-- Left: value (% or min or count) + highlighted trend arrow badge -->
      <div class="mc-left">
        <div class="mc-value" id="tile<?= $tid ?>" style="font-size:clamp(1.5rem,3vw,2.2rem)">–<span class="mc-unit"><?= $unit ?></span></div>
        <div id="tile<?= $tid ?>Sub" style="font-size:0.75rem;color:var(--text-muted);margin-top:2px"></div>
        <div id="tile<?= $tid ?>Cmp" style="min-height:1.4em;margin-top:4px"></div>
      </div>
      <!-- Right: 7-day sparkbars with numbers -->
      <div class="mc-right">
        <div class="h-bar-track" id="tile<?= $tid ?>BarWrap" style="width:100%;display:none">
          <div class="h-bar-fill" id="tile<?= $tid ?>Bar" style="width:0%;background:<?= $color ?>"></div>
        </div>
        <div class="mc-bars" id="tile<?= $tid ?>Spark"></div>
        <div class="mc-ring-wrap" id="tile<?= $tid ?>Ring"></div>
      </div>
    </div>
  </div>
<?php endforeach;?>
</div>

<!-- ── Section 4: Personality & Ladder of Fall Grid (Side-by-side Desktop Row) ── -->
<div class="grid grid-2" style="margin-bottom:12px">
  <!-- 4A. Personality Chart -->
  <div class="card">
    <div class="section-title-row" style="margin-bottom:4px">
      <h3><i class="ti ti-chart-radar" style="margin-right:6px"></i>Personality Chart</h3>
      <button class="ibtn" onclick="showHelp('personality')" title="About"><?= $iSvg ?></button>
      <span id="persDate" style="font-size:.73rem;color:var(--text-light);margin-left:auto"></span>
    </div>
    <p class="card-sub">Tag once a month — how each quality showed up under each guṇa</p>
    <div class="view-tabs" id="persViewTabs" style="display:none">
      <button id="persViewV" onclick="setPersView('v')">Vertical</button>
      <button id="persViewH" class="active" onclick="setPersView('h')">Horizontal</button>
      <button id="persViewR" onclick="setPersView('r')">Radar View</button>
    </div>
    <div id="persBars"><p style="font-size:.82rem;color:var(--text-light)">Tag your first personality chart to see it here.</p></div>
    <div id="persRadarChart" style="display:none;min-height:280px;width:100%;max-width:100%;overflow:hidden;box-sizing:border-box"></div>
    <div id="gunaStrip" hidden style="margin-top:8px"></div>
    <div id="gunaLegend" hidden style="margin:5px 0 10px">
      <span><i style="background:var(--sopanam-sattva)"></i>Sattva <b id="gS"></b></span>
      <span><i style="background:var(--sopanam-rajas)"></i>Rajas <b id="gR"></b></span>
      <span><i style="background:var(--sopanam-tamas)"></i>Tamas <b id="gT"></b></span>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn-ghost btn-sm" onclick="loadPersHistory()">All entries →</button>
      <button class="btn-ghost btn-sm" onclick="openModal('persTagModal')">Tag personality</button>
    </div>
  </div>

  <!-- 4B. Ladder of Fall (Bhagavad Gita 2.62–63) -->
  <div class="card">
    <div class="section-title-row" style="margin-bottom:2px">
      <h3><i class="ti ti-arrow-down-circle" style="margin-right:6px"></i>Ladder of Fall</h3>
      <button class="ibtn" onclick="showLadderInfo()" title="About"><?= $iSvg ?></button>
    </div>
    <p class="card-sub" style="margin-bottom:8px">Bhagavad Gītā 2.62–63 — how far, and how fast back</p>
    <div id="ladderSummary">…</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      <button class="btn-ghost btn-sm" onclick="openModal('ladderLogModal')">+ Log incident</button>
      <button class="btn-ghost btn-sm" onclick="openLadderReview()">Vāsanā review →</button>
      <a href="reasoning.php" class="btn-ghost btn-sm">I'm agitated →</a>
    </div>
  </div>
</div>

<!-- ── Section 5: Consistency & Awards (Pakṣa Dīpti Banner) ── -->
<div class="card widget-wide" style="margin-bottom:12px;padding:14px 18px">
  <div class="section-title-row" style="margin-bottom:2px">
    <h3 style="font-size:1.05rem"><i class="ti ti-flame" style="margin-right:6px"></i>Consistency &amp; Pakṣa Dīpti</h3>
    <button class="ibtn" onclick="showHelp('achievements')" title="About"><?= $iSvg ?></button>
  </div>
  <p class="card-sub" style="margin-bottom:6px;font-size:0.78rem">Consistency, not closeness to the goal — keep the streak alive</p>
  <div id="nextAward" style="display:flex;align-items:center;gap:10px;font-size:.85rem;color:var(--text-muted)">Loading…</div>
</div>

<!-- ── Section 6: 7-Day Overview & Review Browser ───────── -->
<div class="card widget-wide">
  <div class="section-title-row" style="margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <h3 style="margin:0;display:inline-flex;align-items:center"><i class="ti ti-calendar-stats" style="margin-right:6px"></i>7-Day Overview</h3>
      <div style="display:inline-flex;align-items:center;gap:3px;background:var(--bg-surface);border-radius:8px;border:1px solid var(--border);padding:2px">
        <button class="icon-btn" onclick="shiftCalWeek(-7)" title="Previous week" style="width:26px;height:26px;border-radius:6px;border:none"><i class="ti ti-chevron-left"></i></button>
        <button class="icon-btn" onclick="shiftCalWeek(7)" title="Next week" style="width:26px;height:26px;border-radius:6px;border:none"><i class="ti ti-chevron-right"></i></button>
      </div>
      <span id="cal7RangeLabel" style="font-size:0.8rem;color:var(--text-muted);font-weight:500"></span>
    </div>
    <div style="display:flex;align-items:center;gap:12px">
      <span style="font-size:0.75rem;color:var(--text-light)">Click any day for Daily Review</span>
      <a href="progress.php" style="font-size:.79rem;font-weight:600;color:var(--accent)">Full progress →</a>
    </div>
  </div>
  <div class="cal7" id="cal7"></div>
</div>

</main>

<!-- ═══ MODALS WITH ROUNDED CORNERS ═══════════════════════ -->
<!-- Trend Modal -->
<div class="app-modal-overlay" id="trendModal">
  <div class="app-modal" style="max-width:680px;border-radius:18px">
    <button class="close" onclick="closeModal('trendModal')">×</button>
    <h3 id="trendTitle"></h3><p class="card-sub">Last 30 days trend</p>
    <div id="trendChart" style="min-height:220px;display:flex;align-items:center;justify-content:center;color:var(--text-light)">Loading…</div>
  </div>
</div>

<!-- Personality History Modal -->
<div class="app-modal-overlay" id="persHistoryModal">
  <div class="app-modal" style="max-width:600px;border-radius:18px">
    <button class="close" onclick="closeModal('persHistoryModal')">×</button>
    <h3>Personality — all entries</h3><p class="card-sub">Guṇa proportion over time</p>
    <div id="persHistoryChart" style="min-height:180px"></div>
    <div id="persHistoryList" style="margin-top:12px"></div>
  </div>
</div>

<!-- Personality Tag Form Modal -->
<div class="app-modal-overlay" id="persTagModal">
  <div class="app-modal" style="max-width:580px;border-radius:18px">
    <button class="close" onclick="closeModal('persTagModal')">×</button>
    <h3 id="persTagTitle">Tag your personality</h3>
    <p class="card-sub">For each of the seven, split 10 points across Sattvik / Rajasik / Tamasik</p>
    <form id="persForm" class="lof-form" onsubmit="return savePersonality(event)">
      <label>Date<input type="date" name="chart_date" value="<?= date('Y-m-d') ?>" required style="border-radius:10px;padding:9px 12px"></label>
      <?php foreach([
        'jnana' =>['Knowledge (Jñāna)','sees unity vs. separateness vs. clings to one idea'],
        'karma' =>['Action (Karma)','without attachment vs. desire-driven vs. careless'],
        'karta' =>['The Actor (Kartā)','free from ego vs. seeks credit vs. blames others'],
        'buddhi'=>['Intellect (Buddhi)','discriminates right/wrong vs. confuses gain/loss vs. lacks clarity'],
        'dhriti'=>['Steadfastness (Dhṛti)','unwavering focus vs. reward-motivated vs. clings to fear/habit'],
        'sukha' =>['Happiness (Sukha)','inner peace vs. sense pleasure vs. sleep/laziness'],
        'tyaga' =>['Renunciation (Tyāga)','gives up attachment to results vs. abandons hard duties vs. neglects all'],
      ] as $k=>$lab):?>
      <div class="param-split" data-param="<?= $k ?>" style="margin-top:10px;border-top:1px solid var(--border-light);padding-top:8px">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:5px;flex-wrap:wrap">
          <b style="font-size:.84rem"><?= $lab[0] ?></b>
          <span style="font-size:.74rem;color:var(--text-muted)"><?= $lab[1] ?></span>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <label style="margin:0;font-size:.79rem;display:flex;align-items:center;gap:5px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#5FA777"></span>Sattvik<input type="number" min="0" max="10" step="1" value="4" data-guna="s" style="width:52px;padding:6px 8px;border-radius:8px;border:1px solid var(--border);background:var(--bg-surface);font-family:inherit;font-size:.84rem;outline:none"></label>
          <label style="margin:0;font-size:.79rem;display:flex;align-items:center;gap:5px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#C0575A"></span>Rajasik<input type="number" min="0" max="10" step="1" value="3" data-guna="r" style="width:52px;padding:6px 8px;border-radius:8px;border:1px solid var(--border);background:var(--bg-surface);font-family:inherit;font-size:.84rem;outline:none"></label>
          <label style="margin:0;font-size:.79rem;display:flex;align-items:center;gap:5px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#4B4B4B"></span>Tamasik<input type="number" min="0" max="10" step="1" value="3" data-guna="t" style="width:52px;padding:6px 8px;border-radius:8px;border:1px solid var(--border);background:var(--bg-surface);font-family:inherit;font-size:.84rem;outline:none"></label>
          <span class="ps-sum" style="font-size:.8rem;color:var(--text-light);margin-left:auto;align-self:center">= 10</span>
        </div>
      </div>
      <?php endforeach;?>
      <label style="margin-top:10px">Note <span style="font-size:.72rem;color:var(--text-light)">(optional)</span><textarea name="note" style="padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg-surface);font-family:inherit;font-size:.84rem;width:100%;resize:vertical;min-height:52px;outline:none;margin-top:3px"></textarea></label>
      <div style="display:flex;gap:8px;margin-top:12px;align-items:center">
        <button class="btn-accent" type="submit" style="border-radius:100px">Save chart</button>
        <p id="persSaveStatus" style="font-size:.8rem;color:var(--rajas-color);min-height:1em"></p>
      </div>
    </form>
  </div>
</div>

<!-- Ladder Review Modal -->
<div class="app-modal-overlay" id="ladderReviewModal">
  <div class="app-modal" style="max-width:580px;border-radius:18px">
    <button class="close" onclick="closeModal('ladderReviewModal')">×</button>
    <h3>Vāsanā ledger</h3><p class="card-sub">Same triggers, grouped — is the pull getting weaker?</p>
    <div id="ladderReviewList" style="min-height:60px;margin-top:10px">Loading…</div>
  </div>
</div>

<!-- Ladder Log Modal (With Rounded Corner Inputs) -->
<div class="app-modal-overlay" id="ladderLogModal">
  <div class="app-modal" style="max-width:480px;border-radius:18px;padding:24px">
    <button class="close" onclick="closeModal('ladderLogModal')">×</button>
    <h3 style="margin-bottom:2px">Log an incident</h3>
    <p class="card-sub" style="margin-bottom:14px">Record what pulled you down and how far</p>
    <form class="lof-form" id="ladderLogForm" onsubmit="return saveLadderEntry(event)">
      <div style="display:flex;flex-direction:column;gap:12px">
        <label style="font-size:.84rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Date
          <input type="date" name="entry_date" value="<?= date('Y-m-d') ?>" required style="border-radius:10px;padding:9px 12px;border:1px solid var(--border);background:var(--bg-card);font-size:.88rem">
        </label>
        <label style="font-size:.84rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Depth (0 = equanimity, 7 = buddhi-nāśa)
          <select name="depth" style="border-radius:10px;padding:9px 12px;border:1px solid var(--border);background:var(--bg-card);font-size:.88rem">
            <?php foreach(['0 — Equanimity','1 — Dhyāna','2 — Saṅga','3 — Kāma','4 — Krodha','5 — Sammoha','6 — Smṛti-vibhrama','7 — Buddhi-nāśa'] as $i=>$l):?>
            <option value="<?= $i ?>"<?= $i===3?' selected':''?>><?= $l ?></option>
            <?php endforeach;?>
          </select>
        </label>
        <label style="font-size:.84rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Trigger tag
          <input type="text" name="trigger_tag" placeholder="e.g. phone distraction, desire for food" style="border-radius:10px;padding:9px 12px;border:1px solid var(--border);background:var(--bg-card);font-size:.88rem">
        </label>
        <label style="font-size:.84rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Situation <span style="font-size:.72rem;color:var(--text-light);font-weight:400">(optional)</span>
          <textarea name="situation" style="border-radius:10px;padding:9px 12px;border:1px solid var(--border);background:var(--bg-card);font-size:.88rem;min-height:60px;resize:vertical"></textarea>
        </label>
        <label style="font-size:.84rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Recovery minutes
          <input type="number" name="recovery_minutes" min="0" placeholder="how long to regain equanimity" style="border-radius:10px;padding:9px 12px;border:1px solid var(--border);background:var(--bg-card);font-size:.88rem">
        </label>
        <div style="display:flex;gap:8px;margin-top:8px;align-items:center">
          <button class="btn-accent" type="submit" style="border-radius:100px;padding:9px 24px">Save</button>
          <p id="ladderLogStatus" style="font-size:.8rem;color:var(--rajas-color)"></p>
        </div>
      </div>
    </form>
  </div>
</div>

<!-- Customize Modal -->
<div class="app-modal-overlay" id="customizeModal">
  <div class="app-modal" style="max-width:460px;border-radius:18px">
    <button class="close" onclick="closeModal('customizeModal')">×</button>
    <h3>Customise dashboard</h3>
    <p style="font-size:.79rem;color:var(--text-muted);margin-top:2px">Drag ⠿ to reorder (desktop) · ↑↓ on mobile · XS / SM / MED / Wide · Show or hide</p>
    <div class="cust-list" id="customizeList"></div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn-accent" onclick="saveCustomize()">Save</button>
      <button class="btn-ghost" onclick="closeModal('customizeModal')">Cancel</button>
    </div>
  </div>
</div>

<!-- ═══ JAVASCRIPT LOGIC & APEXCHARTS INITIALIZATIONS ════ -->
<script>
'use strict';
const _chartInstances = {};
/* ── API ─────────────────────────────────────────────────── */
let _csrf=null;
async function csrfToken(){if(_csrf)return _csrf;const r=await fetch('api.php?action=csrf',{headers:{'X-Requested-With':'XMLHttpRequest'},credentials:'same-origin'});_csrf=(await r.json()).token;return _csrf;}
async function api(action,params={},body=null){
  const qs=new URLSearchParams({action,...params}).toString();
  const hdrs={'X-Requested-With':'XMLHttpRequest'};
  let opts={credentials:'same-origin',headers:hdrs};
  if(body){hdrs['Content-Type']='application/json';hdrs['X-CSRF-Token']=await csrfToken();opts={...opts,method:'POST',headers:hdrs,body:JSON.stringify(body)};}
  let r;try{r=await fetch('api.php?'+qs,opts);}catch(e){alert('Network error.');throw e;}
  if(r.status===401){location.href='auth/login.php';return null;}
  const txt=await r.text();let data;
  try{data=JSON.parse(txt);}catch(e){console.error('Non-JSON:',txt.slice(0,200));alert('Unexpected server response.');throw e;}
  if(!r.ok||data.error){alert('Could not complete that action'+(data.error?': '+data.error:'')+'. Please try again.');throw new Error(data.error||'API error');}
  return data;
}
function openModal(id){document.getElementById(id)?.classList.add('open');}
function closeModal(id){document.getElementById(id)?.classList.remove('open');}
document.addEventListener('click',e=>{if(e.target.classList.contains('app-modal-overlay'))e.target.classList.remove('open');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.app-modal-overlay.open').forEach(m=>m.classList.remove('open'));});


/* ── Date helpers (shared via app.js) ───────────────────── */
let viewDate=TODAY;
const isToday=()=>viewDate===TODAY;
(()=>{const q=new URLSearchParams(location.search).get('date');if(q&&/^\d{4}-\d{2}-\d{2}$/.test(q)&&q<=TODAY)viewDate=q;})();

/* ── Card mode system: default WIDE for overall, MD for all others ── */
const DEF_MODES={overall:'wide',sleep:'md',study:'md',svadharma:'md',mind:'md',intellect:'md',shift:'md'};
const DEF_ORDER=['overall','sleep','study','svadharma','mind','intellect','shift'];
const DASH_METRIC_LABELS={overall:'Overall day',sleep:'Sleep',study:'Study',svadharma:'Svadharma',mind:'Mind',intellect:'Intellect',shift:'Shift focus'};
const MODE_CYCLE=['xs','sm','md','wide'];
function getCardModes(){try{return JSON.parse(localStorage.getItem('spCardModes')||'{}')}catch{return{}}}
function getHiddenCards(){try{return JSON.parse(localStorage.getItem('spHiddenCards')||'[]')}catch{return[]}}
function getCardOrder(){
  try{
    const saved=JSON.parse(localStorage.getItem('spCardOrder')||'[]');
    return DEF_ORDER.map(k=>saved.includes(k)?k:k).sort((a,b)=>{const si=saved.indexOf(a),sj=saved.indexOf(b);if(si<0)return 1;if(sj<0)return -1;return si-sj;});
  }catch{return DEF_ORDER;}
}
function applyCardModes(){
  const modes={...DEF_MODES,...getCardModes()};
  const hidden=getHiddenCards();
  const order=getCardOrder();
  const grid=document.getElementById('metricsGrid');
  if(!grid)return;
  order.forEach(m=>{const c=grid.querySelector(`[data-metric="${m}"]`);if(c)grid.appendChild(c);});
  grid.querySelectorAll('.metric-card').forEach(card=>{
    const m=card.dataset.metric;
    const mode=modes[m]||'wide';
    card.className=card.className.replace(/\bmc-(xs|sm|md|wide)\b/g,'').trim()+' mc-'+mode;
    card.style.display=hidden.includes(m)?'none':'';
  });
}
function cycleCardMode(metric){
  const modes=getCardModes();
  const curr=modes[metric]||DEF_MODES[metric]||'wide';
  const idx=MODE_CYCLE.indexOf(curr);
  modes[metric]=MODE_CYCLE[(idx+1)%MODE_CYCLE.length];
  localStorage.setItem('spCardModes',JSON.stringify(modes));
  applyCardModes();
  refreshTiles(lastWeekData,lastPrevEntry);
}
applyCardModes();

/* ── Customize modal ───────────────────────────────────── */
function openCustomize(){
  const modes={...DEF_MODES,...getCardModes()};
  const hidden=getHiddenCards();
  const order=getCardOrder();
  const list=document.getElementById('customizeList');
  list.innerHTML=order.map((m,idx)=>`
    <div class="cust-row" draggable="true" data-metric="${m}">
      <span class="cust-drag show">⠿</span>
      <div class="cust-reorder show">
        <button onclick="custMove('${m}',-1)" title="Up">↑</button>
        <button onclick="custMove('${m}',+1)" title="Down">↓</button>
      </div>
      <span class="cust-name">${DASH_METRIC_LABELS[m]||m}</span>
      <div class="cust-mode">
        ${['xs','sm','md','wide'].map(md=>`<button class="cust-mode-btn${modes[m]===md?' active':''}" onclick="setCustMode('${m}','${md}',this)">${md==='md'?'MED':md.toUpperCase()}</button>`).join('')}
      </div>
      <label class="cust-vis"><input type="checkbox" data-metric="${m}"${!hidden.includes(m)?' checked':''}> Show</label>
    </div>`).join('');
  initCustDrag();
  openModal('customizeModal');
}
function custMove(metric,dir){
  const list=document.getElementById('customizeList');
  const rows=[...list.querySelectorAll('.cust-row')];
  const idx=rows.findIndex(r=>r.dataset.metric===metric);
  const newIdx=idx+dir;
  if(newIdx<0||newIdx>=rows.length)return;
  if(dir<0)list.insertBefore(rows[idx],rows[newIdx]);
  else list.insertBefore(rows[newIdx],rows[idx]);
}
function setCustMode(m,mode,btn){
  const modes=getCardModes();modes[m]=mode;localStorage.setItem('spCardModes',JSON.stringify(modes));
  btn.closest('.cust-row').querySelectorAll('.cust-mode-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}
function saveCustomize(){
  const list=document.getElementById('customizeList');
  localStorage.setItem('spCardOrder',JSON.stringify([...list.querySelectorAll('.cust-row')].map(r=>r.dataset.metric)));
  const hidden=[];
  list.querySelectorAll('input[type=checkbox]').forEach(cb=>{if(!cb.checked)hidden.push(cb.dataset.metric);});
  localStorage.setItem('spHiddenCards',JSON.stringify(hidden));
  applyCardModes();closeModal('customizeModal');refreshTiles(lastWeekData,lastPrevEntry);
}
function initCustDrag(){
  const list=document.getElementById('customizeList');
  let drag=null;
  list.querySelectorAll('.cust-row').forEach(row=>{
    row.addEventListener('dragstart',()=>{drag=row;setTimeout(()=>row.style.opacity='.4',0);});
    row.addEventListener('dragend',()=>{drag=null;row.style.opacity='';list.querySelectorAll('.cust-row').forEach(r=>r.classList.remove('drag-over'));});
    row.addEventListener('dragover',e=>{e.preventDefault();if(!drag||drag===row)return;row.classList.add('drag-over');const mid=row.getBoundingClientRect().top+row.getBoundingClientRect().height/2;if(e.clientY<mid)list.insertBefore(drag,row);else list.insertBefore(drag,row.nextSibling);});
    row.addEventListener('dragleave',()=>row.classList.remove('drag-over'));
    row.addEventListener('drop',e=>{e.preventDefault();row.classList.remove('drag-over');});
  });
}

/* ── Horizontal bar animation ──────────────────────────── */
function setHBar(id,pct,color){
  const el=document.getElementById(id+'Bar');
  if(el){el.style.width=Math.max(0,Math.min(100,pct))+'%';if(color)el.style.background=color;}
}

/* ── Count-up ──────────────────────────────────────────── */
function countUp(el,to,dur=550){
  if(!el||isNaN(to))return;
  const start=performance.now(),from=parseFloat(el.textContent)||0;
  const step=now=>{const t=Math.min((now-start)/dur,1);el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-t,3)));if(t<1)requestAnimationFrame(step);else el.textContent=to;};
  requestAnimationFrame(step);
}

/* ── Spark bars (7-day vertical bars with labels & numbers) */
const BAR_COLORS={overall:'#5FA777',sleep:'#6A9FD8',study:'#C87040',svadharma:'#3A8248',mind:'#8A68C0',intellect:'#B89020',shift:'#7D562D'};
const setRing = (typeof setRingGauge === 'function') ? setRingGauge : function(){};

function renderSparkBars(el,entries,field,metric,maxY=100,isWide=false){
  if(!el)return;
  const color=BAR_COLORS[metric]||'var(--accent)';
  const td=viewDate;
  el.innerHTML='';
  el.style.display='flex';
  el.style.alignItems='flex-end';
  el.style.justifyContent='space-between';
  el.style.gap=isWide?'6px':'4px';
  el.style.height=isWide?'68px':'48px';
  el.style.width='100%';
  el.style.maxWidth=isWide?'280px':'160px';

  entries.forEach((e,i)=>{
    const date=e?._date||'';
    const raw=(e&&e[field]!=null&&+e[field]>0)?+e[field]:null;
    const pct=raw!==null?Math.min(100,Math.max(8,raw/maxY*100)):0;
    const isT=date===td;

    const col=document.createElement('div');
    col.className='sb-col'+(isT?' is-today':'');
    col.style.cssText='flex:1;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;cursor:pointer;';
    col.title=date+(raw!==null?` · ${Math.round(raw)}${metric==='study'?' min':'%'}`:' · No entry');
    col.onclick=(ev)=>{ev.stopPropagation();viewDate=date;loadDay();};

    // 1. Number on top
    const num=document.createElement('div');
    num.className='sb-num';
    num.style.cssText=`font-size:${isWide?'9px':'8px'};font-weight:700;line-height:1;min-height:11px;color:${raw!==null?(isT?'var(--accent-dark)':'var(--text)'):'transparent'};`;
    num.textContent=raw!==null?Math.round(raw):'·';

    // 2. Middle bar track
    const track=document.createElement('div');
    track.style.cssText=`flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;background:${isT?'rgba(169,86,18,0.06)':'transparent'};border-radius:4px;padding:0 1px;`;

    const stick=document.createElement('div');
    stick.className='sb-stick';
    stick.style.cssText=`width:${isWide?8:6}px;border-radius:4px 4px 0 0;transition:height .4s ease;`;

    if(raw!==null && pct>0){
      stick.style.height=pct+'%';
      stick.style.background=isT?color:color+'CC';
      if(isT)stick.style.boxShadow=`0 0 6px ${color}66`;
    } else {
      stick.style.height='5px';
      stick.style.background='var(--border)';
      stick.style.opacity='0.45';
    }
    track.appendChild(stick);

    // 3. Day label & date on bottom
    const lbl=document.createElement('div');
    lbl.className='sb-label';
    lbl.style.cssText=`font-size:${isWide?'8.5px':'7.5px'};line-height:1.1;text-align:center;margin-top:2px;color:${isT?'var(--accent-dark)':'var(--text-muted)'};`;

    const dt=date?new Date(date+'T00:00:00'):null;
    if(dt&&!isNaN(dt.getTime())){
      if(isWide){
        const dayInitial=dt.toLocaleDateString('en',{weekday:'short'}).slice(0,1);
        lbl.innerHTML=`<span style="opacity:.7;display:block;font-size:7px">${dayInitial}</span><b style="${isT?'color:var(--accent);font-weight:800':''}">${dt.getDate()}</b>`;
      } else {
        lbl.textContent=dt.toLocaleDateString('en',{weekday:'narrow'});
      }
    }

    col.appendChild(num);
    col.appendChild(track);
    col.appendChild(lbl);
    el.appendChild(col);
  });
}

/* ── Comparison badge (highlighted arrows) ─────────────── */
function cmpBadge(curr,prev){
  if(curr==null||isNaN(curr))return'';
  if(prev==null||isNaN(prev)||prev===0)return`<span class="mc-compare flat">–</span>`;
  const d=Math.round(curr-prev);
  if(d===0)return`<span class="mc-compare flat">—</span>`;
  const cls=d>0?'up':'down';
  const arrow=d>0?'↑':'↓';
  return`<span class="mc-compare ${cls}">${arrow} ${Math.abs(d)}%</span>`;
}

/* ── Tile constants ────────────────────────────────────── */
const TILE_MAP=[
  {id:'tileOverall',  metric:'overall',  field:'overall_pct',  maxY:100,unit:'%' },
  {id:'tileSleep',    metric:'sleep',    field:'sleep_pct',    maxY:100,unit:'%' },
  {id:'tileStudy',    metric:'study',    field:'study_minutes',maxY:240,unit:'min'},
  {id:'tileSvad',     metric:'svadharma',field:'svadharma_pct',maxY:100,unit:'%' },
  {id:'tileMind',     metric:'mind',     field:'mind_pct',     maxY:100,unit:'%' },
  {id:'tileIntellect',metric:'intellect',field:'intellect_pct',maxY:100,unit:'%' },
  {id:'tileShift',    metric:'shift',    field:'shift_pct',    maxY:100,unit:'%' },
];

/* ── Load selected day & dashboard (Fast Single-Call Loader) ── */
let lastWeekData={};
let lastPrevEntry=null;
let calAnchor=TODAY;

async function loadDay(){
  await loadDashboardInit();
}

async function loadDashboardInit(){
  if(viewDate>TODAY)viewDate=TODAY;
  document.getElementById('nextDayBtn').disabled=isToday();
  document.getElementById('dayContextDate').textContent=isToday()?'Today — '+niceDate(viewDate):niceDate(viewDate);
  document.getElementById('dayContextNote').textContent='';
  document.getElementById('tagDayBtn').href='day.php?date='+viewDate;
  document.getElementById('tagDayLabel').textContent=isToday()?'Tag today':'Edit '+shortDate(viewDate);
  document.getElementById('dayJumpInput').value=viewDate;

  const data=await api('dashboard_init',{date:viewDate});
  if(!data)return;

  // 1. Streak & Level Header
  const s=data.summary.streak;
  const dayLabel=s.cycle>1?`Cycle ${s.cycle}, Day ${s.cycle_day} of 366`:`Day ${s.day_n} of 366`;
  const yrs=s.day_n>365?` · <b style="color:var(--accent-dark)">${Math.floor(s.day_n/365)} yr on the path</b>`:'';
  document.getElementById('streakLine').innerHTML=`<span class="level-pill">${data.summary.level.icon} ${data.summary.level.name}</span> · <b>${dayLabel}</b> · Streak <b>${s.current}</b> · Longest ${s.longest}${yrs}`;

  // Next & Unlocked Awards
  const na=document.getElementById('nextAward');
  const unlocked=data.summary.unlocked_awards||[];
  const last2=unlocked.slice(-2);
  const earnedHtml=last2.length
    ? `<div style="display:flex;gap:10px;align-items:center;margin-right:12px;padding-right:12px;border-right:1px solid var(--border-light)">
        ${last2.map(a=>`<div style="display:flex;align-items:center;gap:5px" title="${a.name}">
          <span style="font-size:1.4rem">${a.icon}</span>
          <div style="font-size:.74rem;line-height:1.2">
            <b style="display:block">${a.name}</b>
            <span style="color:var(--sattva-color);font-weight:600">Earned ✓</span>
          </div>
        </div>`).join('')}
      </div>`
    : '';

  na.innerHTML=`${earnedHtml}${data.summary.next_award
    ? `<div style="display:flex;align-items:center;gap:8px">
        <div style="font-size:1.5rem">${data.summary.next_award.icon}</div>
        <div>
          <b>Upcoming: ${data.summary.next_award.name}</b>
          <br><span style="font-size:.78rem;color:var(--text-muted)">${data.summary.next_award.remaining} day(s) to go — unlocks at ${data.summary.next_award.days}-day streak</span>
        </div>
      </div>`
    : '<div>🎉 All awards unlocked!</div>'}`;

  // 2. Thought for the Day
  const tMeta=data.thought||{};
  const t=tMeta.thought||null;
  const metaEl=document.getElementById('thoughtMeta');
  if(metaEl){
    const theme=t?.theme;
    const rest=[t?.main_category,t?.sub_category,t?.topic].filter(Boolean);
    let html='';
    if(theme) html+=`<div class="tm-theme">${theme}</div>`;
    if(rest.length) html+=`<div class="tm-line">${rest.join(' <span class="tm-sep">|</span> ')}</div>`;
    metaEl.innerHTML=html;
    metaEl.style.display=(theme||rest.length)?'block':'none';
  }
  document.getElementById('thoughtDayN').textContent=tMeta.ordinal?`Day ${tMeta.ordinal} of 366`+(tMeta.cycle>1?` — ${tMeta.cycle}× through`:''):'';
  const textEl=document.getElementById('thoughtText');
  if(textEl)textEl.textContent=t?.thought||'No thought found for this day.';
  document.getElementById('thoughtRef').textContent=t?.reference?'\u2014 '+t.reference:'';
  document.getElementById('thoughtLabel').textContent=isToday()?'Today':shortDate(viewDate);
  document.getElementById('thoughtToday').style.display=isToday()?'none':'';

  // 3. Entries Matrix & Tiles
  const byDate=Object.fromEntries(data.entries.map(e=>[e.entry_date,e]));
  lastWeekData=byDate;
  const prevDate=addDays(viewDate,-1);
  const prevEntry=byDate[prevDate]||null;
  lastPrevEntry=prevEntry;

  renderCal7WithData(byDate);
  refreshTiles(byDate,prevEntry);

  const shown=byDate[viewDate]||null;
  document.getElementById('dayContextNote').textContent=shown?`Tagged — overall ${shown.overall_pct}%`:(isToday()?'Not tagged yet today.':'No entry recorded.');
  document.getElementById('dayContextNote').style.color=shown?'var(--text-muted)':'var(--accent-dark)';

  // 4. Default Personality View Preference
  const defPref=data.default_pers_view||localStorage.getItem('spDefaultPersView')||'v_donut';
  localStorage.setItem('spDefaultPersView',defPref);
  persViewMode=defPref.startsWith('v')?'v':defPref==='radar'?'r':'h';
  gunaViewMode=defPref.includes('bar')?'bar':'donut';
  
  if(data.summary.personality){
    renderPersonality(data.summary.personality);
  }
}

async function shiftCalWeek(delta){
  calAnchor=addDays(calAnchor,delta);
  if(calAnchor>TODAY)calAnchor=TODAY;
  const to=calAnchor,from=addDays(to,-6);
  const r=await api('entries',{from,to});
  if(r){
    const byDate=Object.fromEntries(r.entries.map(e=>[e.entry_date,e]));
    renderCal7WithData(byDate);
  }
}

function renderCal7WithData(byDate){
  byDate=byDate||lastWeekData||{};
  const to=calAnchor,from=addDays(to,-6);
  const lbl=document.getElementById('cal7RangeLabel');
  if(lbl)lbl.textContent=`${niceDate(from)} → ${niceDate(to)}`;
  
  const cal=document.getElementById('cal7');
  if(!cal)return;
  cal.innerHTML='';
  for(let i=6;i>=0;i--){
    const d=addDays(to,-i),e=byDate[d],dt=new Date(d+'T00:00:00');
    const bars=e?[e.overall_pct,e.sleep_pct,Math.min(100,Math.round(e.study_minutes/1.8)),e.reflection_pct||0,e.intellect_pct,e.shift_pct]:[0,0,0,0,0,0];
    cal.innerHTML+=`<a class="dayCell${d===TODAY?' is-today':''}" href="daily-review.php?date=${d}" title="${niceDate(d)}${e?' — '+e.overall_pct+'% (Daily Review)':' — no entry (Daily Review)'}">
      <div class="dow">${dt.toLocaleDateString('en',{weekday:'short'})}</div>
      <div class="dnum">${dt.getDate()}</div>
      ${e?`<div class="cal7-pct">${e.overall_pct}%</div>`:''}
      <div class="mini-bars">${bars.map((b,j)=>`<span class="b${j+1}" style="height:${Math.max(3,b*.28)}px${b?'':';opacity:.28'}"></span>`).join('')}</div>
    </a>`;
  }
}

function refreshTiles(byDate,prevEntry){
  byDate=byDate||lastWeekData||{};
  const shown=byDate[viewDate]||null;
  const to=viewDate,from=addDays(to,-6);
  const dates=[];for(let i=6;i>=0;i--)dates.push(addDays(to,-i));
  const ordered=dates.map(d=>{const e=byDate[d];return e?({...e,_date:d}):{_date:d};});

  TILE_MAP.forEach(cfg=>{
    const {id,metric,field,maxY,unit}=cfg;
    const valEl=document.getElementById(id);
    if(!valEl)return;
    const card=valEl.closest('.metric-card');
    const mode=card?.classList.contains('mc-xs')?'xs':card?.classList.contains('mc-wide')?'wide':card?.classList.contains('mc-md')?'md':'wide';
    const color=BAR_COLORS[metric]||'var(--accent)';
    const spark=document.getElementById(id+'Spark');
    const ring=document.getElementById(id+'Ring');
    const cmpEl=document.getElementById(id+'Cmp');
    const subEl=document.getElementById(id+'Sub');

    const prevNum=prevEntry&&prevEntry[field]!=null&&+prevEntry[field]>0?+prevEntry[field]:null;

    if(shown&&shown[field]!=null&&+shown[field]>0){
      const num=+shown[field];
      const pct=Math.min(100,num/maxY*100);

      // Sleep: display quality % + hours/mins
      if(metric==='sleep'){
        valEl.innerHTML=`${Math.round(num)}<span class="mc-unit">%</span>`;
        if(subEl){
          if(shown.sleep_hours){
            const hrs=Math.floor(+shown.sleep_hours);
            const mins=Math.round((+shown.sleep_hours - hrs)*60);
            subEl.style.display='block';
            subEl.textContent=`${hrs}h ${mins}m recorded`;
          } else {
            subEl.style.display='none';
          }
        }
      } else if(metric==='study'){
        valEl.innerHTML=`${Math.round(num)}<span class="mc-unit">min</span>`;
        if(subEl){
          if(shown.reflection_minutes){
            subEl.style.display='block';
            subEl.textContent=`Reflection: ${Math.round(+shown.reflection_minutes)}m`;
          } else {
            subEl.style.display='none';
          }
        }
      } else {
        valEl.innerHTML=`${Math.round(num)}<span class="mc-unit">${unit}</span>`;
        if(subEl)subEl.style.display='none';
      }

      setHBar(id,pct,color);
      if(cmpEl)cmpEl.innerHTML=cmpBadge(num,prevNum);
      if(ring&&mode==='sm')setRing(ring,pct,color);
    } else {
      valEl.innerHTML=`<span style="color:var(--text-light)">–</span><span class="mc-unit">${unit}</span>`;
      if(subEl){
        subEl.style.display='block';
        subEl.textContent=isToday()?'Not tagged today':'No entry recorded';
      }
      setHBar(id,0,color);
      if(cmpEl&&prevNum!=null){
        cmpEl.innerHTML=`<span class="mc-compare flat" title="Yesterday: ${Math.round(prevNum)}${unit}">Yday: ${Math.round(prevNum)}${unit}</span>`;
      } else if(cmpEl){
        cmpEl.innerHTML='';
      }
      if(ring&&mode==='sm')setRing(ring,0,color);
    }

    if(card)card.style.opacity='1';

    // Always render 7-day sparkbars for md and wide views
    if(spark&&(mode==='md'||mode==='wide'||mode==='sm')){
      renderSparkBars(spark,ordered,field,metric,maxY,mode==='wide');
    } else if(spark){
      spark.innerHTML='';
    }
  });
}

/* ── Day navigation ────────────────────────────────────── */
function shiftDay(n){viewDate=addDays(viewDate,n);loadDay();}
document.getElementById('prevDayBtn').onclick=()=>shiftDay(-1);
document.getElementById('nextDayBtn').onclick=()=>{if(!isToday())shiftDay(1);};
document.getElementById('thoughtToday').onclick=()=>{viewDate=TODAY;loadDay();};
document.getElementById('dayJumpInput').max=TODAY;
document.getElementById('dayJumpInput').onchange=e=>{if(e.target.value&&e.target.value<=TODAY){viewDate=e.target.value;loadDay();}};
document.addEventListener('keydown',e=>{
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))return;
  if(document.querySelector('.app-modal-overlay.open'))return;
  if(e.key==='ArrowLeft')shiftDay(-1);
  if(e.key==='ArrowRight'&&!isToday())shiftDay(1);
});

/* ── Personality Chart: Default Vertical & Doughnut View ── */
const PERS_PARAMS=[['jnana','Knowledge'],['karma','Action'],['karta','The Actor'],['buddhi','Intellect'],['dhriti','Steadfastness'],['sukha','Happiness'],['tyaga','Renunciation']];
const savedPersPref = localStorage.getItem('spDefaultPersView') || 'h_donut';
let persViewMode = savedPersPref.startsWith('h') ? 'h' : savedPersPref === 'radar' ? 'r' : 'v';
let gunaViewMode = savedPersPref.includes('bar') ? 'bar' : 'donut';
let lastPersData = null;

function setPersView(mode){
  persViewMode=mode;
  document.getElementById('persViewH')?.classList.toggle('active',mode==='h');
  document.getElementById('persViewV')?.classList.toggle('active',mode==='v');
  document.getElementById('persViewR')?.classList.toggle('active',mode==='r');
  localStorage.setItem('spDefaultPersView', `${mode}_${gunaViewMode}`);
  
  const barsEl=document.getElementById('persBars');
  const radarEl=document.getElementById('persRadarChart');
  if(mode==='r'){
    if(barsEl)barsEl.style.display='none';
    if(radarEl){radarEl.style.display='block';renderPersonalityRadar(lastPersData);}
  } else {
    if(barsEl)barsEl.style.display='block';
    if(radarEl)radarEl.style.display='none';
    if(lastPersData)renderPersonality(lastPersData);
  }
}
function setGunaView(mode){
  gunaViewMode=mode;
  localStorage.setItem('spDefaultPersView', `${persViewMode}_${mode}`);
  if(lastPersData)renderPersonality(lastPersData);
}

function renderPersonality(p){
  lastPersData=p;const el=document.getElementById('persBars');
  if(!p){el.innerHTML='<p style="font-size:.81rem;color:var(--text-light)">Tag your first personality chart to see it here.</p>';document.getElementById('persViewTabs').style.display='none';return;}
  document.getElementById('persViewTabs').style.display='';
  document.getElementById('persDate').textContent='Last entry — '+niceDate(p.chart_date);
  document.getElementById('persViewH')?.classList.toggle('active',persViewMode==='h');
  document.getElementById('persViewV')?.classList.toggle('active',persViewMode==='v');
  document.getElementById('persViewR')?.classList.toggle('active',persViewMode==='r');
  const ps=(typeof p.param_scores==='string'?JSON.parse(p.param_scores):p.param_scores)||{};
  
  if(persViewMode==='h'){
    // Horizontal view
    el.innerHTML='<div class="guna-legend" style="margin-bottom:8px"><span><i style="background:#5FA777"></i>Sattvik</span><span><i style="background:#C0575A"></i>Rajasik</span><span><i style="background:#4B4B4B"></i>Tamasik</span></div>'
      +PERS_PARAMS.map(([k,lab])=>{
        const v=ps[k]||{s:0,r:0,t:0};
        return `<div class="param-row" style="display:grid;grid-template-columns:130px 1fr 78px;gap:7px;align-items:center;margin:6px 0;font-size:.8rem">
          <span style="font-weight:500;color:var(--text-muted)">${lab}</span>
          <div class="param-mini-bar" style="display:flex;height:8px;border-radius:100px;overflow:hidden;background:var(--bg-surface)">
            <div class="s" style="width:${v.s*10}%;background:#5FA777" title="Sattvik ${v.s}"></div>
            <div class="r" style="width:${v.r*10}%;background:#C0575A" title="Rajasik ${v.r}"></div>
            <div class="t" style="width:${v.t*10}%;background:#4B4B4B" title="Tamasik ${v.t}"></div>
          </div>
          <span class="prv" style="text-align:right;color:var(--text-light);font-size:.72rem">S${Math.round(v.s)} R${Math.round(v.r)} T${Math.round(v.t)}</span>
        </div>`;
      }).join('');
  } else if(persViewMode==='v'){
    // Vertical 100% stacked bar chart (Default)
    const legend='<div class="guna-legend" style="margin-bottom:14px;display:flex;gap:16px;font-size:.8rem"><span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#5FA777;margin-right:4px"></i>Sattvik</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#C0575A;margin-right:4px"></i>Rajasik</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#4B4B4B;margin-right:4px"></i>Tamasik</span></div>';
    const cols=PERS_PARAMS.map(([k,lab])=>{
      const v=ps[k]||{s:4,r:3,t:3};
      const total=(v.s+v.r+v.t)||10;
      const sPct=(v.s/total*100).toFixed(1);
      const rPct=(v.r/total*100).toFixed(1);
      const tPct=(v.t/total*100).toFixed(1);
      return `<div class="v-bar-col-item">
        <div class="v-bar-stack">
          <div class="v-bar-seg s" style="height:${sPct}%" title="${lab}: Sattvik ${v.s} (${Math.round(sPct)}%)"></div>
          <div class="v-bar-seg r" style="height:${rPct}%" title="${lab}: Rajasik ${v.r} (${Math.round(rPct)}%)"></div>
          <div class="v-bar-seg t" style="height:${tPct}%" title="${lab}: Tamasik ${v.t} (${Math.round(tPct)}%)"></div>
        </div>
        <div class="v-bar-lbl">${lab}</div>
      </div>`;
    }).join('');
    
    el.innerHTML=`${legend}
      <div class="v-bar-wrapper">
        <div class="v-bar-ticks"><span>10</span><span>8</span><span>5</span><span>3</span><span>0</span></div>
        <div class="v-bar-container">${cols}</div>
      </div>`;
  }
  
  const strip=document.getElementById('gunaStrip');
  if(strip){
    strip.hidden=false;
    const sv=+p.g_sattva,rv=+p.g_rajas,tv=+p.g_tamas;
    const toggleBtns=`<div style="display:inline-flex;gap:4px;background:var(--bg-surface);padding:2px;border-radius:100px;border:1px solid var(--border-light)">
      <button class="btn-ghost btn-sm" style="padding:2px 8px;font-size:.7rem;border-radius:100px;${gunaViewMode==='bar'?'background:var(--accent);color:#fff;font-weight:700':''}" onclick="setGunaView('bar')">Bar</button>
      <button class="btn-ghost btn-sm" style="padding:2px 8px;font-size:.7rem;border-radius:100px;${gunaViewMode==='donut'?'background:var(--accent);color:#fff;font-weight:700':''}" onclick="setGunaView('donut')">Doughnut</button>
    </div>`;

    if(gunaViewMode==='donut'){
      // Doughnut view — continuous 100% 3-color ring
      const SIZE=100,THICK=12,R=(SIZE-THICK)/2,CIRC=2*Math.PI*R;
      const arc=(pct,offset,color)=>{
        if(!pct||pct<=0) return '';
        const len=(CIRC*pct)/100;
        const off=-((CIRC*offset)/100) - (CIRC/4);
        return `<circle cx="${SIZE/2}" cy="${SIZE/2}" r="${R}" fill="none" stroke="${color}" stroke-width="${THICK}" stroke-linecap="butt" stroke-dasharray="${len} ${CIRC-len}" stroke-dashoffset="${off}"/>`;
      };
      const dominant=sv>=rv&&sv>=tv?'Sattva':rv>=sv&&rv>=tv?'Rajas':'Tamas';
      const domPct=sv>=rv&&sv>=tv?sv:rv>=sv&&rv>=tv?rv:tv;
      const domColor=sv>=rv&&sv>=tv?'#5FA777':rv>=sv&&rv>=tv?'#C0575A':'#4B4B4B';
      
      strip.innerHTML=`<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-light)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span style="font-size:.8rem;font-weight:600">Overall Three Guṇas</span>
          ${toggleBtns}
        </div>
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
          <svg viewBox="0 0 ${SIZE} ${SIZE}" style="width:${SIZE}px;height:${SIZE}px;flex-shrink:0">
            <circle cx="${SIZE/2}" cy="${SIZE/2}" r="${R}" fill="none" stroke="var(--bg-surface)" stroke-width="${THICK}"/>
            ${arc(sv,0,'#5FA777')}${arc(rv,sv,'#C0575A')}${arc(tv,sv+rv,'#4B4B4B')}
            <text x="${SIZE/2}" y="${SIZE/2-2}" text-anchor="middle" dominant-baseline="middle" font-size="15" font-weight="700" fill="${domColor}">${domPct}%</text>
            <text x="${SIZE/2}" y="${SIZE/2+12}" text-anchor="middle" dominant-baseline="middle" font-size="8.5" fill="var(--text-muted)">${dominant}</text>
          </svg>
          <div style="display:flex;flex-direction:column;gap:5px;font-size:.8rem">
            <div><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#5FA777;margin-right:6px"></span>Sattva: <b>${sv}%</b></div>
            <div><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#C0575A;margin-right:6px"></span>Rajas: <b>${rv}%</b></div>
            <div><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#4B4B4B;margin-right:6px"></span>Tamas: <b>${tv}%</b></div>
          </div>
        </div>
      </div>`;
    } else {
      // Horizontal bar view (Default)
      strip.innerHTML=`<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-light)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span style="font-size:.8rem;font-weight:600">Overall Three Guṇas</span>
          ${toggleBtns}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;font-size:.76rem;color:var(--text-muted);margin-bottom:5px">
          <span><span style="color:#5FA777">🟢 S ${sv}%</span> &nbsp; <span style="color:#C0575A">🔴 R ${rv}%</span> &nbsp; <span style="color:#4B4B4B">⚫ T ${tv}%</span></span>
        </div>
        <div class="h-bar-track" style="height:10px;display:flex;border-radius:100px;overflow:hidden;background:var(--bg-surface)">
          <div style="width:${sv}%;background:#5FA777" title="Sattva ${sv}%"></div>
          <div style="width:${rv}%;background:#C0575A" title="Rajas ${rv}%"></div>
          <div style="width:${tv}%;background:#4B4B4B" title="Tamas ${tv}%"></div>
        </div>
      </div>`;
    }
  }
  const leg=document.getElementById('gunaLegend');if(leg)leg.hidden=true;
}

function renderPersonalityRadar(p){
  const el=document.getElementById('persRadarChart');
  if(!el||!p)return;
  const ps=(typeof p.param_scores==='string'?JSON.parse(p.param_scores):p.param_scores)||{};
  const sattvaScores=PERS_PARAMS.map(([k])=>(ps[k]?.s||0)*10);
  const rajasScores=PERS_PARAMS.map(([k])=>(ps[k]?.r||0)*10);
  const tamasScores=PERS_PARAMS.map(([k])=>(ps[k]?.t||0)*10);
  if(_chartInstances['persRadar'])_chartInstances['persRadar'].destroy();
  const t=chartTheme();
  const chart=makeChart(el,{
    type:'radar',
    data:{
      labels:['Knowledge','Action','Actor','Intellect','Steadfastness','Happiness','Renunciation'],
      datasets:[
        {label:'Sattvik',data:sattvaScores,borderColor:'#5FA777',backgroundColor:'#5FA77740',pointBackgroundColor:'#5FA777',borderWidth:2},
        {label:'Rajasik',data:rajasScores,borderColor:'#C0575A',backgroundColor:'#C0575A40',pointBackgroundColor:'#C0575A',borderWidth:2},
        {label:'Tamasik',data:tamasScores,borderColor:'#4B4B4B',backgroundColor:'#4B4B4B33',pointBackgroundColor:'#4B4B4B',borderWidth:2}
      ]
    },
    options:{
      layout:{padding:4},
      scales:{r:{min:0,max:10,grid:{color:t.grid},angleLines:{color:t.grid},
        pointLabels:{color:t.text,font:{family:t.font.family,size:10},padding:4},
        ticks:{display:false,backdropColor:'transparent'}}}
    }
  });
  _chartInstances['persRadar']=chart;
}

/* ── Personality History ───────────────────────────────── */
const _persDataMap = new Map();
async function loadPersHistory(){
  openModal('persHistoryModal');
  const body=document.getElementById('persHistoryList');
  const chart=document.getElementById('persHistoryChart');
  chart.innerHTML='<p style="color:var(--text-light);font-size:.82rem">Loading…</p>';
  body.innerHTML='';
  const r=await api('personality_list');if(!r)return;
  if(!r.charts?.length){chart.innerHTML='<p style="color:var(--text-light)">No entries yet.</p>';return;}
  
  if(_chartInstances['persHistory'])_chartInstances['persHistory'].destroy();
  const t=chartTheme();
  const labels=r.charts.map(c=>{
    const p=c.chart_date.split('-');
    return p.length===3 ? `${p[1]}/${p[2]}/${p[0]}` : c.chart_date;
  });
  const lineChart=makeChart(chart,{
    type:'line',
    plugins:[valueLabelsPlugin],
    data:{
      labels,
      datasets:[
        {label:'Sattva',data:r.charts.map(c=>+c.g_sattva),borderColor:'#5FA777',backgroundColor:'#5FA77726',tension:0.35,fill:true,pointRadius:3,pointBackgroundColor:'#5FA777'},
        {label:'Rajas',data:r.charts.map(c=>+c.g_rajas),borderColor:'#C0575A',backgroundColor:'#C0575A26',tension:0.35,fill:true,pointRadius:3,pointBackgroundColor:'#C0575A'},
        {label:'Tamas',data:r.charts.map(c=>+c.g_tamas),borderColor:'#4B4B4B',backgroundColor:'#4B4B4B22',tension:0.35,fill:true,pointRadius:3,pointBackgroundColor:'#4B4B4B'}
      ]
    },
    options:{
      layout:{padding:{top:16}},
      scales:{
        x:{grid:{color:t.grid,display:false},ticks:{color:t.text,font:t.font}},
        y:{grid:{color:t.grid},ticks:{color:t.text,font:t.font}}
      }
    }
  });
  _chartInstances['persHistory']=lineChart;

  _persDataMap.clear();
  r.charts.forEach(c=>_persDataMap.set(c.chart_date,c));
  body.innerHTML=r.charts.slice().reverse().map(c=>
    `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--border-light)">
      <div style="flex:1;min-width:0">
        <div style="font-size:.84rem;font-weight:600;display:flex;align-items:center;gap:6px">
          <i class="ti ti-calendar" style="color:var(--accent);font-size:.9rem"></i>
          ${niceDate(c.chart_date)}
          <span style="font-size:.72rem;color:var(--text-light);font-weight:normal">(${c.chart_date.slice(0,4)})</span>
        </div>
        <div style="font-size:.76rem;color:var(--text-muted);margin-top:2px">🟢 Sattva ${c.g_sattva}% · 🔴 Rajas ${c.g_rajas}% · ⚫ Tamas ${c.g_tamas}%</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
        <button class="btn-ghost btn-sm" style="display:inline-flex;align-items:center;gap:4px;border-radius:8px;padding:4px 10px;font-size:0.78rem" data-date="${c.chart_date}" onclick="editPersEntry(this.dataset.date)">
          <i class="ti ti-edit" style="font-size:0.85rem"></i> Edit
        </button>
        <button class="btn-ghost btn-sm" style="display:inline-flex;align-items:center;gap:4px;border-radius:8px;padding:4px 10px;font-size:0.78rem;color:var(--rajas-color);border-color:rgba(229,115,115,0.3)" onclick="deletePersEntry('${c.chart_date}',this)">
          <i class="ti ti-trash" style="font-size:0.85rem"></i> Delete
        </button>
      </div>
    </div>`).join('');
}
function editPersEntry(date){
  const c=_persDataMap.get(date);if(!c)return;
  closeModal('persHistoryModal');
  document.getElementById('persTagTitle').textContent='Edit personality — '+niceDate(date);
  const form=document.getElementById('persForm');
  form.chart_date.value=date;
  const ps=(typeof c.param_scores==='string'?JSON.parse(c.param_scores):c.param_scores)||{};
  form.querySelectorAll('.param-split').forEach(row=>{
    const k=row.dataset.param;const v=ps[k]||{s:4,r:3,t:3};
    row.querySelector('[data-guna="s"]').value=v.s;
    row.querySelector('[data-guna="r"]').value=v.r;
    row.querySelector('[data-guna="t"]').value=v.t;
  });
  openModal('persTagModal');
}
async function deletePersEntry(date,btn){
  if(!confirm(`Delete personality entry for ${niceDate(date)}?`))return;
  btn.disabled=true;btn.textContent='…';
  await api('personality_delete',{},{chart_date:date});
  btn.closest('div[style]').remove();
  loadSummary();
}
async function savePersonality(ev){
  ev.preventDefault();const form=ev.target;
  const btn=form.querySelector('button[type=submit]');
  const status=document.getElementById('persSaveStatus');
  const param_scores={};
  form.querySelectorAll('.param-split').forEach(row=>{
    const key=row.dataset.param;
    const get=g=>+row.querySelector(`input[data-guna="${g}"]`).value||0;
    param_scores[key]={s:get('s'),r:get('r'),t:get('t')};
  });
  btn.disabled=true;btn.textContent='Saving…';if(status)status.textContent='';
  try{
    await api('personality_save',{},{chart_date:form.chart_date.value,param_scores,note:form.note?.value||''});
    closeModal('persTagModal');loadSummary();
  }catch(err){if(status)status.textContent='Save failed.';}
  finally{btn.disabled=false;btn.textContent='Save chart';}
  return false;
}
document.querySelectorAll('.param-split').forEach(row=>{
  const updateSum=()=>{
    const inputs=row.querySelectorAll('input[data-guna]');
    const sum=[...inputs].reduce((a,i)=>a+(+i.value||0),0);
    const out=row.querySelector('.ps-sum');
    if(out){out.textContent=`= ${sum}`;out.style.color=sum===10?'#5FA777':sum>10?'#C0575A':'var(--text-light)';}
  };
  updateSum();
  row.querySelectorAll('input[data-guna]').forEach(inp=>inp.oninput=updateSum);
});

/* ── Ladder of Fall (Bhagavad Gita 2.62–63 Layout from Screenshot 1) */
const RUNGS=[
  [0,'Equanimity','No entanglement — pure witnessing'],
  [1,'Dhyāna','Dwelling on an object of the senses'],
  [2,'Saṅga','Attachment forms — liking or aversion'],
  [3,'Kāma','Desire / craving arises'],
  [4,'Krodha','Anger, when desire is blocked'],
  [5,'Sammoha','Delusion clouds right judgement'],
  [6,'Smṛti-vibhrama','Memory of right values is lost'],
  [7,'Buddhi-nāśa','Discrimination destroyed — the fall'],
];
let ladderData=null;
async function loadLadderSummary(){
  const r=await api('ladder_list',{from:addDays(TODAY,-30),to:TODAY});if(!r)return;
  ladderData=r;
  const el=document.getElementById('ladderSummary');
  if(!r.incidents?.length){
    el.innerHTML=`<div style="font-size:.81rem;color:var(--text-light);margin-bottom:8px">No incidents in the last 30 days.</div>`+renderLadderRungs(null);
    return;
  }
  const avgDepth=(r.incidents.reduce((a,x)=>a+(+x.depth||0),0)/r.incidents.length).toFixed(1);
  const withRec=r.incidents.filter(x=>x.recovery_minutes!==null&&x.recovery_minutes!=='');
  const avgRec=withRec.length?Math.round(withRec.reduce((a,x)=>a+ +x.recovery_minutes,0)/withRec.length):null;
  const last=r.incidents[0];
  const lastDepth=+last.depth;

  el.innerHTML=`
    <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:10px">
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:.82rem">
        <span style="color:var(--text-muted)">Avg depth (30d) <span style="font-size:.7rem;color:var(--text-light);font-style:italic">0 = equanimity, 7 = fall</span></span>
        <span style="font-weight:700">${avgDepth}</span>
      </div>
      <div class="h-bar-track" style="height:6px;background:var(--bg-surface);border-radius:100px;overflow:hidden">
        <div style="width:${avgDepth/7*100}%;height:100%;background:#C0575A;border-radius:100px"></div>
      </div>
      ${avgRec!==null?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:.82rem;margin-top:3px"><span style="color:var(--text-muted)">Avg recovery</span><span style="font-weight:700">${avgRec}m</span></div>`:''}
      <div style="font-size:.74rem;color:var(--text-light);margin-top:2px">${r.incidents.length} incident(s) this month</div>
    </div>
    ${last?`<div class="lof-last-entry" style="padding:10px 12px;border-radius:12px;background:#FDF5E6;border:1px solid var(--border-light);margin-bottom:10px;display:flex;align-items:center;gap:10px"><span class="lof-badge" style="padding:3px 9px;border-radius:100px;font-weight:700;font-size:.73rem;background:#C0575A;color:#fff">Depth ${lastDepth}</span><div><div style="font-size:.83rem;font-weight:600">${RUNGS[lastDepth]?.[1]||'–'}</div><div style="font-size:.73rem;color:var(--text-muted)">${niceDate(last.entry_date)}${last.trigger_tag?' · '+last.trigger_tag:''}</div></div><button class="btn-danger" style="margin-left:auto;padding:2px 8px;border-radius:50%" onclick="deleteLadderEntry(${last.id},this)">✕</button></div>`:''}
    <div style="margin-top:6px">${renderLadderRungs(lastDepth)}</div>`;
}

function renderLadderRungs(currentDepth){
  return RUNGS.map(([n,name,sub])=>`
    <div class="lof-rung${currentDepth===n?' lof-current':''}" style="display:flex;align-items:center;gap:10px;padding:6px 10px;border-radius:8px;font-size:.8rem;margin:2px 0;${currentDepth===n?'background:#FFECEC;border-left:3px solid #C0575A;font-weight:600':''}">
      <span class="lof-num" style="display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;font-size:.7rem;font-weight:700;background:${currentDepth===n?'#C0575A':'var(--bg-surface)'};color:${currentDepth===n?'#fff':'var(--text-muted)'}">${n}</span>
      <span class="lof-name" style="font-weight:600;color:var(--text)">${name}</span>
      <span class="lof-sub" style="font-size:.73rem;color:var(--text-light);margin-left:auto;text-align:right">${sub}</span>
    </div>`).join('');
}

async function deleteLadderEntry(id,btn){
  if(!confirm('Delete this incident?'))return;
  btn.disabled=true;
  await api('ladder_delete',{},{id});
  loadLadderSummary();
}

async function saveLadderEntry(ev){
  ev.preventDefault();const form=ev.target;
  const btn=form.querySelector('button[type=submit]');
  const status=document.getElementById('ladderLogStatus');
  btn.disabled=true;btn.textContent='Saving…';
  try{
    await api('ladder_save',{},{
      entry_date:form.entry_date.value,
      depth:+form.depth.value,
      trigger_tag:form.trigger_tag.value,
      situation:form.situation.value,
      recovery_minutes:form.recovery_minutes.value!==''?+form.recovery_minutes.value:null,
    });
    closeModal('ladderLogModal');loadLadderSummary();
  }catch(err){if(status)status.textContent='Save failed.';}
  finally{btn.disabled=false;btn.textContent='Save';}
  return false;
}

async function openLadderReview(){
  openModal('ladderReviewModal');
  const el=document.getElementById('ladderReviewList');
  el.innerHTML='<p style="color:var(--text-light)">Loading…</p>';
  const r=await api('ladder_review');if(!r)return;
  if(!r.review?.length){el.innerHTML='<p style="color:var(--text-light)">No tagged triggers yet — log an incident above.</p>';return;}
  el.innerHTML=r.review.map(g=>`
    <div style="padding:9px 0;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">
        <b style="font-size:.86rem">${g.trigger}</b>
        <span style="font-size:.74rem;color:var(--text-muted)">${g.count}×</span>
        <span style="margin-left:auto;font-size:.73rem;color:${+g.depth_recent<+g.depth_early?'#5FA777':'#C0575A'}">${+g.depth_recent<+g.depth_early?'✓ improving':'↑ worsening'}</span>
      </div>
      <div class="bar-row"><span>Depth: early→recent</span><span></span><span class="val">${g.depth_early}→${g.depth_recent}</span></div>
      ${g.recovery_early?`<div class="bar-row"><span>Recovery: early→recent</span><span></span><span class="val">${g.recovery_early}m→${g.recovery_recent}m</span></div>`:''}
    </div>`).join('');
}

function showLadderInfo(){
  document.getElementById('ladderInfoBody').innerHTML=renderLadderRungs(null);
  openModal('ladderInfoModal');
}

/* ── Trend Modal ───────────────────────────────────────── */
const TREND_CFG={
  overall:{field:'overall_pct',maxY:100,label:'Overall day'},
  sleep:{field:'sleep_pct',maxY:100,label:'Sleep quality'},
  study:{field:'study_minutes',maxY:240,label:'Study duration (min)'},
  svadharma:{field:'svadharma_pct',maxY:100,label:'Svadharma action'},
  mind:{field:'mind_pct',maxY:100,label:'Control of mind'},
  intellect:{field:'intellect_pct',maxY:100,label:'Intellect applied'},
  shift:{field:'shift_pct',maxY:100,label:'Shift of focus'},
};
async function openTrend(metric){
  const cfg=TREND_CFG[metric];if(!cfg)return;
  document.getElementById('trendTitle').textContent=cfg.label;
  document.getElementById('trendChart').innerHTML='<p style="color:var(--text-light)">Loading…</p>';
  openModal('trendModal');
  const to=TODAY,from=addDays(to,-29);
  const r=await api('entries',{from,to});if(!r)return;
  const el=document.getElementById('trendChart');
  const byD=Object.fromEntries(r.entries.map(e=>[e.entry_date,e]));
  const allDates=[];for(let i=29;i>=0;i--)allDates.push(addDays(to,-i));
  const vals=allDates.map(d=>{const e=byD[d];return e&&+e[cfg.field]>0?Math.min(cfg.maxY,+e[cfg.field]):0;});
  
  if(_chartInstances['trendChart'])_chartInstances['trendChart'].destroy();
  setTimeout(() => {
    const t=chartTheme();
    const col=BAR_COLORS[metric]||'#B8863B';
    const chart=makeChart(el,{
      type:'line',
      plugins:[valueLabelsPlugin],
      data:{
        labels:allDates.map(d=>d.slice(5)),
        datasets:[{label:cfg.label,data:vals,borderColor:col,backgroundColor:col+'33',tension:0.35,fill:true,pointRadius:2,pointHoverRadius:5,pointBackgroundColor:col,pointHoverBackgroundColor:col,borderWidth:2}]
      },
      options:{
        layout:{padding:{top:16}},
        scales:{
          x:{grid:{color:t.grid,display:false},ticks:{color:t.text,font:t.font,maxTicksLimit:8}},
          y:{grid:{color:t.grid},ticks:{color:t.text,font:t.font}}
        }
      }
    });
    _chartInstances['trendChart']=chart;
  }, 60);
}

/* ── Boot ──────────────────────────────────────────────── */
(async()=>{
  await Promise.all([loadDashboardInit(),loadLadderSummary()]);
})();
</script>
<?php page_foot(); ?>
</body>
</html>
