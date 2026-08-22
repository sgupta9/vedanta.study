/* Sopānam — shared JS (vanilla, no dependencies) */

const API = 'api.php';

/* ── CSRF ─────────────────────────────────────────────────── */
let _csrfToken = null;
async function csrfToken(force = false) {
  if (_csrfToken && !force) return _csrfToken;
  const r = await fetch(`${API}?action=csrf`, {
    headers: { 'X-Requested-With': 'XMLHttpRequest' },
    credentials: 'same-origin'
  });
  if (!r.ok) throw new Error('Could not obtain a security token.');
  _csrfToken = (await r.json()).token;
  return _csrfToken;
}

async function api(action, params = {}, body = null) {
  const qs = new URLSearchParams({ action, ...params }).toString();
  const headers = { 'X-Requested-With': 'XMLHttpRequest' };
  let opts = { credentials: 'same-origin', headers };
  if (body) {
    headers['Content-Type'] = 'application/json';
    headers['X-CSRF-Token'] = await csrfToken();
    opts = { ...opts, method: 'POST', headers, body: JSON.stringify(body) };
  }
  let r;
  try { r = await fetch(`${API}?${qs}`, opts); }
  catch (e) { alert('Could not reach the server. Check your connection.'); throw e; }
  if (r.status === 401) { location.href = '../index.html#login'; return null; }
  if (r.status === 419 && body) {
    await csrfToken(true); headers['X-CSRF-Token'] = _csrfToken;
    r = await fetch(`${API}?${qs}`, { ...opts, headers });
  }
  if (r.status === 429) { alert('Too many requests — please wait a moment.'); throw new Error('rate limited'); }
  const text = await r.text();
  let data;
  try { data = JSON.parse(text); }
  catch (e) { console.error('Non-JSON:', text.slice(0, 400)); alert('Unexpected server response. Please try again.'); throw e; }
  if (!r.ok || data.error) {
    console.error('API error:', data);
    alert('Could not complete that action' + (data.error ? ': ' + data.error : '') + '. Please try again.');
    throw new Error(data.error || `API error (${r.status})`);
  }
  return data;
}

