<?php
require_once __DIR__ . '/common.php';
$u = current_user();
if (!$u) json_out(['error' => 'auth'], 401);
$uid = $u['id'];
$action = $_GET['action'] ?? '';

/* ── Guard every state-changing action ─────────────────────
   Any *_save action (and anything else that writes) must arrive as a
   POST from this origin, carrying the session CSRF token in the
   X-CSRF-Token header, and must stay under a sane write quota. */
$IS_WRITE = (substr($action, -5) === '_save')
         || in_array($action, ['save_entry', 'notes_save', 'prefs_save', 'profile_save', 'password_change'], true);

if ($IS_WRITE) {
  if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_out(['error' => 'method', 'message' => 'POST required.'], 405);
  }
  same_origin_required();
  if (!csrf_valid()) {
    sec_log('api_csrf_fail', $action);
    json_out(['error' => 'csrf', 'message' => 'Session expired — please reload the page.'], 419);
  }
  // 240 writes per user per hour is far above real journalling use,
  // but stops a hijacked session from being used to hammer the DB.
  if (!rate_ok('api_write', 240, 3600, 'u' . $uid)) {
    sec_log('api_ratelimited', $action);
    json_out(['error' => 'rate', 'message' => 'Too many changes too quickly. Please wait a moment.'], 429);
  }
} else {
  // Read-only action: release session lock early so concurrent AJAX calls run in parallel
  if ($action !== 'csrf') session_write_close();
}

/* Hand the current CSRF token to the front end. */
if ($action === 'csrf') {
  header('Cache-Control: no-store');
  json_out(['token' => csrf_token()]);
}

function user_quest_start(int $uid): string {
  $st = db()->prepare('SELECT quest_start_date FROM users WHERE id=?');
  $st->execute([$uid]);
  return $st->fetchColumn() ?: date('Y-m-d');
}
// Returns the WRAPPED thought ordinal (1..366) — used only for picking which
// thought to show. The curriculum loops rather than plateaus: someone past
// their first 366 days sees Day 1's thought again, now read with a year of
// practice behind it. Use raw_day_n_for() when the *actual* elapsed day
// count matters (levels, milestones, streaks).
function day_n_for(int $uid, ?string $onDate = null): int {
  $start = new DateTime(user_quest_start($uid));
  $on = new DateTime($onDate ?: 'today');
  $n = $start->diff($on)->days + 1;
  $n = max(1, $n);
  return (($n - 1) % QUEST_LENGTH) + 1;
}
// Which cycle through the curriculum this date falls in (1 = first time
// through, 2 = second, ...).
function quest_cycle_for(int $uid, ?string $onDate = null): int {
  $start = new DateTime(user_quest_start($uid));
  $on = new DateTime($onDate ?: 'today');
  $n = max(1, $start->diff($on)->days + 1);
  return (int)floor(($n - 1) / QUEST_LENGTH) + 1;
}

$personalityParams = ['jnana','karma','karta','buddhi','dhriti','sukha','tyaga'];

