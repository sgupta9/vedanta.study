<?php
/* ============================================================
   ONE-TIME MIGRATION — only needed if your database already has
   the OLD personality_charts table (7 separate 0-100 columns).
   Visit this file once, then delete it along with /app/install/.

   This rebuilds personality_charts with the new structure and
   preserves any existing rows, best-effort (old single 0-100
   scores become a 50/50 split placeholder you can re-tag).
============================================================ */
require_once __DIR__ . '/../config.php';

$pdo = new PDO('mysql:host='.DB_HOST.';dbname='.DB_NAME.';charset=utf8mb4', DB_USER, DB_PASS,
  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

$msg = [];

// Does the OLD column layout exist?
$cols = $pdo->query("SHOW COLUMNS FROM personality_charts")->fetchAll(PDO::FETCH_COLUMN);
$hasOld = in_array('p_jnana', $cols, true);
$hasNew = in_array('param_scores', $cols, true);

if ($hasNew) {
  $msg[] = 'personality_charts already uses the new structure — nothing to do.';
} elseif (!$hasOld) {
  $msg[] = 'personality_charts table not found in old or new shape — run install.php first.';
} else {
  $pdo->beginTransaction();
  try {
    $pdo->exec('ALTER TABLE personality_charts ADD COLUMN param_scores JSON NULL AFTER chart_date');
    $rows = $pdo->query('SELECT id, p_jnana, p_karma, p_karta, p_buddhi, p_dhriti, p_sukha, p_tyaga FROM personality_charts')->fetchAll();
    $upd = $pdo->prepare('UPDATE personality_charts SET param_scores = ? WHERE id = ?');
    $keys = ['jnana','karma','karta','buddhi','dhriti','sukha','tyaga'];
    foreach ($rows as $r) {
      $scores = [];
      foreach ($keys as $k) {
        // best-effort placeholder: old 0-100 score becomes an approximate
        // sattva-leaning split summing to 10; the person can re-tag properly.
        $old = (int)$r['p_' . $k];
        $s = (int)round($old / 100 * 10);
        $rem = 10 - $s;
        $scores[$k] = ['s'=>$s, 'r'=>(int)round($rem/2), 't'=>$rem - (int)round($rem/2)];
      }
      $upd->execute([json_encode($scores), $r['id']]);
    }
    $pdo->exec('ALTER TABLE personality_charts
      DROP COLUMN p_jnana, DROP COLUMN p_karma, DROP COLUMN p_karta, DROP COLUMN p_buddhi,
      DROP COLUMN p_dhriti, DROP COLUMN p_sukha, DROP COLUMN p_tyaga');
    $pdo->exec('ALTER TABLE personality_charts MODIFY param_scores JSON NOT NULL');
    $pdo->commit();
    $msg[] = 'Migrated ' . count($rows) . ' existing personality chart row(s) to the new structure.';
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
<h2 style="margin-bottom:12px">Personality chart migration</h2>
<?php foreach ($msg as $m) echo "<p class='pill-note'>".htmlspecialchars($m)."</p>"; ?>
<p style="margin-top:16px"><a href="../index.php" style="color:var(--accent)">Open the app →</a></p>
</div></main></body></html>