/* ── Date helpers ─────────────────────────────────────────── */
const pad2 = n => String(n).padStart(2, '0');
const fmtDate = d => `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const addDays = (iso, n) => { const d = new Date(iso+'T00:00:00'); d.setDate(d.getDate()+n); return fmtDate(d); };
const niceDate = iso => {
  if (!iso || typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return 'Today';
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d.getTime()) ? 'Today' : d.toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short', year:'numeric' });
};
const shortDate = iso => {
  if (!iso || typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return 'Today';
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d.getTime()) ? 'Today' : d.toLocaleDateString('en-IN', { day:'numeric', month:'short' });
};
const TODAY = fmtDate(new Date());

/* ── Modal helpers ────────────────────────────────────────── */
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.addEventListener('click', e => {
  if (e.target.classList.contains('app-modal-overlay')) e.target.classList.remove('open');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.app-modal-overlay.open').forEach(m => m.classList.remove('open'));
});

/* ═══════════════════════════════════════════════════════════
   THEME ENGINE (System Default, Light, Dark)
   Applied to <html> so CSS variables load before body paints.
════════════════════════════════════════════════════════════ */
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
  } else { // 'system' (Default)
    isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  document.documentElement.classList.toggle('dark-mode', isDark);
  // Update any theme select elements in the UI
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

/* Auto-apply theme and listen for system color changes */
(function () {
  applyTheme();
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (getPreferredTheme() === 'system') applyTheme('system');
    });
  }
})();

/* ═══════════════════════════════════════════════════════════
   CARD MODE — wide / half per metric
════════════════════════════════════════════════════════════ */
const DEFAULT_CARD_MODES = {
  sleep:'wide', study:'wide', overall:'wide',
  mind:'half', intellect:'half', shift:'half', svadharma:'half'
};

function getCardModes() {
  try { return JSON.parse(localStorage.getItem('spCardModes') || '{}'); }
  catch { return {}; }
}
function getHiddenCards() {
  try { return JSON.parse(localStorage.getItem('spHiddenCards') || '[]'); }
  catch { return []; }
}
function getCardOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem('spCardOrder') || '[]');
    const allKeys = Object.keys(DEFAULT_CARD_MODES);
    // Merge saved order with any keys not yet in saved (new metrics added later)
    const merged = saved.filter(k => allKeys.includes(k));
    allKeys.forEach(k => { if (!merged.includes(k)) merged.push(k); });
    return merged;
  } catch { return Object.keys(DEFAULT_CARD_MODES); }
}

function applyCardModes() {
  const modes   = { ...DEFAULT_CARD_MODES, ...getCardModes() };
  const hidden  = getHiddenCards();
  const order   = getCardOrder();
  const grid    = document.getElementById('metricsGrid');
  if (!grid) return;

  // Apply order
  order.forEach(metric => {
    const card = grid.querySelector(`[data-metric="${metric}"]`);
    if (card) grid.appendChild(card);
  });

  // Apply mode + visibility
  grid.querySelectorAll('.metric-card').forEach(card => {
    const m = card.dataset.metric;
    const mode = modes[m] || 'wide';
    card.classList.toggle('mc-wide', mode === 'wide');
    card.classList.toggle('mc-half', mode === 'half');
    card.style.display = hidden.includes(m) ? 'none' : '';
  });
}

function toggleCardMode(metric) {
  const modes  = getCardModes();
  const curr   = modes[metric] || DEFAULT_CARD_MODES[metric] || 'wide';
  modes[metric] = curr === 'wide' ? 'half' : 'wide';
  localStorage.setItem('spCardModes', JSON.stringify(modes));
  applyCardModes();
}

/* ═══════════════════════════════════════════════════════════
   CUSTOMIZE MODAL
════════════════════════════════════════════════════════════ */
const METRIC_LABELS = {
  sleep:'Sleep', study:'Study', overall:'Overall day',
  mind:'Mind', intellect:'Intellect', shift:'Shift focus', svadharma:'Svadharma'
};

function openCustomize() {
  const modes  = { ...DEFAULT_CARD_MODES, ...getCardModes() };
  const hidden = getHiddenCards();
  const order  = getCardOrder();
  const list   = document.getElementById('customizeList');
  if (!list) return;

  list.innerHTML = order.map(m => `
    <div class="cust-row" draggable="true" data-metric="${m}">
      <span class="cust-drag" title="Drag to reorder">⠿</span>
      <span class="cust-name">${METRIC_LABELS[m] || m}</span>
      <div class="cust-mode">
        <button class="cust-mode-btn${modes[m]==='wide'?' active':''}"
                onclick="setCustMode('${m}','wide',this)">Wide</button>
        <button class="cust-mode-btn${modes[m]==='half'?' active':''}"
                onclick="setCustMode('${m}','half',this)">Half</button>
      </div>
      <label class="cust-vis">
        <input type="checkbox" data-metric="${m}" ${!hidden.includes(m)?'checked':''}> Show
      </label>
    </div>`).join('');

  initCustomizeDrag();
  openModal('customizeModal');
}

function setCustMode(metric, mode, btn) {
  const modes = getCardModes();
  modes[metric] = mode;
  localStorage.setItem('spCardModes', JSON.stringify(modes));
  // Update button active states
  const row = btn.closest('.cust-row');
  row.querySelectorAll('.cust-mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function saveCustomize() {
  // Save card order from current DOM order
  const list = document.getElementById('customizeList');
  const order = [...list.querySelectorAll('.cust-row')].map(r => r.dataset.metric);
  localStorage.setItem('spCardOrder', JSON.stringify(order));

  // Save hidden state
  const hidden = [];
  list.querySelectorAll('input[type=checkbox]').forEach(cb => {
    if (!cb.checked) hidden.push(cb.dataset.metric);
  });
  localStorage.setItem('spHiddenCards', JSON.stringify(hidden));

  applyCardModes();
  closeModal('customizeModal');
}

/* Drag-to-reorder within the customize modal list */
function initCustomizeDrag() {
  const list = document.getElementById('customizeList');
  let dragItem = null;
  list.querySelectorAll('.cust-row').forEach(row => {
    row.addEventListener('dragstart', () => {
      dragItem = row; setTimeout(() => row.style.opacity = '.4', 0);
    });
    row.addEventListener('dragend', () => {
      dragItem = null; row.style.opacity = '';
      list.querySelectorAll('.cust-row').forEach(r => r.classList.remove('drag-over'));
    });
    row.addEventListener('dragover', e => {
      e.preventDefault();
      if (!dragItem || dragItem === row) return;
      row.classList.add('drag-over');
      const rect = row.getBoundingClientRect();
      const mid  = rect.top + rect.height / 2;
      if (e.clientY < mid) list.insertBefore(dragItem, row);
      else list.insertBefore(dragItem, row.nextSibling);
    });
    row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
    row.addEventListener('drop', e => { e.preventDefault(); row.classList.remove('drag-over'); });
  });
}

/* ═══════════════════════════════════════════════════════════
   SPARKLINE DOTS  (Samsung Health-style coloured circles)
   Call after 7-day data is fetched.
════════════════════════════════════════════════════════════ */
function renderSparklineDots(el, dayEntries, field, dayLabels, maxY = 100) {
  if (!el) return;
  const dotHtml = dayEntries.map((e, i) => {
    const raw = e ? +e[field] : null;
    const pct = raw !== null ? Math.min(100, raw / maxY * 100) : null;
    const cls = pct === null ? 'sdot-empty'
              : pct >= 70 ? 'sdot-good'
              : pct >= 40 ? 'sdot-mid'
              : pct > 0   ? 'sdot-low'
              :             'sdot-empty';
    const isToday = i === dayEntries.length - 1;
    const tipVal  = raw !== null && raw > 0 ? (maxY < 200 ? Math.round(raw) + (maxY === 100 ? '%' : ' min') : Math.round(raw)) : 'No entry';
    return `<span class="sdot ${cls}${isToday ? ' sdot-today' : ''}" title="${dayLabels[i]}: ${tipVal}"></span>`;
  }).join('');
  const labelHtml = dayLabels.map(l => `<span class="sdot-label">${l}</span>`).join('');
  el.innerHTML = `<div class="sdot-row">${dotHtml}</div><div class="sdot-labels">${labelHtml}</div>`;
}

/* ═══════════════════════════════════════════════════════════
   COUNT-UP ANIMATION
════════════════════════════════════════════════════════════ */
function animateCountUp(el, to, suffix = '', decimals = 0, duration = 600) {
  if (!el || isNaN(to)) return;
  const start = performance.now();
  const from  = parseFloat(el.textContent) || 0;
  const range = to - from;
  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = decimals ? (from + range * eased).toFixed(decimals) : Math.round(from + range * eased);
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = to;
  }
  requestAnimationFrame(step);
}

/* ═══════════════════════════════════════════════════════════
   RING GAUGE  (SVG circular progress — used in half cards)
════════════════════════════════════════════════════════════ */
function setRingGauge(el, pct, color, size = 58, thickness = 6) {
  if (!el) return;
  const r    = (size - thickness) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * Math.min(Math.max(pct, 0), 100) / 100;
  const gap  = circ - dash;

  let svg = el.querySelector('svg.ring-svg');
  if (!svg) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ring-svg');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svg.style.cssText = `width:${size}px;height:${size}px;display:block;transform:rotate(-90deg)`;
    const track = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    track.setAttribute('cx', size/2); track.setAttribute('cy', size/2); track.setAttribute('r', r);
    track.setAttribute('fill','none'); track.setAttribute('stroke','var(--bg-surface)');
    track.setAttribute('stroke-width', thickness);
    svg.appendChild(track);
    const fill = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    fill.setAttribute('cx', size/2); fill.setAttribute('cy', size/2); fill.setAttribute('r', r);
    fill.setAttribute('fill','none'); fill.setAttribute('stroke-width', thickness);
    fill.setAttribute('stroke-linecap','round'); fill.setAttribute('class','ring-fill');
    svg.appendChild(fill);
    el.appendChild(svg);
  }
  const fill = svg.querySelector('.ring-fill');
  fill.setAttribute('stroke', color);
  fill.style.transition = 'stroke-dasharray 0.85s cubic-bezier(0.34,1.56,0.64,1)';
  requestAnimationFrame(() => { fill.setAttribute('stroke-dasharray', `${dash} ${gap}`); });
}

/* ═══════════════════════════════════════════════════════════
   CHART.JS THEME HELPER
   Sopānam's modal/popup charts (personality radar & history,
   30-day trend, 5-week param trend) run on Chart.js, themed
   from the live CSS custom properties so light/dark mode and
   the warm terracotta accent stay in sync automatically.
════════════════════════════════════════════════════════════ */
function _cssVar(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}
function chartTheme() {
  return {
    text:   _cssVar('--text-muted', '#6B6560'),
    strong: _cssVar('--text', '#2A2421'),
    grid:   _cssVar('--border-light', '#EDE8E2'),
    card:   _cssVar('--bg-card', '#FFFFFF'),
    accent: _cssVar('--accent', '#7D562D'),
    font:   { family: "'Inter', system-ui, sans-serif", size: 11 },
  };
}
function chartTooltipTheme() {
  const t = chartTheme();
  return {
    backgroundColor: t.card, titleColor: t.strong, bodyColor: t.text,
    borderColor: t.grid, borderWidth: 1, padding: 10, cornerRadius: 10,
    boxPadding: 4, displayColors: true, usePointStyle: true,
    titleFont: { family: t.font.family, size: 12, weight: '600' },
    bodyFont: t.font,
  };
}
/* Draws each point's value above it (skipping any that would overlap the
   previous label) — used on the "last 30 days" trend charts so the numbers
   are visible without relying on hover/tap. Opt in per-chart via
   `plugins: [valueLabelsPlugin]` in the Chart.js config. */
const valueLabelsPlugin = {
  id: 'valueLabels',
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    const t = chartTheme();
    chart.data.datasets.forEach((ds, di) => {
      const meta = chart.getDatasetMeta(di);
      if (meta.hidden) return;
      let lastX = -Infinity;
      ctx.save();
      ctx.font = `700 10px ${t.font.family}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = ds.borderColor || ds.backgroundColor || t.strong;
      meta.data.forEach((point, i) => {
        const v = ds.data[i];
        if (v === null || v === undefined || v === 0) return;
        if (point.x - lastX < 22) return; // avoid overlapping labels
        lastX = point.x;
        ctx.fillText(String(v), point.x, point.y - 8);
      });
      ctx.restore();
    });
  },
};

