<?php
/* ============================================================
   Sopānam — shared bootstrap
============================================================ */
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/security.php';

/* Hardened session: HttpOnly + Secure + SameSite, strict mode,
   periodic id rotation and UA binding. Replaces the bare session_start(). */
sec_session_boot();

/* Never leak stack traces / DB errors to the browser in production. */
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

function db(): PDO {
  static $pdo = null;
  if ($pdo === null) {
    $pdo = new PDO(
      'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
      DB_USER, DB_PASS,
      [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
       PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
    );
    try { $pdo->exec("SET time_zone = '+05:30'"); } catch (\Throwable $e) {}
  }
  ensure_security_schema($pdo);
  return $pdo;
}

function ensure_security_schema(PDO $pdo): void {
  static $ensured = false;
  if ($ensured) return;
  $ensured = true;
  try {
    $pdo->exec("CREATE TABLE IF NOT EXISTS activity_logs (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      user_id INT UNSIGNED NOT NULL,
      action VARCHAR(64) NOT NULL,
      details TEXT NULL,
      ip_address VARCHAR(45) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_user_act (user_id, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    $cols = $pdo->query("SHOW COLUMNS FROM users")->fetchAll(PDO::FETCH_COLUMN);
    if (!in_array('full_name', $cols, true)) {
      $pdo->exec("ALTER TABLE users ADD COLUMN full_name VARCHAR(100) DEFAULT NULL");
    }
    if (!in_array('reminder_time', $cols, true)) {
      $pdo->exec("ALTER TABLE users ADD COLUMN reminder_time VARCHAR(10) DEFAULT '21:00'");
    }
    if (!in_array('default_pers_view', $cols, true)) {
      $pdo->exec("ALTER TABLE users ADD COLUMN default_pers_view VARCHAR(30) DEFAULT 'v_donut'");
    }
    // Same self-healing pattern for the email-verification columns added in
    // v18 — these previously only got added by a *manual*, one-time visit
    // to app/install/migrate_email_verification.php. Any database that
    // predates v18 and never had that page run was missing them entirely,
    // which made every new registration's INSERT throw (register.php lists
    // these columns explicitly) and land on "Something went wrong creating
    // the account" — silently, since only error_log() saw the real reason.
    if (!in_array('email_verified', $cols, true)) {
      $pdo->exec("ALTER TABLE users
        ADD COLUMN email_verified TINYINT(1) NOT NULL DEFAULT 0 AFTER quest_start_date,
        ADD COLUMN verify_token CHAR(64) DEFAULT NULL AFTER email_verified,
        ADD COLUMN verify_token_expires DATETIME DEFAULT NULL AFTER verify_token");
      // Existing accounts never went through this gate — grandfather them
      // in as verified so nobody who could already sign in gets locked out.
      $pdo->exec("UPDATE users SET email_verified = 1");
    }
  } catch (Throwable $e) {
    // Was silently swallowed before — a schema-heal failure here (e.g. the
    // DB user lacks ALTER privilege) previously surfaced only as a generic
    // "Something went wrong" on whatever page happened to need the missing
    // column, with zero trace of why. Log it so that's diagnosable.
    error_log('ensure_security_schema failed: ' . $e->getMessage());
  }
}

function log_user_activity(int $uid, string $action, ?string $details = null): void {
  try {
    $ip = $_SERVER['REMOTE_ADDR'] ?? null;
    db()->prepare('INSERT INTO activity_logs (user_id, action, details, ip_address) VALUES (?,?,?,?)')
      ->execute([$uid, $action, $details, $ip]);
  } catch (Throwable $e) {}
}

/* ── Auth ─────────────────────────────────────────────────── */
function current_user(): ?array { return $_SESSION['user'] ?? null; }
function require_login(): array {
  $u = current_user();
  if (!$u) {
    // AJAX callers must get JSON, never an HTML login page — otherwise
    // r.json() fails silently on the client with no visible error.
    if (is_ajax()) json_out(['error' => 'auth', 'message' => 'Session expired.'], 401);
    header('Location: index.html');
    exit;
  }
  return $u;
}
function json_out($data, int $code = 200): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}

/* ── Scoring ──────────────────────────────────────────────── */
function feel_score(?string $v, array $map, int $default = 0): int {
  return $map[$v] ?? $default;
}

function compute_scores(array $d): array {
  $sleepFeel = feel_score($d['sleep_feel'] ?? null,
    ['relaxed'=>100,'okay'=>75,'not_good'=>50,'tired'=>35,'drowsy'=>25]);
  $dur = (float)($d['sleep_duration'] ?? 0);
  $durScore = $dur > 0 ? max(0, 100 - abs($dur - 7.5) * 20) : 0;
  $sleep = ($sleepFeel && $durScore) ? (int)round($sleepFeel*0.6 + $durScore*0.4)
         : (int)max($sleepFeel, $durScore);

  $studyMin  = (int)($d['study_minutes'] ?? 0);
  $reflMin   = (int)($d['reflection_minutes'] ?? 0);
  $total     = $studyMin + $reflMin;
  $reflShare = $total > 0 ? (int)round($reflMin / $total * 100) : 0;
  $studyFeel = feel_score($d['study_feel'] ?? null,
    ['satisfied'=>100,'okay'=>75,'could_be_better'=>55,'not_good'=>35,'not_done'=>0]);
  $reflection = $total === 0 ? 0
    : (int)round(min(100, ($reflShare >= 60 ? 100 : $reflShare / 60 * 100) * 0.6 + $studyFeel * 0.4));

  $inv = fn($k) => isset($d[$k]) ? 100 - (int)$d[$k] : null;
  $mindParts = array_filter([
    $inv('mind_worry'), $inv('mind_anxiety'), $inv('mind_excitement'), $inv('mind_stress'),
    isset($d['mind_ideal_pct']) ? (int)$d['mind_ideal_pct'] : null,
    $inv('mind_negative_pct'),
    isset($d['mind_positive_pct']) ? (int)$d['mind_positive_pct'] : null,
  ], fn($v) => $v !== null);
  $mind = $mindParts ? (int)round(array_sum($mindParts) / count($mindParts)) : 0;

  $iParts = array_filter([
    $d['int_conscious'] ?? null, $d['int_ideal'] ?? null,
    $d['int_equanimity'] ?? null, $d['int_selfcontrol'] ?? null,
  ], fn($v) => $v !== null && $v !== '');
  $intellect = $iParts ? (int)round(array_sum(array_map('intval',$iParts)) / count($iParts)) : 0;

  $shift = (int)($d['sp_shift'] ?? 0);
  $peace = (int)($d['sp_peace'] ?? 0);
  $spiritual = ($shift || $peace) ? (int)round(($shift + $peace) / 2) : 0;

  $body = feel_score($d['body_feel'] ?? null, ['good'=>100,'okay'=>70,'tired'=>40,'not_done'=>0]);

  // Action-source split: svadharma / kama / avoidance (should sum ~100)
  $svad = (int)($d['action_svadharma'] ?? 0);
  $kama = (int)($d['action_kama'] ?? 0);
  $avoid = (int)($d['action_avoidance'] ?? 0);

  $w = [];
  if ($sleep)      $w[] = [$sleep, 1];
  if ($body)       $w[] = [$body, 1];
  if ($reflection) $w[] = [$reflection, 1.5];
  if ($mind)       $w[] = [$mind, 2];
  if ($intellect)  $w[] = [$intellect, 2];
  if ($spiritual)  $w[] = [$spiritual, 2];
  $overall = 0;
  if ($w) {
    $num = 0; $den = 0;
    foreach ($w as [$v,$wt]) { $num += $v*$wt; $den += $wt; }
    $overall = (int)round($num/$den);
  }

  return [
    'sleep_pct'      => $sleep,
    'study_minutes'  => $studyMin,
    'reflection_pct' => $reflection,
    'mind_pct'       => $mind,
    'intellect_pct'  => $intellect,
    'shift_pct'      => $shift,
    'overall_pct'    => $overall,
    'svadharma_pct'  => $svad,
    'kama_pct'       => $kama,
    'avoidance_pct'  => $avoid,
  ];
}

/* ── Streaks, levels, badges ──────────────────────────────── */
function get_streaks(int $uid, string $questStart): array {
  $rows = db()->prepare("SELECT entry_date FROM daily_entries WHERE user_id=? ORDER BY entry_date");
  $rows->execute([$uid]);
  $dates = array_column($rows->fetchAll(), 'entry_date');
  $set = array_flip($dates);
  $cur = 0; $d = new DateTime('today');
  if (!isset($set[$d->format('Y-m-d')])) $d->modify('-1 day');
  while (isset($set[$d->format('Y-m-d')])) { $cur++; $d->modify('-1 day'); }
  $longest = 0; $run = 0; $prev = null;
  foreach ($dates as $ds) {
    if ($prev !== null && (new DateTime($prev))->modify('+1 day')->format('Y-m-d') === $ds) $run++;
    else $run = 1;
    $longest = max($longest, $run);
    $prev = $ds;
  }
  // day_n is the RAW elapsed day count, uncapped — it keeps growing past 366
  // so levels (capped display-side, not here), milestones, and the practice
  // profile can all tell how long someone has actually been on the path.
  // cycle/cycle_day are the wrapped values for "Day X of 366"-style display.
  $dayN = max(1, (new DateTime($questStart))->diff(new DateTime('today'))->days + 1);
  $cycle = (int)floor(($dayN - 1) / QUEST_LENGTH) + 1;
  $cycleDay = (($dayN - 1) % QUEST_LENGTH) + 1;
  return ['current'=>$cur, 'longest'=>$longest, 'total_entries'=>count($dates),
          'day_n'=>$dayN, 'cycle'=>$cycle, 'cycle_day'=>$cycleDay];
}

const LEVELS = [
  ["Ārambhika","\u{1F331}",1,"Beginner — first steps on the path"],       // seedling
  ["Sādhaka","\u{1F33F}",31,"Practitioner — the discipline is taking root"],
  ["Yogī","\u{2694}\u{FE0F}",91,"United — steady in practice and self-observation"],
  ["Vivekī","\u{1F3F5}\u{FE0F}",181,"Discerning — clarity between eternal and fleeting"],
  ["Vairāgī","\u{2728}",271,"Dispassionate — the world's grip has loosened"],
  ["Jñānī","\u{1F3C6}",365,"Knower — abiding in steady wisdom"],
];
const BADGES = [
  ["Saptāha Siddhi","\u{1F3C5}","Seven unbroken days of sādhanā",7],
  ["Pakṣa Dīpti","\u{1F525}","Fourteen days of steady flame",14],
  ["Māsa Pūrṇatā","\u{2B50}","A full month of practice completed",30],
  ["Dvi-Māsa Dṛḍhatā","\u{1F4AB}","Sixty days of inner steadiness",60],
  ["Tri-Māsa Udaya","\u{2694}\u{FE0F}","Quarter year — Yogī level unlocked",90],
  ["Sthira Ātma","\u{1F6E1}\u{FE0F}","A hundred and twenty days of resolve",120],
  ["Ardha Varṣa","\u{1F3F5}\u{FE0F}","Half a year of discernment and growth",180],
  ["Prakāśa Mārga","\u{2728}","Nine months — dispassion deepens",270],
  ["Pūrṇatā","\u{1F3C6}","365 days — the quest year complete",365],
];

/* ── Help content registry (shown via the i-buttons) ─────── */
const HELP = [
  'thought' => ['title'=>'Thought for the Day',
    'body'=>'A sequential 366-day curriculum drawn from the Vedānta Treatise, Bhagavad Gītā and companion texts — beginning with the basics of acquisition and enjoyment and culminating in the indicative definitions of Brahman. Your Day 1 began the day you started; the app advances one thought per day automatically, and you may browse freely with the arrows without disturbing your place.'],
  'disciplines' => ['title'=>'Daily Disciplines',
    'body'=>'Sleep, study and reflection are the ground of sādhanā — without a rested body and a settled morning, the mind has little chance of turning inward later in the day. The 40:60 study-to-reflection ratio is deliberate: reading without reflecting rarely changes anything; reflection is where knowledge is digested into understanding.'],
  'body' => ['title'=>'Body',
    'body'=>'The body cannot act on its own — every action is driven by the mind\'s emotion or the intellect\'s discrimination. Tracking the body simply keeps this instrument fit for practice; it is not where the real work happens, only where it is expressed.'],
  'mind' => ['title'=>'Mind — State & Control',
    'body'=>'The mind is the seat of desire, likes and dislikes. Its nature is restless and outward-flowing; spiritual practice does not silence it by force but reduces its agitation over time. Lower worry, anxiety and stress here are read as more control — not as suppression, but as fewer disturbances arising in the first place.'],
  'ladder' => ['title'=>'Ladder of Fall',
    'body'=>'From Gītā 2.62–63: dwelling on an object breeds attachment; attachment breeds desire; desire, when obstructed, breeds anger; anger clouds judgement; and clouded judgement leads to a fall from discrimination. Logging where an incident took you on this ladder — and how quickly you climbed back to equanimity — is a more honest measure of attachment than rating "how attached" you felt, since attachment itself distorts self-rating.'],
  'action_source' => ['title'=>'Source of Today\'s Action',
    'body'=>'Every action springs from one of three sources: svadharma (one\'s own duty, offered without clinging to the result), kāma (personal desire for gain, recognition or pleasure), or avoidance (tamasic inertia — duty postponed or dodged). Acting more from svadharma, repeatedly, is what actually causes desires to shrink over time — this is the lever, while the Ladder of Fall above shows the effect.'],
  'intellect' => ['title'=>'Intellect',
    'body'=>'The intellect discriminates, judges and decides — its subtle application (thinking transcendentally) cannot be developed like a skill; it is regained by clearing the dirt of desire that obscures it. These sliders track how consciously, and how ideal-directed, your intellect actually governed the day\'s choices.'],
  'spiritual' => ['title'=>'Spiritual — Shift of Focus',
    'body'=>'"As you think, so you become." The one constant across all spiritual disciplines is the deliberate shift of thought from the terrestrial to the transcendental. This section tracks how much of the day your attention actually turned inward, and by what means.'],
  'personality' => ['title'=>'Personality Chart — Gītā XVIII',
    'body'=>'The Gītā\'s sevenfold analysis (knowledge, action, the actor, intellect, steadfastness, happiness, renunciation) reveals which guṇa is presently dominant in you. For each of the seven, split 10 points across Sattvik / Rajasik / Tamasik — however that quality showed up in you this month. Your overall guṇa proportion is then worked out automatically: each guṇa\'s seven scores are averaged and multiplied by ten, giving three percentages that sum to 100. Rated monthly rather than daily, since these are dispositional tendencies, not daily events — the guṇa trend over months is the single most legible sign of whether you are actually changing.'],
  'guna' => ['title'=>'The Three Guṇas',
    'body'=>'Sattva (clarity, harmony), Rajas (activity, restlessness) and Tamas (inertia, dullness) are the three qualities of nature that colour every thought and action. "Those established in sattva move upward; the rājasika remain in the middle; the tāmasika go downward" (BG 14.18). Watching this proportion drift over months, not days, is the clearest evidence of real transformation.'],
  'purushartha' => ['title'=>'Puruṣārtha — the Four Aims',
    'body'=>'Dharma, Artha, Kāma and Mokṣa are the four traditional aims of life. Everyone pursues all four; what matters is not which you chase but whether Artha and Kāma are dharma-regulated or ego-driven, and whether Mokṣa\'s share slowly grows as the others give way. Rated only quarterly or half-yearly — this is a slow compass, not a daily gauge.'],
  'catushtaya' => ['title'=>'Sādhana Catuṣṭaya — the Four Qualifications',
    'body'=>'The Vivekacūḍāmaṇi\'s own instrument for gauging readiness on the path: viveka (discrimination), vairāgya (dispassion), the sixfold wealth (śama, dama, uparati, titikṣā, śraddhā, samādhāna), and mumukṣutva (the actual intensity of one\'s longing for liberation). This is the tradition\'s purpose-built progress framework — more diagnostic than any ad-hoc list of virtues.'],
  'ladder_review' => ['title'=>'Vāsanā Ledger',
    'body'=>'The same triggers tend to recur — traffic, criticism, a particular relationship. This ledger groups your Ladder-of-Fall incidents by trigger so you can see, honestly, whether a given trigger is pulling you as far down the ladder as it once did, and whether your recovery is getting faster. That trend — not any single day — is the real evidence of loosening attachment.'],
  'reasoning' => ['title'=>'Clarity & Reasoning',
    'body'=>'When agitated, bored, or unsure of one\'s duty, the traditional method is not to be handed an answer but to reason one\'s way to clarity — śravaṇa (hearing) and manana (reflection). This page offers grounded questions and answers from the texts, organised by the concern they speak to, so you can think it through rather than be told what to think. It is a reflective aid, not a substitute for professional help in a genuine crisis.'],
  'achievements' => ['title'=>'Levels & Streaks',
    'body'=>'Levels and streaks measure consistency of practice, not closeness to Self-realisation — that cannot be gamified. They exist only to keep the discipline alive long enough for real change to occur. Judge your progress by the trends in guṇa and ladder-recovery, not by the badge on this page.'],
];
function help_json(): string { return json_encode(HELP, JSON_UNESCAPED_UNICODE); }

/* ── Page chrome ──────────────────────────────────────────── */
/* Shared nav icons — outline (unselected) / filled (selected) pairs, from
   the official Tabler Icons SVG set. The vendored tabler-icons.min.css
   webfont doesn't ship filled variants for home/chart-bar/clipboard-check,
   so these five are inlined instead of using the `ti` icon classes, and
   shared between the desktop top nav and the mobile floating bottom nav
   so both use the exact same icon set. */
function nav_icon(string $key, bool $filled): string {
  static $icons = [
    'home' => [
      'o' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l-2 0l9 -9l9 9l-2 0" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" /><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" /></svg>',
      'f' => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.707 2.293l9 9c.63 .63 .184 1.707 -.707 1.707h-1v6a3 3 0 0 1 -3 3h-1v-7a3 3 0 0 0 -2.824 -2.995l-.176 -.005h-2a3 3 0 0 0 -3 3v7h-1a3 3 0 0 1 -3 -3v-6h-1c-.89 0 -1.337 -1.077 -.707 -1.707l9 -9a1 1 0 0 1 1.414 0m.293 11.707a1 1 0 0 1 1 1v7h-4v-7a1 1 0 0 1 .883 -.993l.117 -.007z" /></svg>',
    ],
    'chart' => [
      'o' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18" /><path d="M7 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M12 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M10.16 10.62l2.34 2.88" /><path d="M15.088 13.328l2.837 -4.586" /></svg>',
      'f' => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 2a1 1 0 0 1 1 1v17h17a1 1 0 0 1 .993 .883l.007 .117a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-18a1 1 0 0 1 1 -1z" /><path d="M19 4a3 3 0 1 1 -.651 5.93l-2.002 3.202a3 3 0 1 1 -4.927 .337l-1.378 -1.655a3 3 0 1 1 1.538 -1.282l1.378 1.654a2.994 2.994 0 0 1 1.693 -.115l2.002 -3.203a3 3 0 0 1 2.347 -4.868z" /></svg>',
    ],
    'clipboard' => [
      'o' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" /><path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" /><path d="M9 14l2 2l4 -4" /></svg>',
      'f' => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.997 4.17a3 3 0 0 1 2.003 2.83v12a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 2.003 -2.83a4 4 0 0 0 3.997 3.83h4a4 4 0 0 0 3.98 -3.597zm-3.704 7.123l-3.293 3.292l-1.293 -1.292a1 1 0 1 0 -1.414 1.414l2 2a1 1 0 0 0 1.414 0l4 -4a1 1 0 0 0 -1.414 -1.414m-.293 -9.293a2 2 0 1 1 0 4h-4a2 2 0 1 1 0 -4z" /></svg>',
    ],
    'bulb' => [
      'o' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" /><path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" /><path d="M9.7 17l4.6 0" /></svg>',
      'f' => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 11a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z" /><path d="M12 2a1 1 0 0 1 .993 .883l.007 .117v1a1 1 0 0 1 -1.993 .117l-.007 -.117v-1a1 1 0 0 1 1 -1z" /><path d="M21 11a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z" /><path d="M4.893 4.893a1 1 0 0 1 1.32 -.083l.094 .083l.7 .7a1 1 0 0 1 -1.32 1.497l-.094 -.083l-.7 -.7a1 1 0 0 1 0 -1.414z" /><path d="M17.693 4.893a1 1 0 0 1 1.497 1.32l-.083 .094l-.7 .7a1 1 0 0 1 -1.497 -1.32l.083 -.094l.7 -.7z" /><path d="M14 18a1 1 0 0 1 1 1a3 3 0 0 1 -6 0a1 1 0 0 1 .883 -.993l.117 -.007h4z" /><path d="M12 6a6 6 0 0 1 3.6 10.8a1 1 0 0 1 -.471 .192l-.129 .008h-6a1 1 0 0 1 -.6 -.2a6 6 0 0 1 3.6 -10.8z" /></svg>',
    ],
    'award' => [
      'o' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" /><path d="M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889" /><path d="M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889" /></svg>',
      'f' => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.496 13.983l1.966 3.406a1.001 1.001 0 0 1 -.705 1.488l-.113 .011l-.112 -.001l-2.933 -.19l-1.303 2.636a1.001 1.001 0 0 1 -1.608 .26l-.082 -.094l-.072 -.11l-1.968 -3.407a8.994 8.994 0 0 0 6.93 -3.999z" /><path d="M11.43 17.982l-1.966 3.408a1.001 1.001 0 0 1 -1.622 .157l-.076 -.1l-.064 -.114l-1.304 -2.635l-2.931 .19a1.001 1.001 0 0 1 -1.022 -1.29l.04 -.107l.05 -.1l1.968 -3.409a8.994 8.994 0 0 0 6.927 4.001z" /><path d="M12 2l.24 .004a7 7 0 0 1 6.76 6.996l-.003 .193l-.007 .192l-.018 .245l-.026 .242l-.024 .178a6.985 6.985 0 0 1 -.317 1.268l-.116 .308l-.153 .348a7.001 7.001 0 0 1 -12.688 -.028l-.13 -.297l-.052 -.133l-.08 -.217l-.095 -.294a6.96 6.96 0 0 1 -.093 -.344l-.06 -.271l-.049 -.271l-.02 -.139l-.039 -.323l-.024 -.365l-.006 -.292a7 7 0 0 1 6.76 -6.996l.24 -.004z" /></svg>',
    ],
  ];
  return $icons[$key][$filled ? 'f' : 'o'] ?? '';
}

function page_head(string $title, string $active): void {
  global $CURRENT_PAGE_ACTIVE;
  $CURRENT_PAGE_ACTIVE = $active;
  $u = current_user();
  $fullName = trim($u['full_name'] ?? '');
  $needsVerifyBanner = false;
  if (!empty($u['id'])) {
    try {
      $st = db()->prepare('SELECT full_name, username, email, email_verified FROM users WHERE id=?');
      $st->execute([$u['id']]);
      $row = $st->fetch();
      if ($row) {
        if (!$fullName && !empty($row['full_name'])) {
          $fullName = trim($row['full_name']);
          $_SESSION['user']['full_name'] = $fullName;
        }
        $_SESSION['user']['email_verified'] = (int)$row['email_verified'];
        $needsVerifyBanner = !empty($row['email']) && (int)$row['email_verified'] === 0;
      }
    } catch (\Throwable $e) {}
  }
  $name = htmlspecialchars($fullName ?: ($u['username'] ?? ''));
  $appName = APP_NAME;
  $appVer  = APP_VERSION;
  $v = ASSET_VERSION;
  // SVG icon strings used in the header
  $svgSun     = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>';
  $svgMoon    = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  $svgLogout  = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
  echo <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#7D562D">
<title>{$title} · {$appName}</title>
<link rel="icon" type="image/png" href="../common/favicon/favicon-96x96.png?v={$v}" sizes="96x96">
<link rel="shortcut icon" href="../common/favicon/favicon.ico?v={$v}">
<link rel="apple-touch-icon" sizes="180x180" href="../common/favicon/apple-touch-icon.png?v={$v}">
<meta name="apple-mobile-web-app-title" content="Vedanta Study">
<link rel="manifest" href="../common/favicon/app.webmanifest">
<meta name="view-transition" content="same-origin">
<link rel="stylesheet" href="../common/css/tabler.min.css?v={$v}">
<link rel="stylesheet" href="../common/css/tabler-icons.min.css?v={$v}">
<link rel="stylesheet" href="../common/css/styles.css?v={$v}">
<link rel="stylesheet" href="../common/css/app.css?v={$v}">
<link rel="stylesheet" href="../common/css/cookieconsent.css?v={$v}">
<script src="../common/js/tabler.min.js?v={$v}"></script>
<script src="../common/js/chart.umd.min.js?v={$v}"></script>
<script src="../common/js/cookieconsent.umd.js?v={$v}"></script>
<script src="../common/js/cookieconsent-init.js?v={$v}"></script>
<script src="../common/js/app.js?v={$v}"></script>
<script>
/* Apply theme (System Default, Light, Dark) BEFORE page renders — prevents flash of wrong theme. */
(function(){
  var t = localStorage.getItem('spTheme') || (localStorage.getItem('spDark') === '1' ? 'dark' : localStorage.getItem('spDark') === '0' ? 'light' : 'system');
  var isDark = t === 'dark' || (t === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (isDark) document.documentElement.classList.add('dark-mode');
  else document.documentElement.classList.remove('dark-mode');
})();
</script>
<style>
.section-title-row{display:flex!important;align-items:center;gap:8px;flex-wrap:wrap}
.section-title-row h2,.section-title-row h3,.section-title-row h4{margin:0}
.ibtn{display:inline-grid!important;place-items:center;width:22px;height:22px;min-width:22px;
  border-radius:50%;border:1px solid var(--border);color:var(--text-muted);
  background:var(--bg-card);flex-shrink:0;line-height:1;padding:0;cursor:pointer}
.app-modal-overlay{display:none}
.app-modal-overlay.open{display:flex!important}
.app-nav-account{display:none}
@media(max-width:860px){
  .app-nav-account{display:flex!important;align-items:center;justify-content:space-between;
    gap:10px;margin-top:8px;padding-top:12px;border-top:1px solid var(--border-light)}
  .app-nav-account .who{font-size:0.82rem;color:var(--text-muted)}
  .app-nav-signout{padding:8px 16px;border-radius:10px;font-size:0.85rem;
    font-weight:600;color:var(--accent-dark);background:var(--accent-light);display:inline-flex;align-items:center;gap:5px}
}
</style>
</head>
<body class="app-body">
<header class="app-header">
  <a class="app-logo" href="index.php"><span class="mark"><i class="ti ti-leaf"></i></span> {$appName}</a>
  <nav class="app-nav" id="appNav">
HTML;
  // Reordered nav: Today, Progress, Reviews, Clarity, Levels — icon + label
  // pills, using the same filled/outline SVG set as the mobile bottom nav.
  $links = [
    'index.php'        => ['Today',    'home'],
    'progress.php'     => ['Progress', 'chart'],
    'reviews.php'      => ['Reviews',  'clipboard'],
    'reasoning.php'    => ['Clarity',  'bulb'],
    'achievements.php' => ['Levels',   'award'],
  ];
  foreach ($links as $href=>[$label, $iconKey]) {
    $isActive = $active === $label;
    $cls = $isActive ? 'active' : '';
    $iconHtml = nav_icon($iconKey, $isActive);
    echo "<a class=\"$cls\" href=\"$href\"><span class=\"app-nav-icon\">$iconHtml</span><span>$label</span></a>";
  }
  echo "<div class=\"app-nav-account\">"
     . "<span class=\"who\">Signed in as <strong>{$name}</strong> · <a href=\"version.php\">v{$appVer}</a></span>"
     . "<a class=\"app-nav-signout app-nav-profile\" href=\"profile.php\"><i class=\"ti ti-user\" aria-hidden=\"true\"></i> Profile</a>"
     . "<a class=\"app-nav-signout\" href=\"auth/logout.php\">{$svgLogout} Sign out</a></div>";
  echo <<<HTML
  </nav>
  <div class="app-header-right">
    <button id="globalDarkToggle" class="icon-btn dark-toggle" onclick="toggleDarkMode()" title="Toggle theme" aria-label="Toggle dark mode">
      <span class="icon-sun">{$svgSun}</span>
      <span class="icon-moon">{$svgMoon}</span>
    </button>
    <div class="hdr-user">
      <a href="profile.php" style="color:inherit;font-weight:600;display:inline-flex;align-items:center;gap:4px" title="Account Settings & Profile">
        <i class="ti ti-user" style="font-size:0.95rem"></i> {$name}
      </a>
      · <a href="version.php" style="color:var(--text-light);font-size:0.78rem" title="Version History">v{$appVer}</a>
      · <a href="auth/logout.php">{$svgLogout}Sign out</a>
    </div>
    <button class="app-menu-toggle" onclick="document.getElementById('appNav').classList.toggle('open')" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
<main class="app-main">
HTML;
  if ($needsVerifyBanner) {
    $verifyMsg = [
      'sent'        => ['ok',  'Verification email sent — check your inbox.'],
      'already'     => ['ok',  'That email is already verified.'],
      'ratelimited' => ['err', 'Too many resend attempts — please wait a while and try again.'],
      'noemail'     => ['err', 'No email is on file for this account.'],
    ][$_GET['verify'] ?? ''] ?? null;
    echo '<div class="verify-banner">'
       . '<i class="ti ti-mail-exclamation" style="font-size:1.1rem"></i>'
       . '<span>Please verify your email to secure your account.</span>'
       . '<form method="POST" action="auth/resend-verify.php" style="display:inline">'
       . csrf_field()
       . '<button type="submit" class="btn-ghost btn-sm">Resend email</button>'
       . '</form>'
       . ($verifyMsg ? '<span class="verify-banner-msg verify-banner-' . $verifyMsg[0] . '">' . htmlspecialchars($verifyMsg[1]) . '</span>' : '')
       . '</div>';
  }
}
function page_foot(): void {
  global $CURRENT_PAGE_ACTIVE;
  $activeTab = $CURRENT_PAGE_ACTIVE ?? '';
  $help = help_json();
  $bnavLinks = [
    ['index.php','Today','home'],
    ['progress.php','Progress','chart'],
    ['reviews.php','Reviews','clipboard'],
    ['reasoning.php','Clarity','bulb'],
    ['achievements.php','Levels','award'],
  ];
  $bnavHtml = '';
  foreach ($bnavLinks as [$href, $lbl, $iconKey]) {
    $isActive = $activeTab === $lbl;
    $act = $isActive ? ' active' : '';
    $iconHtml = nav_icon($iconKey, $isActive);
    $bnavHtml .= "<a href=\"$href\" class=\"bnav-item$act\"><span class=\"bnav-icon\">$iconHtml</span><span class=\"bnav-label\">$lbl</span></a>";
  }
  echo <<<HTML
</main>

<!-- Help modal -->
<div class="app-modal-overlay" id="helpModal">
  <div class="app-modal" style="max-width:520px">
    <button class="close" onclick="closeModal('helpModal')">×</button>
    <h3 id="helpTitle"></h3>
    <p id="helpBody" style="margin-top:10px;color:var(--text-muted);line-height:1.7"></p>
  </div>
</div>

<!-- Ladder of Fall explainer -->
<div class="app-modal-overlay" id="ladderInfoModal">
  <div class="app-modal" style="max-width:640px">
    <button class="close" onclick="closeModal('ladderInfoModal')">×</button>
    <h3>The Ladder of Fall</h3>
    <p class="card-sub">Bhagavad Gītā 2.62–63</p>
    <div id="ladderInfoBody" class="ladder-info-body"></div>
  </div>
</div>

<!-- Mobile bottom navigation -->
<div class="bottom-nav">
  <nav>
    {$bnavHtml}
  </nav>
</div>

<script>const HELP_CONTENT = {$help};
function showHelp(key){
  const h = HELP_CONTENT[key]; if(!h) return;
  document.getElementById('helpTitle').textContent = h.title;
  document.getElementById('helpBody').textContent = h.body;
  openModal('helpModal');
}
// Cookie consent + the "Manage Preferences" / "Accept" / "Reject" actions
// live in common/js/app.js (loadGoogleAnalytics) and
// common/js/cookieconsent-init.js (window.openCookieSettings, backed by the
// real CookieConsent v3 popup) — this used to have its own competing copies
// of both, loaded after those scripts, silently overriding
// openCookieSettings() to just redirect to cookie-policy.php instead of
// opening the preferences modal. Removed rather than kept in sync.

function togglePasswordVisibility(btn){
  if(!btn)return;
  const wrap=btn.closest('.pwd-input-wrap')||btn.parentElement;
  if(!wrap)return;
  const inp=wrap.querySelector('input');
  if(!inp)return;
  const isPwd=inp.type==='password';
  inp.type=isPwd?'text':'password';
  const icon=btn.querySelector('i');
  if(icon){
    if(isPwd){
      icon.className=icon.className.replace('ti-eye','ti-eye-off').replace('fa-eye','fa-eye-slash');
      btn.setAttribute('aria-label','Hide password');
    } else {
      icon.className=icon.className.replace('ti-eye-off','ti-eye').replace('fa-eye-slash','fa-eye');
      btn.setAttribute('aria-label','Show password');
    }
  }
}

(function(){
  const page = location.pathname.split('/').pop() || 'index.php';
  document.querySelectorAll('.bnav-item').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();
</script>
<script src="../common/js/ladder-info.js?v={$av}"></script>
HTML;
}
function ibtn(string $key): string {
  $fn  = $key === 'ladder' ? 'showLadderInfo()' : "showHelp('$key')";
  $svg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  return "<button type=\"button\" class=\"ibtn\" onclick=\"$fn\" aria-label=\"About this section\" title=\"Learn more\">$svg</button>";
}
