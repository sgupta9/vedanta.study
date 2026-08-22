<?php
/* ============================================================
   reset.php — set a new password using a token from the email.

   The token is checked on GET (so a bad link fails immediately) and
   again on POST (so it cannot be swapped between the two steps).
   Only a SHA-256 hash of the token is ever stored.
============================================================ */
require_once __DIR__ . '/../common.php';

$token = (string)($_POST['token'] ?? $_GET['token'] ?? '');
$err   = '';
$done  = false;
$row   = null;

/** Look up a live, unused, unexpired token. */
function find_reset(string $token)
{
    if (!preg_match('/^[a-f0-9]{64}$/', $token)) return null;
    $st = db()->prepare(
        'SELECT pr.id, pr.user_id, u.username, u.email
           FROM password_resets pr
           JOIN users u ON u.id = pr.user_id
          WHERE pr.token_hash = ?
            AND pr.used_at IS NULL
            AND pr.expires_at > NOW()
          LIMIT 1'
    );
    $st->execute([hash('sha256', $token)]);
    return $st->fetch() ?: null;
}

/* Throttle guessing: 20 attempts per IP per hour. */
if ($token !== '' && !rate_ok('reset_try', 20, 3600)) {
    sec_log('reset_ratelimited');
    $err = 'Too many attempts. Please wait an hour and request a fresh link.';
} else {
    try {
        $row = find_reset($token);
    } catch (Exception $e) {
        error_log('reset lookup failed: ' . $e->getMessage());
        $err = 'Something went wrong. Please request a new link.';
    }
    if (!$row && !$err) {
        sec_log('reset_bad_token');
        $err = 'This reset link is invalid, already used, or has expired. '
             . 'Reset links are valid for 60 minutes.';
    }
}