/* Creates (or replaces) a <canvas> inside `el` and returns a themed Chart.js instance. */
function makeChart(el, config) {
  if (!el || typeof Chart === 'undefined') return null;
  // Chart.js's responsive resize algorithm needs a containing block with a
  // stable, bounded width — without `position:relative` + `width:100%` on
  // the immediate parent, a radar/line canvas can grow past its card and
  // overflow the page (seen on the dashboard's Personality Chart radar).
  el.style.position = 'relative';
  el.style.width = '100%';
  el.style.maxWidth = '100%';
  el.style.overflow = 'hidden';
  el.innerHTML = '<canvas style="max-width:100%"></canvas>';
  const t = chartTheme();
  config.options = config.options || {};
  config.options.responsive = true;
  config.options.maintainAspectRatio = false;
  config.options.animation = Object.assign({ duration: 650, easing: 'easeOutQuart' }, config.options.animation);
  config.options.plugins = Object.assign({
    legend: {
      display: (config.data.datasets || []).length > 1,
      position: 'bottom',
      labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 7, boxHeight: 7, padding: 14, font: t.font, color: t.text },
      onClick: Chart.defaults.plugins.legend.onClick, // keep default click-to-toggle series behaviour
    },
    tooltip: chartTooltipTheme(),
  }, config.options.plugins);
  return new Chart(el.querySelector('canvas'), config);
}

