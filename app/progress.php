<?php
require_once __DIR__ . '/common.php';
require_login();
page_head('Progress', 'Progress');
$view = in_array($_GET['view'] ?? '', ['week','month','year']) ? $_GET['view'] : 'week';
?>
<div class="section-title-row"><h2>Progress</h2><?= ibtn('disciplines') ?></div>
<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:18px">
  Overall day · sleep · study · reflection · intellect application · shift focus
</p>

<div class="view-tabs">
  <button data-view="week">Week</button>
  <button data-view="month">Month</button>
  <button data-view="year">Year</button>
</div>
<div style="display:inline-flex;gap:8px;margin-left:12px;vertical-align:middle">
  <button class="btn-ghost" id="navPrev">←</button>
  <span id="rangeLabel" style="align-self:center;font-size:0.9rem;color:var(--text-muted)"></span>
  <button class="btn-ghost" id="navNext">→</button>
</div>

<div id="viewWrap" style="margin-top:18px"></div>

<script>
let view = <?= json_encode($view) ?>;
let anchor = fmtDate(new Date());
const PARAMS = [
  ['overall_pct','Overall','#623F18'],
  ['sleep_pct','Sleep','#8AB4D8'],
  ['study_minutes','Study (min)','#E8923A'],
  ['reflection_pct','Reflection','#A187C9'],
  ['intellect_pct','Intellect','#90C695'],
  ['shift_pct','Shift focus','#D8A24A'],
  ['svadharma_pct','Svadharma action','#7B9E6E'],
];

document.querySelectorAll('.view-tabs button').forEach(b => { b.onclick = () => { view = b.dataset.view; render(); }; });
navPrev.onclick = () => { anchor = addDays(anchor, view==='week' ? -7 : view==='month' ? -30 : -365); render(); };
navNext.onclick = () => { anchor = addDays(anchor, view==='week' ?  7 : view==='month' ?  30 :  365); render(); };

function heat(v) { return v>=80?4 : v>=60?3 : v>=40?2 : v>0?1 : 0; }

let showWeekNumbers = localStorage.getItem('spProgressShowNumbers') !== '0';
let selectedLines = new Set(PARAMS.map(([f]) => f)); // all lines active by default

function toggleWeekNumbers(checked) {
  showWeekNumbers = checked;
  localStorage.setItem('spProgressShowNumbers', checked ? '1' : '0');
  render();
}

function toggleLine(f) {
  if (f === 'all') {
    if (selectedLines.size === PARAMS.length) {
      selectedLines = new Set(['overall_pct']);
    } else {
      selectedLines = new Set(PARAMS.map(([k]) => k));
    }
  } else {
    if (selectedLines.has(f)) {
      if (selectedLines.size > 1) selectedLines.delete(f);
    } else {
      selectedLines.add(f);
    }
  }
  render();
}

