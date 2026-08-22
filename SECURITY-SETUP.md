# vedanta.study — audit fixes & deployment guide

Everything below is already in this archive. Follow the steps in order.

---

## ⚠ Step 0 — Do this before anything else

**Your database password was in `app/config.php` inside the zip you uploaded, in plain text.**
Treat it as compromised and rotate it now:

1. cPanel → **MySQL Databases** → *Current Users* → `vedamurn_servervedanta` → **Change Password**
2. Generate a long random password, save it in your password manager
3. Update `DB_PASS` in `app/config.php` before uploading

> Note: `bot_secret()` in `security.php` is derived from `DB_PASS`. Changing the
> password invalidates any form tokens issued in the previous few minutes — a
> visitor mid-submission may need to reload once. Harmless, but do it at a quiet hour.

Also consider moving `config.php` **above** the web root (e.g. `/home/vedamurn/private/config.php`)
and changing the include in `common.php` to point there. Then no Apache misconfiguration
can ever expose it.

---

## Step 1 — Database

phpMyAdmin → select `vedamurn_spiritualityapp_v1` → **SQL** tab → paste and run
`app/install/security-tables.sql`.

Creates `rate_limits` and `security_log`, and adds a UNIQUE index on `users.username`.

> If the `ALTER TABLE ... uniq_username` line errors with *Duplicate entry*, you have
> duplicate usernames already. Find them with:
> `SELECT username, COUNT(*) c FROM users GROUP BY username HAVING c > 1;`
> Resolve those, then re-run just that line.

---

## Step 2 — Upload

Upload the whole tree, preserving structure. The `.htaccess` files are hidden —
in cPanel File Manager turn on **Settings → Show Hidden Files** or they will be skipped.

| File | Purpose |
|---|---|
| `/.htaccess` | directory listing off, HTTPS, headers, bad-bot & WAF rules |
| `/common/.htaccess` | assets served but folder not browsable |
| `/app/.htaccess` | config/common/sql blocked, installer sealed, noindex |
| `/app/auth/.htaccess` | no listing, no caching, noindex |
| `/app/install/.htaccess` | `Require all denied` |

---

## Step 3 — Delete the installer

Once the app runs, **delete `/app/install/` entirely**. It contains `install.php`,
which had no authentication and would execute schema SQL for anyone who found it.
It is now blocked two ways, but deletion is the only real fix.

---

## Step 4 — Verify

Open each of these. You want the result in the right column.

| URL | Expected |
|---|---|
| `https://vedanta.study/common/images/` | 403 or redirect — **never a file list** |
| `https://vedanta.study/app/config.php` | 403 Forbidden — **never PHP source or a blank page** |
| `https://vedanta.study/app/common.php` | 403 Forbidden |
| `https://vedanta.study/app/install/install.php` | 403 Forbidden (or 404 after deletion) |
| `https://vedanta.study/app/install/schema.sql` | 403 Forbidden |
| `http://vedanta.study/` | redirects to `https://` |
| `https://vedanta.study/.htaccess` | 403 Forbidden |
| any page footer | Privacy Policy + Terms of Use links resolve |

**A blank white page on `config.php` is not a pass.** It means PHP executed the file
rather than Apache blocking it — the deny rule isn't active. Check that `AllowOverride`
permits it (it does on Namecheap by default) and that the file uploaded.

Then test the real flows:
- Submit the contact form on the homepage → success message → check the Google Sheet
- Submit it twice more within the hour → the fourth is refused (rate limit working)
- Register a new account → it should require the arithmetic answer
- Enter a wrong password 6 times → you should be locked out for 15 minutes

---

## What was changed

### Navigation, footers and legal links
- **115 pages** now link to `privacy.html` and `terms.html`. Previously **zero** did —
  both pages existed but the footer contained `<a href="#">` placeholders on 88 pages
  and `<a href="../index.html">` on 7 more, so the policies were unreachable.
