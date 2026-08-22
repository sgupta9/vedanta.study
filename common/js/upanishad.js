/* vedanta.study — Upaniṣad companion shared JS */

document.addEventListener('DOMContentLoaded', () => {
  /* ── Accordions ── */
  document.querySelectorAll('.mantra-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.closest('.mantra');
      m.classList.toggle('open');
      btn.setAttribute('aria-expanded', m.classList.contains('open'));
    });
  });
  const expandAll = document.getElementById('expandAll');
  const collapseAll = document.getElementById('collapseAll');
  if (expandAll) expandAll.addEventListener('click', () =>
    document.querySelectorAll('.mantra').forEach(m => m.classList.add('open')));
  if (collapseAll) collapseAll.addEventListener('click', () =>
    document.querySelectorAll('.mantra').forEach(m => m.classList.remove('open')));

  /* Deep-link: open #mantra-N if present */
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target && target.classList.contains('mantra')) {
      target.classList.add('open');
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ── Landing search (cards) ── */
  const landingSearch = document.getElementById('upSearch');
  if (landingSearch) {
    const cards = Array.from(document.querySelectorAll('.up-card'));
    const count = document.getElementById('upSearchCount');
    landingSearch.addEventListener('input', () => {
      const q = landingSearch.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach(c => {
        const hay = (c.textContent + ' ' + (c.getAttribute('data-search') || '')).toLowerCase();
        const hit = !q || hay.indexOf(q) !== -1;
        c.classList.toggle('hidden-by-search', !hit);
        if (hit) shown++;
      });
      if (count) count.textContent = q ? `${shown} of ${cards.length} Upaniṣads match “${landingSearch.value.trim()}”` : '';
    });
  }

  /* ── Detail-page search (mantras) ── */
  const pageSearch = document.getElementById('updSearch');
  if (pageSearch) {
    const mantras = Array.from(document.querySelectorAll('.mantra'));
    pageSearch.addEventListener('input', () => {
      const q = pageSearch.value.trim().toLowerCase();
      mantras.forEach(m => {
        const hit = !q || m.textContent.toLowerCase().indexOf(q) !== -1;
        m.style.display = hit ? '' : 'none';
        if (q && hit) m.classList.add('open');
        if (!q) m.classList.remove('open');
      });
    });
  }
});
