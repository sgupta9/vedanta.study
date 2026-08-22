/* ============================================================
   formguard.js — spam protection for every public form.

   Replaces the old pattern of POSTing straight to a Google Form
   URL embedded in the page. Submissions now go to app/contact.php,
   which validates a CSRF token, a signed timestamp, a honeypot and
   a per-IP rate limit before forwarding anything to Google.

   Include on every page that has a contact/enquiry form:
     <script src="<prefix>common/js/formguard.js" defer></script>
============================================================ */
(function () {
  'use strict';

  /* Work out how deep this page sits, so /app/ resolves either way. */
  function appBase() {
    var s = document.currentScript ||
            document.querySelector('script[src*="formguard.js"]');
    var src = s ? s.getAttribute('src') : 'common/js/formguard.js';
    var prefix = src.slice(0, src.indexOf('common/js/formguard.js'));
    return prefix + 'app/';
  }
  var BASE = appBase();

  var tokenPromise = null;
  function getToken() {
    if (!tokenPromise) {
      tokenPromise = fetch(BASE + 'form-token.php', { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error('token'); return r.json(); });
    }
    return tokenPromise;
  }

  function addHoneypots(form) {
    if (form.querySelector('input[name="website"]')) return;
    var wrap = document.createElement('div');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.cssText =
      'position:absolute!important;left:-9999px!important;top:auto;' +
      'width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;';
    wrap.innerHTML =
      '<label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label>' +
      '<label>Company<input type="text" name="company" tabindex="-1" autocomplete="off"></label>';
    form.appendChild(wrap);
  }

  function showNote(form, text, good) {
    var box = form.querySelector('.fg-note');
    if (!box) {
      box = document.createElement('div');
      box.className = 'fg-note';
      box.setAttribute('role', 'status');
      box.style.cssText = 'margin-top:14px;padding:12px 14px;border-radius:10px;' +
                          'font-size:14px;line-height:1.5;';
      form.appendChild(box);
    }
    box.style.background = good ? '#ecfdf3' : '#fef3f2';
    box.style.color      = good ? '#027a48' : '#b42318';
    box.textContent = text;
  }

  function wire(form) {
    if (form.dataset.fgWired) return;
    form.dataset.fgWired = '1';

    /* Stop the browser from ever POSTing to Google directly again. */
    form.removeAttribute('action');
    form.removeAttribute('target');
    form.setAttribute('method', 'post');

    addHoneypots(form);
    getToken().catch(function () { /* handled at submit time */ });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var btn = form.querySelector('button[type="submit"], input[type="submit"]');
      var origLabel = btn ? btn.textContent : '';

      /* Client-side honeypot check — saves a round trip on obvious bots. */
      var hp = form.querySelector('input[name="website"]');
      var hc = form.querySelector('input[name="company"]');
      if ((hp && hp.value) || (hc && hc.value)) {
        showNote(form, 'Thank you! Your message has been received.', true);
        return;                       /* silently discard */
      }

      if (!form.checkValidity()) { form.reportValidity(); return; }

      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

      getToken().then(function (t) {
        var fd = new FormData(form);
        fd.set('_csrf', t.csrf);
        fd.set('_ts',  t.ts);
        fd.set('_sig', t.sig);

        /* Normalise field names: the old markup used entry.NNNN names. */
        var map = {
          'entry.1359782157': 'name',
          'entry.868180908' : 'mobile',
          'entry.1850310232': 'email',
          'entry.1412291420': 'message'
        };
        Object.keys(map).forEach(function (k) {
          if (fd.has(k)) { fd.set(map[k], fd.get(k)); fd.delete(k); }
        });

        return fetch(BASE + 'contact.php', {
          method: 'POST',
          body: fd,
          credentials: 'same-origin',
          headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });
      }).then(function (r) {
        return r.json().catch(function () {
          return { ok: false, message: 'Unexpected response from the server.' };
        });
      }).then(function (d) {
        if (d && d.ok) {
          form.reset();
          tokenPromise = null;              /* fresh timestamp next time */
          showNote(form, d.message || 'Thank you! Your message has been received.', true);
          var legacy = document.getElementById('footerSuccessMessage');
          if (legacy) legacy.style.display = 'block';
        } else {
          showNote(form, (d && d.message) ||
            'Could not send your message. Please email info.vedanta.study@gmail.com directly.', false);
        }
      }).catch(function () {
        showNote(form, 'Could not reach the server. Please check your connection and try again.', false);
      }).then(function () {
        if (btn) { btn.disabled = false; btn.textContent = origLabel || 'Send Message'; }
      });
    });
  }

  function init() {
    /* Only public enquiry/contact forms. The login form posts to our own
       PHP and must keep its action — never match it here. */
    var forms = document.querySelectorAll(
      'form[action*="docs.google.com"], form.contact-form'
    );
    Array.prototype.forEach.call(forms, function (f) {
      if (f.id === 'loginForm' || f.hasAttribute('data-no-formguard')) return;
      wire(f);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
