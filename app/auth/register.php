<?php
require_once __DIR__ . '/../common.php';

$err = '';
$ok  = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

  /* ── Gate 1 · same-origin + CSRF ───────────────────────── */
  same_origin_required();
  csrf_require();

  /* ── Gate 2 · rate limit: 3 accounts per IP per hour,
                 10 per IP per day ─────────────────────────── */
  if (!rate_ok('register_h', 3, 3600) || !rate_ok('register_d', 10, 86400)) {
    sec_log('register_ratelimited');
    $err = 'Too many sign-up attempts from this connection. Please try again later.';
  }

  /* ── Gate 3 · bot traps (honeypot + signed timing) ─────── */
  if (!$err) {
    $why = bot_trap_check(3);            // a human needs >3s to fill this form
    if ($why !== '') {
      sec_log('register_bot', $why);
      // Deliberately vague — never tell a bot which trap it tripped.
      $err = 'We could not verify this submission. Please reload the page and try again.';
    }
  }

  /* ── Gate 4 · arithmetic challenge ─────────────────────── */
  if (!$err) {
    $expected = $_SESSION['_captcha'] ?? null;
    $given    = trim($_POST['captcha'] ?? '');
    if ($expected === null || $given === '' || (int)$given !== (int)$expected) {
      sec_log('register_captcha_fail');
      $err = 'The verification answer was not correct.';
    }
    unset($_SESSION['_captcha']);        // single use, always
  }

  /* ── Gate 5 · input validation ─────────────────────────── */
  $u     = trim($_POST['username'] ?? '');
  $p     = (string)($_POST['password'] ?? '');
  $p2    = (string)($_POST['password2'] ?? '');
  $e     = trim($_POST['email'] ?? '');
  $start = trim($_POST['quest_start'] ?? '') ?: date('Y-m-d');

  if (!$err) {
    if (!preg_match('/^[A-Za-z0-9_.\-@]{3,48}$/', $u)) {
      $err = 'Username must be 3–48 characters (letters, numbers, dots, @ or hyphens).';
    } elseif (mb_strlen($p) < 10) {
      $err = 'Password needs at least 10 characters.';
    } elseif (!preg_match('/[A-Za-z]/', $p) || !preg_match('/[0-9]/', $p)) {
      $err = 'Password must contain both letters and numbers.';
    } elseif ($p !== $p2) {
      $err = 'The two passwords do not match.';
    } elseif (in_array(strtolower($p), ['password12','passw0rd12','1234567890','qwerty1234'], true)) {
      $err = 'That password is too common. Please choose another.';
    } elseif ($e !== '' && !filter_var($e, FILTER_VALIDATE_EMAIL)) {
      $err = 'That email address does not look valid.';
    } elseif (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $start) || !strtotime($start)) {
      $err = 'Please choose a valid quest start date.';
    } elseif (strtotime($start) > strtotime('+1 day')) {
      $err = 'Quest start date cannot be in the future.';
    }
  }

  /* ── Gate 6 · create ───────────────────────────────────── */
  if (!$err) {
    try {
      $chk = db()->prepare('SELECT 1 FROM users WHERE username = ?');
      $chk->execute([$u]);
      if ($chk->fetchColumn()) {
        $err = 'That username is already taken.';
      } else {
        // No email given means nothing to verify — mark verified so no
        // banner ever nags an account that never had an address on file.
        $hasEmail = $e !== '';
        $rawToken = $hasEmail ? bin2hex(random_bytes(32)) : null;
        $tokenHash = $rawToken ? hash('sha256', $rawToken) : null;

        db()->prepare('INSERT INTO users
            (username, email, pass_hash, quest_start_date, email_verified, verify_token, verify_token_expires)
            VALUES (?,?,?,?,?,?,?)')
            ->execute([
              $u,
              $hasEmail ? $e : null,
              password_hash($p, PASSWORD_DEFAULT),
              $start,
              $hasEmail ? 0 : 1,
              $tokenHash,
              $hasEmail ? date('Y-m-d H:i:s', strtotime('+24 hours')) : null,
            ]);

        $id = (int)db()->lastInsertId();
        session_regenerate_id(true);
        $_SESSION['user']  = ['id' => $id, 'username' => $u, 'email' => $hasEmail ? $e : null, 'email_verified' => $hasEmail ? 0 : 1];
        $_SESSION['_born'] = time();
        sec_log('register_ok', $u);

        if ($hasEmail) {
          site_mail(
            $e,
            'Confirm your email — Sopanam',
            "Namaste,\n\nWelcome to Sopanam. Please confirm this email address to finish "
          . "setting up your account:\n\n" . auth_url('verify.php') . '?token=' . $rawToken . "\n\n"
          . "This link is valid for 24 hours. If you didn't create this account, you can "
          . "safely ignore this email.\n\n— vedanta.study\n"
          );
        }

        header('Location: ../index.php');
        exit;
      }
    } catch (Exception $ex) {
      error_log('register failed: ' . $ex->getMessage());
      $err = 'Something went wrong creating the account. Please try again.';
    }
  }
}

