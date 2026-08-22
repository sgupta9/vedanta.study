// vedanta.study — accordion behaviour (volumes + chapters)

function setBodyMaxHeight(bodyEl) {
  bodyEl.style.maxHeight = bodyEl.scrollHeight + 'px';
}

function toggleAccordionItem(itemEl, bodyEl) {
  const isOpen = itemEl.classList.contains('open');
  if (isOpen) {
    bodyEl.style.maxHeight = bodyEl.scrollHeight + 'px'; // lock current height first
    requestAnimationFrame(() => {
      bodyEl.style.maxHeight = '0px';
    });
    itemEl.classList.remove('open');
  } else {
    itemEl.classList.add('open');
    setBodyMaxHeight(bodyEl);
  }
}

function initAccordions(itemSelector, headerSelector, bodySelector) {
  document.querySelectorAll(itemSelector).forEach((item) => {
    const header = item.querySelector(headerSelector);
    const body = item.querySelector(bodySelector);
    if (!header || !body) return;
    header.addEventListener('click', () => toggleAccordionItem(item, body));
    // Recalculate open heights on window resize
    window.addEventListener('resize', () => {
      if (item.classList.contains('open')) {
        body.style.maxHeight = 'none';
        const h = body.scrollHeight;
        body.style.maxHeight = h + 'px';
      }
    });
  });
}

function expandAll(itemSelector, bodySelector) {
  document.querySelectorAll(itemSelector).forEach((item) => {
    const body = item.querySelector(bodySelector);
    item.classList.add('open');
    if (body) setBodyMaxHeight(body);
  });
}

function collapseAll(itemSelector, bodySelector) {
  document.querySelectorAll(itemSelector).forEach((item) => {
    const body = item.querySelector(bodySelector);
    item.classList.remove('open');
    if (body) body.style.maxHeight = '0px';
  });
}

// ---- Site-wide search ----
function initSiteSearch() {
  const input = document.getElementById('site-search-input');
  const results = document.getElementById('site-search-results');
  if (!input || !results || typeof SEARCH_INDEX === 'undefined') return;

  function render(query) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) {
      results.classList.remove('open');
      results.innerHTML = '';
      return;
    }
    const matches = SEARCH_INDEX.filter(item =>
      item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)
    ).slice(0, 40);

    if (matches.length === 0) {
      results.innerHTML = '<div class="search-empty">No matches. Try a different word — e.g. "maya", "attachment", "necklace", "self-realization".</div>';
      results.classList.add('open');
      return;
    }
    results.innerHTML = matches.map(item => `
      <a class="search-result-item" href="${item.url}">
        <span class="search-result-type">${item.type}</span>
        <span class="search-result-text">
          <span class="search-result-label">${item.label}</span>
          <span class="search-result-sub">${item.sub}</span>
        </span>
      </a>
    `).join('');
    results.classList.add('open');
  }

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('focus', () => { if (input.value.trim().length >= 2) results.classList.add('open'); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-search')) results.classList.remove('open');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initAccordions('.volume-card', '.volume-card-head', '.volume-card-body');
  initAccordions('.chapter-item', '.chapter-header', '.chapter-body');
  initAccordions('.collapsible-panel', '.collapsible-panel-head', '.collapsible-panel-body');
  initSiteSearch();

  // Header scrolled state
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // Back-to-top button
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 700);
    }, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Expand/collapse-all buttons
  const expandBtn = document.getElementById('expand-all-btn');
  const collapseBtn = document.getElementById('collapse-all-btn');
  if (expandBtn) expandBtn.addEventListener('click', () => expandAll('.chapter-item', '.chapter-body'));
  if (collapseBtn) collapseBtn.addEventListener('click', () => collapseAll('.chapter-item', '.chapter-body'));

  // Deep-link: open + scroll to a chapter if URL has #hash
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target && target.classList.contains('chapter-item')) {
      const body = target.querySelector('.chapter-body');
      target.classList.add('open');
      if (body) setBodyMaxHeight(body);
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    }
  }
});