/* ═══════════════════════════════════════════════════════════
   LINE CHART  (smooth Bézier, animated draw-in)
════════════════════════════════════════════════════════════ */
function svgLine(el, series, opts = {}) {
  if (!el) return;
  const W = opts.w || 640, H = opts.h || 220, P = 36;
  const maxY = opts.maxY || 100;
  const n = opts.xlabels && opts.xlabels.length > 1 ? opts.xlabels.length - 1
    : Math.max(...series.flatMap(s => s.values.map(v => v.x)), 1);
  const sx = x => P + (W - 2*P) * (n <= 0 ? 0.5 : x/n);
  const sy = y => H - P - (H - 2*P) * (y / maxY);
  const uid = Math.random().toString(36).slice(2,7);

  let defs = '<defs>';
  series.forEach((s, si) => {
    defs += `<linearGradient id="areaGrad${uid}${si}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${s.color}" stop-opacity="0.18"/>
      <stop offset="85%" stop-color="${s.color}" stop-opacity="0.03"/>
    </linearGradient>`;
  });
  defs += '</defs>';

  let g = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img">${defs}`;
  for (let i = 0; i <= 4; i++) {
    const y = sy(maxY * i / 4);
    g += `<line x1="${P}" y1="${y}" x2="${W-P}" y2="${y}" stroke="var(--border, #E0D9D0)"/>
          <text x="${P-8}" y="${y+4}" font-size="10" fill="var(--text-muted, #6B6560)" text-anchor="end" font-family="system-ui,sans-serif">${Math.round(maxY*i/4)}</text>`;
  }
  (opts.xlabels || []).forEach((t, i) => {
    g += `<text x="${sx(i)}" y="${H-6}" font-size="10" fill="var(--text-muted, #6B6560)" text-anchor="middle" font-family="system-ui,sans-serif">${t}</text>`;
  });
  series.forEach((s, si) => {
    if (!s.values.length) return;
    const pts = s.values.map(v => [sx(v.x), sy(v.y)]);
    let pathD = `M ${pts[0][0]},${pts[0][1]}`;
    if (pts.length === 1) {
      pathD = `M ${Math.max(P, pts[0][0]-18)},${pts[0][1]} L ${Math.min(W-P, pts[0][0]+18)},${pts[0][1]}`;
    } else {
      for (let i = 1; i < pts.length; i++) {
        const [x0,y0] = pts[i-1], [x1,y1] = pts[i], cpX = (x0+x1)/2;
        pathD += ` C ${cpX},${y0} ${cpX},${y1} ${x1},${y1}`;
      }
    }
    const areaD = pts.length > 1
      ? `${pathD} L ${pts[pts.length-1][0]},${H-P} L ${pts[0][0]},${H-P} Z`
      : '';
    if (areaD) g += `<path d="${areaD}" fill="url(#areaGrad${uid}${si})"/>`;
    g += `<path class="chart-line-path" d="${pathD}" fill="none" stroke="${s.color}" stroke-width="2.5"
            stroke-linejoin="round" stroke-linecap="round"/>`;
    s.values.forEach((v, vi) => {
      g += `<circle cx="${sx(v.x)}" cy="${sy(v.y)}" r="4.5" fill="${s.color}">
              <title>${s.label}: ${v.y}</title></circle>
            <circle cx="${sx(v.x)}" cy="${sy(v.y)}" r="10" fill="transparent" cursor="pointer">
              <title>${s.label}: ${v.y}</title></circle>`;
      if (opts.showValues && v.y > 0) {
        g += `<text x="${sx(v.x)}" y="${sy(v.y)-7}" font-size="9" font-weight="700" fill="${s.color}" text-anchor="middle" font-family="system-ui,sans-serif">${v.y}</text>`;
      }
    });
  });
  g += '</svg>';
  el.innerHTML = g;
  if (opts.legend !== false && series.length > 1) {
    el.innerHTML += `<div class="guna-legend" style="margin-top:10px;flex-wrap:wrap">` +
      series.map(s => `<span><i style="background:${s.color}"></i>${s.label}</span>`).join('') + '</div>';
  }
}

