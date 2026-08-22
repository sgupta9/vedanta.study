/**
 * CookieConsent v3 Initialization (by Orest Bida)
 * https://github.com/orestbida/cookieconsent
 */
(function () {
  "use strict";

  function policyHref(page) {
    var isApp = location.pathname.indexOf("/app/") !== -1;
    if (page === "cookie") return isApp ? "cookie-policy.php" : "/cookies.html";
    return isApp ? "privacy-policy.php" : "/privacy.html";
  }

  var COOKIE_POLICY_HTML = `
    <h4>1. What Are Cookies?</h4>
    <p>Cookies and browser local storage tokens are small data files placed on your device to keep your session secure and remember your interface preferences.</p>

    <h4>2. Essential Session Cookies</h4>
    <p>We use strictly necessary cookies to keep you signed in where applicable and to secure forms against CSRF attacks. If you select \"Stay logged in\" in the app, your session cookie is preserved for 30 days.</p>

    <h4>3. Local Storage Preferences</h4>
    <p>Your theme preference (Light, Dark, or System Default) and, in the app, your dashboard layout settings are stored locally on your device (<code>localStorage</code>). They are never transmitted to third parties.</p>

    <h4>4. Anonymous Analytics</h4>
    <p>With your consent, anonymized, aggregated page interaction metrics are processed to help us understand which pages and tools are most helpful. IP anonymization is active at all times.</p>

    <div style=\"margin-top:20px;text-align:center;display:flex;gap:10px;justify-content:center;flex-wrap:wrap\">
      <button class=\"btn btn-accent\" style=\"border-radius:10px;padding:8px 22px;font-weight:600\" onclick=\"closePolicyModal();openCookieSettings()\">Manage Preferences</button>
      <a href=\"${policyHref('cookie')}\" style=\"border-radius:10px;padding:8px 22px;font-weight:600;border:1px solid var(--border,#E4DDD3);display:inline-flex;align-items:center\">Read Full Policy</a>
    </div>
  `;

  var PRIVACY_POLICY_HTML = `
    <h4>1. Commitment to Privacy & Sādhanā Sacredness</h4>
    <p>At <strong>vedanta.study</strong> and <strong>Sopānam</strong>, we treat your daily self-development, reflections, and spiritual practices with the utmost confidentiality. Self-inquiry requires complete trust.</p>
    
    <h4>2. Your Personal Journal is Private</h4>
    <p>All daily journal records, Three Guṇas distributions, study minutes, and Ladder of Fall reflections are private to your account. We do not sell, rent, monetize, or share your journal entries with any third party, advertiser, or data broker.</p>
    
    <h4>3. Account Security</h4>
    <p>Passwords are protected with state-of-the-art one-way cryptographic hashing (bcrypt/Argon2). We never store plain text passwords.</p>
    
    <h4>4. Data Ownership & Deletion</h4>
    <p>You maintain 100% ownership of your data. You may edit, export, or permanently delete individual records or your complete account at any time via your Profile Settings.</p>

    <div style=\"margin-top:20px;text-align:center\">
      <a href=\"${policyHref('privacy')}\" style=\"border-radius:10px;padding:8px 22px;font-weight:600;border:1px solid var(--border,#E4DDD3);display:inline-flex;align-items:center\">Read Full Policy</a>
    </div>
  `;

  window.openPolicyModal = function (type) {
    var overlay = document.getElementById("policyModalOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "policyModalOverlay";
      overlay.className = "policy-modal-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.innerHTML = `
        <div class="policy-modal-card">
          <div class="policy-modal-header">
            <h3 id="policyModalTitle">Policy</h3>
            <button class="policy-modal-close" onclick="closePolicyModal()" aria-label="Close modal">&times;</button>
          </div>
          <div class="policy-modal-body" id="policyModalBody"></div>
        </div>
      `;
      document.body.appendChild(overlay);

      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closePolicyModal();
      });
    } else {
      document.body.appendChild(overlay);
    }

    var titleEl = document.getElementById("policyModalTitle");
    var bodyEl = document.getElementById("policyModalBody");

    if (type === "cookie") {
      titleEl.textContent = "Cookie Policy";
      bodyEl.innerHTML = COOKIE_POLICY_HTML;
    } else {
      titleEl.textContent = "Privacy Policy";
      bodyEl.innerHTML = PRIVACY_POLICY_HTML;
    }

    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.closePolicyModal = function () {
    var overlay = document.getElementById("policyModalOverlay");
    if (overlay) {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePolicyModal();
  });

  function applyDarkClass() {
    var isDark = document.documentElement.classList.contains("dark-mode");
    if (isDark) {
      if (!document.documentElement.classList.contains("cc--darkmode")) {
        document.documentElement.classList.add("cc--darkmode");
      }
    } else {
      document.documentElement.classList.remove("cc--darkmode");
    }
  }

  function initCC() {
    if (typeof CookieConsent === "undefined") {
      return;
    }

    applyDarkClass();

    CookieConsent.run({
      autoShow: true,
      disablePageInteraction: false,
      guiOptions: {
        consentModal: {
          layout: "box",
          position: "bottom center",
          equalWeightButtons: true,
          flipButtons: false
        },
        preferencesModal: {
          layout: "box",
          position: "middle center",
          equalWeightButtons: true,
          flipButtons: false
        }
      },
      categories: {
        necessary: {
          readOnly: true,
          enabled: true
        },
        analytics: {
          enabled: false
        }
      },
      language: {
        default: "en",
        translations: {
          en: {
            consentModal: {
              title: "We use cookies",
              description: "This website uses essential cookies to secure your session, remember your preferences, and understand engagement to improve the self-development tools.",
              acceptAllBtn: "Accept All",
              acceptNecessaryBtn: "Reject All",
              showPreferencesBtn: "Manage Preferences",
              footer: "<a href=\"javascript:void(0)\" onclick=\"openPolicyModal('cookie')\">Cookie Policy</a> &nbsp;&bull;&nbsp; <a href=\"javascript:void(0)\" onclick=\"openPolicyModal('privacy')\">Privacy Policy</a>"
            },
            preferencesModal: {
              title: "Cookie &amp; Privacy Preferences",
              acceptAllBtn: "Accept All",
              acceptNecessaryBtn: "Reject All",
              savePreferencesBtn: "Save Preferences",
              closeIconLabel: "Close",
              sections: [
                {
                  title: "Cookie Usage",
                  description: "We use essential cookies to keep your session and preferences working correctly. You can choose whether to enable anonymized analytics."
                },
                {
                  title: "Strictly Necessary Cookies <span class=\"pm__badge\">Always Active</span>",
                  description: "These cookies are required for fundamental functions like logging in, session validation, and dark mode.",
                  linkedCategory: "necessary"
                },
                {
                  title: "Analytics Cookies",
                  description: "Anonymized usage analytics help us understand which disciplines and tools are most helpful.",
                  linkedCategory: "analytics"
                },
                {
                  title: "More Information",
                  description: "Learn more on our <a href=\"javascript:void(0)\" onclick=\"openPolicyModal('cookie')\">Cookie Policy</a> and <a href=\"javascript:void(0)\" onclick=\"openPolicyModal('privacy')\">Privacy Policy</a> pop-ups."
                }
              ]
            }
          }
        }
      },
      onConsent: function () {
        if (CookieConsent.acceptedCategory("analytics")) {
          if (typeof loadGoogleAnalytics === "function") loadGoogleAnalytics();
        }
      },
      onChange: function () {
        if (CookieConsent.acceptedCategory("analytics")) {
          if (typeof loadGoogleAnalytics === "function") loadGoogleAnalytics();
        }
      }
    });
  }

  window.openCookieSettings = function () {
    if (typeof CookieConsent !== "undefined" && typeof CookieConsent.showPreferences === "function") {
      CookieConsent.showPreferences();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCC);
  } else {
    initCC();
  }
})();
