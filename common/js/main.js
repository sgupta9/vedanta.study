/* ============================================================
   vedanta.study — Main JavaScript
============================================================ */

// ── DOM Ready ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  initThemeEngine();
  initHeader();
  initMobileMenu();
  initAnnouncement();
  initModalOverlay();
  initScrollAnimations();
  initBlogSearch();
  initMovieSearch();
  initPersonalityChart();
});

// ── Theme Engine (System Default, Light, Dark) ─────────────
function getPreferredTheme() {
  const saved = localStorage.getItem('spTheme');
  if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  if (localStorage.getItem('spDark') === '1') return 'dark';
  if (localStorage.getItem('spDark') === '0') return 'light';
  return 'system'; // Default to system color
}

function applyTheme(theme) {
  const t = theme || getPreferredTheme();
  let isDark = false;
  if (t === 'dark') {
    isDark = true;
  } else if (t === 'light') {
    isDark = false;
  } else {
    isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  document.documentElement.classList.toggle('dark-mode', isDark);
  document.documentElement.classList.toggle('cc--darkmode', isDark);
  const sel = document.getElementById('themeModeSelect');
  if (sel && sel.value !== t) sel.value = t;
}

function setTheme(theme) {
  localStorage.setItem('spTheme', theme);
  localStorage.setItem('spDark', theme === 'dark' ? '1' : theme === 'light' ? '0' : '');
  applyTheme(theme);
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.contains('dark-mode');
  const next = isDark ? 'light' : 'dark';
  setTheme(next);
}

function initThemeEngine() {
  applyTheme();
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (getPreferredTheme() === 'system') applyTheme('system');
    });
  }
}
// Pre-render apply
initThemeEngine();

// ── Header scroll shadow ───────────────────────────────────
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ── Mobile Menu ────────────────────────────────────────────
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav    = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    // animate hamburger → X
    const spans = toggle.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close on nav-link click
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      const spans = toggle.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove('open');
      const spans = toggle.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

// ── Announcement Bar ───────────────────────────────────────
function initAnnouncement() {
  const bar = document.getElementById('announcementBar');
  if (!bar) return;
  const dismissed = sessionStorage.getItem('announcement_dismissed');
  if (dismissed) bar.style.display = 'none';
}

function closeAnnouncement() {
  const bar = document.getElementById('announcementBar');
  if (!bar) return;
  bar.style.transition = 'max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease';
  bar.style.opacity    = '0';
  bar.style.maxHeight  = '0';
  bar.style.padding    = '0';
  bar.style.overflow   = 'hidden';
  sessionStorage.setItem('announcement_dismissed', 'true');
}

// ── Modal ──────────────────────────────────────────────────
function openModal(id) {
  id = id || 'modalOverlay';
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Focus first input
  setTimeout(() => {
    const firstInput = overlay.querySelector('input');
    if (firstInput) firstInput.focus();
  }, 300);
}

function closeModal(id) {
  id = id || 'modalOverlay';
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  // Reset success state after animation
  setTimeout(() => {
    const form    = overlay.querySelector('.modal-form');
    const success = overlay.querySelector('.modal-success');
    if (form)    { form.style.display = ''; form.reset && form.reset(); }
    if (success) { success.classList.remove('show'); }
  }, 400);
}

// Close any modal on overlay click / Escape key
let modalOverlayWired = false;
function initModalOverlay() {
  if (modalOverlayWired) return;
  const overlays = document.querySelectorAll('.modal-overlay');
  if (!overlays.length) return;
  modalOverlayWired = true;
  overlays.forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal-overlay.active').forEach((overlay) => {
      closeModal(overlay.id);
    });
  });
}

// Modal form submission
function submitModal(e) {
  e.preventDefault();
  const form    = e.target;
  const name    = form.querySelector('[name="name"]');
  const email   = form.querySelector('[name="email"]');
  const phone   = form.querySelector('[name="phone"]');
  const source  = form.querySelector('[name="source"]');

  // Simple validation
  let valid = true;
  [name, email, phone, source].forEach(field => {
    if (!field || !field.value.trim()) {
      field && (field.style.borderColor = '#e53e3e');
      valid = false;
    } else {
      field && (field.style.borderColor = '');
    }
  });

  if (!valid) {
    const firstEmpty = [name, email, phone, source].find(f => f && !f.value.trim());
    if (firstEmpty) firstEmpty.focus();
    return;
  }

  // Simulate submission
  const btn     = form.querySelector('button[type="submit"]');
  const origTxt = btn.textContent;
  btn.textContent = 'Submitting…';
  btn.disabled    = true;

  setTimeout(() => {
    form.style.display = 'none';
    const success = document.querySelector('.modal-success');
    if (success) success.classList.add('show');
    btn.textContent = origTxt;
    btn.disabled    = false;
    // Auto-close after 3s
    setTimeout(() => closeModal(), 3000);
  }, 1000);
}

