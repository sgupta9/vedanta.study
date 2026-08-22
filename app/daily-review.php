<?php
require_once __DIR__ . '/common.php';
require_login();
$date = preg_match('/^\d{4}-\d{2}-\d{2}$/', $_GET['date'] ?? '') ? $_GET['date'] : date('Y-m-d');
page_head('Daily Review', 'Reviews');
?>
<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:6px">
  <h2 style="margin:0">Daily Review</h2>
  <div style="display:flex;align-items:center;gap:8px;margin-left:auto">
    <a class="btn-ghost" href="daily-review.php?date=<?= date('Y-m-d', strtotime($date . ' -1 day')) ?>">←</a>
    <input type="date" id="reviewDate" value="<?= $date ?>" max="<?= date('Y-m-d') ?>"
      style="border:1px solid var(--border);border-radius:100px;padding:9px 16px;background:var(--bg-card)">
    <a class="btn-ghost" href="daily-review.php?date=<?= date('Y-m-d', strtotime($date . ' +1 day')) ?>">→</a>
  </div>
</div>
<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:20px">
  A glance back at what you logged — not another form, just a place to see it together.
  <a href="day.php?date=<?= $date ?>" style="color:var(--accent)">Edit this day →</a>
</p>

<div class="thought-strip" id="reviewThoughtStrip"></div>

<div class="card" style="margin-bottom:20px" id="scoresCard">
  <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px">
    <h3 style="margin:0">Today's numbers</h3>
    <span style="font-size:0.75rem;color:var(--text-light)">Click any metric card to view 30-day trend</span>
  </div>
  <div id="scoresGrid" class="grid grid-3">Loading…</div>
</div>

<div class="card" style="margin-bottom:20px;display:none" id="ladderCard">
  <h3>Ladder of Fall — logged today</h3>
  <div id="ladderToday"></div>
</div>

<div class="card" id="journalCard">
  <h3>What you wrote</h3>
  <div id="journalContent">Loading…</div>
</div>

<!-- ═══ 30-Day Trend Modal ═════════════════════════════════ -->
<div class="app-modal-overlay" id="trendModal">
  <div class="app-modal" style="max-width:680px;border-radius:18px">
    <button class="close" onclick="closeModal('trendModal')">×</button>
    <h3 id="trendTitle"></h3><p class="card-sub">Last 30 days trend</p>
    <div id="trendChart" style="min-height:220px;display:flex;align-items:center;justify-content:center;color:var(--text-light)">Loading…</div>
  </div>
</div>

<script>
const _chartInstances = {};
const reviewDate = document.getElementById('reviewDate');
reviewDate.onchange = () => location.href = 'daily-review.php?date=' + reviewDate.value;
const DATE = <?= json_encode($date) ?>;

(async () => {
  const tr = await api('thought_by_date', { date: DATE });
  const t = tr.thought;
  const strip = document.getElementById('reviewThoughtStrip');
  if (t) {
    const theme = t.theme;
    const rest = [t.main_category, t.sub_category, t.topic].filter(Boolean);
    const metaHtml = (theme ? `<div class="tm-theme">${theme}</div>` : '')
      + (rest.length ? `<div class="tm-line">${rest.join(' <span class="tm-sep">|</span> ')}</div>` : '');
    strip.innerHTML = `
      <div class="td-eyebrow">THOUGHT FOR THE DAY</div>
      ${metaHtml ? `<div class="td-meta">${metaHtml}</div>` : ''}
      <div style="font-size:.68rem;color:var(--text-light);margin:3px 0 6px">Day ${tr.ordinal} of 366</div>
      <blockquote class="td-text">\u201c${t.thought}\u201d</blockquote>
      ${t.reference ? `<div class="td-ref">\u2014 ${t.reference}</div>` : ''}`;
  } else strip.remove();
})();

const SCORE_TILES = [
  ['overall','overall_pct','Overall day',100,'#623F18'],
  ['sleep','sleep_pct','Sleep quality',100,'#8AB4D8'],
  ['study','study_minutes','Study duration',240,'#E8923A'],
  ['svadharma','svadharma_pct','Svadharma action',100,'#7B9E6E'],
  ['mind','mind_pct','Control of mind',100,'#A187C9'],
  ['intellect','intellect_pct','Intellect applied',100,'#90C695'],
  ['shift','shift_pct','Shift of focus',100,'#D8A24A'],
];

const TREND_CFG = {
  overall:   { field:'overall_pct',   maxY:100, label:'Overall day (%)' },
  sleep:     { field:'sleep_pct',     maxY:100, label:'Sleep quality (%)' },
  study:     { field:'study_minutes', maxY:240, label:'Study duration (min)' },
  svadharma: { field:'svadharma_pct', maxY:100, label:'Svadharma action (%)' },
  mind:      { field:'mind_pct',      maxY:100, label:'Control of mind (%)' },
  intellect: { field:'intellect_pct', maxY:100, label:'Intellect applied (%)' },
  shift:     { field:'shift_pct',     maxY:100, label:'Shift of focus (%)' },
};

function cmpBadge(cur, prev) {
  if (cur == null || prev == null) return '';
  const d = Math.round(cur - prev);
  if (d === 0) return '<span style="font-size:0.75rem;color:var(--text-muted)">— 0</span>';
  const isGood = d > 0;
  const col = isGood ? 'var(--sattva-color, #1A6630)' : 'var(--rajas-color, #8B2020)';
  const arrow = isGood ? '↑' : '↓';
  return `<span style="font-size:0.75rem;font-weight:700;color:${col}">${arrow} ${Math.abs(d)}</span>`;
}

