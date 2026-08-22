/* Group Discussion Study Companion — render + search logic */
(function () {
  const DATA = GD_DATA;
  const wrap = document.getElementById('gdConcepts');
  const noResults = document.getElementById('gdNoResults');
  const searchInput = document.getElementById('gdSearch');
  const statsEl = document.getElementById('gdStats');
  const expandAllBtn = document.getElementById('expandAll');
  const collapseAllBtn = document.getElementById('collapseAll');
  const keywordWrap = document.getElementById('gdKeywords');
  const keywordToggle = document.getElementById('gdKeywordToggle');
  const sourceWrap = document.getElementById('gdSources');
  const sourceToggle = document.getElementById('gdSourceToggle');

  function initials(name) {
    return name
      .replace(/[()]/g, '')
      .split(/\s+/)
      .filter(w => w.length && !/^(&|of|the|in)$/i.test(w))
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function searchBlobFor(e) {
    return (
      e.q + ' ' + e.a + ' ' +
      (e.tags || []).join(' ') + ' ' +
      (e.ref || '') + ' ' +
      (e.sources || []).join(' ')
    ).replace(/<[^>]+>/g, ' ').toLowerCase();
  }

  // Precompute once: used both for rendering data-search attrs and for keyword/source counts.
  const blobs = DATA.entries.map(searchBlobFor);

  // Group entries by concept, preserving concept order
  const byConcept = {};
  DATA.entries.forEach(e => {
    (byConcept[e.concept] = byConcept[e.concept] || []).push(e);
  });

  function buildTagChips(entry) {
    return (entry.tags || [])
      .map(t => `<span class="tag gd-tag-chip" data-kw="${escapeHtml(t.toLowerCase())}">${escapeHtml(t)}</span>`)
      .join('');
  }

  function renderQuestion(entry, idx) {
    const refHtml = entry.ref
      ? `<div class="gd-ref">Reference: ${escapeHtml(entry.ref)}</div>`
      : '';
    return `
      <div class="gd-question" data-id="${entry.id}" data-search="${escapeHtml(blobs[idx])}">
        <button class="gd-question-header" type="button" aria-expanded="false">
          <span class="gd-q-text">${escapeHtml(entry.q)}</span>
          <span class="chevron" aria-hidden="true"></span>
        </button>
        <div class="gd-question-body">
          <div class="gd-question-inner">
            <p class="gd-answer">${entry.a}</p>
            <div class="gd-meta-row">
              ${refHtml}
              <div class="gd-tags">${buildTagChips(entry)}</div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderConcept(key) {
    const name = DATA.conceptNames[key] || key;
    const desc = DATA.conceptDesc[key] || '';
    const items = byConcept[key] || [];
    if (!items.length) return '';
    const entryIndexOf = e => DATA.entries.indexOf(e);
    return `
      <div class="gd-concept" data-concept="${key}">
        <button class="gd-concept-header" type="button" aria-expanded="false">
          <div class="gd-concept-title">
            <span class="gd-concept-icon">${initials(name)}</span>
            <div>
              <h2>${escapeHtml(name)}</h2>
              <span class="gd-concept-desc">${escapeHtml(desc)}</span>
            </div>
          </div>
          <div class="gd-concept-meta">
            <span class="gd-concept-count">${items.length}</span>
            <span class="chevron" aria-hidden="true"></span>
          </div>
        </button>
        <div class="gd-concept-body">
          <div class="gd-concept-inner">
            ${items.map(e => renderQuestion(e, entryIndexOf(e))).join('')}
          </div>
        </div>
      </div>`;
  }

  function render() {
    wrap.innerHTML = DATA.conceptOrder.map(renderConcept).join('');
    statsEl.textContent = `${DATA.entries.length} questions across ${DATA.conceptOrder.filter(k => (byConcept[k] || []).length).length} philosophical themes`;
    attachHandlers();
  }

  /* ---- Accordion: pure CSS-driven (grid-template-rows 0fr -> 1fr), no JS height math ---- */
  function setOpen(el, open) {
    const header = el.querySelector(':scope > .gd-concept-header, :scope > .gd-question-header');
    el.classList.toggle('open', open);
    header.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function attachHandlers() {
    wrap.querySelectorAll('.gd-concept-header').forEach(btn => {
      btn.addEventListener('click', () => {
        const concept = btn.closest('.gd-concept');
        const willOpen = !concept.classList.contains('open');
        setOpen(concept, willOpen);
        if (!willOpen) {
          concept.querySelectorAll('.gd-question.open').forEach(q => setOpen(q, false));
        }
      });
    });
    wrap.querySelectorAll('.gd-question-header').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = btn.closest('.gd-question');
        setOpen(q, !q.classList.contains('open'));
      });
    });
    wrap.querySelectorAll('.gd-tag-chip').forEach(chip => {
      chip.addEventListener('click', (evt) => {
        evt.stopPropagation();
        applyKeyword(chip.getAttribute('data-kw'));
      });
    });
  }

  function expandAll() {
    document.querySelectorAll('.gd-concept').forEach(c => {
      if (c.style.display !== 'none') setOpen(c, true);
    });
    document.querySelectorAll('.gd-question').forEach(q => {
      if (q.style.display !== 'none') setOpen(q, true);
    });
  }
  function collapseAll() {
    document.querySelectorAll('.gd-question.open').forEach(q => setOpen(q, false));
    document.querySelectorAll('.gd-concept.open').forEach(c => setOpen(c, false));
  }

  /* ---- Search ---- */
  let searchTimer = null;

  function runSearch() {
    const term = searchInput.value.trim().toLowerCase();
    const concepts = wrap.querySelectorAll('.gd-concept');
    let anyVisible = false;

    if (!term) {
      concepts.forEach(c => {
        c.style.display = '';
        c.querySelectorAll('.gd-question').forEach(q => (q.style.display = ''));
      });
      collapseAll();
      noResults.classList.remove('show');
      return;
    }

    concepts.forEach(c => {
      let matchCount = 0;
      c.querySelectorAll('.gd-question').forEach(q => {
        const hay = q.getAttribute('data-search') || '';
        const match = hay.includes(term);
        q.style.display = match ? '' : 'none';
        if (match) matchCount++;
      });
      const visible = matchCount > 0;
      c.style.display = visible ? '' : 'none';
      setOpen(c, visible);
      if (visible) anyVisible = true;
    });

    // Show matching question headers collapsed, ready to expand on click.
    document.querySelectorAll('.gd-question').forEach(q => setOpen(q, false));
    noResults.classList.toggle('show', !anyVisible);
  }

  function applyKeyword(term) {
    searchInput.value = term;
    runSearch();
    searchInput.focus();
    if (wrap && typeof wrap.scrollIntoView === 'function') {
      wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runSearch, 120);
  });

  expandAllBtn.addEventListener('click', expandAll);
  collapseAllBtn.addEventListener('click', collapseAll);

  /* ---- Keyword / source clouds ----
     Counts are computed against the SAME full-text blob that search itself uses,
     so the number shown on a chip always matches how many results clicking it reveals. */
  function countMatches(term) {
    let n = 0;
    for (let i = 0; i < blobs.length; i++) {
      if (blobs[i].includes(term)) n++;
    }
    return n;
  }

  function buildCloud(candidateEntries, container, toggleBtn, topCount) {
    // candidateEntries: array of [displayText, lowercaseKeyForMatching]
    const seen = new Map(); // key -> display
    candidateEntries.forEach(([display, key]) => {
      if (!seen.has(key)) seen.set(key, display);
    });
    const counted = [...seen.entries()]
      .map(([key, display]) => ({ key, display, count: countMatches(key) }))
      .filter(x => x.count > 0)
      .sort((a, b) => b.count - a.count || a.display.localeCompare(b.display));

    const top = counted.slice(0, topCount);
    const rest = counted.slice(topCount);

    function chip(item) {
      return `<button type="button" class="gd-kw" data-kw="${escapeHtml(item.key)}">${escapeHtml(item.display)}<span class="gd-kw-count">${item.count}</span></button>`;
    }

    container.innerHTML = top.map(chip).join('') +
      (rest.length ? `<span class="gd-kw-rest gd-kw-rest-hidden">${rest.map(chip).join('')}</span>` : '');

    container.querySelectorAll('.gd-kw').forEach(btn => {
      btn.addEventListener('click', () => applyKeyword(btn.getAttribute('data-kw')));
    });

    if (rest.length && toggleBtn) {
      toggleBtn.hidden = false;
      toggleBtn.textContent = `+ ${rest.length} more`;
      toggleBtn.onclick = () => {
        const restEl = container.querySelector('.gd-kw-rest');
        const isHidden = restEl.classList.contains('gd-kw-rest-hidden');
        restEl.classList.toggle('gd-kw-rest-hidden', !isHidden);
        toggleBtn.textContent = isHidden ? 'Show fewer' : `+ ${rest.length} more`;
      };
    } else if (toggleBtn) {
      toggleBtn.hidden = true;
    }
  }

  function renderClouds() {
    // Topic keywords (from each entry's tags)
    const tagCandidates = [];
    DATA.entries.forEach(e => {
      (e.tags || []).forEach(t => {
        const clean = t.trim();
        if (clean) tagCandidates.push([clean.toLowerCase(), clean.toLowerCase()]);
      });
    });
    buildCloud(tagCandidates, keywordWrap, keywordToggle, 44);

    // Sources (texts cited: Bhagavad Gītā by chapter, Vedanta Treatise, The Fall of Human
    // Intellect, Thesis on God, Kena Upaniṣad, Swami Rama Tirtha, etc.)
    const sourceCandidates = [];
    DATA.entries.forEach(e => {
      (e.sources || []).forEach(s => {
        const clean = s.trim();
        if (clean) sourceCandidates.push([clean, clean.toLowerCase()]);
      });
    });
    buildCloud(sourceCandidates, sourceWrap, sourceToggle, 24);
  }

  render();
  renderClouds();
})();