try {

switch ($action) {

/* ── Thought of the day: by ordinal (personal journey day) ── */
case 'thought': {
  $ord = isset($_GET['ordinal']) ? max(1, min(QUEST_LENGTH, (int)$_GET['ordinal'])) : day_n_for($uid);
  $st = db()->prepare('SELECT * FROM thoughts WHERE ordinal=?');
  $st->execute([$ord]);
  json_out(['ordinal'=>$ord, 'my_day_n'=>day_n_for($uid), 'cycle'=>quest_cycle_for($uid), 'thought'=>$st->fetch() ?: null]);
}
case 'thought_by_date': {
  $date = $_GET['date'] ?? date('Y-m-d');
  $ord = day_n_for($uid, $date);
  $st = db()->prepare('SELECT * FROM thoughts WHERE ordinal=?');
  $st->execute([$ord]);
  json_out(['ordinal'=>$ord, 'cycle'=>quest_cycle_for($uid, $date), 'thought'=>$st->fetch() ?: null]);
}

/* ── Daily entry ── */
case 'get_entry': {
  $date = $_GET['date'] ?? date('Y-m-d');
  $st = db()->prepare('SELECT data FROM daily_entries WHERE user_id=? AND entry_date=?');
  $st->execute([$uid, $date]);
  $row = $st->fetch();
  json_out(['date'=>$date, 'data'=> $row ? json_decode($row['data'], true) : null]);
}
case 'save_entry': {
  $body = json_decode(file_get_contents('php://input'), true);
  if (!$body || empty($body['date'])) json_out(['error'=>'bad request'], 400);
  $date = $body['date'];
  /* Editing past days is intended; creating future ones is not. */
  if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) || $date > date('Y-m-d')) {
    json_out(['error'=>'bad date', 'message'=>'You can only tag today or an earlier day.'], 400);
  }
  $incoming = $body['data'] ?? [];
  $s = compute_scores($incoming);
  db()->prepare('INSERT INTO daily_entries
      (user_id, entry_date, data, sleep_pct, study_minutes, reflection_pct,
       mind_pct, intellect_pct, shift_pct, overall_pct, svadharma_pct, kama_pct, avoidance_pct)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)
     ON DUPLICATE KEY UPDATE data=VALUES(data), sleep_pct=VALUES(sleep_pct),
       study_minutes=VALUES(study_minutes), reflection_pct=VALUES(reflection_pct),
       mind_pct=VALUES(mind_pct), intellect_pct=VALUES(intellect_pct),
       shift_pct=VALUES(shift_pct), overall_pct=VALUES(overall_pct),
       svadharma_pct=VALUES(svadharma_pct), kama_pct=VALUES(kama_pct), avoidance_pct=VALUES(avoidance_pct)')
    ->execute([$uid, $date, json_encode($incoming, JSON_UNESCAPED_UNICODE),
      $s['sleep_pct'],$s['study_minutes'],$s['reflection_pct'],
      $s['mind_pct'],$s['intellect_pct'],$s['shift_pct'],$s['overall_pct'],
      $s['svadharma_pct'],$s['kama_pct'],$s['avoidance_pct']]);
  log_user_activity($uid, 'entry_save', 'Tagged daily sadhana for ' . $date . ' (Overall Score: ' . $s['overall_pct'] . '%)');
  json_out(['saved'=>true, 'scores'=>$s]);
}
case 'entries': {
  $from = $_GET['from'] ?? date('Y-m-d', strtotime('-6 days'));
  $to   = $_GET['to']   ?? date('Y-m-d');
  $st = db()->prepare('SELECT entry_date, sleep_pct, study_minutes, reflection_pct,
      mind_pct, intellect_pct, shift_pct, overall_pct, svadharma_pct, kama_pct, avoidance_pct
    FROM daily_entries WHERE user_id=? AND entry_date BETWEEN ? AND ? ORDER BY entry_date');
  $st->execute([$uid, $from, $to]);
  json_out(['from'=>$from,'to'=>$to,'entries'=>$st->fetchAll()]);
}

/* ── High-Speed Consolidated Dashboard Init ── */
case 'dashboard_init': {
  $date = $_GET['date'] ?? date('Y-m-d');
  $qs = user_quest_start($uid);
  $streak = get_streaks($uid, $qs);
  
  $unlockedBadges = [];
  $next = null;
  foreach (BADGES as [$name,$icon,$desc,$days]) {
    if ($streak['current'] >= $days) {
      $unlockedBadges[] = ['name'=>$name,'icon'=>$icon,'desc'=>$desc,'days'=>$days];
    } else {
      if ($next === null) {
        $next = ['name'=>$name,'icon'=>$icon,'desc'=>$desc,'days'=>$days,'remaining'=>$days - $streak['current']];
      }
    }
  }
  $last2 = array_slice($unlockedBadges, -2);
  $level = LEVELS[0];
  foreach (LEVELS as $L) if ($streak['day_n'] >= $L[2]) $level = $L;

  $st = db()->prepare('SELECT * FROM personality_charts WHERE user_id=? ORDER BY chart_date DESC LIMIT 1');
  $st->execute([$uid]);
  $pers = $st->fetch() ?: null;
  if ($pers) $pers['param_scores'] = json_decode($pers['param_scores'], true);

  $ord = day_n_for($uid, $date);
  $st = db()->prepare('SELECT * FROM thoughts WHERE ordinal=?');
  $st->execute([$ord]);
  $thoughtRow = $st->fetch() ?: null;
  $thoughtData = [
    'ordinal' => $ord,
    'cycle' => quest_cycle_for($uid, $date),
    'thought' => $thoughtRow,
    'streak' => $streak['current'],
    'level_num' => $level[2]
  ];

  $to = $date;
  $from = date('Y-m-d', strtotime($to . ' -7 days'));
  $st = db()->prepare('SELECT entry_date, sleep_pct, study_minutes, reflection_pct,
      mind_pct, intellect_pct, shift_pct, overall_pct, svadharma_pct, kama_pct, avoidance_pct
    FROM daily_entries WHERE user_id=? AND entry_date BETWEEN ? AND ? ORDER BY entry_date');
  $st->execute([$uid, $from, $to]);
  $entries = $st->fetchAll();

  $defPers = 'v_donut';
  try {
    $st = db()->prepare('SELECT default_pers_view FROM users WHERE id=? LIMIT 1');
    $st->execute([$uid]);
    $uRow = $st->fetch();
    if (!empty($uRow['default_pers_view'])) $defPers = $uRow['default_pers_view'];
  } catch (Throwable $e) {
    $defPers = 'v_donut';
  }

  json_out([
    'summary' => [
      'streak' => $streak,
      'next_award' => $next,
      'unlocked_awards' => $last2,
      'level' => ['name'=>$level[0],'icon'=>$level[1],'desc'=>$level[3]],
      'personality' => $pers
    ],
    'thought' => $thoughtData,
    'entries' => $entries,
    'from' => $from,
    'to' => $to,
    'default_pers_view' => $defPers
  ]);
}

/* ── Dashboard summary ── */
case 'summary': {
  $qs = user_quest_start($uid);
  $streak = get_streaks($uid, $qs);
  $unlockedBadges = [];
  $next = null;
  foreach (BADGES as [$name,$icon,$desc,$days]) {
    if ($streak['current'] >= $days) {
      $unlockedBadges[] = ['name'=>$name,'icon'=>$icon,'desc'=>$desc,'days'=>$days];
    } else {
      if ($next === null) {
        $next = ['name'=>$name,'icon'=>$icon,'desc'=>$desc,'days'=>$days,'remaining'=>$days - $streak['current']];
      }
    }
  }
  $last2 = array_slice($unlockedBadges, -2);
  $level = LEVELS[0];
  foreach (LEVELS as $L) if ($streak['day_n'] >= $L[2]) $level = $L;
  $st = db()->prepare('SELECT * FROM personality_charts WHERE user_id=? ORDER BY chart_date DESC LIMIT 1');
  $st->execute([$uid]);
  $pers = $st->fetch() ?: null;
  if ($pers) $pers['param_scores'] = json_decode($pers['param_scores'], true);
  json_out(['streak'=>$streak, 'next_award'=>$next, 'unlocked_awards'=>$last2,
            'level'=>['name'=>$level[0],'icon'=>$level[1],'desc'=>$level[3]],
            'personality'=>$pers]);
}

/* ── Notes (take-aways / learnings) ── */
case 'notes': {
  $kind = $_GET['kind'] === 'learning' ? 'learning' : 'takeaway';
  $order = ($_GET['order'] ?? 'desc') === 'asc' ? 'ASC' : 'DESC';
  $field = $kind === 'learning' ? 'day_learning' : 'study_takeaway';
  $tagsF = $kind === 'learning' ? 'day_learning_tags' : 'study_takeaway_tags';
  $st = db()->prepare("SELECT entry_date,
      JSON_UNQUOTE(JSON_EXTRACT(data, '$.$field'))  AS note,
      JSON_UNQUOTE(JSON_EXTRACT(data, '$.$tagsF')) AS tags
    FROM daily_entries
    WHERE user_id=? AND JSON_EXTRACT(data, '$.$field') IS NOT NULL
      AND JSON_UNQUOTE(JSON_EXTRACT(data, '$.$field')) <> ''
    ORDER BY entry_date $order LIMIT 300");
  $st->execute([$uid]);
  json_out(['notes'=>$st->fetchAll()]);
}

/* ── Personality chart (Gita XVIII sevenfold, each split S/R/T out of 10) ── */
case 'personality_list': {
  $st = db()->prepare('SELECT * FROM personality_charts WHERE user_id=? ORDER BY chart_date');
  $st->execute([$uid]);
  $rows = $st->fetchAll();
  foreach ($rows as &$r) { $r['param_scores'] = json_decode($r['param_scores'], true); }
  json_out(['charts'=>$rows]);
}
case 'personality_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['chart_date']) || empty($b['param_scores'])) json_out(['error'=>'bad request'], 400);

  // normalise each parameter's S/R/T triple to sum exactly 10
  $scores = [];
  $sumS = 0; $sumR = 0; $sumT = 0;
  foreach ($personalityParams as $p) {
    $t = $b['param_scores'][$p] ?? ['s'=>0,'r'=>0,'t'=>0];
    $s = max(0, (float)($t['s'] ?? 0)); $r = max(0, (float)($t['r'] ?? 0)); $ta = max(0, (float)($t['t'] ?? 0));
    $sum = $s + $r + $ta;
    if ($sum > 0) { $s = $s / $sum * 10; $r = $r / $sum * 10; $ta = $ta / $sum * 10; }
    else { $s = $r = $ta = 10/3; }
    $scores[$p] = ['s'=>round($s,1), 'r'=>round($r,1), 't'=>round($ta,1)];
    $sumS += $s; $sumR += $r; $sumT += $ta;
  }
  // derive guna percentages: (sum of that guna's 7 sub-scores / 7) * 10
  $gS = (int)round($sumS / 7 * 10);
  $gR = (int)round($sumR / 7 * 10);
  $gT = max(0, 100 - $gS - $gR); // ensures exact sum of 100 despite rounding

  db()->prepare('INSERT INTO personality_charts (user_id, chart_date, param_scores, g_sattva, g_rajas, g_tamas, note)
     VALUES (?,?,?,?,?,?,?)
     ON DUPLICATE KEY UPDATE param_scores=VALUES(param_scores), g_sattva=VALUES(g_sattva),
       g_rajas=VALUES(g_rajas), g_tamas=VALUES(g_tamas), note=VALUES(note)')
    ->execute([$uid, $b['chart_date'], json_encode($scores), $gS, $gR, $gT, $b['note']??null]);
  log_user_activity($uid, 'personality_save', 'Recorded Three Guṇas chart for ' . $b['chart_date'] . ' (Sattva ' . $gS . '%, Rajas ' . $gR . '%, Tamas ' . $gT . '%)');
  json_out(['saved'=>true, 'guna'=>['sattva'=>$gS,'rajas'=>$gR,'tamas'=>$gT]]);
}
case 'personality_delete': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['chart_date'])) json_out(['error'=>'bad request'], 400);
  db()->prepare('DELETE FROM personality_charts WHERE user_id=? AND chart_date=?')
    ->execute([$uid, $b['chart_date']]);
  log_user_activity($uid, 'personality_delete', 'Deleted personality chart for ' . $b['chart_date']);
  json_out(['deleted'=>true]);
}

