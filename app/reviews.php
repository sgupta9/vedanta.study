<?php
require_once __DIR__ . '/common.php';
require_login();
page_head('Reviews', 'Reviews');
?>
<h2 style="margin-bottom:6px">Reviews</h2>
<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:18px">
  Everything you have captured — recent first by default, filterable by tag.
</p>

<div class="grid grid-3" style="margin-bottom:16px">
  <a class="card review-hub-card" href="daily-review.php">
    <span class="rhc-icon"><i class="ti ti-calendar-event"></i></span>
    <div class="rhc-text"><h3>Daily Review</h3>
    <p class="card-sub" style="margin:0">A glance back at what you logged today</p></div>
    <i class="ti ti-chevron-right rhc-arrow"></i>
  </a>
  <a class="card review-hub-card" href="weekly.php">
    <span class="rhc-icon"><i class="ti ti-calendar-week"></i></span>
    <div class="rhc-text"><h3>Weekly Review</h3>
    <p class="card-sub" style="margin:0">Trends vs. last week + two reflective questions</p></div>
    <i class="ti ti-chevron-right rhc-arrow"></i>
  </a>
  <a class="card review-hub-card" href="monthly.php">
    <span class="rhc-icon"><i class="ti ti-calendar-month"></i></span>
    <div class="rhc-text"><h3>Monthly Review</h3>
    <p class="card-sub" style="margin:0">Guṇa trend + Pañca Kośa + what shifted this month</p></div>
    <i class="ti ti-chevron-right rhc-arrow"></i>
  </a>
</div>
<div class="grid grid-2" style="margin-bottom:24px">
  <a class="card review-hub-card" href="quarterly.php">
    <span class="rhc-icon"><i class="ti ti-calendar-stats"></i></span>
    <div class="rhc-text"><h3>Quarterly Review</h3>
    <p class="card-sub" style="margin:0">Sādhana Catuṣṭaya + vāsanā ledger — roughly every 3 months</p></div>
    <i class="ti ti-chevron-right rhc-arrow"></i>
  </a>
  <a class="card review-hub-card" href="halfyearly.php">
    <span class="rhc-icon"><i class="ti ti-progress"></i></span>
    <div class="rhc-text"><h3>Half-Yearly Review</h3>
    <p class="card-sub" style="margin:0">Puruṣārtha allocation + Qualities of the seeker — roughly every 6 months</p></div>
    <i class="ti ti-chevron-right rhc-arrow"></i>
  </a>
</div>
<div style="margin-bottom:24px">
  <a class="card review-hub-card" href="annual.php" style="display:flex">
    <span class="rhc-icon"><i class="ti ti-calendar-star"></i></span>
    <div class="rhc-text"><h3>Annual Review</h3>
    <p class="card-sub" style="margin:0">Ch. XVI divine/demoniac inventory + full-year guṇa drift — once a year</p></div>
    <i class="ti ti-chevron-right rhc-arrow"></i>
  </a>
</div>

<div class="view-tabs">
  <button data-kind="takeaway" class="active"><i class="ti ti-notes" style="margin-right:5px"></i>Take-aways from study</button>
  <button data-kind="learning"><i class="ti ti-bulb" style="margin-right:5px"></i>Learnings from the day</button>
</div>

<div class="card" style="margin-top:16px">
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;flex-wrap:wrap">
    <select id="order" class="btn-ghost" style="padding:8px 14px">
      <option value="desc">Recent first</option>
      <option value="asc">Oldest first</option>
    </select>
    <select id="tag" class="btn-ghost" style="padding:8px 14px"><option value="">All tags</option></select>
    <span id="count" style="font-size:0.82rem;color:var(--text-light);margin-left:auto"></span>
  </div>
  <div id="list"></div>
</div>

<script>
let kind = 'takeaway';
document.querySelectorAll('.view-tabs button').forEach(b => b.onclick = () => {
  kind = b.dataset.kind;
  document.querySelectorAll('.view-tabs button').forEach(x => x.classList.toggle('active', x === b));
  load();
});
async function load() {
  const r = await api('notes', { kind, order: order.value });
  const filter = tag.value;
  const tags = new Set();
  const items = r.notes.filter(n => {
    const nt = (n.tags || '').split(',').map(s => s.trim()).filter(Boolean);
    nt.forEach(t => tags.add(t));
    return !filter || nt.includes(filter);
  });
  count.textContent = items.length + ' entr' + (items.length === 1 ? 'y' : 'ies');
  list.innerHTML = items.map(n => `<div class="note-item">
      <div class="nd"><a href="day.php?date=${n.entry_date}" style="color:var(--accent)">${niceDate(n.entry_date)}</a></div>
      <div class="nt">${n.note.replace(/</g,'&lt;')}</div>
      ${n.tags ? `<div class="note-tags">${n.tags.split(',').map(t=>`<span>${t.trim()}</span>`).join('')}</div>` : ''}
    </div>`).join('') || '<p style="color:var(--text-light);padding:14px 0">Nothing recorded yet.</p>';
  const cur = tag.value;
  tag.innerHTML = '<option value="">All tags</option>' + [...tags].sort().map(t => `<option${t===cur?' selected':''}>${t}</option>`).join('');
}
order.onchange = load; tag.onchange = load;
load();
</script>

<!-- Floating Action Buttons -->
<div class="fab-container">
  <button type="button" class="fab-btn fab-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Go to top">
    <i class="ti ti-arrow-up" style="font-size:1.1rem"></i>
  </button>
</div>

<?php page_foot(); ?>
</body></html>