// ── Footer Contact Form ───────────────────────────────────
function submitContactForm(e) {
  e.preventDefault();
  const btn     = e.target.querySelector('button[type="submit"]');
  const origTxt = btn.textContent;
  btn.textContent = 'Sending…';
  btn.disabled    = true;

  setTimeout(() => {
    btn.textContent = '✓ Sent!';
    btn.style.background = '#2d6a4f';
    setTimeout(() => {
      btn.textContent     = origTxt;
      btn.style.background = '';
      btn.disabled         = false;
      e.target.reset();
    }, 3000);
  }, 1000);
}

// ── Scroll Animations ─────────────────────────────────────
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-up');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

// ── Blog Search ───────────────────────────────────────────
function initBlogSearch() {
  const searchInput = document.getElementById('blogSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', debounce(filterBlogs, 250));
}

function filterBlogs() {
  const searchInput = document.getElementById('blogSearch');
  if (!searchInput) return;
  const query    = searchInput.value.toLowerCase().trim();
  const cards    = document.querySelectorAll('.blog-card[data-title]');
  const noRes    = document.getElementById('noResults');
  let   visible  = 0;

  cards.forEach(card => {
    const title  = (card.getAttribute('data-title')    || '').toLowerCase();
    const body   = (card.getAttribute('data-excerpt')  || '').toLowerCase();
    const cat    = (card.getAttribute('data-category') || '').toLowerCase();
    const match  = !query || title.includes(query) || body.includes(query) || cat.includes(query);
    card.style.display = match ? '' : 'none';
    if (match) visible++;
  });

  if (noRes) noRes.classList.toggle('show', visible === 0 && query.length > 0);
}

// ── Movie Search ──────────────────────────────────────────
function initMovieSearch() {
  const searchInput = document.getElementById('movieSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', debounce(filterMovies, 250));
}

function filterMovies() {
  const searchInput = document.getElementById('movieSearch');
  if (!searchInput) return;
  const query    = searchInput.value.toLowerCase().trim();
  const cards    = document.querySelectorAll('.movie-card[data-title]');
  const noRes    = document.getElementById('noResults');
  let   visible  = 0;

  cards.forEach(card => {
    const title  = (card.getAttribute('data-title')    || '').toLowerCase();
    const body   = (card.getAttribute('data-excerpt')  || '').toLowerCase();
    const cat    = (card.getAttribute('data-category') || '').toLowerCase();
    const match  = !query || title.includes(query) || body.includes(query) || cat.includes(query);
    card.style.display = match ? '' : 'none';
    if (match) visible++;
  });

  if (noRes) noRes.classList.toggle('show', visible === 0 && query.length > 0);
}

// ── Utility: debounce ─────────────────────────────────────
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ── Smooth scroll for anchor links ───────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
});

/* ========================================
   Personality Chart Calculator
   ======================================== */
function initPersonalityChart() {
    const chartTable = document.querySelector('.chart-table');
    if (!chartTable) return;

    const parameters = ['knowledge', 'action', 'actor', 'intellect', 'steadfastness', 'happiness', 'renunciation'];
    const qualities = ['sattva', 'rajas', 'tamas'];
    
    // Add input event listeners for real-time validation
    parameters.forEach(param => {
        qualities.forEach(quality => {
            const input = document.getElementById(`${param}-${quality}`);
            if (input) {
                input.addEventListener('input', function() {
                    validateRow(param);
                    updateRowTotal(param);
                });
            }
        });
    });

    // Calculate button
    const calculateBtn = document.querySelector('.calculate-btn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateResults);
    }

    // Reset button
    const resetBtn = document.querySelector('.reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetChart);
    }
}

function validateRow(param) {
    const sattva = parseInt(document.getElementById(`${param}-sattva`)?.value) || 0;
    const rajas = parseInt(document.getElementById(`${param}-rajas`)?.value) || 0;
    const tamas = parseInt(document.getElementById(`${param}-tamas`)?.value) || 0;
    
    const total = sattva + rajas + tamas;
    const totalCell = document.getElementById(`${param}-total`);
    
    if (totalCell) {
        totalCell.textContent = total;
        totalCell.classList.remove('valid', 'invalid');
        if (total === 10) {
            totalCell.classList.add('valid');
        } else if (total > 0) {
            totalCell.classList.add('invalid');
        }
    }
    
    return total === 10;
}

function updateRowTotal(param) {
    const sattva = parseInt(document.getElementById(`${param}-sattva`)?.value) || 0;
    const rajas = parseInt(document.getElementById(`${param}-rajas`)?.value) || 0;
    const tamas = parseInt(document.getElementById(`${param}-tamas`)?.value) || 0;
    
    const total = sattva + rajas + tamas;
    const totalCell = document.getElementById(`${param}-total`);
    
    if (totalCell) {
        totalCell.textContent = total;
    }
}

