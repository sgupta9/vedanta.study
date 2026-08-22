/* ============================================================
   vedanta.study — Bhagavad Gītā landing page
   Builds a collapsible Chapter → Topic → Verse tree over the
   whole text and searches all 18 chapters at once.
   Requires: common/js/bgita-index.js
============================================================ */
(function () {
  'use strict';

  var IX = window.BGITA_INDEX || {};
  var CH = Object.keys(IX).map(function (k) { return IX[k]; })
    .sort(function (a, b) { return a.n - b.n; });
  var DONE = window.BGITA_PUBLISHED || [];   // chapters with full commentary

  var state = { q: '', open: {} };

  function el(id) { return document.getElementById(id); }
  // Null-safe helpers: a single missing element must never abort init()
  function setText(id, val) { var e = el(id); if (e) e.textContent = val; }
  function on(id, ev, fn) { var e = el(id); if (e) e.addEventListener(ev, fn); return e; }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function norm(s) {
    return String(s || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f\u0323\u0331]/g, '');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function chapterHref(n) { return 'bgita/ch' + pad(n) + '.html'; }

  function firstOf(n) { return parseInt(String(n).split('-')[0], 10); }
  function spanOf(t) {
    var p = String(t.r).split(/[–-]/);
    return [parseInt(p[0], 10), parseInt(p[p.length - 1], 10)];
  }

  /* ── filtering ─────────────────────────────────────── */
  function verseHit(v, q) {
    var hay = v.n + ' ' + v.tr;
    if (v.wbw) hay += ' ' + v.wbw.map(function (w) { return w.join(' '); }).join(' ');
    return norm(hay).indexOf(q) > -1;
  }
  function chapterHit(c, q) {
    return norm(c.n + ' ' + c.title + ' ' + c.iastTitle).indexOf(q) > -1 ||
      c.topics.some(function (t) { return norm(t.t).indexOf(q) > -1; });
  }

  /* ── render ────────────────────────────────────────── */
  function render() {
    var q = norm(state.q);
    var host = el('bgTree');
    var html = [];
    var shownCh = 0, shownV = 0;

    CH.forEach(function (c) {
      var chMatch = q ? chapterHit(c, q) : true;
      var verses = q
        ? c.verses.filter(function (v) { return verseHit(v, q); })
        : c.verses;
      if (q && !chMatch && !verses.length) return;

      shownCh++; shownV += verses.length;
      var open = q ? true : !!state.open['c' + c.n];

      html.push('<section class="bgl-chap' + (open ? ' open' : '') + '" data-ch="' + c.n + '">');

      // -- chapter row
      html.push('<button class="bgl-chaphead" data-toggle="c' + c.n + '" aria-expanded="' + open + '">');
      html.push('<span class="bgl-num">' + c.n + '</span>');
      html.push('<span class="bgl-titles">');
      html.push('<span class="bgl-en">' + esc(c.title) + '</span>');
      html.push('<span class="bgl-dev">' + esc(c.devTitle) + '<em>' + esc(c.iastTitle) + '</em></span>');
      html.push('</span>');
      html.push('<span class="bgl-meta">' + c.verseCount + ' verses &middot; ' + c.topics.length + ' topics</span>');
      html.push('<span class="bgl-caret" aria-hidden="true"><i class="fas fa-chevron-down"></i></span>');
      html.push('</button>');

      // -- body
      html.push('<div class="bgl-chapbody">');
      html.push('<div class="bgl-chaplink"><a class="btn btn-primary" href="' + chapterHref(c.n) +
        '">Open Chapter ' + c.n + ' &rarr;</a></div>');

      c.topics.forEach(function (t, ti) {
        var sp = spanOf(t);
        var tv = verses.filter(function (v) {
          var f = firstOf(v.n); return f >= sp[0] && f <= sp[1];
        });
        if (!tv.length) return;
        var tk = 'c' + c.n + 't' + (ti + 1);
        var topen = q ? true : !!state.open[tk];

        html.push('<div class="bgl-topic' + (topen ? ' open' : '') + '">');
        html.push('<button class="bgl-topichead" data-toggle="' + tk + '" aria-expanded="' + topen + '">');
        html.push('<span class="bgl-rn">' + roman(ti + 1) + '</span>');
        html.push('<span class="bgl-tt">' + esc(t.t) + '</span>');
        html.push('<span class="bgl-tr">' + esc(t.r) + '</span>');
        html.push('<span class="bgl-caret" aria-hidden="true"><i class="fas fa-chevron-down"></i></span>');
        html.push('</button>');
        html.push('<ol class="bgl-verses">');
        tv.forEach(function (v) {
          html.push('<li><a href="' + chapterHref(c.n) + '#v' + c.n + '-' + v.n + '">' +
            '<span class="vn">' + c.n + '.' + esc(v.n) + '</span>' +
            '<span class="vt">' + esc(v.tr) + '</span></a></li>');
        });
        html.push('</ol></div>');
      });

      html.push('</div></section>');
    });

    if (!shownCh) {
      host.innerHTML = '<div class="bg-empty"><i class="fas fa-feather-pointed" aria-hidden="true"></i>' +
        '<p>Nothing matches that search.</p></div>';
    } else {
      host.innerHTML = html.join('');
      if (q.length > 1) mark(host, state.q);
    }
    setText('bglCount', q
      ? shownV + (shownV === 1 ? ' verse' : ' verses') + ' in ' + shownCh +
        (shownCh === 1 ? ' chapter' : ' chapters')
      : CH.length + ' chapters');
  }

  function roman(n) {
    return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
      'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII'][n] || n;
  }

  function mark(root, q) {
    var needle = norm(q);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return norm(n.nodeValue).indexOf(needle) > -1
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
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

  /* ── events ────────────────────────────────────────── */
  function debounce(fn, ms) {
    var t; return function () {
      var a = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(null, a); }, ms);
    };
  }

  function init() {
    if (!CH.length) {
      el('bgTree').innerHTML = '<div class="bg-empty"><p>Chapter index has not loaded.</p></div>';
      return;
    }
    var totalV = CH.reduce(function (a, c) { return a + c.verseCount; }, 0);
    var totalT = CH.reduce(function (a, c) { return a + c.topics.length; }, 0);
    setText('bglVerses', totalV);
    setText('bglTopics', totalT);
    setText('bglDone', DONE.length);
    setText('bglWords', CH.reduce(function (a, c) {
      return a + c.verses.reduce(function (b, v) { return b + (v.wbw ? v.wbw.length : 0); }, 0);
    }, 0).toLocaleString());

    var s = el('bglSearch');
    if (s) s.addEventListener('input', debounce(function () {
      state.q = s.value.trim();
      el('bglClear').classList.toggle('show', !!state.q);
      render();
    }, 180));
    on('bglClear', 'click', function () {
      s.value = ''; state.q = ''; this.classList.remove('show'); render(); s.focus();
    });

    on('bgTree', 'click', function (e) {
      var b = e.target.closest('[data-toggle]');
      if (!b) return;
      var k = b.dataset.toggle;
      state.open[k] = !state.open[k];
      render();
      var again = el('bgTree').querySelector('[data-toggle="' + k + '"]');
      if (again && state.open[k]) {
        var top = again.getBoundingClientRect().top + window.scrollY - 110;
        if (again.getBoundingClientRect().top < 90) window.scrollTo({ top: top });
      }
    });

    on('bglExpand', 'click', function () {
      CH.forEach(function (c) {
        state.open['c' + c.n] = true;
        c.topics.forEach(function (_, i) { state.open['c' + c.n + 't' + (i + 1)] = true; });
      });
      render();
    });
    on('bglCollapse', 'click', function () {
      state.open = {}; render();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== s) { e.preventDefault(); s.focus(); }
    });

    var top = el('bgTop');
    if (top) {
      window.addEventListener('scroll', function () {
        top.classList.toggle('show', window.scrollY > 700);
      }, { passive: true });
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }

    render();
  }

  function boot() {
    try { init(); }
    catch (err) {
      // Surface the failure instead of silently leaving a dead page
      console.error('Gita landing page failed to initialise:', err);
      var host = el('bgTree');
      if (host) host.innerHTML = '<div class="bg-empty"><p>Something went wrong loading the chapter index.</p>' +
        '<p style="font-size:.82rem;margin-top:6px">' + String(err) + '</p></div>';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
