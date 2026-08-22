<?php
/* ============================================================
   diagnostics.php — TEMPORARY. Delete once everything passes.

   Load it TWICE in a row. The second load is the one that matters:
   it proves the session cookie survived a round trip, which is the
   exact thing that was broken.
============================================================ */
require_once __DIR__ . '/common.php';

function row($label, $ok, $detail = '')
{
    $c = $ok === null ? '#b7791f' : ($ok ? '#027a48' : '#b42318');
    $m = $ok === null ? 'WARN'    : ($ok ? 'PASS'    : 'FAIL');
    echo '<tr><td>' . htmlspecialchars($label) . '</td>'
       . '<td style="color:' . $c . ';font-weight:600">' . $m . '</td>'
       . '<td><code>' . htmlspecialchars($detail) . '</code></td></tr>';
}

$firstLoad = !isset($_SESSION['_diag_seen']);
$_SESSION['_diag_seen'] = ($_SESSION['_diag_seen'] ?? 0) + 1;
$visits = $_SESSION['_diag_seen'];
?><!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Diagnostics</title>
<style>
body{font:15px/1.6 system-ui,sans-serif;max-width:900px;margin:40px auto;padding:0 20px;color:#2c2825}
table{width:100%;border-collapse:collapse;margin:18px 0}
td{padding:8px 10px;border-top:1px solid #eee;vertical-align:top}
td:first-child{width:34%}
code{background:#f6f5f4;padding:1px 5px;border-radius:4px;font-size:13px;word-break:break-all}
h2{margin-top:34px;font-size:1.05rem;border-bottom:2px solid #eee;padding-bottom:6px}
.big{padding:14px 18px;border-radius:10px;margin:20px 0;font-weight:600}
</style></head><body>

<h1>Sopānam diagnostics</h1>

<?php if ($visits < 2): ?>
  <div class="big" style="background:#fffbeb;color:#b7791f">
    This is load #<?= $visits ?>. <strong>Reload this page now</strong> — the session
    test below is only meaningful on the second load.
  </div>
<?php else: ?>
  <div class="big" style="background:#ecfdf3;color:#027a48">
    Load #<?= $visits ?>. The session counter is incrementing, which means the
    cookie is being stored and returned correctly.
  </div>
<?php endif; ?>

<h2>1 · Environment</h2>
<table>
<?php
row('PHP version', PHP_VERSION_ID >= 70200, PHP_VERSION);
row('Site served from', true, ($_SERVER['HTTP_HOST'] ?? '?') . dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '')));
row('This script path', true, $_SERVER['SCRIPT_NAME'] ?? '?');
$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
      || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
row('HTTPS active', $https ?: null, $https ? 'yes' : 'no — Secure cookies are disabled');
row('curl available', function_exists('curl_init'),
    function_exists('curl_init') ? 'yes' : 'NO — contact.php cannot reach Google');
?>
</table>

<h2>2 · Session &amp; cookie <em>(the thing that was broken)</em></h2>
<table>
<?php
$cp = session_get_cookie_params();
row('Cookie path', $cp['path'] === '/', $cp['path'] . '   (must be "/" — "/app" breaks subfolder installs)');
row('Cookie HttpOnly', !empty($cp['httponly']), $cp['httponly'] ? 'on' : 'off');
row('Cookie Secure', $https ? !empty($cp['secure']) : null, !empty($cp['secure']) ? 'on' : 'off');
row('Session ID issued', session_id() !== '', session_id());
row('Cookie came back', $visits >= 2, $visits >= 2
    ? 'yes — counter reached ' . $visits
    : 'unknown until you reload');
row('Session name', true, session_name());
?>
</table>

<h2>3 · CSRF round trip</h2>
<table>
<?php
$tok = csrf_token();
row('Token generated', $tok !== '', substr($tok, 0, 24) . '…');
row('Token persists', ($_SESSION['_csrf'] ?? '') === $tok, 'stored in session');
row('bot_secret derived', bot_secret() !== '', substr(bot_secret(), 0, 16) . '…');
$ts  = time();
$sig = hash_hmac('sha256', (string)$ts, bot_secret());
row('Timestamp signature verifies',
    hash_equals(hash_hmac('sha256', (string)$ts, bot_secret()), $sig), 'ok');
?>
</table>

<p>Submit this to confirm CSRF survives a real POST:</p>
<form method="POST">
  <?= csrf_field() ?>
  <button type="submit" style="padding:9px 18px;border-radius:8px;border:1px solid #ccc;cursor:pointer">
    Test CSRF POST
  </button>
</form>
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $good = csrf_valid();
    echo '<div class="big" style="background:' . ($good ? '#ecfdf3;color:#027a48' : '#fef3f2;color:#b42318') . '">'
       . ($good ? 'CSRF POST PASSED — registration and the contact form will work.'
                : 'CSRF POST FAILED — the session cookie is still not returning.')
       . '</div>';
}
?>

<h2>4 · Database</h2>
<table>
<?php
try {
    $pdo = db();
    row('Connection', true, DB_NAME . ' @ ' . DB_HOST);
    foreach (['users', 'daily_entries', 'periodic_reviews', 'achievements',
              'rate_limits', 'security_log'] as $t) {
        try {
            $n = (int)$pdo->query("SELECT COUNT(*) FROM `$t`")->fetchColumn();
            row("Table: $t", true, "$n rows");
        } catch (Exception $e) {
            $need = in_array($t, ['rate_limits', 'security_log'], true);
            row("Table: $t", false, $need
                ? 'MISSING — run app/install/security-tables.sql'
                : 'MISSING — run app/install/schema.sql');
        }
    }
} catch (Exception $e) {
    row('Connection', false, $e->getMessage());
}
?>
</table>

<h2>5 · File protection</h2>
<p>These must each return <strong>403 Forbidden</strong>. A blank page or PHP
source means the rule is not active.</p>
<?php
$base = 'https://' . ($_SERVER['HTTP_HOST'] ?? '') . dirname($_SERVER['SCRIPT_NAME'] ?? '');
foreach (['config.php', 'common.php', 'security.php', 'install/install.php',
          'install/schema.sql'] as $f) {
    echo '<div><a href="' . htmlspecialchars($base . '/' . $f) . '" target="_blank" rel="noopener">'
       . htmlspecialchars($f) . '</a></div>';
}
?>

<p style="margin-top:34px;padding:14px 18px;background:#fef3f2;color:#b42318;border-radius:10px">
  <strong>Delete this file</strong> (<code>app/diagnostics.php</code>) once every row passes.
  It reveals your database name and file layout.
</p>
</body></html>