function calculateResults() {
    const parameters = ['knowledge', 'action', 'actor', 'intellect', 'steadfastness', 'happiness', 'renunciation'];
    const errorMessage = document.querySelector('.error-message');
    const resultsSection = document.querySelector('.chart-results');
    
    // Validate all rows
    let allValid = true;
    let invalidRows = [];
    
    parameters.forEach(param => {
        if (!validateRow(param)) {
            allValid = false;
            invalidRows.push(param.charAt(0).toUpperCase() + param.slice(1));
        }
    });
    
    if (!allValid) {
        if (errorMessage) {
            errorMessage.textContent = `Error: Each row must sum to exactly 10. Please check: ${invalidRows.join(', ')}`;
            errorMessage.classList.add('visible');
        }
        if (resultsSection) {
            resultsSection.classList.remove('visible');
        }
        return;
    }
    
    // Hide error message
    if (errorMessage) {
        errorMessage.classList.remove('visible');
    }
    
    // Calculate totals
    let sattvaTotal = 0;
    let rajasTotal = 0;
    let tamasTotal = 0;
    
    parameters.forEach(param => {
        sattvaTotal += parseInt(document.getElementById(`${param}-sattva`)?.value) || 0;
        rajasTotal += parseInt(document.getElementById(`${param}-rajas`)?.value) || 0;
        tamasTotal += parseInt(document.getElementById(`${param}-tamas`)?.value) || 0;
    });
    
    // Calculate percentages (divide by 7 and multiply by 10)
    const sattvaPercent = ((sattvaTotal / 7) * 10).toFixed(2);
    const rajasPercent = ((rajasTotal / 7) * 10).toFixed(2);
    const tamasPercent = ((tamasTotal / 7) * 10).toFixed(2);
    
    // Update footer totals
    document.getElementById('sattva-total').textContent = sattvaPercent + '%';
    document.getElementById('rajas-total').textContent = rajasPercent + '%';
    document.getElementById('tamas-total').textContent = tamasPercent + '%';
    
    // Update results section
    if (resultsSection) {
        resultsSection.classList.add('visible');
        
        // Update bars
        const sattvaBar = document.querySelector('.bar-fill.sattva');
        const rajasBar = document.querySelector('.bar-fill.rajas');
        const tamasBar = document.querySelector('.bar-fill.tamas');
        
        if (sattvaBar) sattvaBar.style.width = sattvaPercent + '%';
        if (rajasBar) rajasBar.style.width = rajasPercent + '%';
        if (tamasBar) tamasBar.style.width = tamasPercent + '%';
        
        // Update percentage text
        document.querySelector('.result-percentage.sattva-pct').textContent = sattvaPercent + '%';
        document.querySelector('.result-percentage.rajas-pct').textContent = rajasPercent + '%';
        document.querySelector('.result-percentage.tamas-pct').textContent = tamasPercent + '%';
    }
    
    // Scroll to results
    resultsSection?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetChart() {
    const parameters = ['knowledge', 'action', 'actor', 'intellect', 'steadfastness', 'happiness', 'renunciation'];
    const qualities = ['sattva', 'rajas', 'tamas'];
    
    // Clear all inputs
    parameters.forEach(param => {
        qualities.forEach(quality => {
            const input = document.getElementById(`${param}-${quality}`);
            if (input) {
                input.value = '';
            }
        });
        
        const totalCell = document.getElementById(`${param}-total`);
        if (totalCell) {
            totalCell.textContent = '0';
            totalCell.classList.remove('valid', 'invalid');
        }
    });
    
    // Reset footer totals
    document.getElementById('sattva-total').textContent = '0%';
    document.getElementById('rajas-total').textContent = '0%';
    document.getElementById('tamas-total').textContent = '0%';
    
    // Hide results and error
    document.querySelector('.chart-results')?.classList.remove('visible');
    document.querySelector('.error-message')?.classList.remove('visible');
}
function togglePasswordVisibility(btn) {
  if (!btn) return;
  const wrap = btn.closest('.pwd-input-wrap') || btn.parentElement;
  if (!wrap) return;
  const input = wrap.querySelector('input');
  if (!input) return;
  const isPwd = input.type === 'password';
  input.type = isPwd ? 'text' : 'password';
  const icon = btn.querySelector('i');
  if (icon) {
    if (isPwd) {
      icon.className = icon.className.replace('fa-eye', 'fa-eye-slash').replace('ti-eye', 'ti-eye-off');
      btn.setAttribute('aria-label', 'Hide password');
    } else {
      icon.className = icon.className.replace('fa-eye-slash', 'fa-eye').replace('ti-eye-off', 'ti-eye');
      btn.setAttribute('aria-label', 'Show password');
    }
  }
}

