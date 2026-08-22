<?php
/* ============================================================
   verify.php — confirms an email address from the link sent by
   register.php (or resend-verify.php). Only a SHA-256 hash of
   the token is ever stored, matching the reset.php pattern.
============================================================ */
require_once __DIR__ . '/../common.php';

$token = (string)($_GET['token'] ?? '');
$err   = '';
$done  = false;

if (!rate_ok('verify_try', 20, 3600)) {
    sec_log('verify_ratelimited');
    $err = 'Too many attempts. Please wait an hour and request a fresh link.';
} elseif (!preg_match('/^[a-f0-9]{64}$/', $token)) {
    $err = 'This verification link looks incomplete. Please use the link from your email.';
} else {
    try {
        $st = db()->prepare(
            'SELECT id, username FROM users
              WHERE verify_token = ? AND email_verified = 0
                AND verify_token_expires > NOW() LIMIT 1'
        );
        $st->execute([hash('sha256', $token)]);
        $row = $st->fetch();

        if (!$row) {
            sec_log('verify_bad_token');
            $err = 'This verification link is invalid, already used, or has expired. '
                 . 'You can request a fresh one from your profile page.';
        } else {
            db()->prepare('UPDATE users SET email_verified = 1, verify_token = NULL, verify_token_expires = NULL WHERE id = ?')
                ->execute([$row['id']]);

            if (!empty($_SESSION['user']) && (int)$_SESSION['user']['id'] === (int)$row['id']) {
                $_SESSION['user']['email_verified'] = 1;
            }

            sec_log('verify_ok', $row['username']);
            $done = true;
        }
    } catch (Exception $e) {
        error_log('verify failed: ' . $e->getMessage());
        $err = 'Something went wrong. Please try again.';
    }
}
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Confirm email · <?= APP_NAME ?></title>
<meta name="theme-color" content="#7D562D">
<link rel="icon" type="image/png" href="../../common/favicon/favicon-96x96.png" sizes="96x96">
<link rel="shortcut icon" href="../../common/favicon/favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="../../common/favicon/apple-touch-icon.png">
<link rel="manifest" href="../../common/favicon/app.webmanifest">
<link rel="stylesheet" href="../../common/css/styles.css">
<link rel="stylesheet" href="../../common/css/tabler-icons.min.css">
<link rel="stylesheet" href="../../common/css/app.css"></head>
<body class="app-body">
<main class="app-main" style="max-width:460px;padding-top:60px">
  <div class="card auth-card" style="text-align:center">
    <div class="mark-badge"><i class="ti ti-leaf"></i></div>
    <?php if ($done): ?>
      <h2 style="margin-top:10px">Email confirmed</h2>
      <p class="auth-sub">Your email address is verified. Thank you.</p>
      <a class="btn btn-accent" href="<?= !empty($_SESSION['user']) ? '../index.php' : '../index.html' ?>" style="margin-top:10px;display:inline-flex">Continue</a>
    <?php else: ?>
      <h2 style="margin-top:10px">Couldn&rsquo;t confirm that link</h2>
      <p class="form-error"><?= htmlspecialchars($err) ?></p>
      <a class="btn btn-accent" href="<?= !empty($_SESSION['user']) ? '../profile.php' : '../index.html' ?>" style="margin-top:10px;display:inline-flex">
        <?= !empty($_SESSION['user']) ? 'Go to Profile' : 'Sign in' ?>
      </a>
    <?php endif; ?>
  </div>
</main>
</body></html>
