<?php
require_once __DIR__ . '/common.php';
$u = require_login();
page_head('User Activity Log', 'Today');
?>
<div class="container-xl" style="max-width:880px;margin:20px auto 60px">
  
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap">
    <a class="btn-ghost" href="index.php" title="Go to Dashboard">
      <i class="ti ti-arrow-left" style="margin-right:4px"></i> Dashboard
    </a>
    <a class="btn-ghost" href="profile.php" title="Go to Account Profile">
      <i class="ti ti-user" style="margin-right:4px"></i> Profile &amp; Settings
    </a>
  </div>

  <div class="card" style="padding:28px">
    <div class="section-title-row" style="margin-bottom:8px">
      <h1 style="font-family:var(--font-heading);font-size:1.8rem;margin:0">User Activity Audit Log</h1>
    </div>
    <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:20px">
      Audit history of your account actions, session logins, daily practice entries, and security events. All dates and timestamps are recorded and displayed in <strong>Indian Standard Time (IST, UTC+5:30)</strong>.
    </p>

    <div style="display:flex;gap:10px;align-items:center;margin-bottom:16px;flex-wrap:wrap">
      <select id="logFilter" class="btn-ghost" style="padding:8px 14px" onchange="loadLogs()">
        <option value="">All Actions</option>
        <option value="login">Logins</option>
        <option value="entry_save">Daily Entry Saves</option>
        <option value="personality_save">Personality Tags</option>
        <option value="profile_update">Profile Updates</option>
        <option value="password_change">Password Changes</option>
      </select>
      <span id="logCount" style="font-size:0.82rem;color:var(--text-light);margin-left:auto"></span>
    </div>

    <div id="activityLogTable" style="min-height:160px">Loading activity history…</div>
  </div>
</div>

<script>
function formatFullTimestamp(str) {
  if (!str) return { dateStr: '—', timeStr: '—', raw: '—' };
  const datePart = str.slice(0, 10);
  const timePart = str.slice(11, 19);
  const d = new Date(str.replace(' ', 'T') + '+05:30');
  
  const dateStr = !isNaN(d.getTime()) 
    ? d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Kolkata' })
    : datePart;

  let timeStr = timePart ? (timePart + ' IST') : '—';
  if (!isNaN(d.getTime())) {
    try {
      timeStr = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }) + ' IST';
    } catch(e) {}
  }

  return { dateStr, timeStr, raw: str + ' IST' };
}

function getActionMeta(action) {
  if (action === 'login') return { icon: 'ti-login', label: 'USER SIGN IN', color: '#3A8248' };
  if (action === 'entry_save') return { icon: 'ti-edit', label: 'DAILY SĀDHANA TAGGED', color: '#5FA777' };
  if (action === 'entry_delete') return { icon: 'ti-trash', label: 'DAILY RECORD DELETED', color: '#C0575A' };
  if (action === 'personality_save') return { icon: 'ti-chart-donut-3', label: 'THREE GUṆAS CHART RECORDED', color: '#C87040' };
  if (action === 'personality_delete') return { icon: 'ti-trash', label: 'PERSONALITY CHART DELETED', color: '#C0575A' };
  if (action === 'ladder_save') return { icon: 'ti-stairs-up', label: 'LADDER INCIDENT LOGGED', color: '#8A68C0' };
  if (action === 'ladder_delete') return { icon: 'ti-trash', label: 'LADDER INCIDENT DELETED', color: '#C0575A' };
  if (action === 'profile_update') return { icon: 'ti-user-check', label: 'PROFILE UPDATED', color: '#2B6CB0' };
  if (action === 'password_change') return { icon: 'ti-key', label: 'PASSWORD CHANGED', color: '#7D562D' };
  return { icon: 'ti-activity', label: action.replace(/_/g, ' ').toUpperCase(), color: 'var(--accent-dark)' };
}

async function loadLogs() {
  const container = document.getElementById('activityLogTable');
  const countEl = document.getElementById('logCount');
  const filter = document.getElementById('logFilter').value;
  container.innerHTML = '<p style="color:var(--text-light);font-size:0.85rem;padding:12px 0">Loading activity…</p>';
  const r = await api('activity_log_list', { filter, limit: 150 });
  if (!r || !r.logs || !r.logs.length) {
    container.innerHTML = '<p style="color:var(--text-light);font-size:0.85rem;padding:16px 0">No activity recorded for this filter.</p>';
    if (countEl) countEl.textContent = '0 events';
    return;
  }
  if (countEl) countEl.textContent = `${r.logs.length} event(s)`;
  container.innerHTML = r.logs.map(log => {
    const meta = getActionMeta(log.action);
    const ts = formatFullTimestamp(log.created_at);
    return `
    <div style="display:flex;align-items:flex-start;gap:14px;padding:14px 0;border-bottom:1px solid var(--border-light)">
      <div style="width:38px;height:38px;border-radius:10px;background:var(--bg-surface);display:grid;place-items:center;font-size:1.15rem;color:${meta.color};flex-shrink:0;margin-top:2px">
        <i class="ti ${meta.icon}"></i>
      </div>
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <strong style="font-size:0.88rem;color:var(--text);letter-spacing:0.02em">${meta.label}</strong>
          ${log.ip_address ? `<span style="font-size:0.72rem;background:var(--bg-surface);padding:2px 7px;border-radius:6px;color:var(--text-light);font-family:monospace">IP: ${log.ip_address}</span>` : ''}
        </div>
        ${log.details ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;line-height:1.4">${log.details}</div>` : ''}
      </div>
      <div style="text-align:right;flex-shrink:0">
        <div style="font-size:0.82rem;font-weight:600;color:var(--text)">${ts.dateStr}</div>
        <div style="font-size:0.75rem;color:var(--accent);font-weight:600;margin-top:1px">${ts.timeStr}</div>
        <div style="font-size:0.68rem;color:var(--text-light);font-family:monospace;margin-top:1px">${ts.raw}</div>
      </div>
    </div>`;
  }).join('');
}
loadLogs();
</script>

<?php page_foot(); ?>
</body>
</html>