async function openTrend(metric) {
  const cfg = TREND_CFG[metric]; if (!cfg) return;
  document.getElementById('trendTitle').textContent = cfg.label;
  document.getElementById('trendChart').innerHTML = '<p style="color:var(--text-light)">Loading…</p>';
  openModal('trendModal');
  const to = DATE, from = addDays(to, -29);
  const r = await api('entries', { from, to }); if (!r) return;
  const el = document.getElementById('trendChart');
  const byD = Object.fromEntries(r.entries.map(e => [e.entry_date, e]));
  const allDates = []; for (let i = 29; i >= 0; i--) allDates.push(addDays(to, -i));
  const vals = allDates.map(d => { const e = byD[d]; return e && +e[cfg.field] > 0 ? Math.min(cfg.maxY, +e[cfg.field]) : 0; });

  if (_chartInstances['reviewTrend']) _chartInstances['reviewTrend'].destroy();
  setTimeout(() => {
    const t = chartTheme();
    const col = metric === 'overall' ? '#623F18' : '#B8863B';
    const chart = makeChart(el, {
      type: 'line',
      plugins: [valueLabelsPlugin],
      data: {
        labels: allDates.map(d => d.slice(5)),
        datasets: [{ label: cfg.label, data: vals, borderColor: col, backgroundColor: col + '33', tension: 0.35, fill: true, pointRadius: 2, pointHoverRadius: 5, pointBackgroundColor: col, pointHoverBackgroundColor: col, borderWidth: 2 }]
      },
      options: {
        layout: { padding: { top: 16 } },
        scales: {
          x: { grid: { color: t.grid, display: false }, ticks: { color: t.text, font: t.font, maxTicksLimit: 8 } },
          y: { grid: { color: t.grid }, ticks: { color: t.text, font: t.font } }
        }
      }
    });
    _chartInstances['reviewTrend'] = chart;
  }, 60);
}

(async () => {
  const prevDate = addDays(DATE, -1);
  const [curR, prevR] = await Promise.all([
    api('entries', { from: DATE, to: DATE }),
    api('entries', { from: prevDate, to: prevDate })
  ]);
  const e = curR?.entries?.[0] || null;
  const pe = prevR?.entries?.[0] || null;
  const grid = document.getElementById('scoresGrid');
  if (!e) { grid.innerHTML = '<p style="color:var(--text-light);font-size:0.9rem">No entry logged for this day yet.</p>'; return; }

  grid.innerHTML = SCORE_TILES.map(([key, f, lab, maxY, color]) => {
    const val = +e[f] || 0;
    const prevVal = pe ? +pe[f] || null : null;
    const unit = f === 'study_minutes' ? ' min' : '%';
    const fillPct = Math.min(100, Math.round(val / maxY * 100));
    return `
      <div class="card thought-strip" style="padding:14px;cursor:pointer;transition:transform 0.15s ease" onclick="openTrend('${key}')" title="Click to view 30-day trend">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <div class="stat-label" style="font-size:0.75rem">${lab}</div>
          <div>${cmpBadge(val, prevVal)}</div>
        </div>
        <div class="stat-value ${f==='study_minutes'?'':scoreClass(val)}" style="font-size:1.6rem;font-weight:700">
          ${val}<span class="unit" style="font-size:0.55em;font-weight:500">${unit}</span>
        </div>
        <div class="bar-track" style="margin-top:8px"><div class="bar-fill" style="width:${fillPct}%;background:${color}"></div></div>
      </div>`;
  }).join('');
})();

(async () => {
  const r = await api('ladder_list', { from: DATE, to: DATE });
  const card = document.getElementById('ladderCard');
  if (!r.incidents.length) { card.style.display = 'none'; return; }
  card.style.display = '';
  document.getElementById('ladderToday').innerHTML = r.incidents.map(inc => `
    <div class="note-item">
      <div class="nt"><b>${inc.trigger_tag || 'untagged'}</b> — depth ${inc.depth}${inc.recovery_minutes ? `, recovered in ${inc.recovery_minutes}m` : ''}</div>
      ${inc.resolution ? `<div style="font-size:0.85rem;color:var(--text-muted);margin-top:4px">${inc.resolution.replace(/</g,'&lt;')}</div>` : ''}
    </div>`).join('');
})();

(async () => {
  const r = await api('get_entry', { date: DATE });
  const d = r.data || {};
  const fields = [
    ['study_takeaway','Take-away from study'], ['day_learning','Learning from the day'],
    ['ref_went_well',"What went well"], ['ref_slipped','Where I slipped'],
    ['ref_working',"What's working"], ['ref_change','What I want to change'],
    ['ref_noticed','Something new I noticed'], ['ref_resolve',"Tomorrow's resolve"],
    ['journal','Journal entry'],
  ];
  const written = fields.filter(([k]) => d[k]);
  const el = document.getElementById('journalContent');
  el.innerHTML = written.length
    ? written.map(([k,lab]) => `<div class="note-item"><div class="nd">${lab}</div><div class="nt">${String(d[k]).replace(/</g,'&lt;')}</div></div>`).join('')
    : '<p style="color:var(--text-light);font-size:0.9rem">Nothing written yet for this day.</p>';
})();
</script>

<!-- Floating Action Buttons -->
<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top">
    <i class="ti ti-arrow-up" style="font-size:1.1rem"></i>
  </button>
  <a class="fab-btn fab-save" href="day.php?date=<?= htmlspecialchars($date) ?>" title="Edit this day">
    <i class="ti ti-edit" style="font-size:1.1rem"></i> Edit Day
  </a>
</div>

<?php page_foot(); ?>
</body></html>