/* Fresh arithmetic challenge for the form below */
$a = random_int(2, 9);
$b = random_int(2, 9);
$_SESSION['_captcha'] = $a + $b;
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Begin your quest · <?= APP_NAME ?></title>
<meta name="theme-color" content="#7D562D">
<link rel="icon" type="image/png" href="../../common/favicon/favicon-96x96.png" sizes="96x96">
<link rel="shortcut icon" href="../../common/favicon/favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="../../common/favicon/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="Vedanta Study">
<link rel="manifest" href="../../common/favicon/app.webmanifest">
<link rel="stylesheet" href="../../common/css/styles.css">
<link rel="stylesheet" href="../../common/css/tabler-icons.min.css">
<link rel="stylesheet" href="../../common/css/app.css"></head>
<body class="app-body">
<main class="app-main" style="max-width:460px;padding-top:60px">
  <div class="card auth-card">
    <a href="../index.html" class="auth-close" aria-label="Back to sign in" title="Back to sign in">&times;</a>
    <div class="mark-badge"><i class="ti ti-leaf"></i></div>

    <blockquote style="margin:0 0 20px;padding:16px 20px;border-left:3px solid var(--accent);
         background:rgba(0,0,0,.03);border-radius:0 10px 10px 0;font-style:italic;
         font-size:1rem;line-height:1.65">
      &ldquo;And you? When will you begin that long journey into yourself?&rdquo;
      <footer style="margin-top:8px;font-style:normal;font-size:0.82rem;letter-spacing:.06em;
              text-transform:uppercase;color:var(--text-muted)">&mdash; Rumi</footer>
    </blockquote>

    <h2><?= APP_NAME ?></h2>
    <p class="auth-sub">Begin the ascent — a personal 366-day journey of study, reflection and self-observation.</p>
    <?php if ($err): ?><p class="form-error"><?= htmlspecialchars($err) ?></p><?php endif; ?>

    <form method="POST" class="form-stack" id="regForm" autocomplete="on">
      <?= csrf_field() ?>
      <?= bot_trap_fields() ?>

      <label>Username
        <input type="text" name="username" required minlength="3" maxlength="48"
               pattern="[A-Za-z0-9_.@\-]{3,48}" autocomplete="username"
               value="<?= htmlspecialchars($_POST['username'] ?? '') ?>"></label>

      <label>Email <span class="opt">(optional — used only for account recovery)</span>
        <input type="email" name="email" autocomplete="email"
               value="<?= htmlspecialchars($_POST['email'] ?? '') ?>"></label>

      <label>Password <span class="opt">— at least 10 characters, with a number</span>
        <div class="pwd-input-wrap" style="position:relative;display:flex;align-items:center">
          <input type="password" name="password" required minlength="10" autocomplete="new-password" style="padding-right:42px;width:100%;box-sizing:border-box">
          <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility(this)" aria-label="Show password" style="position:absolute;right:8px;background:none;border:none;color:var(--text-light,#7A7268);cursor:pointer;padding:8px;display:flex;align-items:center;justify-content:center;z-index:2">
            <svg class="eye-icon-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            <svg class="eye-icon-closed" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
          </button>
        </div>
      </label>

      <label>Confirm password
        <div class="pwd-input-wrap" style="position:relative;display:flex;align-items:center">
          <input type="password" name="password2" required minlength="10" autocomplete="new-password" style="padding-right:42px;width:100%;box-sizing:border-box">
          <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility(this)" aria-label="Show password" style="position:absolute;right:8px;background:none;border:none;color:var(--text-light,#7A7268);cursor:pointer;padding:8px;display:flex;align-items:center;justify-content:center;z-index:2">
            <svg class="eye-icon-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            <svg class="eye-icon-closed" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
          </button>
        </div>
      </label>

      <label>Quest start date <span class="opt">— your personal Day 1</span>
        <input type="date" name="quest_start" value="<?= date('Y-m-d') ?>" max="<?= date('Y-m-d') ?>"></label>

      <label>Verification — what is <?= $a ?> + <?= $b ?>?
        <input type="text" name="captcha" required inputmode="numeric" pattern="[0-9]+"
               autocomplete="off" style="max-width:120px"></label>

      <button class="btn btn-accent" type="submit" id="regSubmit">Begin</button>
    </form>

    <p class="auth-foot">Already walking the path? <a href="../index.html">Sign in</a></p>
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
/* Third bot layer: the submit button only becomes usable once real
   interaction has happened. Headless form-fillers rarely do this. */
(function () {
  var f = document.getElementById('regForm'),
      b = document.getElementById('regSubmit'),
      human = false;
  b.disabled = true;
  b.style.opacity = '.55';
  function wake() {
    if (human) return;
    human = true;
    b.disabled = false;
    b.style.opacity = '';
  }
  ['mousemove','keydown','touchstart','pointerdown','scroll'].forEach(function (ev) {
    window.addEventListener(ev, wake, { once: true, passive: true });
  });
  setTimeout(wake, 8000);   // accessibility fallback: never trap a real user
  f.addEventListener('submit', function () {
    b.disabled = true;      // block double-submit
    b.textContent = 'Creating…';
  });
})();
</script>
</body></html>
