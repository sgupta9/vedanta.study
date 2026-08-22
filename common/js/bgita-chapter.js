/* ============================================================
   vedanta.study — Bhagavad Gītā chapter page
   Merges the skeleton (bgita-index.js) with the detailed
   commentary file for this chapter (bgita-data/chNN.js), if present.
   The chapter number comes from <body data-chapter="N">.
============================================================ */
(function () {
  'use strict';

  var N = parseInt(document.body.dataset.chapter, 10);
  var SKEL = (window.BGITA_INDEX || {})[N];
  var FULL = (window.BGITA || {})[N];
  if (!SKEL) return;

  var state = { q: '', tags: [], open: {} };

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function rich(s) {
    return esc(s)
      .replace(/\[\[hl\]\]/g, '<span class="hl">').replace(/\[\[\/hl\]\]/g, '</span>')
      .replace(/\{\{sk\}\}/g, '<em class="sk">').replace(/\{\{\/sk\}\}/g, '</em>')
      .replace(/\{\{dev\}\}/g, '<span class="sk-dev">').replace(/\{\{\/dev\}\}/g, '</span>')
      .replace(/\n\n/g, '<br><br>');
  }
  function plain(s) {
    return String(s == null ? '' : s).replace(/\[\[\/?hl\]\]|\{\{\/?sk\}\}|\{\{\/?dev\}\}/g, '');
  }
  function norm(s) {
    return String(s || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f\u0323\u0331]/g, '');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var KIND_ICON = { idea: '\u25CF', concept: '\u25C6', ref: '\u201C', story: '\u2726', note: '!' };

  /* ── merge skeleton + commentary ───────────────────────
     The published translation sometimes groups verses differently from
     the commentary (e.g. it prints "20-21" and "21-22" while the notes
     group "20-21" and "22"). So we key everything on individual verse
     numbers and walk 1..verseCount, preferring a commentary entry where
     one exists and falling back to the skeleton where it does not.      */
  var fullByNum = {}, skelByNum = {};
  (FULL && FULL.verses || []).forEach(function (v) {
    var p = String(v.n).split('-');
    var lo = parseInt(p[0], 10), hi = parseInt(p[p.length - 1], 10);
    for (var i = lo; i <= hi; i++) if (!fullByNum[i]) fullByNum[i] = v;
  });
  SKEL.verses.forEach(function (v) {
    var p = String(v.n).split('-');
    var lo = parseInt(p[0], 10), hi = parseInt(p[p.length - 1], 10);
    for (var i = lo; i <= hi; i++) if (!skelByNum[i]) skelByNum[i] = v;
  });

  var VERSES = [], emitted = {};
  for (var i = 1; i <= SKEL.verseCount; i++) {
    var f = fullByNum[i], s = skelByNum[i];
    var src = f || s;
    if (!src) continue;
    if (emitted[src.n]) continue;
    emitted[src.n] = true;
    VERSES.push(f
      ? Object.assign({}, s || {}, f, { detailed: true })
      : Object.assign({}, s, { detailed: false }));
  }

  /* ── search index ──────────────────────────────────── */
  var HAY = {};
  VERSES.forEach(function (v) {
    HAY[v.n] = norm([
      v.n, v.speaker, v.dev, v.iast, v.tr, v.gist,
      (v.points || []).map(function (p) { return plain(p.t); }).join(' '),
      (v.calls || []).map(function (c) { return c.label + ' ' + plain(c.t); }).join(' '),
      (v.wbw || []).map(function (w) { return w.join(' '); }).join(' '),
      (v.terms || []).join(' '), (v.refs || []).join(' '), (v.tags || []).join(' ')
    ].join(' '));
  });

  function collect(field) {
    var m = {};
    VERSES.forEach(function (v) { (v[field] || []).forEach(function (t) { m[t] = (m[t] || 0) + 1; }); });
    return Object.keys(m).sort(function (a, b) { return m[b] - m[a] || a.localeCompare(b); })
      .map(function (t) { return { t: t, c: m[t] }; });
  }

  function matches(v) {
    if (state.tags.length) {
      var pool = (v.tags || []).concat(v.refs || [], v.terms || []);
      if (!state.tags.every(function (t) { return pool.indexOf(t) > -1; })) return false;
    }
    if (state.q && HAY[v.n].indexOf(norm(state.q)) === -1) return false;
    return true;
  }

  function firstOf(n) { return parseInt(String(n).split('-')[0], 10); }
  function spanOf(t) {
    var p = String(t.r).split(/[–-]/);
    return [parseInt(p[0], 10), parseInt(p[p.length - 1], 10)];
  }

  /* ── verse card ────────────────────────────────────── */
  function renderVerse(v) {
    var id = 'v' + N + '-' + v.n;
    var h = ['<article class="bg-verse' + (v.detailed ? '' : ' is-plain') + '" id="' + id + '">'];

    h.push('<div class="bg-verse-head"><span class="bg-vnum">' + N + '.' + esc(v.n) + '</span>');
    if (v.speaker) h.push('<span class="bg-speaker">' + esc(v.speaker) + '</span>');
    if (!v.detailed) h.push('<span class="bg-pending">Commentary pending</span>');
    h.push('<a class="bg-permalink" href="#' + id + '" aria-label="Link to verse ' + N + '.' + v.n +
      '"><i class="fas fa-link" aria-hidden="true"></i></a></div>');

    if (v.dev) h.push('<div class="bg-dev">' + esc(v.dev) + '</div>');
    if (v.iast) h.push('<div class="bg-iast">' + esc(v.iast) + '</div>');
    if (v.tr) h.push('<blockquote class="bg-trans">' + esc(v.tr) + '</blockquote>');

    if (v.wbw && v.wbw.length) {
      h.push('<details class="bg-wbw"><summary><span class="wl">Word by word</span>' +
        '<span class="wc">' + v.wbw.length + ' words</span></summary><div class="bg-wbw-grid">');
      v.wbw.forEach(function (w) {
        h.push('<div class="bg-word"><span class="wd">' + esc(w[0]) + '</span>' +
          '<span class="wi">' + esc(w[1]) + '</span>' +
          '<span class="wm">' + esc(w[2]) + '</span></div>');
      });
      h.push('</div></details>');
    }

    if (v.gist) h.push('<div class="bg-gist"><strong>In one line</strong>' + rich(v.gist) + '</div>');

    if (v.points && v.points.length) {
      h.push('<div class="bg-points">');
      v.points.forEach(function (p) {
        var k = p.k || 'idea';
        h.push('<div class="bg-point k-' + k + '"><span class="ico" aria-hidden="true">' +
          (KIND_ICON[k] || KIND_ICON.idea) + '</span><span>' + rich(p.t) + '</span></div>');
      });
      h.push('</div>');
    }

    (v.calls || []).forEach(function (c) {
      h.push('<div class="bg-call c-' + (c.k || 'note') + '"><span class="lbl">' +
        esc(c.label || c.k) + '</span>' + rich(c.t) + '</div>');
    });

    var foot = [];
    (v.terms || []).forEach(function (t) { foot.push('<button class="bg-minitag t-term" data-tag="' + esc(t) + '">' + esc(t) + '</button>'); });
    (v.refs || []).forEach(function (t) { foot.push('<button class="bg-minitag t-ref" data-tag="' + esc(t) + '">' + esc(t) + '</button>'); });
    (v.tags || []).forEach(function (t) { foot.push('<button class="bg-minitag" data-tag="' + esc(t) + '">' + esc(t) + '</button>'); });
    if (foot.length) h.push('<div class="bg-verse-foot"><span class="fl">Tags</span>' + foot.join('') + '</div>');

    h.push('</article>');
    return h.join('');
  }

  /* ── page ──────────────────────────────────────────── */
  function render() {
    var filtering = !!(state.q || state.tags.length);
    var shown = VERSES.filter(matches);
    var host = el('bgStream'), h = [];

    if (!shown.length) {
      host.innerHTML = '<div class="bg-empty"><i class="fas fa-feather-pointed" aria-hidden="true"></i>' +
        '<p>No verses in this chapter match.</p></div>';
    } else if (filtering) {
      shown.forEach(function (v) { h.push(renderVerse(v)); });
      host.innerHTML = h.join('');
      if (state.q) mark(host, state.q);
    } else {
      SKEL.topics.forEach(function (t, ti) {
        var sp = spanOf(t);
        var tv = shown.filter(function (v) { var f = firstOf(v.n); return f >= sp[0] && f <= sp[1]; });
        if (!tv.length) return;
        var k = 't' + (ti + 1);
        var open = state.open[k] !== false;   // topics open by default
        h.push('<section class="bgc-topic' + (open ? ' open' : '') + '" id="topic' + (ti + 1) + '">');
        h.push('<button class="bgc-topichead" data-toggle="' + k + '" aria-expanded="' + open + '">');
        h.push('<span class="bgl-rn">' + roman(ti + 1) + '</span>');
        h.push('<span class="bgl-tt">' + esc(t.t) + '</span>');
        h.push('<span class="bgl-tr">Verses ' + esc(t.r) + '</span>');
        h.push('<span class="bgl-caret" aria-hidden="true"><i class="fas fa-chevron-down"></i></span>');
        h.push('</button><div class="bgc-topicbody">');
        tv.forEach(function (v) { h.push(renderVerse(v)); });
        h.push('</div></section>');
      });
      host.innerHTML = h.join('');
    }

    el('bgCount').textContent = shown.length + (shown.length === 1 ? ' entry' : ' entries');
    renderChips();
  }

  function roman(n) {
    return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
      'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII'][n] || n;
  }

  function mark(root, q) {
    var needle = norm(q);
    if (needle.length < 2) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (n.parentNode.closest('button,.bg-vnum')) return NodeFilter.FILTER_REJECT;
        return norm(n.nodeValue).indexOf(needle) > -1 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var txt = node.nodeValue, i = norm(txt).indexOf(needle);
      if (i < 0) return;
      var f = document.createDocumentFragment();
      f.appendChild(document.createTextNode(txt.slice(0, i)));
      var m = document.createElement('mark');
      m.className = 'bg-mark'; m.textContent = txt.slice(i, i + q.length);
      f.appendChild(m);
      f.appendChild(document.createTextNode(txt.slice(i + q.length)));
      node.parentNode.replaceChild(f, node);
    });
  }

  function renderTagRail() {
    var groups = [
      { h: 'Philosophical concepts & ideas', f: 'tags' },
      { h: 'Sanskrit terms', f: 'terms' },
      { h: 'Scriptural & textual references', f: 'refs' }
    ];
    var html = groups.map(function (g) {
      var items = collect(g.f);
      if (!items.length) return '';
      return '<div class="bg-taggroup"><h4>' + g.h + '</h4><div class="bg-tags">' +
        items.map(function (o) {
          return '<button class="bg-tag" data-tag="' + esc(o.t) + '" aria-pressed="false">' +
            esc(o.t) + '<span class="ct">' + o.c + '</span></button>';
        }).join('') + '</div></div>';
    }).join('');
    el('bgTagRail').innerHTML = html || '<p style="font-size:.86rem;color:var(--text-muted)">Tags appear once this chapter\u2019s commentary is published.</p>';
  }

  function syncTags() {
    Array.prototype.forEach.call(document.querySelectorAll('.bg-tag'), function (b) {
      b.setAttribute('aria-pressed', state.tags.indexOf(b.dataset.tag) > -1 ? 'true' : 'false');
    });
  }
  function renderChips() {
    var box = el('bgActive');
    if (!state.tags.length) { box.innerHTML = ''; return; }
    box.innerHTML = state.tags.map(function (t) {
      return '<span class="bg-chip">' + esc(t) + '<button data-untag="' + esc(t) +
        '" aria-label="Remove ' + esc(t) + '">&times;</button></span>';
    }).join('') + '<button class="bg-chip" data-clearall="1">Clear all</button>';
  }
  function toggleTag(t) {
    var i = state.tags.indexOf(t);
    if (i > -1) state.tags.splice(i, 1); else state.tags.push(t);
    syncTags(); render();
  }

  function debounce(fn, ms) {
    var t; return function () { var a = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(null, a); }, ms); };
  }

  function init() {
    var s = el('bgSearch');
    s.addEventListener('input', debounce(function () {
      state.q = s.value.trim();
      el('bgClear').classList.toggle('show', !!state.q);
      render();
    }, 180));
    el('bgClear').addEventListener('click', function () {
      s.value = ''; state.q = ''; this.classList.remove('show'); render(); s.focus();
    });
    el('bgTagToggle').addEventListener('click', function () {
      var open = el('bgTagRailWrap').classList.toggle('open');
      this.setAttribute('aria-pressed', open); this.setAttribute('aria-expanded', open);
    });
    el('bgExpand').addEventListener('click', function () {
      SKEL.topics.forEach(function (_, i) { state.open['t' + (i + 1)] = true; }); render();
    });
    el('bgWords').addEventListener('click', function () {
      var on = this.getAttribute('aria-pressed') !== 'true';
      this.setAttribute('aria-pressed', on ? 'true' : 'false');
      Array.prototype.forEach.call(document.querySelectorAll('details.bg-wbw'), function (d) {
        d.open = on;
      });
    });
    el('bgCollapse').addEventListener('click', function () {
      SKEL.topics.forEach(function (_, i) { state.open['t' + (i + 1)] = false; }); render();
    });

    document.addEventListener('click', function (e) {
      var t = e.target.closest('.bg-tag, .bg-minitag');
      if (t) return toggleTag(t.dataset.tag);
      var u = e.target.closest('[data-untag]');
      if (u) return toggleTag(u.dataset.untag);
      if (e.target.closest('[data-clearall]')) { state.tags = []; syncTags(); render(); return; }
      var tog = e.target.closest('[data-toggle]');
      if (tog) {
        var k = tog.dataset.toggle;
        state.open[k] = state.open[k] === false;
        render();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== s) { e.preventDefault(); s.focus(); }
      else if (e.key === 'Escape' && document.activeElement === s) {
        s.value = ''; state.q = ''; el('bgClear').classList.remove('show'); render();
      }
    });

    var top = el('bgTop');
    window.addEventListener('scroll', function () {
      top.classList.toggle('show', window.scrollY > 700);
    }, { passive: true });
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    // topic jump list
    el('bgTopicNav').innerHTML = SKEL.topics.map(function (t, i) {
      return '<a href="#topic' + (i + 1) + '"><span>' + roman(i + 1) + '</span>' +
        esc(t.t) + '<em>' + esc(t.r) + '</em></a>';
    }).join('');

    renderTagRail();
    render();

    setTimeout(function () {
      if (/^#v\d+-/.test(location.hash)) {
        var el2 = document.getElementById(location.hash.slice(1));
        if (el2) { el2.classList.add('is-hit'); el2.scrollIntoView({ block: 'center' }); }
      }
    }, 80);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
