<?php
/* ============================================================
   Sopānam — security layer
   CSRF tokens · rate limiting · bot traps · session hardening
   Requires PHP 7.2+ (uses hash_equals, random_bytes).
   Include this from common.php BEFORE session_start().
============================================================ */

/* ── 1 · Hardened session cookie params ─────────────────────
   Must run before session_start(). */
function sec_session_boot(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;

    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
          || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

    /* Cookie path MUST be '/', not '/app'.

       The site may be served from the domain root OR from a subfolder
       (e.g. /v13/). A cookie scoped to '/app' is never sent back for
       requests to '/v13/app/...', so every request would start a fresh
       empty session — killing CSRF, login and the contact form all at once.

       '/' also lets the static pages at the site root share one session
       with the PHP endpoints under /app/, which form-token.php requires. */
    if (PHP_VERSION_ID >= 70300) {
        session_set_cookie_params([
            'lifetime' => 0,
            'path'     => '/',
            'domain'   => '',
            'secure'   => $https,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    } else {
        session_set_cookie_params(0, '/; samesite=Lax', '', $https, true);
    }

    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.cookie_httponly', '1');
    if ($https) ini_set('session.cookie_secure', '1');

    session_name('sopanam_sess');
    session_start();

    /* Rotate the session id every 30 minutes to limit fixation windows */
    if (!isset($_SESSION['_born'])) {
        $_SESSION['_born'] = time();
    } elseif (time() - $_SESSION['_born'] > 1800) {
        session_regenerate_id(true);
        $_SESSION['_born'] = time();
    }

    /* Bind the session to the user agent — cheap session-theft speed bump */
    $fp = hash('sha256', ($_SERVER['HTTP_USER_AGENT'] ?? '') . '|' . ($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? ''));
    if (!isset($_SESSION['_fp'])) {
        $_SESSION['_fp'] = $fp;
    } elseif (!hash_equals($_SESSION['_fp'], $fp)) {
        $_SESSION = [];
        session_regenerate_id(true);
        $_SESSION['_fp'] = $fp;
        $_SESSION['_born'] = time();
    }
}

/* ── 2 · CSRF ───────────────────────────────────────────── */
function csrf_token(): string
{
    if (empty($_SESSION['_csrf'])) {
        $_SESSION['_csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['_csrf'];
}

/** Hidden input to drop inside every <form>. */
function csrf_field(): string
{
    return '<input type="hidden" name="_csrf" value="' . htmlspecialchars(csrf_token(), ENT_QUOTES) . '">';
}

function csrf_valid(?string $t = null): bool
{
    $t = $t ?? ($_POST['_csrf'] ?? $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    return !empty($_SESSION['_csrf']) && is_string($t) && hash_equals($_SESSION['_csrf'], $t);
}

/** Hard stop on CSRF failure. */
function csrf_require(): void
{
    if (!csrf_valid()) {
        sec_log('csrf_fail');
        if (is_ajax()) {
            http_response_code(419);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'csrf', 'message' => 'Your session expired. Please reload and try again.']);
        } else {
            http_response_code(419);
            echo 'Security token expired or invalid. Please go back, reload the page, and try again.';
        }
        exit;
    }
}

function is_ajax(): bool
{
    return strtolower($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'xmlhttprequest'
        || strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
}

/* ── 3 · Same-origin check for state-changing requests ───── */
function same_origin_required(): void
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') return;
    $host = explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
    $srv  = explode(':', $_SERVER['SERVER_NAME'] ?? '')[0];
    $ref  = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
    if ($ref === '' || $host === '') return; // some privacy tools strip it; CSRF token still guards
    $refHost = parse_url($ref, PHP_URL_HOST);
    if ($refHost && strcasecmp($refHost, $host) !== 0 && strcasecmp($refHost, $srv) !== 0) {
        sec_log('cross_origin_post');
        http_response_code(403);
        exit('Cross-origin request blocked.');
    }
}

/* ── 4 · Client identity for rate limiting ──────────────── */
function client_ip(): string
{
    foreach (['HTTP_CF_CONNECTING_IP', 'HTTP_X_REAL_IP', 'HTTP_X_FORWARDED_FOR', 'REMOTE_ADDR'] as $k) {
        if (!empty($_SERVER[$k])) {
            $ip = trim(explode(',', $_SERVER[$k])[0]);
            if (filter_var($ip, FILTER_VALIDATE_IP)) return $ip;
        }
    }
    return '0.0.0.0';
}

/* ── 5 · Rate limiting (DB-backed) ───────────────────────── */
/**
 * Returns true if the action is ALLOWED, false if the caller is over quota.
 * $key    — logical bucket, e.g. 'login', 'register', 'contact'
 * $max    — attempts permitted
 * $window — seconds
 */
function rate_ok(string $key, int $max, int $window, ?string $ident = null): bool
{
    $ident = $ident ?? client_ip();
    try {
        $pdo = db();
        $pdo->prepare('DELETE FROM rate_limits WHERE created_at < DATE_SUB(NOW(), INTERVAL 1 DAY)')->execute();

        $st = $pdo->prepare(
            'SELECT COUNT(*) FROM rate_limits
             WHERE bucket = ? AND ident = ? AND created_at > DATE_SUB(NOW(), INTERVAL ? SECOND)'
        );
        $st->execute([$key, $ident, $window]);
        if ((int)$st->fetchColumn() >= $max) return false;

        $pdo->prepare('INSERT INTO rate_limits (bucket, ident, created_at) VALUES (?,?,NOW())')
            ->execute([$key, $ident]);
        return true;
    } catch (Exception $e) {
        // Fail OPEN on infrastructure error so a DB hiccup can't lock everyone out,
        // but record it so it is visible in the log.
        error_log('rate_ok failed: ' . $e->getMessage());
        return true;
    }
}

/** Clear a bucket after a legitimate success (e.g. correct login). */
function rate_clear(string $key, ?string $ident = null): void
{
    try {
        db()->prepare('DELETE FROM rate_limits WHERE bucket=? AND ident=?')
            ->execute([$key, $ident ?? client_ip()]);
    } catch (Exception $e) { /* non-fatal */ }
}

/* ── 6 · Bot traps ───────────────────────────────────────── */
/**
 * Renders the invisible trap fields. Put inside every public form.
 *  - website / company : honeypots. Real users never see or fill them.
 *  - _ts               : signed timestamp, proves the form was actually served.
 */
function bot_trap_fields(): string
{
    $ts   = time();
    $sig  = hash_hmac('sha256', (string)$ts, bot_secret());
    $css  = 'position:absolute!important;left:-9999px!important;width:1px;height:1px;'
          . 'opacity:0;pointer-events:none;';
    return
        '<div aria-hidden="true" style="' . $css . '">' .
          '<label>Website<input type="text" name="website" tabindex="-1" autocomplete="off" value=""></label>' .
          '<label>Company<input type="text" name="company" tabindex="-1" autocomplete="off" value=""></label>' .
        '</div>' .
        '<input type="hidden" name="_ts" value="' . $ts . '">' .
        '<input type="hidden" name="_sig" value="' . $sig . '">';
}

function bot_secret(): string
{
    // Derived from the DB password so it is unique per install and not stored twice.
    return hash('sha256', 'sopanam-bot-trap|' . DB_PASS . '|' . DB_NAME);
}

/**
 * Verifies the trap. Returns '' if human-plausible, otherwise a reason string.
 * $minSeconds — a human cannot meaningfully complete a form faster than this.
 */
function bot_trap_check(int $minSeconds = 3, int $maxSeconds = 7200): string
{
    if (!empty($_POST['website']) || !empty($_POST['company'])) return 'honeypot';

    $ts  = $_POST['_ts']  ?? '';
    $sig = $_POST['_sig'] ?? '';
    if ($ts === '' || $sig === '') return 'no_timestamp';
    if (!hash_equals(hash_hmac('sha256', (string)$ts, bot_secret()), (string)$sig)) return 'bad_signature';

    $age = time() - (int)$ts;
    if ($age < $minSeconds) return 'too_fast';
    if ($age > $maxSeconds) return 'expired';

    return '';
}

/* ── 7 · Lightweight security log ────────────────────────── */
function sec_log(string $event, string $detail = ''): void
{
    try {
        db()->prepare('INSERT INTO security_log (event, detail, ip, ua, created_at) VALUES (?,?,?,?,NOW())')
            ->execute([
                $event,
                mb_substr($detail, 0, 500),
                client_ip(),
                mb_substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 255),
            ]);
    } catch (Exception $e) { /* never let logging break the request */ }
}

/* ── 8 · Outbound mail ───────────────────────────────────────
   Uses PHP mail(), which on Namecheap/cPanel routes through the local
   Exim server. Adequate for low volume. If reset emails land in spam,
   move to authenticated SMTP (see SECURITY-SETUP.md). */
function site_mail(string $to, string $subject, string $bodyText): bool
{
    $host = $_SERVER['HTTP_HOST'] ?? 'vedanta.study';
    $from = 'no-reply@' . preg_replace('/^www\./', '', $host);

    $headers = [
        'From: Vedanta Study <' . $from . '>',
        'Reply-To: info.vedanta.study@gmail.com',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'X-Mailer: vedanta.study',
        'Auto-Submitted: auto-generated',
    ];

    // Guard against header injection via the address itself.
    if (!filter_var($to, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $to)) {
        return false;
    }

    $subject = preg_replace('/[\r\n]/', '', $subject);

    $ok = @mail($to, $subject, $bodyText, implode("\r\n", $headers), '-f' . $from);
    if (!$ok) error_log('site_mail failed to ' . $to);
    return $ok;
}

/** Absolute URL to a file inside /app/auth/, correct in any subfolder. */
function auth_url(string $file): string
{
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
          || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $dir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/app/auth/x.php')), '/');
    return ($https ? 'https://' : 'http://') . ($_SERVER['HTTP_HOST'] ?? '') . $dir . '/' . $file;
}
