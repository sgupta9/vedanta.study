<?php
/* ============================================================
   Contact / enquiry proxy.

   WHY THIS EXISTS
   The site's forms used to POST straight to
   docs.google.com/.../formResponse. That URL and its entry.NNNN field
   names sat in the page source of 97 pages, so any bot could skip the
   website entirely and POST junk to the Google Form directly — no
   amount of JavaScript on our side could stop it.

   Now the forms POST here instead. This file validates server-side,
   then forwards a clean submission to Google. The Google endpoint is
   never exposed to the browser.
============================================================ */

require_once __DIR__ . '/common.php';

/* ── The real Google Form target — kept server-side only ──── */
const GFORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfhaEgmc3oGCxt_I1rU9GzpByJb6a-nxkClQzF0JDfXisl2Zg/formResponse';
const GFORM_FIELDS = [
    'name'    => 'entry.1359782157',
    'mobile'  => 'entry.868180908',
    'email'   => 'entry.1850310232',
    'message' => 'entry.1412291420',
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function fail(string $publicMsg, string $logReason = '', int $code = 400)
{
    if ($logReason) sec_log('contact_blocked', $logReason);
    http_response_code($code);
    echo json_encode(['ok' => false, 'message' => $publicMsg]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Method not allowed.', '', 405);

/* ── Gate 1 · same origin ──────────────────────────────────── */
same_origin_required();

/* ── Gate 2 · CSRF ─────────────────────────────────────────── */
if (!csrf_valid()) {
    fail('Your session expired. Please reload the page and try again.', 'csrf', 419);
}

/* ── Gate 3 · rate limit — 3/hour, 8/day per IP ────────────── */
if (!rate_ok('contact_h', 3, 3600) || !rate_ok('contact_d', 8, 86400)) {
    fail('You have already sent a few messages. Please try again later.', 'ratelimit', 429);
}

/* ── Gate 4 · honeypot + signed timing ─────────────────────── */
$why = bot_trap_check(3);
if ($why !== '') fail('We could not verify this submission. Please reload and try again.', $why);

/* ── Gate 5 · validate the actual content ──────────────────── */
$name    = trim($_POST['name']    ?? '');
$mobile  = trim($_POST['mobile']  ?? '');
$email   = trim($_POST['email']   ?? '');
$message = trim($_POST['message'] ?? '');

if (mb_strlen($name) < 2 || mb_strlen($name) > 100)  fail('Please enter your name.');
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Please enter a valid email address.');
if (mb_strlen($message) > 3000) fail('That message is too long.');

$digits = preg_replace('/\D+/', '', $mobile);
if ($digits !== '' && (strlen($digits) < 7 || strlen($digits) > 15)) {
    fail('Please enter a valid mobile number.');
}

/* Spam heuristics — link farms and injected headers */
$blob = $name . ' ' . $message;
if (preg_match_all('~https?://|www\.~i', $blob) > 2) fail('Please remove the links from your message.', 'link_spam');
if (preg_match('/[\r\n](to|cc|bcc|content-type)\s*:/i', $blob)) fail('Invalid characters in message.', 'header_injection');
if (preg_match('/\b(viagra|cialis|casino|crypto\s*airdrop|seo\s*services|backlinks|loan\s*offer)\b/i', $blob)) {
    fail('Your message was flagged as spam. If this is a mistake, please email directly.', 'keyword_spam');
}
// A message of only non-Latin gibberish or a single repeated char
if ($message !== '' && preg_match('/^(.)\1{20,}$/u', $message)) fail('Please write a real message.', 'repetition');

/* ── Gate 6 · forward to Google ────────────────────────────── */
$payload = [
    GFORM_FIELDS['name']    => $name,
    GFORM_FIELDS['mobile']  => $mobile,
    GFORM_FIELDS['email']   => $email,
    GFORM_FIELDS['message'] => $message,
];

$ch = curl_init(GFORM_URL);
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => http_build_query($payload),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_TIMEOUT        => 15,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_USERAGENT      => 'vedanta.study contact relay',
]);
curl_exec($ch);
$status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
$cerr   = curl_error($ch);
curl_close($ch);

if ($status < 200 || $status >= 400) {
    error_log("contact relay failed: HTTP $status $cerr");
    sec_log('contact_relay_fail', "HTTP $status");
    http_response_code(502);
    echo json_encode([
        'ok' => false,
        'message' => 'We could not deliver your message just now. Please email info.vedanta.study@gmail.com directly.',
    ]);
    exit;
}

sec_log('contact_ok', $email);
echo json_encode(['ok' => true, 'message' => 'Thank you! Your message has been received.']);
