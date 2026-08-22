<?php
require_once __DIR__ . '/common.php';
$u = require_login();

// Load fresh user data
$st = db()->prepare('SELECT id, username, email, full_name, reminder_time, default_pers_view, quest_start_date, created_at FROM users WHERE id=?');
$st->execute([$u['id']]);
$user = $st->fetch();

$appName = APP_NAME;
$username = htmlspecialchars($user['username'] ?? '');
$fullName = htmlspecialchars($user['full_name'] ?? '');
$email = htmlspecialchars($user['email'] ?? '');
$reminderTime = htmlspecialchars($user['reminder_time'] ?? '21:00');
$defPersView = htmlspecialchars($user['default_pers_view'] ?? 'v_donut');
$rawDate = $user['created_at'] ?? $user['quest_start_date'] ?? date('Y-m-d');
$memberSince = date('j F Y', strtotime(substr($rawDate, 0, 10)));

$streaks = get_streaks($user['id'], $user['quest_start_date'] ?? date('Y-m-d'));
$level = LEVELS[0];
foreach (LEVELS as $L) if ($streaks['day_n'] >= $L[2]) $level = $L;

page_head('Account & Profile', 'Today');
?>

<div class="container-xl" style="max-width:960px;margin:20px auto 60px">
  
  <!-- Back to Dashboard Link -->
  <div style="margin-bottom:16px">
    <a class="btn-ghost" href="index.php" title="Go to Dashboard">
      <i class="ti ti-arrow-left" style="margin-right:4px"></i> Dashboard
    </a>
  </div>

  <!-- Profile Header Card -->
  <div class="card" style="margin-bottom:20px;padding:24px;display:flex;align-items:center;gap:20px;flex-wrap:wrap">
    <div style="width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,var(--accent),#5A2E05);display:grid;place-items:center;color:#fff;font-size:1.8rem;font-weight:700;box-shadow:0 6px 18px rgba(169,86,18,0.25)">
      <?= mb_substr($fullName ?: $username, 0, 1) ?>
    </div>
    <div style="flex:1;min-width:200px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <h2 id="profileDisplayName" style="font-family:var(--font-heading);font-size:1.5rem;margin:0"><?= $fullName ?: $username ?></h2>
        <span id="profileUsernameSpan" style="font-size:0.85rem;color:var(--text-muted)">(@<?= $username ?>)</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-top:6px;flex-wrap:wrap;font-size:0.85rem;color:var(--text-muted)">
        <span class="level-pill" style="padding:3px 10px;border-radius:100px;background:var(--accent-light);color:var(--accent-dark);font-weight:600"><?= $level[1] ?> <?= $level[0] ?></span>
        <span>•</span>
        <span>Streak: <strong><?= $streaks['current'] ?> days</strong></span>
        <span>•</span>
        <span>Member since <?= $memberSince ?></span>
      </div>
    </div>
  </div>

  <!-- Account Navigation Tabs -->
  <div class="profile-nav-tabs" id="profileTabs">
    <button id="tabBtnProfile" class="active" onclick="switchTab('profile')"><i class="ti ti-user" style="margin-right:4px"></i> Profile &amp; Preferences</button>
    <button id="tabBtnSecurity" onclick="switchTab('security')"><i class="ti ti-lock" style="margin-right:4px"></i> Security &amp; Password</button>
    <button id="tabBtnActivity" onclick="switchTab('activity')"><i class="ti ti-history" style="margin-right:4px"></i> Activity Log</button>
    <button id="tabBtnPrivacy" onclick="switchTab('privacy')"><i class="ti ti-shield-check" style="margin-right:4px"></i> Data &amp; Privacy</button>
  </div>

  <!-- TAB 1: Profile & Preferences -->
  <div class="tab-pane" id="tabProfile">
    <div class="card" style="padding:26px">
      <h3 style="font-family:var(--font-heading);margin-bottom:4px;display:flex;align-items:center;gap:8px"><i class="ti ti-user" style="color:var(--accent);font-size:1.05rem"></i>Profile Details &amp; Preferences</h3>
      <p class="card-sub" style="margin-bottom:18px">Manage your login username, display name, and journaling preferences</p>
      
      <form id="profileForm" onsubmit="return saveProfile(event)">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-bottom:16px">
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Username (Login ID)
            <input type="text" name="username" id="profileUsernameInput" value="<?= $username ?>" required minlength="3" placeholder="e.g. seeker108" style="border-radius:10px;padding:10px 14px;border:1px solid var(--border)">
            <span style="font-size:0.75rem;color:var(--text-muted);font-weight:normal">Used for signing in and shown with @</span>
          </label>
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Display Name (Namaste / Dashboard)
            <input type="text" name="full_name" value="<?= $fullName ?>" placeholder="e.g. Swami Sevaka" style="border-radius:10px;padding:10px 14px;border:1px solid var(--border)">
            <span style="font-size:0.75rem;color:var(--text-muted);font-weight:normal">Shown in greeting and top header</span>
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-bottom:16px">
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Email Address
            <input type="email" name="email" value="<?= $email ?>" placeholder="your.email@domain.com" style="border-radius:10px;padding:10px 14px;border:1px solid var(--border)">
          </label>
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Daily Journaling Reminder Time
            <input type="time" name="reminder_time" value="<?= $reminderTime ?>" style="border-radius:10px;padding:10px 14px;border:1px solid var(--border)">
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-bottom:20px">
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Theme / Appearance
            <select name="theme_mode" id="themeModeSelect" onchange="setTheme(this.value)" style="border-radius:10px;padding:10px 14px;border:1px solid var(--border)">
              <option value="system">System Default (Follows Device)</option>
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </label>
        </div>

        <div style="display:flex;align-items:center;gap:12px">
          <button type="submit" class="btn-accent" style="border-radius:100px;padding:10px 26px">Save Changes</button>
          <span id="profileStatus" style="font-size:0.85rem;font-weight:600"></span>
        </div>
      </form>
    </div>
  </div>

  <!-- TAB 2: Security & Password -->
  <div class="tab-pane" id="tabSecurity" style="display:none">
    <div class="card" style="padding:26px">
      <h3 style="font-family:var(--font-heading);margin-bottom:4px;display:flex;align-items:center;gap:8px"><i class="ti ti-lock" style="color:var(--accent);font-size:1.05rem"></i>Password &amp; Security</h3>
      <p class="card-sub" style="margin-bottom:18px">Update your password to keep your reflection space secure</p>
      
      <form id="passwordForm" onsubmit="return updatePassword(event)" style="max-width:480px">
        <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:20px">
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Current Password
            <div class="pwd-input-wrap" style="position:relative;display:flex;align-items:center">
              <input type="password" name="current_password" required style="border-radius:10px;padding:10px 42px 10px 14px;border:1px solid var(--border);width:100%;box-sizing:border-box">
              <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility(this)" aria-label="Show password" style="position:absolute;right:8px;background:none;border:none;color:var(--text-light,#7A7268);cursor:pointer;padding:6px;display:flex;align-items:center;justify-content:center;z-index:2">
                <i class="ti ti-eye" style="font-size:1.1rem"></i>
              </button>
            </div>
          </label>
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">New Password
            <div class="pwd-input-wrap" style="position:relative;display:flex;align-items:center">
              <input type="password" name="new_password" minlength="8" required style="border-radius:10px;padding:10px 42px 10px 14px;border:1px solid var(--border);width:100%;box-sizing:border-box">
              <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility(this)" aria-label="Show password" style="position:absolute;right:8px;background:none;border:none;color:var(--text-light,#7A7268);cursor:pointer;padding:6px;display:flex;align-items:center;justify-content:center;z-index:2">
                <i class="ti ti-eye" style="font-size:1.1rem"></i>
              </button>
            </div>
          </label>
          <label style="font-size:0.85rem;font-weight:600;display:flex;flex-direction:column;gap:5px">Confirm New Password
            <div class="pwd-input-wrap" style="position:relative;display:flex;align-items:center">
              <input type="password" name="confirm_password" minlength="8" required style="border-radius:10px;padding:10px 42px 10px 14px;border:1px solid var(--border);width:100%;box-sizing:border-box">
              <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility(this)" aria-label="Show password" style="position:absolute;right:8px;background:none;border:none;color:var(--text-light,#7A7268);cursor:pointer;padding:6px;display:flex;align-items:center;justify-content:center;z-index:2">
                <i class="ti ti-eye" style="font-size:1.1rem"></i>
              </button>
            </div>
          </label>
        </div>

        <div style="display:flex;align-items:center;gap:12px">
          <button type="submit" class="btn-accent" style="border-radius:100px;padding:10px 26px">Update Password</button>
          <span id="passwordStatus" style="font-size:0.85rem;color:var(--rajas-color)"></span>
        </div>
      </form>
    </div>
  </div>

  <!-- TAB 3: Activity Log -->
  <div class="tab-pane" id="tabActivity" style="display:none">
    <div class="card" style="padding:26px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap">
        <div>
          <h3 style="font-family:var(--font-heading);margin:0;display:flex;align-items:center;gap:8px"><i class="ti ti-history" style="color:var(--accent);font-size:1.05rem"></i>Account Activity Log</h3>
          <p class="card-sub" style="margin:2px 0 0">Audit log of actions, logins, and journal updates</p>
        </div>
        <a href="log.php" class="btn-ghost btn-sm">Full log page →</a>
      </div>

      <div id="profileActivityList" style="min-height:120px">Loading activity...</div>
    </div>
  </div>

  <!-- TAB 4: Data & Privacy -->
  <div class="tab-pane" id="tabPrivacy" style="display:none">
    <div class="card" style="padding:26px">
      <h3 style="font-family:var(--font-heading);margin-bottom:4px;display:flex;align-items:center;gap:8px"><i class="ti ti-shield-check" style="color:var(--accent);font-size:1.05rem"></i>Data Control &amp; Privacy</h3>
      <p class="card-sub" style="margin-bottom:18px">Export your reflections or manage cookie consent preferences</p>
      
      <div style="display:flex;flex-direction:column;gap:16px">
        <div style="padding:16px;border:1px solid var(--border-light);border-radius:12px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
          <div>
            <strong style="font-size:0.95rem;display:block">Export All Journal Data</strong>
            <span style="font-size:0.82rem;color:var(--text-muted)">Download a complete JSON archive of your daily entries, scores, and reflections.</span>
          </div>
          <button class="btn-ghost" onclick="exportUserData()"><i class="ti ti-download" style="margin-right:4px"></i> Export JSON</button>
        </div>

        <div style="padding:16px;border:1px solid var(--border-light);border-radius:12px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
          <div>
            <strong style="font-size:0.95rem;display:block">Cookie &amp; Tracking Consent</strong>
            <span style="font-size:0.82rem;color:var(--text-muted)">Review or modify your Google Analytics consent choices.</span>
          </div>
          <a class="btn-ghost" href="cookie-policy.php"><i class="ti ti-cookie" style="margin-right:4px"></i> Cookie Settings</a>
        </div>

        <div style="padding:16px;border:1px solid var(--border-light);border-radius:12px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;background:rgba(192,87,90,0.03)">
          <div>
            <strong style="font-size:0.95rem;display:block;color:var(--rajas-color,#C0575A)">Delete Account &amp; Data</strong>
            <span style="font-size:0.82rem;color:var(--text-muted)">To permanently delete your account, practice history, and all stored data, send an email request to our support team.</span>
          </div>
          <a class="btn-ghost" href="mailto:info.vedanta.study@gmail.com?subject=Account%20and%20Data%20Deletion%20Request&body=Please%20delete%20my%20Sopanam%20account%20(Username:%20<?= urlencode($username) ?>)%20and%20all%20associated%20data." style="color:var(--rajas-color,#C0575A);border-color:rgba(192,87,90,0.35);font-weight:600">
            <i class="ti ti-mail" style="margin-right:4px"></i> info.vedanta.study@gmail.com
          </a>
        </div>
      </div>
    </div>
  </div>

</div>

<script>
function switchTab(tabKey) {
  const tabs = ['profile','security','activity','privacy'];
  tabs.forEach(t => {
    const btn = document.getElementById('tabBtn' + t.charAt(0).toUpperCase() + t.slice(1));
    const pane = document.getElementById('tab' + t.charAt(0).toUpperCase() + t.slice(1));
    if (btn) btn.classList.toggle('active', t === tabKey);
    if (pane) pane.style.display = t === tabKey ? 'block' : 'none';
  });
  if (tabKey === 'activity') loadUserActivity();
}

async function saveProfile(ev) {
  ev.preventDefault();
  const form = ev.target;
  const status = document.getElementById('profileStatus');
  status.style.color = 'var(--text-muted)';
  status.textContent = 'Saving…';
  try {
    const persViewVal = form.pref_pers_view ? form.pref_pers_view.value : 'v_donut';
    const r = await api('profile_save', {}, {
      username: form.username.value.trim(),
      full_name: form.full_name.value.trim(),
      email: form.email.value.trim(),
      reminder_time: form.reminder_time.value,
      default_pers_view: persViewVal
    });
    localStorage.setItem('spDefaultPersView', persViewVal);
    const dn = document.getElementById('profileDisplayName');
    const unSpan = document.getElementById('profileUsernameSpan');
    const newUn = r.username || form.username.value.trim();
    const newFn = r.full_name || form.full_name.value.trim();
    if (dn) dn.textContent = newFn || newUn;
    if (unSpan) unSpan.textContent = `(@${newUn})`;
    status.style.color = 'var(--sattva-color)';
    status.textContent = 'Changes saved ✓';
    setTimeout(() => status.textContent = '', 3000);
  } catch (err) {
    status.style.color = 'var(--rajas-color)';
    status.textContent = err.message || 'Failed to save profile.';
  }
  return false;
}

// Restore saved preferences
(function(){
  const savedPers = localStorage.getItem('spDefaultPersView');
  const selPers = document.getElementById('prefPersViewSelect');
  if (savedPers && selPers) selPers.value = savedPers;
  const selTheme = document.getElementById('themeModeSelect');
  if (selTheme) selTheme.value = getPreferredTheme();
})();

async function updatePassword(ev) {
  ev.preventDefault();
  const form = ev.target;
  const status = document.getElementById('passwordStatus');
  if (form.new_password.value !== form.confirm_password.value) {
    status.textContent = 'New passwords do not match.';
    return false;
  }
  status.textContent = 'Updating…';
  try {
    const r = await api('password_change', {}, {
      current_password: form.current_password.value,
      new_password: form.new_password.value
    });
    status.style.color = 'var(--sattva-color)';
    status.textContent = 'Password updated successfully ✓';
    form.reset();
  } catch (err) {
    status.style.color = 'var(--rajas-color)';
    status.textContent = err.message || 'Update failed.';
  }
  return false;
}

async function loadUserActivity() {
  const container = document.getElementById('profileActivityList');
  if (!container) return;
  container.innerHTML = '<p style="color:var(--text-light);font-size:0.85rem">Loading activity log…</p>';
  const r = await api('activity_log_list', { limit: 10 });
  if (!r || !r.logs || !r.logs.length) {
    container.innerHTML = '<p style="color:var(--text-light);font-size:0.85rem">No recent activity logged.</p>';
    return;
  }
  container.innerHTML = r.logs.map(log => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border-light);font-size:0.85rem">
      <div style="width:32px;height:32px;border-radius:50%;background:var(--bg-surface);display:grid;place-items:center;font-size:0.9rem"><i class="ti ti-activity"></i></div>
      <div style="flex:1">
        <strong>${log.action.replace(/_/g,' ')}</strong>
        ${log.details ? `<div style="font-size:0.78rem;color:var(--text-muted)">${log.details}</div>` : ''}
      </div>
      <div style="font-size:0.75rem;color:var(--text-light);text-align:right;flex-shrink:0">
        <div>${niceDate(log.created_at.slice(0,10))}</div>
        <div style="font-size:0.7rem;color:var(--accent);font-weight:600">${log.created_at.slice(11,16)} IST</div>
      </div>
    </div>`).join('');
}

async function exportUserData() {
  const r = await api('user_data_export');
  if (!r) return;
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(r, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `sopanam_backup_${TODAY}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
</script>

<?php page_foot(); ?>
</body>
</html>
