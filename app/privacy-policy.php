<?php
require_once __DIR__ . '/common.php';
page_head('Privacy Policy', 'Today');
?>
<div class="container-xl" style="max-width:880px;margin:20px auto 60px;box-sizing:border-box">
  <div style="margin-bottom:16px">
    <a class="btn-ghost" href="index.php" title="Go to Dashboard">
      <i class="ti ti-arrow-left" style="margin-right:4px"></i> Dashboard
    </a>
  </div>
  <div class="card" style="padding:32px">
    <div class="section-title-row" style="margin-bottom:12px">
      <h1 style="font-family:var(--font-heading);font-size:2rem;margin:0">Privacy Policy</h1>
    </div>
    <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:24px">Last updated: <?= date('F j, Y') ?></p>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-shield-lock" style="color:var(--accent);font-size:1.15rem"></i>1. Commitment to Privacy</h2>
    <p style="font-size:0.92rem;line-height:1.7;color:var(--text)">
      At <strong>Sopānam</strong>, your self-development, daily reflections, and self-observations are held with the highest respect and confidentiality.
      We believe that self-inquiry requires a safe, secure space. This Privacy Policy outlines how your information is collected, protected, and processed when you use our application.
    </p>
  </section>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-database" style="color:var(--accent);font-size:1.15rem"></i>2. Information We Collect</h2>
    
    <div style="margin-bottom:16px">
      <h3 style="font-size:1.05rem;font-weight:600;margin-bottom:4px;color:var(--accent-dark)">A. Account Information</h3>
      <p style="font-size:0.9rem;line-height:1.65;color:var(--text-muted)">
        When you register for an account, we store your username and securely hashed credentials. Your account information is used strictly to authenticate you and display your personal dashboard.
      </p>
    </div>

    <div style="margin-bottom:16px">
      <h3 style="font-size:1.05rem;font-weight:600;margin-bottom:4px;color:var(--accent-dark)">B. Self-Observation & Practice Entries</h3>
      <p style="font-size:0.9rem;line-height:1.65;color:var(--text-muted)">
        Any data you record regarding your daily practices—such as study minutes, sleep quality, Svadharma focus, Guṇa distributions, and Ladder of Fall incident logs—are stored in your private account database.
        This data is accessible only by you and is never shared, published, or sold to third parties.
      </p>
    </div>

    <div style="margin-bottom:16px">
      <h3 style="font-size:1.05rem;font-weight:600;margin-bottom:4px;color:var(--accent-dark)">C. Usage & Interaction Data (Google Analytics)</h3>
      <p style="font-size:0.9rem;line-height:1.65;color:var(--text-muted)">
        If you grant consent via our Cookie Banner, we collect anonymous usage statistics through Google Analytics.
        This includes browser type, operating system, pages visited, and feature interactions.
        This information is processed in an aggregate, anonymized manner to improve application performance and design.
      </p>
    </div>
  </section>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-settings-2" style="color:var(--accent);font-size:1.15rem"></i>3. How We Use Your Information</h2>
    <ul style="font-size:0.92rem;line-height:1.7;color:var(--text);padding-left:20px;margin-bottom:12px">
      <li>To calculate your overall day scores, streak progress, and level achievements.</li>
      <li>To generate your 30-day trends, monthly personality shifts, and reflective charts.</li>
      <li>To safeguard your session security against unauthorized access or forgery attempts.</li>
      <li>To understand application navigation patterns and improve interface responsiveness.</li>
    </ul>
  </section>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-lock-access" style="color:var(--accent);font-size:1.15rem"></i>4. Data Rights & Control</h2>
    <p style="font-size:0.92rem;line-height:1.7;color:var(--text)">
      You maintain complete ownership of your entry data. You may edit or delete any daily entry or personality chart at any time directly through the interface.
      If you wish to export or delete your account permanently, please contact our administrator.
    </p>
  </section>

  <section style="margin-bottom:24px">
    <h2 style="font-family:var(--font-heading);font-size:1.3rem;margin-bottom:8px;display:flex;align-items:center;gap:9px"><i class="ti ti-cookie" style="color:var(--accent);font-size:1.15rem"></i>5. Cookie & Consent Preferences</h2>
    <p style="font-size:0.92rem;line-height:1.7;color:var(--text);margin-bottom:12px">
      You can view or update your cookie preferences at any time on our <a href="cookie-policy.php" style="color:var(--accent-dark);font-weight:600">Cookie Policy</a> page.
    </p>
  </section>

  </div>
</div>
<?php page_foot(); ?>
</body>
</html>