- **26 pages** were missing the Login nav item; added.
- All links are **depth-aware relative paths** (`privacy.html` / `../privacy.html` /
  `../../privacy.html`) per the hosting constraint.
- **1 page** used absolute paths (`/research.html`), which break under `/app/`-style
  subdirectory resolution; converted to relative.
- Repaired broken links on 4 pages (`../blogs.html` → `../blog.html`,
  `yoga-sutras.html` → `yoga-sutra.html`, and others).

### Bot / abuse protection
The contact form is the big one. Previously **97 pages** POSTed straight to
`docs.google.com/.../formResponse`, with the form ID and the `entry.NNNN` field names
sitting in the page source. Any script could POST to Google directly and never touch
your site — no client-side check could have stopped that.

Now: forms POST to `app/contact.php`, which validates server-side and then forwards.
The Google endpoint appears nowhere in the HTML.

| Layer | Where |
|---|---|
| CSRF token | `app/form-token.php` → validated in `contact.php` |
| Honeypot fields (`website`, `company`) | injected by `formguard.js`, checked server-side |
| HMAC-signed timestamp — form must be ≥3s old and unmodified | `bot_trap_fields()` / `bot_trap_check()` |
| Rate limit: 3/hour, 8/day per IP | `rate_ok()` |
| Content heuristics: link-farm, header injection, spam keywords | `contact.php` |

Registration adds an arithmetic challenge, a 10-character password minimum with
letters + digits, confirm-password, 3 accounts/IP/hour, and a submit button that
only enables after real interaction (with an 8-second accessibility fallback).

Login adds dual rate-limit buckets — 10/15min per IP *and* 5/15min per username, so
neither one attacker on many accounts nor a botnet on one account gets through —
plus constant-time comparison so timing can't reveal valid usernames.

### Session & application security
- Session cookies: `HttpOnly`, `Secure`, `SameSite=Lax`, `use_strict_mode`
- Session ID rotated every 30 minutes and on every privilege change
- Session bound to a user-agent fingerprint
- CSRF required on every `*_save` API action; `app.js` sends `X-CSRF-Token` automatically and retries once on rotation
- API write quota: 240/hour per user
- `display_errors` off, `log_errors` on — no stack traces or DB errors to the browser
- `require_login()` returns JSON 401 to AJAX callers instead of an HTML redirect
- Security events recorded to `security_log`

---

## Two things I could not fix for you

**1. `common/js/bgita-data/ch01.js` does not exist.**
`research/bgita/ch01.html` loads it, so Bhagavad Gītā Chapter 1 renders empty.
Files `ch02.js` through `ch18.js` are all present — chapter 1's data was never created.
You'll need to author it.

**2. `research/research-card-snippet.html`** was a development scratch file that was
publicly reachable and contained broken references. I renamed it to
`research-card-snippet.html.txt` so it no longer serves as a page. Delete it if unused.

Three pages — `research/bhagavatam1.html`, `research/body.html`, `research/stories.html` —
use their own bespoke navigation rather than the standard nav. They now have correct
footers and legal links, but if you want the standard menu on them they need
hand-editing or a pass through your bake script.

---

## Honest limits of this work

- **This is source-level review, not live penetration testing.** I could not execute the
  PHP or query your database. Verify against the checklist in Step 4 after uploading.
- **`.htaccess` rules assume Apache 2.4** (`Require all denied`). That is what Namecheap
  cPanel runs. On Apache 2.2 the syntax would need `Order deny,allow`.
- **Determined attackers still get through the form.** Honeypots and timing traps stop
  commodity spam bots, not a human with a browser or a bot built specifically for your
  site. If spam persists, add Cloudflare Turnstile — it's free, privacy-respecting, and
  slots into `contact.php` in about ten lines.
- **No email verification on registration.** Someone can still create an account with a
  fake address. Worth adding if the member area grows.
- **I did not review the ~20 remaining `app/*.php` pages** line by line for SQL injection.
  Spot checks showed consistent use of prepared statements via PDO, which is the right
  pattern, but that's a sample, not a proof.
