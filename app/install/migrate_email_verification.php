<?php
/* ============================================================
   ONE-TIME MIGRATION — adds email verification columns to an
   existing `users` table (v18). Visit this file once, then
   delete it along with /app/install/.

   Existing accounts are marked as already verified — this gate
   only applies to new registrations from here on, so nobody who
   already has an account gets locked out.
============================================================ */
require_once __DIR__ . '/../config.php';

$pdo = new PDO('mysql:host='.DB_HOST.';dbname='.DB_NAME.';charset=utf8mb4', DB_USER, DB_PASS,
  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

$msg = [];
$cols = $pdo->query("SHOW COLUMNS FROM users")->fetchAll(PDO::FETCH_COLUMN);

if (in_array('email_verified', $cols, true)) {
  $msg[] = 'users table already has the email verification columns — nothing to do.';
} else {
  $pdo->beginTransaction();
  try {
    $pdo->exec("ALTER TABLE users
      ADD COLUMN email_verified TINYINT(1) NOT NULL DEFAULT 0 AFTER quest_start_date,
      ADD COLUMN verify_token CHAR(64) DEFAULT NULL AFTER email_verified,
      ADD COLUMN verify_token_expires DATETIME DEFAULT NULL AFTER verify_token");
    $n = $pdo->exec("UPDATE users SET email_verified = 1");
    $pdo->commit();
    $msg[] = "Added email verification columns and marked {$n} existing account(s) as already verified.";
  } catch (Exception $e) {
    $pdo->rollBack();
    $msg[] = 'Migration failed: ' . $e->getMessage();
  }
}
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Migrate · <?= APP_NAME ?></title>
<link rel="stylesheet" href="../../common/css/app.css"></head>
<body class="app-body"><main class="app-main" style="max-width:520px">
<div class="card" style="padding:28px">
<h2 style="margin-bottom:12px">Email verification migration</h2>
<?php foreach ($msg as $m) echo "<p class='pill-note'>".htmlspecialchars($m)."</p>"; ?>
<p style="margin-top:16px"><a href="../index.php" style="color:var(--accent)">Open the app →</a></p>
</div></main></body></html>