async function render() {
  document.querySelectorAll('.view-tabs button').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  const wrap = document.getElementById('viewWrap');
  wrap.innerHTML = '<p style="color:var(--text-light)">Loading…</p>';

  if (view === 'week') {
    const to = anchor, from = addDays(anchor, -6);
    rangeLabel.textContent = `${niceDate(from)} → ${niceDate(to)}`;
    const r = await api('entries', { from, to });
    const byDate = Object.fromEntries(r.entries.map(e => [e.entry_date, e]));
    const xlabels = [];
    const filteredParams = PARAMS.filter(([f]) => selectedLines.has(f));
    const series = filteredParams.map(([f, lab, col]) => ({ label: lab, color: col, values: [] }));
    
    for (let i = 0; i < 7; i++) {
      const d = addDays(from, i);
      xlabels.push(new Date(d+'T00:00:00').toLocaleDateString('en',{weekday:'narrow'}));
      const e = byDate[d];
      filteredParams.forEach(([f], j) => {
        const raw = e ? +e[f] : 0;
        const yVal = f === 'study_minutes' ? Math.min(100, Math.round(raw / 1.8)) : raw;
        series[j].values.push({ x: i, y: yVal });
      });
    }

    const isAll = selectedLines.size === PARAMS.length;
    const filterPillsHtml = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        <span style="font-size:0.75rem;color:var(--text-muted);font-weight:600">Select lines:</span>
        <button type="button" class="btn-ghost btn-sm" style="border-radius:100px;font-size:0.75rem;padding:3px 10px;${isAll ? 'background:var(--accent);color:#fff;font-weight:700' : ''}" onclick="toggleLine('all')">${isAll ? '✓ All Lines' : 'Select All'}</button>
        ${PARAMS.map(([f,lab,col]) => {
          const isSel = selectedLines.has(f);
          return `<button type="button" class="btn-ghost btn-sm" style="border-radius:100px;font-size:0.75rem;padding:3px 10px;display:inline-flex;align-items:center;gap:5px;${isSel ? 'background:'+col+';color:#fff;font-weight:700;box-shadow:0 1px 4px rgba(0,0,0,0.15)' : 'opacity:0.55'}" onclick="toggleLine('${f}')">
            <span style="width:7px;height:7px;border-radius:50%;background:${isSel ? '#fff' : col};display:inline-block"></span>
            ${isSel ? '✓ ' : ''}${lab}
          </button>`;
        }).join('')}
      </div>`;

    wrap.innerHTML = `
      <div class="card" id="wkCard">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <span style="font-weight:600;font-size:0.95rem">7-day disciplines graph</span>
          <span style="font-size:0.78rem;color:var(--text-light)">Tap chart to enlarge</span>
        </div>
        <div id="wkChart" style="cursor:pointer;min-height:220px" onclick="openProgressGraphModal()" title="Tap to open full pop-up view"></div>
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-light);display:flex;flex-direction:column;gap:10px">
          ${filterPillsHtml}
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-top:4px">
            <label class="switch-row" style="cursor:pointer;background:var(--bg-surface);padding:4px 12px;border-radius:100px;border:1px solid var(--border)">
              <span class="switch"><input type="checkbox" id="showNumbersCheck" ${showWeekNumbers ? 'checked' : ''} onchange="toggleWeekNumbers(this.checked)"><span class="switch-track"></span></span>
              Show numbers on dots
            </label>
            <button type="button" class="btn-ghost btn-sm" style="padding:4px 12px;font-size:0.8rem;border-radius:100px;display:inline-flex;align-items:center;gap:5px" onclick="openProgressGraphModal()" title="Enlarge in Pop-up / Landscape">
              <i class="ti ti-arrows-maximize"></i> Enlarge Pop-up
            </button>
          </div>
        </div>
      </div>
      <div class="grid grid-3" style="margin-top:18px" id="wkAvg"></div>`;
    svgLine(document.getElementById('wkChart'), series, { xlabels, h: 260, showValues: showWeekNumbers });

    // Also update modal if it is open
    window._lastProgressSeries = series;
    window._lastProgressXLabels = xlabels;
    window._lastProgressRange = `${niceDate(from)} → ${niceDate(to)}`;
    syncModalGraph();
    const avgOfEntries = (entries, f) => {
      const vs = entries.map(e => +e[f]).filter(v => v > 0);
      return vs.length ? vs.reduce((a,b)=>a+b,0)/vs.length : null;
    };
    const prevFrom = addDays(from, -7), prevTo = addDays(from, -1);
    const prevR = await api('entries', { from: prevFrom, to: prevTo });
    document.getElementById('wkAvg').innerHTML = PARAMS.map(([f,lab]) => {
      const cur = avgOfEntries(r.entries, f), prev = avgOfEntries(prevR.entries, f);
      const curR = cur !== null ? Math.round(cur) : 0;
      return `<div class="card thought-strip" style="cursor:pointer" onclick="openParamTrend('${f}','${lab}')">
        <div class="stat-label" style="display:flex;justify-content:space-between;align-items:center">${lab} — avg <span style="font-size:0.7rem;color:var(--accent-dark);font-weight:600">5-wk trend ↗</span></div>
        <div class="stat-value ${f==='study_minutes'?'':scoreClass(curR)}">${curR}<span class="unit">${f==='study_minutes'?' min':'%'}</span></div>
        <div style="margin-top:4px">${trendBadge(cur, prev)} <span class="card-sub" style="margin:0">vs last week</span></div>
      </div>`;
    }).join('');
  }

  if (view === 'month') {
    const d = new Date(anchor + 'T00:00:00');
    const y = d.getFullYear(), m = d.getMonth();
    const from = fmtDate(new Date(y, m, 1)), to = fmtDate(new Date(y, m + 1, 0));
    rangeLabel.textContent = d.toLocaleDateString('en', { month: 'long', year: 'numeric' });
    const r = await api('entries', { from, to });
    const byDate = Object.fromEntries(r.entries.map(e => [e.entry_date, e]));
    const firstDow = new Date(y, m, 1).getDay();
    const daysIn = new Date(y, m + 1, 0).getDate();
    let cells = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="mg-head">${d}</div>`).join('');
    for (let i = 0; i < firstDow; i++) cells += '<div></div>';
    const todayIso = fmtDate(new Date());
    for (let dd = 1; dd <= daysIn; dd++) {
      const iso = fmtDate(new Date(y, m, dd));
      const e = byDate[iso];
      const tier = e ? Math.max(1, heat(e.overall_pct)) : 0;
      const cls = ['mg-cell', e ? `tier${tier}` : '', iso === todayIso ? 'mg-today' : ''].filter(Boolean).join(' ');
      let inner = `<span class="mg-daynum">${dd}</span>`;
      if (e) {
        const bars = [e.sleep_pct, Math.min(100, Math.round(e.study_minutes / 1.8)), e.intellect_pct, e.shift_pct];
        inner += `<span class="mg-pct-big">${e.overall_pct}%</span>
          <span class="mg-mini-bars">${bars.map((v,j)=>`<i class="b${j+1}" style="height:${Math.max(2, v*0.13)}px"></i>`).join('')}</span>`;
      }
      cells += `<a class="${cls}" href="day.php?date=${iso}" title="${niceDate(iso)}${e ? ' — overall '+e.overall_pct+'%':''}">${inner}</a>`;
    }
    // month-over-month trend
    const prevFrom = fmtDate(new Date(y, m - 1, 1)), prevTo = fmtDate(new Date(y, m, 0));
    const prevR = await api('entries', { from: prevFrom, to: prevTo });
    const avgOf = entries => { const v = entries.map(e=>+e.overall_pct).filter(x=>x>0); return v.length ? v.reduce((a,b)=>a+b,0)/v.length : null; };
    const curAvg = avgOf(r.entries), prevAvg = avgOf(prevR.entries);
    wrap.innerHTML = `<div class="card"><div class="month-grid">${cells}</div>
      <div class="guna-legend" style="margin-top:14px;align-items:center">
        <span><i style="background:#EAD3AC"></i>1–39</span>
        <span><i style="background:#E0B573"></i>40–59</span>
        <span><i style="background:#C9DDB8"></i>60–79</span>
        <span><i style="background:#9AC79A"></i>80+</span>
        <span style="display:inline-flex;align-items:center;gap:5px"><span class="mg-today-swatch"></span>today</span></div></div>
      <p class="card-sub" style="margin-top:10px">Each filled day shows its overall % and a quick glance at sleep, study, intellect and shift focus.</p>
      <div class="card" style="margin-top:18px">
        <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">
          <h3 style="margin:0">Daily overall — trend</h3>
          ${curAvg !== null ? trendBadge(curAvg, prevAvg) + ` <span class="card-sub" style="margin:0">vs last month</span>` : ''}
        </div>
        <div id="moChart" style="margin-top:10px"></div>
      </div>`;
    const values = r.entries.map(e => ({ x: +e.entry_date.slice(8) - 1, y: +e.overall_pct }));
    svgLine(document.getElementById('moChart'), [{ label:'Overall', color:'#7D562D', values }],
      { legend:false, xlabels: Array.from({length: daysIn}, (_,i)=> (i%5===0? String(i+1):'')) });
  }

  if (view === 'year') {
    const y = new Date(anchor + 'T00:00:00').getFullYear();
    rangeLabel.textContent = String(y);
    const r = await api('entries', { from: `${y}-01-01`, to: `${y}-12-31` });
    const prevR = await api('entries', { from: `${y-1}-01-01`, to: `${y-1}-12-31` });
    const months = Array.from({length:12}, () => ({ n:0, sum:{}, entries:0 }));
    r.entries.forEach(e => {
      const mi = +e.entry_date.slice(5,7) - 1;
      months[mi].entries++;
      PARAMS.forEach(([f]) => { if (+e[f] > 0) { months[mi].sum[f] = (months[mi].sum[f]||0) + +e[f]; months[mi][f+'_n'] = (months[mi][f+'_n']||0)+1; } });
    });
    const bars = months.map((mo,i) => {
      const monthIso = `${y}-${pad2(i+1)}-01`;
      return {
        label: new Date(y, i, 1).toLocaleDateString('en',{month:'short'}),
        value: mo.overall_pct_n ? Math.round(mo.sum.overall_pct / mo.overall_pct_n) : 0,
        color: '#E8923A',
        clickAction: `view='month';anchor='${monthIso}';render();`
      };
    });
    const avgOf = entries => { const v = entries.map(e=>+e.overall_pct).filter(x=>x>0); return v.length ? v.reduce((a,b)=>a+b,0)/v.length : null; };
    const curYAvg = avgOf(r.entries), prevYAvg = avgOf(prevR.entries);
    // previous-month comparison for each month card
    let prevMonthAvg = null;
    wrap.innerHTML = `<div class="card">
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div style="display:flex;align-items:baseline;gap:10px">
            <h3 style="margin:0">Monthly average — overall day</h3>
            ${curYAvg !== null ? trendBadge(curYAvg, prevYAvg) + ` <span class="card-sub" style="margin:0">vs ${y-1}</span>` : ''}
          </div>
          <span style="font-size:0.78rem;color:var(--text-muted)">Click any month bar to open month view</span>
        </div>
        <div id="yrChart" style="margin-top:10px"></div></div>
      <div class="year-grid" style="margin-top:18px">` +
      months.map((mo,i) => {
        const thisAvg = mo.overall_pct_n ? mo.sum.overall_pct / mo.overall_pct_n : null;
        const badge = thisAvg !== null && prevMonthAvg !== null ? trendBadge(thisAvg, prevMonthAvg) : '';
        if (thisAvg !== null) prevMonthAvg = thisAvg;
        const monthIso = `${y}-${pad2(i+1)}-01`;
        return `<div class="card" style="padding:16px;cursor:pointer" onclick="view='month';anchor='${monthIso}';render()" title="Click to view ${new Date(y,i,1).toLocaleDateString('en',{month:'long'})} details">
        <b>${new Date(y,i,1).toLocaleDateString('en',{month:'long'})}</b>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px">${mo.entries} day(s) tagged</div>
        <div class="bar-track" style="margin-top:8px"><div class="bar-fill" style="width:${bars[i].value}%"></div></div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:4px">
          <span style="font-size:0.78rem;color:var(--text-light)">avg overall ${bars[i].value}%</span>${badge}
        </div>
      </div>`; }).join('') + '</div>';
    svgBars(document.getElementById('yrChart'), bars, { h: 230 });
  }
}