/* ── Ladder of Fall incidents ── */
case 'ladder_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['entry_date'])) json_out(['error'=>'bad request'], 400);
  db()->prepare('INSERT INTO ladder_incidents
      (user_id, entry_date, trigger_tag, situation, depth, recovery_minutes, clinging_to, tapa_traya, resolution)
     VALUES (?,?,?,?,?,?,?,?,?)')
    ->execute([$uid, $b['entry_date'], $b['trigger_tag']??null, $b['situation']??null,
      (int)($b['depth']??0), $b['recovery_minutes']!=='' ? (int)($b['recovery_minutes']??null) : null,
      $b['clinging_to']??null, $b['tapa_traya']?:null, $b['resolution']??null]);
  log_user_activity($uid, 'ladder_save', 'Recorded Ladder of Fall incident for ' . $b['entry_date'] . ($b['trigger_tag'] ? ' (' . $b['trigger_tag'] . ')' : ''));
  json_out(['saved'=>true]);
}
case 'ladder_delete': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['id'])) json_out(['error'=>'bad request'], 400);
  db()->prepare('DELETE FROM ladder_incidents WHERE user_id=? AND id=?')
    ->execute([$uid, (int)$b['id']]);
  log_user_activity($uid, 'ladder_delete', 'Deleted Ladder incident #' . (int)$b['id']);
  json_out(['deleted'=>true]);
}
case 'ladder_list': {
  $from = $_GET['from'] ?? date('Y-m-d', strtotime('-90 days'));
  $to   = $_GET['to']   ?? date('Y-m-d');
  $st = db()->prepare('SELECT * FROM ladder_incidents WHERE user_id=? AND entry_date BETWEEN ? AND ? ORDER BY entry_date DESC, id DESC');
  $st->execute([$uid, $from, $to]);
  json_out(['incidents'=>$st->fetchAll()]);
}
case 'ladder_review': { // grouped by trigger_tag: avg depth & recovery, trend
  $st = db()->prepare('SELECT trigger_tag, entry_date, depth, recovery_minutes FROM ladder_incidents WHERE user_id=? AND trigger_tag IS NOT NULL AND trigger_tag<>"" ORDER BY entry_date');
  $st->execute([$uid]);
  $rows = $st->fetchAll();
  $groups = [];
  foreach ($rows as $r) $groups[$r['trigger_tag']][] = $r;
  $out = [];
  foreach ($groups as $tag => $items) {
    $n = count($items);
    $half = max(1, floor($n/2));
    $first = array_slice($items, 0, $half);
    $last  = array_slice($items, -$half);
    $avg = fn($arr,$k) => $arr ? array_sum(array_map(fn($x)=>(float)($x[$k]??0), array_filter($arr, fn($x)=>$x[$k]!==null))) / max(1,count(array_filter($arr, fn($x)=>$x[$k]!==null))) : 0;
    $out[] = ['trigger'=>$tag, 'count'=>$n,
      'depth_early'=>round($avg($first,'depth'),1), 'depth_recent'=>round($avg($last,'depth'),1),
      'recovery_early'=>round($avg($first,'recovery_minutes'),0), 'recovery_recent'=>round($avg($last,'recovery_minutes'),0)];
  }
  usort($out, fn($a,$b)=>$b['count']<=>$a['count']);
  json_out(['review'=>$out]);
}

