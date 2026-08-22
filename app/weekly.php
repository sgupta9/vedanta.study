<?php
require_once __DIR__ . '/common.php';
require_login();
page_head('Weekly Review', 'Reviews');
?>
<h2 style="margin-bottom:6px">Weekly Review</h2>
<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:20px">
  A synthesis, not another form — the numbers are already in.
  <a href="progress.php?view=week" style="color:var(--accent)">See the full week chart →</a>
</p>

<div class="card" style="margin-bottom:20px">
  <h3>Last 7 days</h3>
  <div class="cal7" id="cal7w" style="margin-top:14px"></div>
</div>

<div class="grid grid-3" style="margin-bottom:20px" id="wkAvgReview">Loading…</div>

<div class="card" style="margin-bottom:20px;display:none" id="ladderWeekCard">
  <h3>Ladder of Fall — this week</h3>
  <div id="ladderThisWeek"></div>
</div>

<div class="card">
  <h3>Reflect</h3>
  <p class="card-sub">Two questions — that's all this one asks</p>
  <form class="form-stack" onsubmit="return saveReview(event, 'weekly_review')">
    <label>What pattern do you notice this week?<textarea name="pattern" required></textarea></label>
    <label>What's one adjustment for next week?<textarea name="adjustment"></textarea></label>
    <button class="btn btn-accent" type="submit">Save reflection</button>
    <span id="reviewStatusweekly_review" style="font-size:0.82rem;color:var(--text-muted)"></span>
  </form>
  <div id="pastReviewsweekly_review" style="margin-top:16px"></div>
</div>

<script>
const today = fmtDate(new Date());
const weekFrom = addDays(today, -6);

(async () => {
  const r = await api('entries', { from: weekFrom, to: today });
  const byDate = Object.fromEntries(r.entries.map(e => [e.entry_date, e]));
  const cal = document.getElementById('cal7w');
  for (let i = 6; i >= 0; i--) {
    const d = addDays(today, -i);
    const e = byDate[d];
    const dt = new Date(d + 'T00:00:00');
    const bars = e ? [e.overall_pct, e.sleep_pct, Math.min(100, Math.round(e.study_minutes/1.8)), e.reflection_pct, e.intellect_pct, e.shift_pct] : [0,0,0,0,0,0];
    cal.innerHTML += `<a class="dayCell${d===today?' is-today':''}" href="day.php?date=${d}" title="${niceDate(d)}${e?' — overall '+e.overall_pct+'%':''}">
      <div class="dow">${dt.toLocaleDateString('en',{weekday:'short'})}</div>
      <div class="dnum">${dt.getDate()}</div>
      ${e ? `<div class="cal7-pct">${e.overall_pct}%</div>` : ''}
      <div class="mini-bars">${bars.map((b,j)=>`<span class="b${j+1}" style="height:${Math.max(6,b*0.34)}px;${b?'':'opacity:.35'}"></span>`).join('')}</div>
    </a>`;
  }

  const prevR = await api('entries', { from: addDays(weekFrom, -7), to: addDays(weekFrom, -1) });
  const avgOfEntries = (entries, f) => { const v = entries.map(x=>+x[f]).filter(x=>x>0); return v.length ? v.reduce((a,b)=>a+b,0)/v.length : null; };
  const PARAMS = [['overall_pct','Overall'],['sleep_pct','Sleep'],['intellect_pct','Intellect'],['shift_pct','Shift focus'],['svadharma_pct','Svadharma action']];
  document.getElementById('wkAvgReview').innerHTML = PARAMS.map(([f,lab]) => {
    const cur = avgOfEntries(r.entries, f), prev = avgOfEntries(prevR.entries, f);
    const curR = cur !== null ? Math.round(cur) : 0;
    return `<div class="card"><div class="stat-label">${lab} — avg</div>
      <div class="stat-value ${scoreClass(curR)}">${curR}<span class="unit">%</span></div>
      <div style="margin-top:4px">${trendBadge(cur, prev)} <span class="card-sub" style="margin:0">vs last week</span></div></div>`;
  }).join('');
})();

(async () => {
  const r = await api('ladder_list', { from: weekFrom, to: today });
  const card = document.getElementById('ladderWeekCard');
  if (!r.incidents.length) return;
  card.style.display = '';
  document.getElementById('ladderThisWeek').innerHTML = r.incidents.map(inc => `
    <div class="note-item">
      <div class="nd">${niceDate(inc.entry_date)}</div>
      <div class="nt"><b>${inc.trigger_tag || 'untagged'}</b> — depth ${inc.depth}${inc.recovery_minutes ? `, recovered in ${inc.recovery_minutes}m` : ''}</div>
    </div>`).join('');
})();

async function saveReview(ev, marker) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  const conclusion = `Pattern: ${fd.get('pattern')}${fd.get('adjustment') ? '\n\nAdjustment: ' + fd.get('adjustment') : ''}`;
  const status = document.getElementById('reviewStatus' + marker);
  try {
    await api('reasoning_session_save', {}, { concept_id: marker, conclusion });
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
    `<div class="note-item"><div class="nd">${niceDate(s.session_date)}</div><div class="nt" style="white-space:pre-line">${(s.conclusion||'').replace(/</g,'&lt;')}</div></div>`).join('');
}
loadPastReviews('weekly_review');
</script>

<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top"><i class="ti ti-arrow-up" style="font-size:1.1rem"></i></button>
  <button type="button" class="fab-btn fab-save" onclick="document.querySelector('form')?.requestSubmit()" title="Save reflection"><i class="ti ti-device-floppy" style="font-size:1.1rem"></i> Save</button>
</div>

<?php page_foot(); ?>
</body></html>