/* ═══════════════════════════════════════════════════════════
   BAR CHART  (animated, rounded)
════════════════════════════════════════════════════════════ */
function svgBars(el, items, opts = {}) {
  if (!el) return;
  const W = opts.w || 640, H = opts.h || 200, P = 28;
  const colW = (W - 2*P) / items.length;
  const bw = Math.min(46, colW * 0.6);
  let g = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img">`;
  for (let i = 0; i <= 4; i++) {
    const y = H - P - (H - 2*P)*i/4;
    g += `<line x1="${P}" y1="${y}" x2="${W-P}" y2="${y}" stroke="var(--border, #E0D9D0)"/>`;
  }
  items.forEach((it, i) => {
    const cx = P + colW*(i+.5);
    const h  = (H - 2*P)*(it.value / 100);
    const clickAttr = `class="chart-bar-group" style="cursor:pointer" data-idx="${i}" onclick="${it.clickAction || `if(window._svgBarCallbacks&&window._svgBarCallbacks['${el.id}']){window._svgBarCallbacks['${el.id}'](${i});}`}"`;
    
    g += `<g ${clickAttr}>
            <rect x="${P + colW*i}" y="${P}" width="${colW}" height="${H-2*P}" fill="transparent" style="cursor:pointer">
              <title>${it.label}: ${it.value}% (Click to open ${it.label} month view)</title>
            </rect>
            <rect class="bar-seg" x="${cx-bw/2}" y="${H-P-h}" width="${bw}" height="${Math.max(2,h)}" rx="6"
              fill="${it.color||'#E8923A'}" style="animation-delay:${i*60}ms;cursor:pointer">
              <title>${it.label}: ${it.value}% (Click to open ${it.label} month view)</title>
            </rect>
            <text x="${cx}" y="${H-8}" font-size="11" fill="var(--text-muted, #9B9590)" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="600" style="cursor:pointer">${it.label}</text>
            <text x="${cx}" y="${H-P-h-8}" font-size="11" fill="${it.color||'#6B6560'}" text-anchor="middle" font-weight="700"
              style="opacity:0;animation:dotFadeIn 0.3s ease ${i*.06+.4}s forwards;cursor:pointer">${it.value}%</text>
          </g>`;
  });
  g += '</svg>';
  el.innerHTML = g;

  if (typeof opts.onBarClick === 'function') {
    if (!window._svgBarCallbacks) window._svgBarCallbacks = {};
    window._svgBarCallbacks[el.id] = opts.onBarClick;
  }
}

