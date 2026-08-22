<?php
require_once __DIR__ . '/common.php';
page_head('Cookie Policy', 'Today');
?>
<div class="container-xl" style="max-width:880px;margin:20px auto 60px;box-sizing:border-box">
  <div style="margin-bottom:16px">
    <a class="btn-ghost" href="index.php" title="Go to Dashboard">
      <i class="ti ti-arrow-left" style="margin-right:4px"></i> Dashboard
    </a>
  </div>
  <div class="card" style="padding:32px">
    <div class="section-title-row" style="margin-bottom:12px">
      <h1 style="font-family:var(--font-heading);font-size:2rem;margin:0">Cookie Policy</h1>
    </div>
    <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:24px">Last updated: <?= date('F j, Y') ?></p>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-cookie" style="color:var(--accent);font-size:1.15rem"></i>1. What Are Cookies?</h2>
    <p style="font-size:0.92rem;line-height:1.7;color:var(--text)">
      Cookies are small text files that are placed on your computer or mobile device when you visit a website.
      They are widely used to make websites work efficiently and to provide reporting information to the website owners.
      At <strong>Sopānam</strong>, we use cookies to ensure seamless navigation, preserve your dark mode preferences,
      secure your active session, and (with your explicit consent) gather anonymous usage analytics.
    </p>
  </section>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-list-details" style="color:var(--accent);font-size:1.15rem"></i>2. Types of Cookies We Use</h2>
    
    <div style="margin-bottom:16px">
      <h3 style="font-size:1.05rem;font-weight:600;margin-bottom:4px;color:var(--accent-dark)">A. Strictly Necessary Cookies (Essential)</h3>
      <p style="font-size:0.9rem;line-height:1.65;color:var(--text-muted)">
        These cookies are essential for you to browse the application and use its features, such as accessing secure account areas and validating CSRF security tokens.
        Without these cookies, basic functionality like remaining logged in cannot be provided.
      </p>
    </div>

    <div style="margin-bottom:16px">
      <h3 style="font-size:1.05rem;font-weight:600;margin-bottom:4px;color:var(--accent-dark)">B. Functionality & Preference Cookies</h3>
      <p style="font-size:0.9rem;line-height:1.65;color:var(--text-muted)">
        These cookies allow the site to remember choices you make (such as dark mode preferences or custom dashboard widget layouts) to provide a more personalized experience.
      </p>
    </div>

    <div style="margin-bottom:16px">
      <h3 style="font-size:1.05rem;font-weight:600;margin-bottom:4px;color:var(--accent-dark)">C. Performance & Analytics Cookies (Google Analytics)</h3>
      <p style="font-size:0.9rem;line-height:1.65;color:var(--text-muted)">
        With your consent, we use Google Analytics to collect information about how visitors interact with our application.
        This includes metrics such as page views, time spent on reflections, and navigation patterns.
        All analytics data is collected in an aggregated, anonymous format to help us continuously improve Sopānam.
      </p>
    </div>
  </section>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-settings" style="color:var(--accent);font-size:1.15rem"></i>3. How to Manage Your Cookie Consent</h2>
    <p style="font-size:0.92rem;line-height:1.7;color:var(--text);margin-bottom:12px">
      When you first visit Sopānam, a consent banner presents you with options to accept or reject analytics tracking cookies.
      You can change your consent preferences at any time using the controls below:
    </p>

    <div style="display:flex;gap:12px;flex-wrap:wrap;margin:16px 0">
      <button class="btn-accent" style="display:inline-flex;align-items:center;gap:6px" onclick="if(window.CookieConsent){CookieConsent.acceptCategory('all');}">
        <i class="ti ti-check"></i> Accept All Cookies
      </button>
      <button class="btn-ghost" style="display:inline-flex;align-items:center;gap:6px" onclick="if(window.CookieConsent){CookieConsent.acceptCategory([]);}">
        <i class="ti ti-x"></i> Reject Non-Essential Cookies
      </button>
      <button class="btn-ghost" style="display:inline-flex;align-items:center;gap:6px" onclick="openCookieSettings()">
        <i class="ti ti-adjustments"></i> Manage Preferences
      </button>
    </div>
  </section>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-help-circle" style="color:var(--accent);font-size:1.15rem"></i>4. Questions & Support</h2>
    <p style="font-size:0.92rem;line-height:1.7;color:var(--text)">
      If you have any questions regarding our Cookie Policy, please refer to our <a href="privacy-policy.php" style="color:var(--accent-dark);font-weight:600">Privacy Policy</a> or contact the Sopānam support team.
    </p>
  </section>

  </div>
</div>
<?php page_foot(); ?>
</body>
</html>
