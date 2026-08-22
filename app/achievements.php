<?php
require_once __DIR__ . '/common.php';
$u = require_login();
$st = db()->prepare('SELECT quest_start_date FROM users WHERE id=?');
$st->execute([$u['id']]);
$questStart = $st->fetchColumn() ?: date('Y-m-d');
$s = get_streaks($u['id'], $questStart);
page_head('Levels', 'Levels');
?>
<div class="section-title-row"><h2>Levels &amp; Streaks</h2><?= ibtn('achievements') ?></div>
<p style="font-size:0.9rem;color:var(--text-muted);margin:6px 0 4px">
  <?= $s['cycle'] > 1 ? "Cycle {$s['cycle']}, Day {$s['cycle_day']} of 366" : "Day {$s['day_n']} of 366" ?> · Current streak: <b><?= $s['current'] ?></b> day(s)
  · Longest streak: <?= $s['longest'] ?> · Total days tagged: <?= $s['total_entries'] ?>
  <?= $s['day_n'] > 365 ? '· <span style="color:var(--accent-dark);font-weight:600">' . floor($s['day_n']/365) . ' year(s) on the path</span>' : '' ?>
</p>

<div class="level-strip">
<?php
$currentLevel = LEVELS[0][0];
foreach (LEVELS as [$name, $icon, $day, $desc]) if ($s['day_n'] >= $day) $currentLevel = $name;
foreach (LEVELS as [$name, $icon, $day, $desc]):
  $cls = $name === $currentLevel ? 'current' : '';
?>
  <span class="level-chip <?= $cls ?>" title="<?= htmlspecialchars($desc) ?>"><?= $icon ?> <?= $name ?> <small>(day <?= $day ?>+)</small></span>
<?php endforeach; ?>
</div>

<h3 style="margin-bottom:14px">Badges</h3>
<div class="badge-grid">
<?php foreach (BADGES as [$name, $icon, $desc, $days]):
  $unlocked = $s['longest'] >= $days; ?>
  <div class="card badge-card <?= $unlocked ? 'unlocked' : 'locked' ?>">
    <div class="icon"><?= $icon ?></div>
    <h4><?= $name ?></h4>
    <p><?= $desc ?></p>
    <div class="status">Day <?= $days ?> streak · <?= $unlocked ? '<b style="color:var(--accent-dark)">unlocked ✓</b>' : 'locked' ?></div>
  </div>
<?php endforeach; ?>
</div>

<div id="practiceProfileSection" style="display:none;margin-top:32px">
  <div class="section-title-row"><h3>Practice Profile</h3><?= ibtn('purushartha') ?></div>
  <p style="font-size:0.88rem;color:var(--text-muted);margin:6px 0 16px;max-width:70ch">
    Past the first 366 days, "Day N of 366" stops meaning much on its own — levels stay
    capped at Jñānī rather than inventing new ones, on the theory that continuing to mint
    "Level 7, Level 8..." would work against the tradition's own humility about claiming
    attainment. This is the view built for the long run instead.
  </p>
  <div class="grid grid-3" style="margin-bottom:20px" id="profileStats"></div>
  <div class="card" style="margin-bottom:20px">
    <h3>Lifetime guṇa</h3>
    <div id="profileGuna"></div>
  </div>
  <div class="card" style="margin-bottom:20px">
    <h3>Lifetime Ladder of Fall</h3>
    <div id="profileLadder"></div>
  </div>
  <div class="card">
    <h3>Practice Milestones</h3>
    <p class="card-sub">Open-ended — these keep growing for as long as you keep showing up</p>
    <div id="profileMilestones" class="badge-grid" style="margin-top:14px"></div>
  </div>
</div>

<script>
(async () => {
  await api('practice_milestones_check');
  const r = await api('practice_profile');
  if (!r.past_first_cycle) return;
  document.getElementById('practiceProfileSection').style.display = '';
  document.getElementById('profileStats').innerHTML = `
    <div class="card"><div class="stat-label">On the path</div><div class="stat-value">${r.years}<span class="unit"> years</span></div></div>
    <div class="card"><div class="stat-label">Curriculum cycles completed</div><div class="stat-value">${r.cycles_completed}</div></div>
    <div class="card"><div class="stat-label">Currently</div><div class="stat-value" style="font-size:1.4rem">Cycle ${r.cycles_completed+1}, Day ${r.day_in_cycle}</div></div>`;
  const g = r.lifetime_guna;
  document.getElementById('profileGuna').innerHTML = g
    ? `<div class="guna-strip"><div class="s" style="width:${g.sattva}%"></div><div class="r" style="width:${g.rajas}%"></div><div class="t" style="width:${g.tamas}%"></div></div>
       <div class="guna-legend" style="margin-top:10px"><span><i style="background:var(--sattva-color)"></i>Sattva ${g.sattva}%</span><span><i style="background:var(--rajas-color)"></i>Rajas ${g.rajas}%</span><span><i style="background:var(--tamas-color)"></i>Tamas ${g.tamas}%</span></div>
       <p class="card-sub" style="margin-top:10px">Averaged across all ${g.entries} personality chart entries you've ever tagged.</p>`
    : '<p style="color:var(--text-light);font-size:0.9rem">No personality chart entries yet.</p>';
  const l = r.lifetime_ladder;
  document.getElementById('profileLadder').innerHTML = l.count
    ? `<div class="bar-row"><span>Depth: early → recent<span class="lab-sub">across all ${l.count} incidents logged, ever</span></span><span class="val">${l.depth_early?.toFixed(1)} → ${l.depth_recent?.toFixed(1)}</span></div>
       ${l.recovery_early ? `<div class="bar-row"><span>Recovery: early → recent</span><span class="val">${Math.round(l.recovery_early)}m → ${Math.round(l.recovery_recent)}m</span></div>` : ''}`
    : '<p style="color:var(--text-light);font-size:0.9rem">No Ladder of Fall incidents logged yet.</p>';
  const MILESTONE_LABELS = {'1yr':'🕯️ 1 year of practice','2yr':'🕯️ 2 years of practice','3yr':'🕯️ 3 years of practice',
    '5yr':'🔥 5 years of practice','10yr':'🔥 10 years of practice'};
  document.getElementById('profileMilestones').innerHTML = r.milestones.length
    ? r.milestones.map(m => {
        const label = MILESTONE_LABELS[m.milestone_key] || (m.milestone_key.startsWith('cycle')
          ? `📖 Completed reading ${m.milestone_key.replace('cycle','')} of the curriculum` : m.milestone_key);
        return `<div class="card badge-card unlocked"><div class="icon">${label.split(' ')[0]}</div><h4>${label.slice(label.indexOf(' ')+1)}</h4><div class="status">${niceDate(m.earned_date)}</div></div>`;
      }).join('')
    : '<p style="color:var(--text-light);font-size:0.9rem">None yet — the first arrives at your 1-year mark.</p>';
})();
</script>
<?php page_foot(); ?>
</body></html>