const scoreClass = v => v >= 70 ? 'stat-good' : v >= 40 ? 'stat-mid' : 'stat-low';
function ordinalWord(n) {
  const s = ['th','st','nd','rd'], v = n % 100;
  return n + (s[(v-20)%10] || s[v] || s[0]);
}

/* ═══════════════════════════════════════════════════════════
   STACKED BARS (Personality chart)
════════════════════════════════════════════════════════════ */
function svgStackedBars(el, items, opts = {}) {
  const longLabels = items.some(i => (i.label||'').length > 8) && items.length >= 5;
  const W = opts.w || 640;
  const H = (opts.h || 260) + (longLabels ? 26 : 0);
  const P = 34, BOT = P + (longLabels ? 26 : 0), maxV = 10;
  const bw = Math.min(48, (W - 2*P) / items.length * 0.5);
  const sy = v => H - BOT - (H - P - BOT) * (v / maxV);
  let g = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img">`;
  for (let i = 0; i <= 4; i++) {
    const y = sy(maxV*i/4);
    g += `<line x1="${P}" y1="${y}" x2="${W-P}" y2="${y}" stroke="#EDE8E2"/>
          <text x="${P-8}" y="${y+4}" font-size="10" fill="#B0A89E" text-anchor="end" font-family="system-ui,sans-serif">${(maxV*i/4).toFixed(0)}</text>`;
  }
  items.forEach((it, i) => {
    const cx = P + (W-2*P)*(i+.5)/items.length;
    let yCursor = H - BOT;
    [['Sattvik',it.s,'#7EC48A'],['Rajasik',it.r,'#E57373'],['Tamasik',it.t,'#A89F95']].forEach(([key,val,color], si) => {
      const h = (H - P - BOT) * (val / maxV);
      if (h <= 0) return;
      const rx = si === 0 ? Math.min(5, bw/2) : 0;
      g += `<rect class="stacked-seg" x="${cx-bw/2}" y="${yCursor-h}" width="${bw}" height="${Math.max(0,h)}"
              rx="${rx}" ry="${rx}" fill="${color}" style="animation-delay:${(i*3+si)*30}ms">
              <title>${it.label} — ${key}: ${val.toFixed(1)}</title></rect>`;
      yCursor -= h;
    });
    g += longLabels
      ? `<text x="${cx}" y="${H-BOT+14}" font-size="11" fill="#6B6560" text-anchor="end"
               transform="rotate(-35 ${cx} ${H-BOT+14})" font-family="system-ui,sans-serif">${it.label}</text>`
      : `<text x="${cx}" y="${H-10}" font-size="10" fill="#6B6560" text-anchor="middle" font-family="system-ui,sans-serif">${it.label}</text>`;
  });
  g += '</svg>';
  el.innerHTML = g;
}