/* ── Puruṣārtha (quarterly) ── */
case 'purushartha_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['rating_date'])) json_out(['error'=>'bad request'], 400);
  $g = array_map('intval', [$b['dharma_pct']??25,$b['artha_pct']??25,$b['kama_pct']??25,$b['moksha_pct']??25]);
  $sum = max(1, array_sum($g));
  $g = array_map(fn($v)=>(int)round($v/$sum*100), $g);
  db()->prepare('INSERT INTO purushartha_ratings (user_id, rating_date, dharma_pct, artha_pct, kama_pct, moksha_pct)
     VALUES (?,?,?,?,?,?)
     ON DUPLICATE KEY UPDATE dharma_pct=VALUES(dharma_pct), artha_pct=VALUES(artha_pct),
       kama_pct=VALUES(kama_pct), moksha_pct=VALUES(moksha_pct)')
    ->execute([$uid, $b['rating_date'], $g[0],$g[1],$g[2],$g[3]]);
  json_out(['saved'=>true]);
}
case 'purushartha_list': {
  $st = db()->prepare('SELECT * FROM purushartha_ratings WHERE user_id=? ORDER BY rating_date');
  $st->execute([$uid]);
  json_out(['ratings'=>$st->fetchAll()]);
}

/* ── Sādhana Catuṣṭaya (quarterly) ── */
case 'catushtaya_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['rating_date'])) json_out(['error'=>'bad request'], 400);
  $cols = ['viveka','vairagya','shama','dama','uparati','titiksha','shraddha','samadhana','mumukshutva'];
  $vals = array_map(fn($c)=>(int)($b[$c]??0), $cols);
  db()->prepare('INSERT INTO catushtaya_ratings (user_id, rating_date, viveka, vairagya, shama, dama, uparati, titiksha, shraddha, samadhana, mumukshutva)
     VALUES (?,?,?,?,?,?,?,?,?,?,?)
     ON DUPLICATE KEY UPDATE viveka=VALUES(viveka), vairagya=VALUES(vairagya), shama=VALUES(shama),
       dama=VALUES(dama), uparati=VALUES(uparati), titiksha=VALUES(titiksha), shraddha=VALUES(shraddha),
       samadhana=VALUES(samadhana), mumukshutva=VALUES(mumukshutva)')
    ->execute(array_merge([$uid, $b['rating_date']], $vals));
  json_out(['saved'=>true]);
}
case 'catushtaya_list': {
  $st = db()->prepare('SELECT * FROM catushtaya_ratings WHERE user_id=? ORDER BY rating_date');
  $st->execute([$uid]);
  json_out(['ratings'=>$st->fetchAll()]);
}