if (!$err && $_SERVER['REQUEST_METHOD'] === 'POST') {

    same_origin_required();
    csrf_require();

    $p  = (string)($_POST['password'] ?? '');
    $p2 = (string)($_POST['password2'] ?? '');

    if (mb_strlen($p) < 10) {
        $err = 'Password needs at least 10 characters.';
    } elseif (!preg_match('/[A-Za-z]/', $p) || !preg_match('/[0-9]/', $p)) {
        $err = 'Password must contain both letters and numbers.';
    } elseif ($p !== $p2) {
        $err = 'The two passwords do not match.';
    } elseif (strcasecmp($p, $row['username']) === 0) {
        $err = 'Your password cannot be the same as your username.';
    }

    if (!$err) {
        try {
            $pdo = db();
            $pdo->beginTransaction();

            $pdo->prepare('UPDATE users SET pass_hash = ? WHERE id = ?')
                ->execute([password_hash($p, PASSWORD_DEFAULT), $row['user_id']]);

            /* Burn this token and any other outstanding ones. */
            $pdo->prepare('UPDATE password_resets SET used_at = NOW()
                            WHERE user_id = ? AND used_at IS NULL')
                ->execute([$row['user_id']]);

            $pdo->commit();

            /* Any session that was already open is no longer trusted. */
            $_SESSION = [];
            session_regenerate_id(true);

            sec_log('reset_ok', $row['username']);

            if (!empty($row['email'])) {
                site_mail(
                    $row['email'],
                    'Your Sopanam password was changed',
                    "Namaste,\n\nThe password for your Sopanam account ({$row['username']}) "
                  . "was just changed on vedanta.study.\n\nIf this was you, nothing further "
                  . "is needed.\n\nIf it was NOT you, reply to this email immediately.\n\n"
                  . "— vedanta.study\n"
                );
            }
            $done = true;
        } catch (Exception $e) {
            if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
            error_log('reset failed: ' . $e->getMessage());
            $err = 'Could not update the password. Please try again.';
        }
    }
}
?><!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<title>Choose a new password &middot; <?= APP_NAME ?></title>
<meta name="theme-color" content="#7D562D">
<link rel="icon" type="image/png" href="../../common/favicon/favicon-96x96.png" sizes="96x96">
<link rel="shortcut icon" href="../../common/favicon/favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="../../common/favicon/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="Vedanta Study">
<link rel="manifest" href="../../common/favicon/app.webmanifest">
<link rel="stylesheet" href="../../common/css/styles.css">
<link rel="stylesheet" href="../../common/css/tabler-icons.min.css">
<link rel="stylesheet" href="../../common/css/app.css">
</head>
<body class="app-body">
<main class="app-main" style="max-width:460px;padding-top:60px">
  <div class="card auth-card">
    <a href="../index.html" class="auth-close" aria-label="Back to sign in" title="Back to sign in">&times;</a>
    <div class="mark-badge"><i class="ti ti-leaf"></i></div>

    <?php if ($done): ?>
      <h2>Password updated</h2>
      <p style="background:#ecfdf3;color:#027a48;padding:14px 16px;border-radius:10px;line-height:1.6">
        Your password has been changed. You can now sign in with it.
      </p>
      <p class="auth-foot"><a href="../index.html">Go to sign in</a></p>

    <?php elseif (!$row): ?>
      <h2>Link no longer valid</h2>
      <p class="form-error"><?= htmlspecialchars($err) ?></p>
      <p class="auth-foot"><a href="forgot.php">Request assistance</a></p>

    <?php else: ?>
      <h2>Choose a new password</h2>
      <p class="auth-sub">
        Setting a new password for <strong><?= htmlspecialchars($row['username']) ?></strong>.
      </p>
      <?php if ($err): ?><p class="form-error"><?= htmlspecialchars($err) ?></p><?php endif; ?>

      <form method="POST" class="form-stack" id="resetForm">
        <?= csrf_field() ?>
        <input type="hidden" name="token" value="<?= htmlspecialchars($token) ?>">
        <input type="text" name="username" autocomplete="username" hidden
               value="<?= htmlspecialchars($row['username']) ?>">

        <label>New password <span class="opt">&mdash; at least 10 characters, with a number</span>
          <div class="pwd-input-wrap" style="position:relative;display:flex;align-items:center">
            <input type="password" name="password" required minlength="10"
                   autocomplete="new-password" autofocus style="padding-right:42px;width:100%;box-sizing:border-box">
            <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility(this)" aria-label="Show password" style="position:absolute;right:8px;background:none;border:none;color:var(--text-light,#7A7268);cursor:pointer;padding:8px;display:flex;align-items:center;justify-content:center;z-index:2">
              <svg class="eye-icon-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              <svg class="eye-icon-closed" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
            </button>
          </div>
        </label>

        <label>Confirm new password
          <div class="pwd-input-wrap" style="position:relative;display:flex;align-items:center">
            <input type="password" name="password2" required minlength="10"
                   autocomplete="new-password" style="padding-right:42px;width:100%;box-sizing:border-box">
            <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility(this)" aria-label="Show password" style="position:absolute;right:8px;background:none;border:none;color:var(--text-light,#7A7268);cursor:pointer;padding:8px;display:flex;align-items:center;justify-content:center;z-index:2">
              <svg class="eye-icon-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              <svg class="eye-icon-closed" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
            </button>
          </div>
        </label>

        <button class="btn btn-accent" type="submit">Update password</button>
      </form>
    <?php endif; ?>
  </div>
</main>
<script>
function togglePasswordVisibility(btn) {
  var wrap = btn.closest('.pwd-input-wrap');
  if (!wrap) return;
  var inp = wrap.querySelector('input');
  if (!inp) return;
  var isPwd = inp.type === 'password';
  inp.type = isPwd ? 'text' : 'password';
  var openSvg = btn.querySelector('.eye-icon-open');
  var closedSvg = btn.querySelector('.eye-icon-closed');
  if (openSvg && closedSvg) {
    openSvg.style.display = isPwd ? 'none' : 'block';
    closedSvg.style.display = isPwd ? 'block' : 'none';
  }
}
</script>
</body></html>
