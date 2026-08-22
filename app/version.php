<?php
require_once __DIR__ . '/common.php';
page_head('Version History & Changelog', 'Today');
?>
<div class="container-xl" style="max-width:880px;margin:20px auto 60px">
  
  <div style="margin-bottom:16px">
    <a class="btn-ghost" href="index.php" title="Go to Dashboard">
      <i class="ti ti-arrow-left" style="margin-right:4px"></i> Dashboard
    </a>
  </div>

  <div class="card" style="padding:32px">
    <div class="section-title-row" style="margin-bottom:6px">
      <h1 style="font-family:var(--font-heading);font-size:2rem;margin:0">Sopānam Version History</h1>
    </div>
    <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:24px">
      Changelog, architectural milestones, and feature implementation updates.
    </p>

    <!-- Version v19.1.4 — CURRENT -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span class="level-pill" style="padding:3px 12px;border-radius:100px;background:var(--accent-light);color:var(--accent-dark);font-weight:700">v19.1.4 Current</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Fixed: New Accounts Could Not Be Created</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Root cause:</strong> registration inserts a new row into a <code>users</code> table whose <code>email_verified</code>/<code>verify_token</code>/<code>verify_token_expires</code> columns were added in v18 — but only via a <em>manual</em>, one-time install page (<code>app/install/migrate_email_verification.php</code>) that has to be visited by hand. Any database that predates v18 and never had that page run was simply missing those 3 columns, so every new sign-up's database insert failed with a generic "Something went wrong creating the account" and no way for a visitor to know why.</li>
        <li><strong>Fix:</strong> these 3 columns now self-heal automatically — the same way <code>full_name</code>, <code>reminder_time</code>, and <code>default_pers_view</code> already did on every request since v18, just inconsistently missed for these three. No install page to remember to visit; the very first request against an old database adds them on the spot, and grandfathers existing accounts in as already-verified so nobody who could already sign in gets newly locked out.</li>
      </ul>
    </div>

    <!-- Version v19.1.3 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v19.1.3</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Fonts Reverted, Watermark &amp; Auth-Page Fixes, Sleep/Study Sub-Tabs</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Typeface reverted</strong> to the classic Playfair Display / Inter pairing used through v15/v17, on request — everything else about the redesign (palette, layout, icons) stays as-is.</li>
        <li><strong>"Thought for the Day" watermark fixed</strong> — the decorative quote mark was positioned partly above the card's own edge, which its rounded-corner clipping was silently cutting off, making it nearly invisible. A similar decorative icon on dashboard widget cards had drifted out of its intended top-right position for the same class of reason (anchored to the wrong parent element) — both fixed and set to render consistently big-but-subtle in the top-right corner.</li>
        <li><strong>Theme / Category / Topic</strong> on the Thought card no longer show as labeled text — Theme now sits on its own line below the "Thought for the Day" heading, with the rest shown as a plain "|"-separated line beneath it, on the dashboard, day entry, and Daily Review alike.</li>
        <li><strong>Auth pages fixed</strong> (Register, Login, Forgot/Reset Password) — they were missing a stylesheet, leaving the leaf-icon badge invisible and every button showing its unstyled browser-default border. Fixed by loading the same base styles every other app page already gets.</li>
        <li><strong>Sleep and Study</strong> are now sub-tabs within day-entry's Overall step, rather than one long scroll — same tab pattern already used on the Reviews page.</li>
        <li><strong>All pop-up graphs now show their numbers</strong> on the chart, not just the two "last 30 days" trend modals from v19.1.2 — extended to the Personality History chart and Progress's 5-week trend chart.</li>
        <li>App Login page: "Direct Sign In" renamed to "Seekers Login".</li>
      </ul>
    </div>

    <!-- Version v19.1.2 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v19.1.2</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Webapp Install, Favicon &amp; Cookie-Consent Fixes</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>"Save as Web App" fixed</strong> — the manifest's icon paths were wrong, so Android's install prompt fell back to a generic icon; the app now has its own manifest pointed at the right icons, the right name ("Vedanta Study"), and the right start page.</li>
        <li><strong>Favicon fixed everywhere</strong> — every page was linking a 2.9MB SVG favicon ahead of the properly-sized PNG, which could easily fail to render in time. Removed site-wide.</li>
        <li>The App Login page's version badge now shows the real current version and opens a changelog pop-up on click; that page also picked up the Serene Path colors/type it had been missing.</li>
        <li><strong>Second cookie-consent bug found:</strong> `common.php` still carried its own leftover copy of the "Manage Preferences" handler, loaded after — and silently overriding — the real one, so that button was quietly redirecting to the Cookie Policy page instead of opening the actual preferences popup. Removed.</li>
        <li>Desktop top nav now uses the same filled/outline icon set as the mobile bottom nav, instead of plain outline icons.</li>
        <li>Dashboard's duplicate dark-mode toggle removed (the header's is the only one now); "Customise dashboard" stands alone.</li>
        <li>"Thought for the Day" — Theme/Category/Sub-category/Topic no longer run into the label on one line; now a separate row above the quote.</li>
      </ul>
    </div>

    <!-- Version v19.1.1 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v19.1.1</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Design Feedback Round: Bottom Nav, Radar Chart, Trend Numbers</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Bottom nav</strong> is more translucent and subdued, and now shows a filled icon for the active tab and an outline icon for the rest — matching the light/empty distinction most mobile tab bars use.</li>
        <li><strong>Fixed the Personality Chart's radar view</strong> overflowing the page on the dashboard — a Chart.js sizing gotcha that's now fixed for every chart in the app, not just that one.</li>
        <li><strong>"Last 30 days" trend graphs</strong> (dashboard widgets and Daily Review) now show each point's number directly on the chart instead of only on hover.</li>
        <li>Day entry's Body step now reads "Time spent in physical activities like Yoga, Gym, Walking, Jogging etc"; each wizard step also gained its short description back under the title (it was written but never actually displayed).</li>
        <li><strong>Reviews hub</strong> icons were rendering inconsistently because their wrapper used a `&lt;span&gt;` around block-level content — an actual markup bug, not just styling. Fixed, and added a trailing arrow for a cleaner, more tappable row.</li>
      </ul>
    </div>

    <!-- Version v19.1 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v19.1</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">"Serene Path" Redesign — New Palette, Type, and a Step-Wizard Day Entry</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>New visual language:</strong> replaced the terracotta/sage palette with the "Serene Path" design system's warm alabaster background and muted ochre accent, and swapped Playfair Display/Inter for Libre Caslon Text/Hanken Grotesk. Cards are now 16px-rounded, buttons and chips are fully pill-shaped, and shadows are softer and more diffuse throughout.</li>
        <li><strong>Day entry is now a step-wizard:</strong> the 8 sections (Overall, Body, Action, Mind, Ladder, Intellect, Spiritual, Reflection) show one at a time behind a pill-stepper you can tap or scroll through, with Back/Next controls — instead of all 8 stacked as an expand/collapse accordion. Nothing about what you can enter, or how it saves, changed.</li>
        <li><strong>Themed sliders:</strong> every slider across the app (day entry, quarterly/half-yearly/annual reviews) now shows a filled accent-colored track up to its current value, not just a plain browser slider.</li>
        <li><strong>Personality Chart</strong> now defaults to the horizontal-bars-and-doughnut view; badge icons on the Levels page became circular gold (unlocked) / grey (locked) medallions.</li>
        <li><strong>Cookie consent popup</strong> re-themed to match, in both light and dark mode.</li>
        <li>Found and fixed a real bug while auditing every leftover color/font reference after the palette swap: a stray rule was silently overriding the new fonts back to the old ones for the entire app body.</li>
      </ul>
    </div>

    <!-- Version v19.0 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v19.0</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">App-Wide Visual Redesign — Icon-First Navigation, Chart.js, and Motion</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Icon-first navigation:</strong> the desktop top nav (Today · Progress · Reviews · Clarity · Levels) now shows an icon with each label as pill buttons, matching the mobile floating bottom nav's style. The mobile hamburger menu's icons got bigger touch targets, and — since the desktop-only account block is now hidden on small screens — gained a direct "Profile" entry it never had a mobile path to before.</li>
        <li><strong>Charting engine swapped to Chart.js:</strong> the personality radar chart, personality history line chart, both 30-day trend modals, and the 5-week discipline-trend modal now run on Chart.js 4.5.1 (208KB) instead of ApexCharts (952KB), themed live from the app's CSS so colors track light/dark mode automatically. The hand-built SVG engine used for the weekly/monthly/yearly bar, line, and donut charts — which already supports click-to-toggle series — was left as-is.</li>
        <li><strong>Motion:</strong> page-to-page navigation now gets a gentle native cross-fade (View Transitions API — invisible fallback on unsupported browsers), and day.php's accordion sections now stagger in on load and animate open on expand.</li>
        <li><strong>Cookie consent bug fix:</strong> removed a dead, duplicate cookie-consent banner that could appear stacked on top of the real popup (it never actually read that library's consent state), and fixed the Accept/Reject buttons on the Cookie Policy page, which called functions that had only ever existed on that dead banner.</li>
        <li><strong>Icon touches:</strong> Reviews hub cards and Profile's section headers gained icons matching their existing tab icons; Cookie &amp; Privacy Policy section headings gained icons too.</li>
      </ul>
    </div>

    <!-- Version v18.1 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v18.1</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Live-Testing Fixes: Thought Card, Customise Dashboard, Auth Pages &amp; Mobile Tap Targets</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>App-themed Cookie &amp; Privacy Policy from the login page:</strong> those links pointed at the marketing site's pages, which look nothing like the app. They now open <code>app/cookie-policy.php</code> / <code>app/privacy-policy.php</code>.</li>
        <li><strong>"Thought for the Day" card:</strong> fixed missing corner radius (was rendering sharp-edged against every other rounded card), added proper padding on all sides so the quote no longer touches the edge, replaced a decorative Devanagari mark that was rendering as broken bars in some fonts with a clean serif quotation mark, and gave the topic/category breadcrumb clearer visual hierarchy.</li>
        <li><strong>Customise Dashboard modal:</strong> fixed the per-widget row overflowing its box on narrow screens (size buttons and the "Show" label were getting clipped); the row now reflows cleanly on mobile, and desktop now shows the drag handle while mobile shows up/down buttons instead of both at once.</li>
        <li><strong>Mobile "Tag Today" mis-tap:</strong> the hidden date-picker input used for "jump to date" could overlap the Tag Today / calendar buttons depending on screen width, since it was positioned inside the flex layout instead of off-screen. Moved it fully out of the layout so it can no longer intercept taps.</li>
        <li><strong>No way back on auth pages:</strong> Register, Forgot Password, and Reset Password had no visible way to return to Sign In on mobile/tablet (only the Escape key worked, keyboard-only). Added a proper close button to all three.</li>
        <li><strong>"Begin" button on the register page:</strong> fixed it rendering short/left-aligned against the full-width fields above it, and added a proper themed focus ring so it no longer shows a stray default outline.</li>
      </ul>
    </div>

    <!-- Version v18.0 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v18.0</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Critical Site-Wide JS Fix, Real Email Verification, App/Root Asset Consolidation &amp; Design Refresh</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Fixed a site-wide JavaScript syntax error:</strong> a missing closing brace in <code>common/js/main.js</code> silently broke <em>every</em> script on every root/blog/research/activity page — scroll-reveal sections, the mobile menu, blog/movie search, and the Guṇa chart. All now run correctly.</li>
        <li><strong>"App Login" navigation:</strong> the site nav's login link now reads "App Login" and goes straight to <code>/app/index.html</code> instead of opening an in-page modal; the now-redundant login/register modal code was removed.</li>
        <li><strong>Real email verification:</strong> registration now sends a genuine confirmation email (new <code>verify.php</code> / <code>resend-verify.php</code>, new <code>users.email_verified</code> column), with a dashboard banner and resend option until confirmed. Changing your email in Profile re-triggers verification.</li>
        <li><strong>Deterministic <code>/app/</code> routing:</strong> added <code>app/.htaccess</code> so a bare visit to <code>/app/</code> always resolves through <code>index.php</code> (dashboard if signed in, login/register page otherwise).</li>
        <li><strong>Cookie Policy consistency:</strong> unified content between the marketing and app cookie-policy pages and fixed the in-page policy summary, which was showing app-only wording (session cookies, journal) on marketing pages.</li>
        <li><strong>Consolidated <code>app/common/</code> into the root <code>common/</code> folder</strong> — removes a duplicate-maintenance trap (this exact bug class caused the JS fix above) and deletes ~135KB of dead, unused CSS.</li>
        <li><strong>Design refresh:</strong> new secondary sage accent color, less-rounded (10px) button radius across primary buttons for a more considered feel, a warm translucent floating pill bottom nav for mobile/tablet, a redesigned "Thought for the Day" quote card, and a fixed dashboard widget icon (was sized for an SVG that no longer existed).</li>
      </ul>
    </div>

    <!-- Version v17.4.2 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v17.4.2</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Relocated WebApp Hub to `/app/index.html`, Direct Logout Routing, and Instant Desktop Theme Toggle</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Relocated WebApp Hub to `/app/index.html`:</strong> Shifted the dedicated WebApp gateway and installation hub inside the <code>app/</code> directory as <code>index.html</code>. Updated all internal and cross-site navigation links, login actions, and auth routes.</li>
        <li><strong>Sign-Out Redirection:</strong> Enforced clean redirection upon logout to <code>/app/index.html</code>.</li>
        <li><strong>Instant Desktop Dark Mode Toggle:</strong> Streamlined the theme toggle engine for immediate binary visual switching on click while preserving device System Preference as default.</li>
      </ul>
    </div>

    <!-- Version v17.4.1 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v17.4.1</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Universal Website-Wide Dark Mode, WebApp Installation Hub, Signout Flow, Discipline Popup Controls &amp; Vertical Graph Label Alignment</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Universal Website Dark Mode Across All Subpages:</strong> Injected theme detection engines and universal dark mode toggles into every page and research subpage (Upanishads, Bhagavad Gita, SRT, Yoga Vashistha, blogs, concept maps). Default is set to System Preference with live OS color scheme detection.</li>
        <li><strong>WebApp Installation Hub (`app.html`):</strong> Transformed the webapp gateway with step-by-step PWA "Save as WebApp / Add to Home Screen" instructions tailored for Apple Safari (iOS/Mac), Google Chrome (Android/Desktop), Samsung Internet, and desktop browsers, featuring automatic platform detection.</li>
        <li><strong>Sign-Out Redirection:</strong> Updated user signout flow to directly land users on the root <code>app.html</code> gateway.</li>
        <li><strong>7-Day Discipline Graph Modal Popup:</strong> Re-aligned the enlarged pop-up modal so the full interactive line selector pills and "Show numbers on dots" checkbox are positioned cleanly below the graph, matching the card format.</li>
        <li><strong>Personality Chart Mobile Label Alignment:</strong> Fixed label orientation and spacing so the 7 parameter labels hang cleanly below the graph baseline without merging into the vertical bars.</li>
        <li><strong>Interactive Overall Day Month Navigation:</strong> Made monthly average bars on the overall day chart directly clickable to jump into the selected month view.</li>
      </ul>
    </div>

    <!-- Version v17.4 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v17.4</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Whole-Website Dark Mode Engine, Floating Capsule Bottom Navigation, Unified Header/Footer Architecture, Functional Floating Save &amp; Angled Mobile Graph Labels</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Whole-Website Dark Mode &amp; High-Contrast Readability:</strong> Added full dark mode support across the entire website and webapp with automatic system preference detection (default) and user selection (system/light/dark). Elevated contrast for all texts, profile inputs, modals, cards, and subtext.</li>
        <li><strong>Samsung Health-Inspired Floating Capsule Bottom Nav:</strong> Redesigned mobile and iPad navigation into a modern floating pill capsule with frosted glass blur, subtle borders, and smooth active state badges.</li>
        <li><strong>Unified Header &amp; Footer Architecture:</strong> Unified <code>page_head()</code> and <code>page_foot()</code> across the entire app (including <code>index.php</code>), standardizing layout, navigation, and version display (<code>v17.4</code>) everywhere.</li>
        <li><strong>Floating Action Buttons (Save &amp; Go-to-Top):</strong> Fully connected floating save and top-of-page action buttons across Edit Today, Daily Review, and all review cycles, elevated above the floating bottom menu.</li>
        <li><strong>Angled Mobile Vertical Personality Labels:</strong> Angled the 7 personality parameter labels on mobile viewports at -45° with adjusted spacing to prevent text collision.</li>
      </ul>
    </div>

    <!-- Version v17.3 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v17.3</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Profile Navigation Tabs, IST Activity Logs, Thought Rendering, Responsive Charts, Cookie Box Polish &amp; Dark Mode Fixes</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Profile Page Navigation &amp; Privacy:</strong> Added modern pill navigation tabs with icon badges and active state styling. Added an explicit Account &amp; Data Deletion request panel directing users to <code>info.vedanta.study@gmail.com</code>.</li>
        <li><strong>IST Timezone Audit Logs:</strong> Enforced native <code>+05:30</code> (IST) MySQL connection session timezone and updated client-side timestamp parsers to ensure exact IST accuracy.</li>
        <li><strong>Dashboard Thought for the Day:</strong> Fixed thought object extraction in <code>dashboard_init</code> so daily quotes, philosophical references, theme badges, and cycle counters render smoothly.</li>
        <li><strong>Vertical Personality Chart Default &amp; Mobile Spacing:</strong> Set Vertical Stacked Bar + Doughnut as the default view for all seekers, added complete responsive stylesheet definitions, and fixed mobile label wrapping so text never overlaps adjacent columns.</li>
        <li><strong>Cookie Preferences Box Outline Polish:</strong> Fixed the elliptical focus outline by establishing clean 12px rounded borders on categories and isolating 100px pill radius to action buttons.</li>
        <li><strong>Mobile Month View Calendar Grid:</strong> Made the monthly calendar responsive with compact cell heights, auto-scaled typography, and balanced column widths preventing right overflow.</li>
        <li><strong>Mobile Bottom Navigation Alignment:</strong> Standardized responsive bottom menu across all subpages (Today, Progress, Reviews, Clarity, Levels, Day, Profile) ensuring all 5 tabs remain centered without clipping.</li>
        <li><strong>Dark Mode Contrast &amp; Text Legibility:</strong> Fixed dark-mode readability across daily reviews, study take-aways, journal notes, tags, level chips, and badge descriptions.</li>
        <li><strong>Floating Arrow Cleanup:</strong> Removed the unstyled floating up-arrow button from review pages for a cleaner interface.</li>
      </ul>
    </div>

    <!-- Version v17.2 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v17.2</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Dashboard 500 Fix, Translucent Cookie Overlay Fix, Policy Popup Stacking &amp; Typography Polish</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Dashboard Initialization Fix:</strong> Corrected level index evaluation in <code>dashboard_init</code> so all dashboard metric widgets, 7-day sparkbars, personality charts, and streaks render with zero server errors.</li>
        <li><strong>Translucent Page Overlay Fix:</strong> Removed unconditional dark backdrop in CookieConsent so the website remains crystal clear immediately upon accepting or managing cookies.</li>
        <li><strong>Policy Pop-up Modal Stacking:</strong> Elevated policy pop-ups to top z-index (<code>2147483647</code>) so Cookie Policy and Privacy Policy modals open clearly above all banner layers with intuitive close options.</li>
        <li><strong>Classical Typography Restored:</strong> Restored Playfair Display heading font and refined serif typography across titles, quotes, and philosophical cards.</li>
        <li><strong>Common Situations Card Grid:</strong> Replaced plain unstyled situation text on Clarity &amp; Reasoning with interactive responsive cards and hover transitions.</li>
        <li><strong>Progress Page Controls Repositioning:</strong> Placed discipline line filter pills, numbers toggle, and enlarge pop-up action cleanly below the 7-day graph.</li>
        <li><strong>Streamlined Profile Preferences:</strong> Streamlined profile settings by defaulting personality charts to Vertical + Doughnut and dashboard widgets to Wide/Medium.</li>
      </ul>
    </div>

    <!-- Version v17.1 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v17.1</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">High-Speed Single-Call Dashboard, Password Visibility Toggles, Manual Reset &amp; Policy Popups</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Password Visibility Eye Toggle:</strong> Added show/hide password buttons across all login, registration, and security password inputs.</li>
        <li><strong>Manual Password Reset Assistance:</strong> Informational request panel directing inquiries to <code>info.vedanta.study@gmail.com</code>.</li>
        <li><strong>In-Page Policy Pop-up Modals:</strong> Modal popups with close button without page navigation.</li>
      </ul>
    </div>

    <!-- Version v17.0 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v17.0</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Activity Audit Logs, Seamless Three Guṇas Doughnut, Dashboard Sparkbars &amp; Cookie Consent Polish</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Comprehensive Activity Audit Logging:</strong> Full event tracking across logins, daily journal saves, Three Guṇas records, Ladder incidents, profile updates, and password changes.</li>
        <li><strong>Seamless Three Guṇas SVG Doughnut View:</strong> Fixed SVG arc rendering to form a continuous 100% 3-color ring with 0 white gaps.</li>
        <li><strong>Dashboard 7-Day Sparkbars &amp; Widget Details:</strong> 7-day sparkbars, numbers, day initials, and comparison badges.</li>
        <li><strong>Direct App Login (<code>app.html</code>):</strong> Resolved session expired error with inline validation alerts.</li>
        <li><strong>Standalone Cookie Policy (<code>cookies.html</code>):</strong> Dedicated cookie policy page matching privacy.html.</li>
      </ul>
    </div>

    <!-- Version v16.4 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v16.4</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Dedicated Direct App Login Portal (<code>app.html</code>) &amp; Showcase</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Direct App Login Page (<code>app.html</code>):</strong> Added a dedicated landing and login portal in the root directory featuring a split layout with the Sopānam Sādhana &amp; Self-Management showcase on the left and a direct login form on the right (with &ldquo;Stay logged in&rdquo; support).</li>
        <li><strong>Unified Chrome &amp; Navigation:</strong> Matched the header, mobile menu drawer, announcement banner, and contact footer from <code>index.html</code>.</li>
      </ul>
    </div>

    <!-- Version v16.3 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v16.3</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Orest Bida CookieConsent, Enlargeable Progress Graphs &amp; UI Polish</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>CookieConsent v3 (Orest Bida):</strong> Full integration of official CookieConsent library across all website and app pages with categories, preferences modal, and persistent consent memory.</li>
        <li><strong>Enlargeable Progress Graph Pop-up:</strong> Tap the 7-day disciplines chart or the "Enlarge Pop-up" button to open a spacious landscape-ready modal with live line toggles and dot number indicators.</li>
        <li><strong>Wide Dashboard Widget Graphs:</strong> Wide cards now show detailed 7-day spark bars with explicit dates and day initials, with one-tap popups to the 30-day area trend graph.</li>
        <li><strong>Profile Tab Formatting Fix:</strong> Restyled profile navigation into modern, cleanly wrapped pill buttons to eliminate distorted container boundaries on mobile screens.</li>
        <li><strong>Subpage Bottom Menu Consistency:</strong> Synchronized dynamic active tab tracking and Tabler icon styles across all subpages.</li>
        <li><strong>Personality View Synchronization:</strong> Fixed default view state so active tab styling matches rendered chart format.</li>
        <li><strong>Release Packaging:</strong> Entire website and app packaged together as <code>v16.3/</code>.</li>
      </ul>
    </div>

    <!-- Version v16.2 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v16.2</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Mobile Layout Polish, System Theme Default &amp; Multi-Line Graphs</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>System Color Theme Default:</strong> Entire website and app now automatically respect the user device's System light/dark color scheme as default, with manual 3-mode selection (System, Light, Dark) available in Profile and top navigation.</li>
        <li><strong>Mobile Month View Grid Fix:</strong> Responsive 7-column flex/grid calculation prevents Saturday column from overflowing off-screen on mobile devices.</li>
        <li><strong>Mobile Bottom Navigation Bar:</strong> Adjusted item padding and flex distribution so all 5 navigation icons fit perfectly on all mobile viewports without clipping.</li>
        <li><strong>Multi-Line Progress Filtering:</strong> Interactive multi-selection pills on week view allow toggling any combination of discipline lines simultaneously.</li>
        <li><strong>Personality Chart Mobile Labels:</strong> Angled labels prevent text collisions on narrow phone viewports.</li>
        <li><strong>Past Day Notice:</strong> Clean 2-line formatting with direct switch-to-today link and sanitized quotation rendering.</li>
        <li><strong>Packaging:</strong> Complete standalone release packaged in <code>v16.2/</code>.</li>
      </ul>
    </div>

    <!-- Version v16.0 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v16.0</span>
        <span style="font-size:0.84rem;color:var(--text-muted)"><?= date('F j, Y') ?></span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Clean Rebuild — <code>final</code> Folder</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li><strong>Folder structure:</strong> Previous <code>app/</code> preserved as <code>appv15/</code>. Clean production build in <code>final/</code>.</li>
        <li><strong>All features verified working:</strong> Tag Today, Thought for the Day, Personality chart (H/V/Radar), Three Guṇas donut toggle, Dashboard badges panel (last 2 + upcoming).</li>
        <li><strong>Progress page:</strong> Smooth SVG curve lines, 5-week trend popup on parameter click, year→month navigation on month card click.</li>
        <li><strong>Floating Action Buttons:</strong> Save + Go-to-top on all review pages (<code>day.php</code>, <code>weekly.php</code>, <code>monthly.php</code>, <code>quarterly.php</code>, <code>halfyearly.php</code>, <code>annual.php</code>).</li>
        <li><strong>API fix:</strong> <code>summary</code> action now returns <code>unlocked_awards</code> (last 2 earned badges) alongside <code>next_award</code>.</li>
        <li><strong>Cookie &amp; Privacy Policy:</strong> Properly centered with container-xl, responsive on mobile, back button icon.</li>
        <li><strong>User Profile Hub:</strong> All 5 tabs working — Profile, Password, Activity Log, Subscription, Data Export.</li>
        <li><strong>Database:</strong> <code>activity_logs</code> table and user columns (<code>full_name</code>, <code>email</code>, <code>reminder_time</code>) auto-created safely on first load.</li>
      </ul>
    </div>

    <!-- Version v15.0 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v15.0</span>
        <span style="font-size:0.84rem;color:var(--text-muted)">August 19, 2026</span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Profile Hub, Audit Logging &amp; UX Polish</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li>User Profile &amp; Settings Hub (<code>profile.php</code>) — 5-tab account management.</li>
        <li>Activity Audit Logging (<code>log.php</code> &amp; <code>activity_logs</code> DB table).</li>
        <li>Subscription &amp; Payment Framework (future-ready Stripe/Razorpay integration).</li>
        <li>Data Portability: One-click JSON backup export.</li>
        <li>Interactive Guṇa Donut View toggle on dashboard.</li>
        <li>Progress Page 5-week trend popups and Year→Month navigation.</li>
        <li>Cookie Consent &amp; Privacy Policy pages with Google Analytics integration.</li>
        <li>Floating Action Buttons on <code>day.php</code> and review pages.</li>
      </ul>
    </div>


    <!-- Version v14.0 -->
    <div style="padding-bottom:24px;margin-bottom:24px;border-bottom:1px solid var(--border-light)">
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v14.0</span>
        <span style="font-size:0.84rem;color:var(--text-muted)">August 18, 2026</span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Tabler UI &amp; ApexCharts Rebrand</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li>Integrated Tabler UI core framework and Tabler webfont icons offline.</li>
        <li>Added ApexCharts integration for radar charts, trend area graphs, and bullet charts.</li>
        <li>Re-architected metric cards into a 4-tier grid system (XS, SM, MD, Wide).</li>
      </ul>
    </div>

    <!-- Version v13.0 -->
    <div>
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">
        <span style="padding:2px 10px;border-radius:100px;background:var(--bg-surface);color:var(--text-muted);font-weight:600;font-size:0.8rem">v1.0 – v13.0</span>
        <span style="font-size:0.84rem;color:var(--text-muted)">Initial Foundations</span>
      </div>
      <h3 style="font-family:var(--font-heading);margin:4px 0 10px">Core Vedantic Reflection Engine</h3>
      <ul style="font-size:0.9rem;line-height:1.7;color:var(--text);padding-left:20px">
        <li>Daily journal entry tracking (Sleep, Study, Reflection, Svadharma, Mind, Intellect, Shift).</li>
        <li>Bhagavad Gītā 2.62–63 Ladder of Fall incident logging &amp; Vāsanā review ledger.</li>
        <li>Sevenfold Gita XVIII Personality Guṇa chart tagging.</li>
      </ul>
    </div>

  </div>
</div>
<?php page_foot(); ?>
</body>
</html>
