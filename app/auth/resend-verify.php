<?php
/* ============================================================
   resend-verify.php — sends a fresh confirmation email for the
   signed-in user's own address. POST-only, CSRF-protected,
   rate-limited so it can't be used to spam an address.
============================================================ */
require_once __DIR__ . '/../common.php';

$u = require_login();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../profile.php');
    exit;
}

same_origin_required();
csrf_require();

$dest = '../profile.php';

if (!rate_ok('resend_verify', 3, 3600, (string)$u['id'])) {
    sec_log('resend_verify_ratelimited', (string)$u['id']);
    header('Location: ' . $dest . '?verify=ratelimited');
    exit;
}

$st = db()->prepare('SELECT email, email_verified FROM users WHERE id = ?');
$st->execute([$u['id']]);
$row = $st->fetch();

if (!$row || empty($row['email'])) {
    header('Location: ' . $dest . '?verify=noemail');
    exit;
}
if ((int)$row['email_verified'] === 1) {
    header('Location: ' . $dest . '?verify=already');
    exit;
}

$rawToken = bin2hex(random_bytes(32));
db()->prepare('UPDATE users SET verify_token = ?, verify_token_expires = ? WHERE id = ?')
    ->execute([hash('sha256', $rawToken), date('Y-m-d H:i:s', strtotime('+24 hours')), $u['id']]);

site_mail(
    $row['email'],
    'Confirm your email — Sopanam',
    "Namaste,\n\nHere is a fresh link to confirm your email address for Sopanam:\n\n"
  . auth_url('verify.php') . '?token=' . $rawToken . "\n\n"
  . "This link is valid for 24 hours. If you didn't request this, you can safely ignore it.\n\n— vedanta.study\n"
);

sec_log('resend_verify_ok', (string)$u['id']);
header('Location: ' . $dest . '?verify=sent');
