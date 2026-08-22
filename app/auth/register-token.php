<?php
/* ============================================================
   register-token.php

   Feeds the register modal on the static HTML pages: a CSRF token,
   an HMAC-signed timestamp, and a fresh arithmetic question.

   The ANSWER never leaves the server — it is held in the session and
   compared in register.php. Only the question text is sent.
   Same-origin only.
============================================================ */
require_once __DIR__ . '/../common.php';

$host = explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
$srv  = explode(':', $_SERVER['SERVER_NAME'] ?? '')[0];
$ref  = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
if ($ref !== '' && $host !== '') {
    $refHost = parse_url($ref, PHP_URL_HOST);
    if ($refHost && strcasecmp($refHost, $host) !== 0 && strcasecmp($refHost, $srv) !== 0) {
        json_out(['error' => 'forbidden'], 403);
    }
}

/* Cheap guard so this cannot be farmed for tokens. */
if (!rate_ok('reg_token', 100, 3600)) {
    json_out(['error' => 'rate'], 429);
}

$a = random_int(2, 9);
$b = random_int(2, 9);
$_SESSION['_captcha'] = $a + $b;

$ts = time();

header('Cache-Control: no-store');
json_out([
    'csrf'     => csrf_token(),
    'ts'       => $ts,
    'sig'      => hash_hmac('sha256', (string)$ts, bot_secret()),
    'question' => "What is $a + $b?",
]);
