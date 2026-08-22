<?php
/* ============================================================
   forgot.php — Manual Password Reset Assistance
============================================================ */
require_once __DIR__ . '/../common.php';
?><!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Reset your password &middot; <?= APP_NAME ?></title>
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
<main class="app-main" style="max-width:480px;padding-top:60px">
  <div class="card auth-card" style="text-align:center;padding:32px 28px">
    <a href="../index.html" class="auth-close" aria-label="Back to sign in" title="Back to sign in">&times;</a>
    <div class="mark-badge" style="margin:0 auto 16px"><i class="ti ti-leaf"></i></div>
    <h2 style="font-family:var(--font-heading);font-size:1.8rem;margin-bottom:8px">Reset Your Password</h2>

    <p class="auth-sub" style="margin-bottom:20px;line-height:1.6">
      To protect your private daily sādhanā reflections, password resets are processed securely by the administrator.
    </p>

    <div style="background:var(--bg-surface,#FDFBF7);border:1px solid var(--border-light,#e4ded7);border-radius:14px;padding:20px;margin-bottom:24px;text-align:left">
      <div style="font-size:0.78rem;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;color:var(--text-muted);margin-bottom:8px">Manual Reset Request</div>
      <p style="font-size:0.9rem;line-height:1.6;color:var(--text);margin-bottom:12px">
        Please write an email with your registered username or email address to:
      </p>
      <div style="text-align:center;margin:14px 0">
        <a href="mailto:info.vedanta.study@gmail.com?subject=Password%20Reset%20Request%20-%20Sopanam" style="font-size:1.05rem;font-weight:700;color:var(--accent-dark,#623F18);word-break:break-all;text-decoration:none">
          ✉ info.vedanta.study@gmail.com
        </a>
      </div>
      <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.5;margin:0">
        The administrator will verify your request and reset your credentials manually.
      </p>
    </div>

    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a href="../index.html" class="btn btn-accent" style="border-radius:100px;padding:10px 24px;text-decoration:none">Back to Sign In</a>
      <a href="../../index.html" class="btn btn-ghost" style="border-radius:100px;padding:10px 20px;text-decoration:none">Website Home</a>
    </div>
  </div>
</main>
</body></html>