async function openParamTrend(field, label) {
  openModal('paramTrendModal');
  document.getElementById('paramTrendTitle').textContent = label + ' — 5 Week Trend';
  const el = document.getElementById('paramTrendChart');
  el.innerHTML = '<p style="color:var(--text-light)">Loading 5-week trend…</p>';
  const to = anchor;
  const from = addDays(to, -34);
  const r = await api('entries', { from, to });
  if (!r) return;
  const weeks = [];
  for (let w = 4; w >= 0; w--) {
    const wTo = addDays(to, -w * 7);
    const wFrom = addDays(wTo, -6);
    const entries = r.entries.filter(e => e.entry_date >= wFrom && e.entry_date <= wTo);
    const vs = entries.map(e => +e[field]).filter(v => v > 0);
    const avg = vs.length ? Math.round(vs.reduce((a,b)=>a+b,0)/vs.length) : 0;
    weeks.push({ label: niceDate(wFrom).slice(0,6), avg });
  }
  setTimeout(() => {
    const t = chartTheme();
    makeChart(el, {
      type: 'bar',
      plugins: [valueLabelsPlugin],
      data: {
        labels: weeks.map(w => w.label),
        datasets: [{ label, data: weeks.map(w => w.avg), backgroundColor: t.accent, borderRadius: 6, maxBarThickness: 46 }]
      },
      options: {
        layout: { padding: { top: 16 } },
        scales: {
          x: { grid: { color: t.grid, display: false }, ticks: { color: t.text, font: t.font } },
          y: { grid: { color: t.grid }, ticks: { color: t.text, font: t.font } }
        }
      }
    });
  }, 60);
}
function openProgressGraphModal() {
  const modal = document.getElementById('progressGraphModal');
  if (!modal) return;
  modal.classList.add('open');
  syncModalGraph();
}