/* ── Qualities of Bhakta / Jnani (half-yearly, level-dependent subset) ── */
case 'quality_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['rating_date']) || empty($b['subset']) || empty($b['scores'])) json_out(['error'=>'bad request'], 400);
  $subset = $b['subset'] === 'jnani' ? 'jnani' : 'bhakta';
  $scores = [];
  foreach ($b['scores'] as $k => $v) $scores[$k] = max(0, min(10, (int)$v));
  db()->prepare('INSERT INTO quality_ratings (user_id, rating_date, subset, scores)
      VALUES (?,?,?,?)
     ON DUPLICATE KEY UPDATE subset=VALUES(subset), scores=VALUES(scores)')
    ->execute([$uid, $b['rating_date'], $subset, json_encode($scores, JSON_UNESCAPED_UNICODE)]);
  json_out(['saved'=>true]);
}
case 'quality_list': {
  $st = db()->prepare('SELECT * FROM quality_ratings WHERE user_id=? ORDER BY rating_date');
  $st->execute([$uid]);
  $rows = $st->fetchAll();
  foreach ($rows as &$r) $r['scores'] = json_decode($r['scores'], true);
  json_out(['ratings'=>$rows]);
}

/* ── User dashboard prefs (which tiles visible) ── */
case 'prefs_get': {
  $st = db()->prepare('SELECT visible_params FROM user_prefs WHERE user_id=?');
  $st->execute([$uid]);
  $row = $st->fetchColumn();
  $stored = $row ? json_decode($row, true) : null;
  // New format: {"hidden": [...]}. Old format (pre-redesign) stored a bare
  // "visible" whitelist array — that design meant any tile added later
  // (personality, ladder) would silently stay hidden forever for anyone who
  // had ever saved a preference. Detect and discard that legacy shape so
  // affected accounts self-heal back to "everything visible" automatically.
  $hidden = (is_array($stored) && isset($stored['hidden']) && is_array($stored['hidden'])) ? $stored['hidden'] : [];
  json_out(['hidden' => $hidden]);
}
case 'prefs_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  $hidden = $b['hidden'] ?? [];
  db()->prepare('INSERT INTO user_prefs (user_id, visible_params) VALUES (?,?)
     ON DUPLICATE KEY UPDATE visible_params=VALUES(visible_params)')
    ->execute([$uid, json_encode(['hidden' => $hidden], JSON_UNESCAPED_UNICODE)]);
  json_out(['saved'=>true]);
}

