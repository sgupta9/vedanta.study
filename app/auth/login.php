<?php
require_once __DIR__ . '/../common.php';

/* Only POST may authenticate. */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  header('Location: ../../index.html');
  exit;
}

same_origin_required();

$u  = trim($_POST['username'] ?? '');
$p  = (string)($_POST['password'] ?? '');
$ip = client_ip();

/* ── Rate limiting ─────────────────────────────────────────
   Two buckets: per-IP (blocks one attacker spraying many accounts)
   and per-username (blocks a botnet spraying one account). */
$userKey = 'login_user:' . strtolower($u);

if (!rate_ok('login_ip', 10, 900, $ip) || !rate_ok($userKey, 5, 900, $userKey)) {
  sec_log('login_ratelimited', $u);
  header('Location: ../index.html?login=locked#appHero');
  exit;
}

/* ── Honeypot (invisible field in the modal) ───────────────── */
if (!empty($_POST['website'])) {
  sec_log('login_honeypot', $u);
  header('Location: ../index.html?login=failed#appHero');
  exit;
}

/* ── Verify ──────────────────────────────────────────────── */
$st = db()->prepare('SELECT id, username, pass_hash FROM users WHERE username = ? OR email = ? LIMIT 1');
$st->execute([$u, $u]);
$row = $st->fetch();

$valid = $row ? password_verify($p, $row['pass_hash']) : false;

if ($valid) {
  /* Upgrade the hash if PHP's default cost has moved on. */
  if (password_needs_rehash($row['pass_hash'], PASSWORD_DEFAULT)) {
    db()->prepare('UPDATE users SET pass_hash = ? WHERE id = ?')
        ->execute([password_hash($p, PASSWORD_DEFAULT), $row['id']]);
  }

  session_regenerate_id(true);
  $_SESSION['user']  = ['id' => (int)$row['id'], 'username' => $row['username']];

  // Extend session lifetime to 30 days if "Stay logged in" was checked
  if (!empty($_POST['remember_me'])) {
    $cookieParams = session_get_cookie_params();
    setcookie(session_name(), session_id(), [
      'expires'  => time() + 60 * 60 * 24 * 30,
      'path'     => $cookieParams['path'],
      'domain'   => $cookieParams['domain'],
      'secure'   => $cookieParams['secure'],
      'httponly' => true,
      'samesite' => 'Lax',
    ]);
  }

  $_SESSION['_born'] = time();

  rate_clear('login_ip', $ip);
  rate_clear($userKey, $userKey);
  sec_log('login_ok', $row['username']);
  log_user_activity((int)$row['id'], 'login', 'Signed in successfully from ' . ($ip ?: 'web'));

  header('Location: ../index.php');
} else {
  sec_log('login_fail', $u);
  header('Location: ../index.html?login=failed#appHero');
}
exit;
