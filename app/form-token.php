<?php
/* Hands a CSRF token + signed timestamp to static HTML pages so their
   forms can be validated server-side by contact.php. Same-origin only. */
require_once __DIR__ . '/common.php';

$host = $_SERVER['HTTP_HOST'] ?? '';
$ref  = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
if ($ref !== '') {
  $refHost = parse_url($ref, PHP_URL_HOST);
  if ($refHost && strcasecmp($refHost, $host) !== 0) {
    json_out(['error' => 'forbidden'], 403);
  }
}

$ts = time();
header('Cache-Control: no-store');
json_out([
  'csrf' => csrf_token(),
  'ts'   => $ts,
  'sig'  => hash_hmac('sha256', (string)$ts, bot_secret()),
]);