/* ── Reasoning / Clarity (GD knowledge base) ── */
case 'reasoning_concepts': {
  $st = db()->query('SELECT * FROM reasoning_concepts ORDER BY sort_order');
  json_out(['concepts'=>$st->fetchAll()]);
}
case 'reasoning_qa': {
  $concept = $_GET['concept'] ?? '';
  $q = trim($_GET['q'] ?? '');
  if ($q !== '') {
    $like = '%' . $q . '%';
    $st = db()->prepare('SELECT * FROM reasoning_qa WHERE question LIKE ? OR answer LIKE ? OR tags LIKE ? ORDER BY id LIMIT 60');
    $st->execute([$like, $like, $like]);
  } elseif ($concept !== '') {
    $st = db()->prepare('SELECT * FROM reasoning_qa WHERE concept_id=? ORDER BY id');
    $st->execute([$concept]);
  } else {
    json_out(['qa'=>[]]);
  }
  $rows = $st->fetchAll();
  foreach ($rows as &$r) { $r['tags'] = json_decode($r['tags'] ?? '[]', true); $r['sources'] = json_decode($r['sources'] ?? '[]', true); }
  json_out(['qa'=>$rows]);
}
case 'reasoning_session_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  db()->prepare('INSERT INTO reasoning_sessions (user_id, session_date, concept_id, situation, qa_ids, conclusion)
     VALUES (?,?,?,?,?,?)')
    ->execute([$uid, date('Y-m-d'), $b['concept_id']??null, $b['situation']??null,
      json_encode($b['qa_ids']??[]), $b['conclusion']??null]);
  json_out(['saved'=>true]);
}
case 'review_sessions': { // past quarterly/half-yearly review reflections, by marker concept_id
  $marker = $_GET['marker'] ?? '';
  $st = db()->prepare('SELECT session_date, situation, conclusion FROM reasoning_sessions
     WHERE user_id=? AND concept_id=? ORDER BY session_date DESC LIMIT 12');
  $st->execute([$uid, $marker]);
  json_out(['sessions'=>$st->fetchAll()]);
}

/* ── Annual: Ch. XVI Divine/Demoniac inventory ── */
case 'dd_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['rating_date']) || empty($b['scores'])) json_out(['error'=>'bad request'], 400);
  $scores = [];
  foreach ($b['scores'] as $k => $v) $scores[$k] = max(0, min(10, (int)$v));
  db()->prepare('INSERT INTO divine_demoniac_ratings (user_id, rating_date, scores) VALUES (?,?,?)
     ON DUPLICATE KEY UPDATE scores=VALUES(scores)')
    ->execute([$uid, $b['rating_date'], json_encode($scores, JSON_UNESCAPED_UNICODE)]);
  json_out(['saved'=>true]);
}
case 'dd_list': {
  $st = db()->prepare('SELECT * FROM divine_demoniac_ratings WHERE user_id=? ORDER BY rating_date');
  $st->execute([$uid]);
  $rows = $st->fetchAll();
  foreach ($rows as &$r) $r['scores'] = json_decode($r['scores'], true);
  json_out(['ratings'=>$rows]);
}

/* ── Post-Year-1: Practice Milestones + Practice Profile ── */
case 'practice_profile': {
  $qs = user_quest_start($uid);
  $start = new DateTime($qs);
  $now = new DateTime('today');
  $totalDays = $start->diff($now)->days + 1;
  $cyclesCompleted = intdiv($totalDays - 1, QUEST_LENGTH);
  $dayInCycle = (($totalDays - 1) % QUEST_LENGTH) + 1;

  // lifetime guna: average across all personality_charts entries ever
  $pc = db()->prepare('SELECT AVG(g_sattva) s, AVG(g_rajas) r, AVG(g_tamas) t, COUNT(*) n FROM personality_charts WHERE user_id=?');
  $pc->execute([$uid]);
  $guna = $pc->fetch();

  // lifetime ladder: count + early vs recent depth/recovery (first half vs second half of all incidents ever)
  $li = db()->prepare('SELECT depth, recovery_minutes FROM ladder_incidents WHERE user_id=? ORDER BY entry_date');
  $li->execute([$uid]);
  $incidents = $li->fetchAll();
  $n = count($incidents);
  $half = max(1, intdiv($n, 2));
  $first = array_slice($incidents, 0, $half);
  $last = array_slice($incidents, -$half);
  $avgDepth = fn($arr) => $arr ? array_sum(array_column($arr,'depth'))/count($arr) : null;
  $avgRecovery = function($arr) {
    $v = array_filter(array_column($arr,'recovery_minutes'), fn($x)=>$x!==null);
    return $v ? array_sum($v)/count($v) : null;
  };

  $milestonesSt = db()->prepare('SELECT milestone_key, earned_date FROM practice_milestones WHERE user_id=? ORDER BY earned_date');
  $milestonesSt->execute([$uid]);

  json_out([
    'total_days' => $totalDays,
    'years' => floor($totalDays / 365.25 * 10) / 10,
    'cycles_completed' => $cyclesCompleted,
    'day_in_cycle' => $dayInCycle,
    'past_first_cycle' => $totalDays > QUEST_LENGTH,
    'lifetime_guna' => $guna['n'] > 0 ? ['sattva'=>round($guna['s'],1),'rajas'=>round($guna['r'],1),'tamas'=>round($guna['t'],1),'entries'=>(int)$guna['n']] : null,
    'lifetime_ladder' => ['count'=>$n, 'depth_early'=>$avgDepth($first), 'depth_recent'=>$avgDepth($last),
      'recovery_early'=>$avgRecovery($first), 'recovery_recent'=>$avgRecovery($last)],
    'milestones' => $milestonesSt->fetchAll(),
  ]);
}
case 'practice_milestones_check': {
  // Idempotently award any milestones now newly earned (called opportunistically from the dashboard)
  $qs = user_quest_start($uid);
  $totalDays = (new DateTime($qs))->diff(new DateTime('today'))->days + 1;
  $years = $totalDays / 365.25;
  $cyclesCompleted = intdiv($totalDays - 1, QUEST_LENGTH);
  $toAward = [];
  foreach ([1,2,3,5,10] as $y) if ($years >= $y) $toAward[$y . 'yr'] = "Completed $y year" . ($y>1?'s':'') . " of practice";
  for ($c = 1; $c <= $cyclesCompleted; $c++) $toAward['cycle' . $c] = "Completed reading $c of the 366-day curriculum";
  $ins = db()->prepare('INSERT IGNORE INTO practice_milestones (user_id, milestone_key, earned_date) VALUES (?,?,?)');
  foreach (array_keys($toAward) as $key) $ins->execute([$uid, $key, date('Y-m-d')]);
  json_out(['checked'=>true]);
}

case 'profile_save': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b) json_out(['error'=>'bad request'], 400);
  $un = trim($b['username'] ?? '');
  $fn = trim($b['full_name'] ?? '');
  $em = trim($b['email'] ?? '');
  $rt = trim($b['reminder_time'] ?? '21:00');

  $dpv = trim($b['default_pers_view'] ?? 'v_donut');

  if ($em !== '' && !filter_var($em, FILTER_VALIDATE_EMAIL)) {
    json_out(['error'=>'That email address does not look valid.'], 400);
  }

  // Changing to a new (or newly-added) address means it hasn't been
  // confirmed yet — reset the gate and send a fresh verification link.
  $prevEmail = db()->prepare('SELECT email FROM users WHERE id=?');
  $prevEmail->execute([$uid]);
  $emailChanged = $em !== '' && $em !== ($prevEmail->fetchColumn() ?: '');
  $rawToken = $emailChanged ? bin2hex(random_bytes(32)) : null;

  $emailVerifiedSql = $emailChanged ? ', email_verified=0, verify_token=?, verify_token_expires=?' : '';
  $emailVerifiedParams = $emailChanged ? [hash('sha256', $rawToken), date('Y-m-d H:i:s', strtotime('+24 hours'))] : [];

  if ($un !== '') {
    if (strlen($un) < 3) json_out(['error'=>'Username must be at least 3 characters.'], 400);
    if (!preg_match('/^[A-Za-z0-9_.-]+$/', $un)) json_out(['error'=>'Username can only contain letters, numbers, dots and underscores.'], 400);
    $chk = db()->prepare('SELECT id FROM users WHERE username=? AND id<>?');
    $chk->execute([$un, $uid]);
    if ($chk->fetch()) json_out(['error'=>'That username is already taken. Please choose another.'], 400);
    db()->prepare("UPDATE users SET username=?, full_name=?, email=?, reminder_time=?, default_pers_view=?{$emailVerifiedSql} WHERE id=?")
      ->execute([$un, $fn, $em, $rt, $dpv, ...$emailVerifiedParams, $uid]);
    $_SESSION['user']['username'] = $un;
  } else {
    db()->prepare("UPDATE users SET full_name=?, email=?, reminder_time=?, default_pers_view=?{$emailVerifiedSql} WHERE id=?")
      ->execute([$fn, $em, $rt, $dpv, ...$emailVerifiedParams, $uid]);
  }
  $_SESSION['user']['full_name'] = $fn;
  if ($emailChanged) {
    $_SESSION['user']['email_verified'] = 0;
    site_mail(
      $em,
      'Confirm your email — Sopanam',
      "Namaste,\n\nPlease confirm this email address for your Sopanam account:\n\n"
    . auth_url('verify.php') . '?token=' . $rawToken . "\n\n"
    . "This link is valid for 24 hours. If you didn't make this change, please update your password.\n\n— vedanta.study\n"
    );
  }
  log_user_activity($uid, 'profile_update', 'Updated profile & preferences');
  json_out(['saved'=>true, 'username'=>$un ?: ($u['username'] ?? ''), 'full_name'=>$fn, 'default_pers_view'=>$dpv]);
}
case 'password_change': {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!$b || empty($b['current_password']) || empty($b['new_password'])) json_out(['error'=>'bad request'], 400);
  if (strlen($b['new_password']) < 8) json_out(['error'=>'Password must be at least 8 characters.'], 400);
  $st = db()->prepare('SELECT pass_hash FROM users WHERE id=?');
  $st->execute([$uid]);
  $row = $st->fetch();
  if (!$row || !password_verify($b['current_password'], $row['pass_hash'])) {
    json_out(['error'=>'Current password is incorrect.'], 400);
  }
  $newHash = password_hash($b['new_password'], PASSWORD_DEFAULT);
  db()->prepare('UPDATE users SET pass_hash=? WHERE id=?')->execute([$newHash, $uid]);
  log_user_activity($uid, 'password_change', 'Password changed successfully');
  json_out(['updated'=>true]);
}
case 'activity_log_list': {
  $filter = $_GET['filter'] ?? '';
  $limit = min(100, max(1, (int)($_GET['limit'] ?? 50)));
  if ($filter !== '') {
    $st = db()->prepare('SELECT * FROM activity_logs WHERE user_id=? AND action LIKE ? ORDER BY id DESC LIMIT ' . $limit);
    $st->execute([$uid, '%' . $filter . '%']);
  } else {
    $st = db()->prepare('SELECT * FROM activity_logs WHERE user_id=? ORDER BY id DESC LIMIT ' . $limit);
    $st->execute([$uid]);
  }
  json_out(['logs'=>$st->fetchAll()]);
}
case 'user_data_export': {
  $st1 = db()->prepare('SELECT entry_date, data, overall_pct, sleep_pct, study_minutes, reflection_pct, mind_pct, intellect_pct, shift_pct FROM daily_entries WHERE user_id=? ORDER BY entry_date');
  $st1->execute([$uid]);
  $entries = $st1->fetchAll();
  foreach ($entries as &$e) { $e['data'] = json_decode($e['data'], true); }

  $st2 = db()->prepare('SELECT chart_date, param_scores, g_sattva, g_rajas, g_tamas, note FROM personality_charts WHERE user_id=? ORDER BY chart_date');
  $st2->execute([$uid]);
  $charts = $st2->fetchAll();
  foreach ($charts as &$c) { $c['param_scores'] = json_decode($c['param_scores'], true); }

  $st3 = db()->prepare('SELECT entry_date, trigger_tag, situation, depth, recovery_minutes, resolution FROM ladder_incidents WHERE user_id=? ORDER BY entry_date');
  $st3->execute([$uid]);
  $incidents = $st3->fetchAll();

  json_out([
    'exported_at' => date('Y-m-d H:i:s'),
    'user' => ['id'=>$uid, 'username'=>$u['username']],
    'entries' => $entries,
    'personality_charts' => $charts,
    'ladder_incidents' => $incidents
  ]);
}

default: json_out(['error'=>'unknown action'], 404);
}

} catch (\Throwable $e) {
  // Never let a raw PHP error page reach the frontend — that's not valid
  // JSON, so the JS side sees it as a mysterious silent failure. Common
  // real cause: a table is missing a column because a schema update
  // (e.g. app/install/migrate_personality.php) hasn't been run yet.
  error_log('[api.php] ' . $action . ': ' . $e->getMessage());
  json_out(['error' => 'Server error while processing "' . $action . '". If this keeps happening, the database likely needs the latest migration applied (see app/install/).'], 500);
}