function syncModalGraph() {
  const modalChart = document.getElementById('modalWkChart');
  const modalPills = document.getElementById('modalFilterPills');
  const modalRange = document.getElementById('modalGraphRange');
  const modalChk = document.getElementById('modalShowNumbersCheck');
  if (!modalChart || !window._lastProgressSeries) return;

  if (modalRange && window._lastProgressRange) modalRange.textContent = window._lastProgressRange;
  if (modalChk) modalChk.checked = showWeekNumbers;

  const isAll = selectedLines.size === PARAMS.length;
  if (modalPills) {
    modalPills.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        <span style="font-size:0.75rem;color:var(--text-muted);font-weight:600">Select lines:</span>
        <button type="button" class="btn-ghost btn-sm" style="border-radius:100px;font-size:0.75rem;padding:3px 10px;${isAll ? 'background:var(--accent);color:#fff;font-weight:700' : ''}" onclick="toggleLine('all')">${isAll ? '✓ All Lines' : 'Select All'}</button>
        ${PARAMS.map(([f,lab,col]) => {
          const isSel = selectedLines.has(f);
          return `<button type="button" class="btn-ghost btn-sm" style="border-radius:100px;font-size:0.75rem;padding:3px 10px;display:inline-flex;align-items:center;gap:5px;${isSel ? 'background:'+col+';color:#fff;font-weight:700;box-shadow:0 1px 4px rgba(0,0,0,0.15)' : 'opacity:0.55'}" onclick="toggleLine('${f}')">
            <span style="width:7px;height:7px;border-radius:50%;background:${isSel ? '#fff' : col};display:inline-block"></span>
            ${isSel ? '✓ ' : ''}${lab}
          </button>`;
        }).join('')}
      </div>`;
  }
  svgLine(modalChart, window._lastProgressSeries, { xlabels: window._lastProgressXLabels, h: 360, showValues: showWeekNumbers });
}

render();
</script>

<!-- Enlarge Graph Modal (with full line filters below graph & landscape friendly) -->
<div class="app-modal-overlay" id="progressGraphModal">
  <div class="app-modal" style="max-width:960px;width:95%;padding:22px">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:10px;flex-wrap:wrap">
      <div>
        <h3 style="margin:0;font-size:1.25rem">7-Day Disciplines Graph</h3>
        <p id="modalGraphRange" class="card-sub" style="margin:2px 0 0"></p>
      </div>
      <button class="close" onclick="closeModal('progressGraphModal')" style="position:static">×</button>
    </div>
    <div id="modalWkChart" style="min-height:300px"></div>
    <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-light);display:flex;flex-direction:column;gap:10px">
      <div id="modalFilterPills"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-top:2px">
        <label class="switch-row" style="cursor:pointer;background:var(--bg-surface);padding:4px 12px;border-radius:100px;border:1px solid var(--border)">
          <span class="switch"><input type="checkbox" id="modalShowNumbersCheck" onchange="toggleWeekNumbers(this.checked)"><span class="switch-track"></span></span>
          Show numbers on dots
        </label>
        <span style="font-size:0.78rem;color:var(--text-light)">Interactive line &amp; dot viewer</span>
      </div>
    </div>
  </div>
</div>

<!-- 5-Week Trend Modal -->
<div class="app-modal-overlay" id="paramTrendModal">
  <div class="app-modal" style="max-width:540px">
    <button class="close" onclick="closeModal('paramTrendModal')">×</button>
    <h3 id="paramTrendTitle">Weekly Average Trend</h3>
    <p class="card-sub" style="margin-bottom:12px">Average weekly values across the last 5 weeks</p>
    <div id="paramTrendChart" style="min-height:220px"></div>
  </div>
</div>

<?php page_foot(); ?>
</body></html>