/* ═══════════════════════════════════════════════════════════
   DONUT CHART  (Guna proportions)
════════════════════════════════════════════════════════════ */
function svgDonut(el, segments, opts = {}) {
  const size = opts.size || 160, thickness = opts.thickness || 22;
  const r = (size - thickness) / 2;
  const cx = size/2, cy = size/2, circ = 2 * Math.PI * r;
  const gap = 3;
  const nonZero = segments.filter(s => s.value > 0);
  const total   = nonZero.reduce((a,s) => a + s.value, 0);
  let g = `<svg class="donut-svg" viewBox="0 0 ${size} ${size}" style="width:${size}px;height:${size}px;display:block">`;
  g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-surface)" stroke-width="${thickness}"/>`;
  let offset = circ/4;
  nonZero.forEach((seg, i) => {
    const pct  = seg.value / total;
    const dash = Math.max(0, circ*pct - gap);
    const sGap = circ - dash;
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
            stroke="${seg.color}" stroke-width="${thickness}"
            stroke-linecap="round"
            stroke-dasharray="${dash} ${sGap}"
            stroke-dashoffset="${offset}"
            transform="rotate(-90 ${cx} ${cy})"
            class="donut-seg"
            style="animation:donutIn 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i*120}ms both">
            <title>${seg.label}: ${seg.value}%</title></circle>`;
    offset -= circ * pct;
  });
  const dominant = nonZero.reduce((a,b) => a.value > b.value ? a : b, nonZero[0] || {});
  if (dominant && opts.centerText !== false) {
    g += `<text x="${cx}" y="${cy-8}" text-anchor="middle" font-size="22" font-weight="700"
            fill="${dominant.color}" font-family="system-ui,sans-serif">${dominant.value}%</text>
          <text x="${cx}" y="${cy+12}" text-anchor="middle" font-size="11" fill="#9B9590"
            font-family="system-ui,sans-serif">${dominant.label}</text>`;
  }
  g += '</svg>';
  el.innerHTML = g;
}

/* ═══════════════════════════════════════════════════════════
   TREND BADGE  (coloured pill)
════════════════════════════════════════════════════════════ */
function trendBadge(curr, prev, opts = {}) {
  if (prev == null || isNaN(prev) || curr == null || isNaN(curr)) return '';
  const diff = Math.round(curr - prev);
  const unit = opts.unit || 'pt';
  if (diff === 0) return `<span class="trend-flat">— steady</span>`;
  const up = diff > 0;
  const label = `${up ? '▲' : '▼'} ${Math.abs(diff)}${unit === '%' ? '%' : ' ' + unit + (Math.abs(diff)===1?'':'s')}`;
  return `<span class="trend-${up ? 'up' : 'down'}">${label}</span>`;
}

/* Slider display + filled-track custom property (webkit track gradient reads --_fill) */
function paintRangeFill(el) {
  const min = +el.min || 0, max = +el.max || 100;
  const pct = max > min ? ((+el.value - min) / (max - min)) * 100 : 0;
  el.style.setProperty('--_fill', pct + '%');
}
function paintAllRangeFills() { document.querySelectorAll('input[type=range]').forEach(paintRangeFill); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintAllRangeFills);
else paintAllRangeFills();
document.addEventListener('input', e => {
  if (e.target.type === 'range') {
    paintRangeFill(e.target);
    const out = e.target.closest('.slider-row')?.querySelector('output');
    if (out) out.textContent = e.target.value + (e.target.dataset.unit || '%');
  }
});

/* ═══════════════════════════════════════════════════════════
   LADDER OF FALL widget
════════════════════════════════════════════════════════════ */
const LADDER_RUNGS = [
  { n:0, label:'Equanimity',        sub:'no entanglement — pure witnessing' },
  { n:1, label:'Dhyāna',            sub:'dwelling on an object' },
  { n:2, label:'Saṅga',             sub:'attachment forms' },
  { n:3, label:'Kāma',              sub:'desire arises' },
  { n:4, label:'Krodha',            sub:'anger, when desire is blocked' },
  { n:5, label:'Sammoha',           sub:'delusion clouds judgement' },
  { n:6, label:'Smṛti-vibhrama',    sub:'memory / right judgement lost' },
  { n:7, label:'Buddhi-nāśa',       sub:'discrimination destroyed — the fall' },
];
function renderLadder(containerId, inputName, selected = 0) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.classList.add('ladder-scale');
  el.innerHTML = LADDER_RUNGS.map(r =>
    `<div class="ladder-rung r${r.n}${r.n===+selected?' selected':''}" data-n="${r.n}">
       <span class="ladder-rank">${r.n}</span>
       <span class="ladder-name"><b>${r.label}</b></span>
       <span class="ladder-desc">${r.sub}</span>
     </div>`).join('');
  el.querySelectorAll('.ladder-rung').forEach(row => row.onclick = () => {
    el.querySelectorAll('.ladder-rung').forEach(x => x.classList.remove('selected'));
    row.classList.add('selected');
    const hidden = document.querySelector(`input[name="${inputName}"]`);
    if (hidden) hidden.value = row.dataset.n;
  });
}

/* ═══════════════════════════════════════════════════════════
   GOOGLE ANALYTICS LOADER
   Cookie consent itself is handled by cookieconsent-init.js
   (the real, wired-up CookieConsent v3 popup) — it calls this
   on consent. A second, legacy hand-rolled banner used to live
   here too and could show up stacked on top of that one; it
   never actually attached to CookieConsent's own storage, so
   it's been removed rather than re-themed.
════════════════════════════════════════════════════════════ */
function loadGoogleAnalytics(gaId = 'G-MEASUREMENT_ID') {
  if (window._gaLoaded) return;
  window._gaLoaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', gaId, { 'anonymize_ip': true });
}

