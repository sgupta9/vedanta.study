<?php
/* ============================================================
   INSTALLER / REPAIR TOOL — safe to visit more than once.
   Every seed step uses INSERT IGNORE against a UNIQUE key, so
   re-running never duplicates data; it only fills in what's
   missing. Once thoughts + reasoning content both show their
   full counts below, delete this /app/install/ folder.
============================================================ */
require_once __DIR__ . '/../config.php';

$pdo = new PDO('mysql:host='.DB_HOST.';dbname='.DB_NAME.';charset=utf8mb4', DB_USER, DB_PASS,
  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

$msg = [];
$errors = [];

/* 1 · Schema */
$sql = file_get_contents(__DIR__ . '/schema.sql');
$sql = preg_replace('/^\s*--.*$/m', '', $sql);
foreach (array_filter(array_map('trim', explode(';', $sql))) as $stmt) {
  if ($stmt) $pdo->exec($stmt);
}
try {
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
} catch (Throwable $e) {}
$msg[] = 'Tables & columns created (or already present).';

/* 2 · Seed thoughts (ordinal 1..366) — always attempt; INSERT IGNORE is safe to repeat */
$thoughtsFile = __DIR__ . '/thoughts.json';
if (!file_exists($thoughtsFile)) {
  $errors[] = "thoughts.json not found at app/install/thoughts.json — this file must be uploaded before the Thought for the Day can work. Re-upload the full /app/install/ folder and reload this page.";
} else {
  $raw = file_get_contents($thoughtsFile);
  $data = json_decode($raw, true);
  if (!is_array($data)) {
    $errors[] = 'thoughts.json exists but could not be read as valid JSON (' . json_last_error_msg() . '). It may have been corrupted during upload — try re-uploading it in binary/FTP mode, not text mode.';
  } else {
    $ins = $pdo->prepare('INSERT IGNORE INTO thoughts
      (ordinal, month, day, theme, main_category, sub_category, topic, thought, reference)
      VALUES (?,?,?,?,?,?,?,?,?)');
    $n = 0;
    foreach ($data as $t) {
      if (empty($t['thought'])) continue;
      $ins->execute([$t['ordinal'],$t['month'],$t['day'],$t['theme'],$t['main_category'],
                     $t['sub_category'],$t['topic'],$t['thought'],$t['reference']]);
      $n++;
    }
    $total = (int)$pdo->query('SELECT COUNT(*) FROM thoughts')->fetchColumn();
    $msg[] = "Thoughts: file has $n entries, table now has $total rows." . ($total < 360 ? ' ⚠ expected 366 — see note below.' : '');
  }
}

/* 3 · Seed reasoning concepts + Q&A (from GD data) — always attempt */
$gdFile = __DIR__ . '/gd-data.json';
if (!file_exists($gdFile)) {
  $errors[] = "gd-data.json not found at app/install/gd-data.json — this file must be uploaded before the Clarity & Reasoning page can show anything. Re-upload the full /app/install/ folder and reload this page.";
} else {
  $raw = file_get_contents($gdFile);
  $gd = json_decode($raw, true);
  if (!is_array($gd) || empty($gd['entries'])) {
    $errors[] = 'gd-data.json exists but could not be read as valid JSON, or has no entries (' . json_last_error_msg() . '). Try re-uploading it in binary/FTP mode, not text mode.';
  } else {
    $insC = $pdo->prepare('INSERT IGNORE INTO reasoning_concepts (id,name,description,sort_order) VALUES (?,?,?,?)');
    $order = $gd['conceptOrder'] ?? [];
    foreach ($order as $i => $cid) {
      $insC->execute([$cid, $gd['conceptNames'][$cid] ?? $cid, $gd['conceptDesc'][$cid] ?? '', $i]);
    }
    $insQ = $pdo->prepare('INSERT IGNORE INTO reasoning_qa (id,concept_id,question,answer,tags,reference,sources) VALUES (?,?,?,?,?,?,?)');
    $n = 0;
    foreach ($gd['entries'] as $e) {
      $insQ->execute([$e['id'], $e['concept'] ?? null, $e['q'], $e['a'],
        json_encode($e['tags'] ?? [], JSON_UNESCAPED_UNICODE),
        $e['ref'] ?? null, json_encode($e['sources'] ?? [], JSON_UNESCAPED_UNICODE)]);
      $n++;
    }
    $totalC = (int)$pdo->query('SELECT COUNT(*) FROM reasoning_concepts')->fetchColumn();
    $totalQ = (int)$pdo->query('SELECT COUNT(*) FROM reasoning_qa')->fetchColumn();
    $msg[] = "Reasoning content: file has " . count($order) . " concepts / $n entries, table now has $totalC concepts / $totalQ entries."
      . ($totalQ < 350 ? ' ⚠ expected 358 — see note below.' : '');
  }
}

/* 4 · First user (only offered while no users exist) */
if (isset($_POST['username'], $_POST['password'])) {
  $u = trim($_POST['username']);
  $start = $_POST['quest_start'] ?: date('Y-m-d');
  $ins = $pdo->prepare('INSERT INTO users (username, pass_hash, quest_start_date) VALUES (?,?,?)');
  try {
    $ins->execute([$u, password_hash($_POST['password'], PASSWORD_DEFAULT), $start]);
    $msg[] = "User '$u' created, quest begins $start. You can sign in now.";
  } catch (Exception $e) {
    $msg[] = "Could not create user (maybe it exists already).";
  }
}
$users = (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();
$thoughtsTotal = (int)$pdo->query('SELECT COUNT(*) FROM thoughts')->fetchColumn();
$qaTotal = (int)$pdo->query('SELECT COUNT(*) FROM reasoning_qa')->fetchColumn();
$allGood = $errors === [] && $thoughtsTotal >= 360 && $qaTotal >= 350;
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Installer · <?= APP_NAME ?></title>
<link rel="stylesheet" href="../../common/css/app.css"></head>
<body class="app-body"><main class="app-main" style="max-width:560px">
<div class="card" style="padding:28px">
<h2 style="margin-bottom:12px"><?= APP_NAME ?> — Installer</h2>
<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:14px">
  Safe to revisit this page any time — it only fills in what's missing, never duplicates data.
</p>
<?php foreach ($msg as $m) echo "<p class='pill-note'>✔ ".htmlspecialchars($m)."</p>"; ?>
<?php foreach ($errors as $e) echo "<p class='form-error'>⚠ ".htmlspecialchars($e)."</p>"; ?>

<?php if ($users === 0): ?>
  <h3 style="margin:18px 0 8px">Create your account</h3>
  <form method="POST" class="form-stack">
    <input type="text" name="username" placeholder="Username" required>
    <input type="password" name="password" placeholder="Password" required minlength="6">
    <label style="font-size:0.85rem;color:var(--text-muted)">Quest start date (your personal Day 1)
      <input type="date" name="quest_start" value="<?= date('Y-m-d') ?>"></label>
    <button class="btn btn-accent" type="submit">Create user</button>
  </form>
<?php else: ?>
  <p style="margin-top:16px">Users exist: <?= $users ?>. <a href="../index.php" style="color:var(--accent)">Open the app →</a></p>
<?php endif; ?>

<?php if ($allGood): ?>
  <p style="margin-top:16px;color:#2E5B33;font-weight:600">Everything looks fully seeded. You can now delete the /app/install/ folder from the server.</p>
<?php else: ?>
  <p style="margin-top:16px;color:var(--rajas-color);font-weight:600">Not fully seeded yet — do not delete /app/install/ until thoughts and reasoning both reach their full counts (366 / 358). Reload this page after fixing any ⚠ warning above.</p>
<?php endif; ?>
</div></main></body></html>
