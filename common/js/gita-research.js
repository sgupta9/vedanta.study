/* ============================================================
   vedanta.study — Research: Bhagavad Gītā (Swami Paramarthananda)
   Renders 18 chapters, 700 verses. Search + tag/reference filters.
============================================================ */
(function () {
  "use strict";

  var D = window.GITA_DATA;
  if (!D) { console.error("gita-data.js not loaded"); return; }

  var state = { q: "", tags: [], refs: [] };
  var TOTAL = D.chapters.reduce(function (a, c) { return a + c.verses.length; }, 0);
  var els = {};

  /* ---------- helpers ---------- */
  function fold(s) {
    return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function esc(s) {
    return (s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function highlight(html, q) {
    if (!q) return html;
    var fq = fold(q);
    if (fq.length < 2) return html;
    // walk the escaped string, match on folded positions
    var f = fold(html), out = "", i = 0, idx;
    while ((idx = f.indexOf(fq, i)) !== -1) {
      // don't highlight inside a tag
      var before = html.lastIndexOf("<", idx), close = html.lastIndexOf(">", idx);
      if (before > close) { i = idx + 1; continue; }
      out += html.slice(i, idx) + "<mark>" + html.slice(idx, idx + fq.length) + "</mark>";
      i = idx + fq.length;
    }
    return out + html.slice(i);
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* ---------- build search index ---------- */
  D.chapters.forEach(function (c) {
    c._refset = {};
    c.verses.forEach(function (v) {
      v._hay = fold([
        "bg " + c.ch + "." + v.v, c.ch + "." + v.v,
        v.iast, v.deva, v.trans_h || v.trans || "",
        (v.pts || []).map(function (x) { return x.h; }).join(" "),
        (v.tags || []).join(" "),
        (v.refs || []).map(function (r) { return r.src; }).join(" "),
        c.name, c.meaning
      ].join(" \u00b7 "));
      v._tags = v.tags || [];
      v._refs = (v.refs || []).map(function (r) { return r.src; });
    });
  });

  /* ---------- filtering ---------- */
  function verseMatches(v) {
    if (state.q && v._hay.indexOf(fold(state.q)) === -1) return false;
    for (var i = 0; i < state.tags.length; i++)
      if (v._tags.indexOf(state.tags[i]) === -1) return false;
    for (var j = 0; j < state.refs.length; j++)
      if (v._refs.indexOf(state.refs[j]) === -1) return false;
    return true;
  }
  function isFiltering() {
    return !!(state.q || state.tags.length || state.refs.length);
  }

  /* ---------- rendering ---------- */
  var PT_LABEL = { point: "", definition: "Definition", example: "Illustration",
                   contrast: "Distinction", conclusion: "Conclusion" };

  function stripTags(h) { return (h || "").replace(/<[^>]*>/g, ""); }

  function verseNode(c, v) {
    var n = el("article", "verse");
    n.id = "v" + c.ch + "-" + v.v;
    n.dataset.ch = c.ch; n.dataset.v = v.v;

    var head = el("div", "verse-head");
    head.appendChild(el("span", "verse-ref", "BG " + c.ch + "." + v.v));
    n.appendChild(head);

    if (v.deva) n.appendChild(el("p", "verse-deva", highlight(esc(v.deva), state.q)));
    if (v.iast) n.appendChild(el("p", "verse-iast", highlight(esc(v.iast), state.q)));

    var tr = v.trans_h || (v.trans ? esc(v.trans) : "");
    if (tr) n.appendChild(el("p", "verse-trans", highlight(tr, state.q)));

    if (v.pts && v.pts.length) {
      var ul = el("ul", "verse-points");
      v.pts.forEach(function (p) {
        var li = el("li");
        li.dataset.k = p.k;
        li.innerHTML = '<span class="pt-label">' + (PT_LABEL[p.k] || "") + "</span>" +
                       '<span class="pt-body">' + highlight(p.h, state.q) + "</span>";
        ul.appendChild(li);
      });
      n.appendChild(ul);
    } else if (!v.covered) {
      n.appendChild(el("p", "verse-empty",
        "Treated within a grouped session in the transcript \u2014 see adjacent verses."));
    }

    if ((v.tags && v.tags.length) || (v.refs && v.refs.length)) {
      var box = el("div", "verse-tags");
      (v.refs || []).forEach(function (r) {
        var label = r.src + (r.loc && r.loc.length ? " " + r.loc[0] : "");
        var t = el("button", "tag ref",
          '<i class="fas fa-book" aria-hidden="true"></i>' + esc(label));
        t.title = "Filter by " + r.src;
        t.onclick = function () { toggle("refs", r.src); };
        box.appendChild(t);
      });
      (v.tags || []).forEach(function (tg) {
        var t = el("button", "tag", esc(tg));
        t.title = "Filter by " + tg;
        t.onclick = function () { toggle("tags", tg); };
        box.appendChild(t);
      });
      n.appendChild(box);
    }
    return n;
  }

  function chapterNode(c) {
    var wrap = el("section", "chapter");
    wrap.id = "ch" + c.ch;
    wrap.dataset.ch = c.ch;
    wrap.dataset.sec = c.section;

    var head = el("div", "chapter-head");
    head.setAttribute("role", "button");
    head.setAttribute("tabindex", "0");
    head.appendChild(el("div", "chapter-num", c.ch < 10 ? "0" + c.ch : "" + c.ch));

    var t = el("div", "chapter-titles");
    t.appendChild(el("h3", null, esc(c.name)));
    t.appendChild(el("div", "en", esc(c.meaning)));
    t.appendChild(el("div", "theme", esc(c.theme)));
    head.appendChild(t);

    var meta = el("div", "chapter-meta");
    meta.innerHTML = c.verses.length + " verses<br><span class='shown'></span>";
    head.appendChild(meta);
    head.appendChild(el("div", "chapter-toggle",
      '<i class="fas fa-chevron-down" aria-hidden="true"></i>'));
    wrap.appendChild(head);

    var body = el("div", "chapter-body");

    var ov = el("div", "overview");
    ov.innerHTML = "<h4>Chapter overview</h4><p>" + c.summary_h + "</p>";
    var ul = el("ul");
    c.ov_h.forEach(function (p) { ul.appendChild(el("li", null, p)); });
    ov.appendChild(ul);
    ov.appendChild(el("div", "arc", "<b>Movement of the chapter:</b> " + c.arc_h));
    body.appendChild(ov);

    var vbox = el("div", "verses");
    c.verses.forEach(function (v) { vbox.appendChild(verseNode(c, v)); });
    body.appendChild(vbox);
    wrap.appendChild(body);

    function toggleOpen() { wrap.classList.toggle("open"); }
    head.onclick = toggleOpen;
    head.onkeydown = function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleOpen(); }
    };
    return wrap;
  }

  function render() {
    var root = els.chapters;
    root.innerHTML = "";
    var lastSec = 0;
    D.chapters.forEach(function (c) {
      if (c.section !== lastSec) {
        lastSec = c.section;
        var s = D.sections[String(c.section)];
        var band = el("div", "section-band");
        band.dataset.sec = c.section;
        band.innerHTML =
          "<h2>" + esc(s.name) + "</h2>" +
          "<div class='meta'>" + esc(s.verses) + " \u00b7 " + esc(s.gloss) + "</div>" +
          "<p>" + esc(s.note) + "</p>";
        root.appendChild(band);
      }
      root.appendChild(chapterNode(c));
    });
    applyFilters();
  }

  function applyFilters() {
    var filtering = isFiltering(), total = 0;
    D.chapters.forEach(function (c) {
      var chEl = document.getElementById("ch" + c.ch);
      var shown = 0;
      c.verses.forEach(function (v) {
        var vEl = document.getElementById("v" + c.ch + "-" + v.v);
        var ok = verseMatches(v);
        vEl.classList.toggle("hidden", filtering && !ok);
        if (ok) shown++;
      });
      total += shown;
      chEl.querySelector(".shown").textContent = filtering ? shown + " matching" : "";
      chEl.style.display = (filtering && shown === 0) ? "none" : "";
      if (filtering && shown > 0) chEl.classList.add("open");
      if (!filtering) chEl.classList.remove("open");
    });
    // hide empty section bands
    document.querySelectorAll(".section-band").forEach(function (b) {
      var sec = b.dataset.sec, any = false;
      D.chapters.forEach(function (c) {
        if (String(c.section) === sec &&
            document.getElementById("ch" + c.ch).style.display !== "none") any = true;
      });
      b.style.display = any ? "" : "none";
    });

    els.result.innerHTML = filtering
      ? "Showing <b>" + total + "</b> of " + TOTAL + " verses"
        + (state.q ? ' for \u201c' + esc(state.q) + '\u201d' : "")
      : "All <b>" + TOTAL + "</b> verses across 18 chapters \u00b7 open a chapter to read";
    els.reset.hidden = !filtering;
    document.querySelectorAll(".chip").forEach(function (ch) {
      var k = ch.dataset.kind, v = ch.dataset.val;
      ch.classList.toggle("on", state[k].indexOf(v) !== -1);
    });
    var nsel = state.tags.length + state.refs.length;
    els.filterCount.textContent = nsel || "";
    els.filterCount.style.display = nsel ? "" : "none";
  }

  function toggle(kind, val) {
    var a = state[kind], i = a.indexOf(val);
    if (i === -1) a.push(val); else a.splice(i, 1);
    applyFilters();
    window.scrollTo({ top: els.controls.offsetTop - 10, behavior: "smooth" });
  }
  window.gitaToggle = toggle;

  /* ---------- filter panel ---------- */
  function buildChips() {
    function group(title, kind, items) {
      var g = el("div", "filter-group", "<h4>" + title + "</h4>");
      var box = el("div", "chips");
      items.forEach(function (it) {
        var name = it[0], n = it[1];
        var b = el("button", "chip",
          esc(name) + "<span class='n'>" + n + "</span>");
        b.dataset.kind = kind; b.dataset.val = name;
        b.onclick = function () { toggle(kind, name); };
        box.appendChild(b);
      });
      g.appendChild(box);
      return g;
    }
    els.panel.appendChild(group("Scriptural sources cited", "refs", D.sources));
    els.panel.appendChild(group("Philosophical concepts", "tags", D.concepts));
  }

  /* ---------- indices ---------- */
  function buildIndices() {
    function card(title, sub, items, kind) {
      var c = el("div", "index-card",
        "<h3>" + esc(title) + "</h3><div class='sub'>" + esc(sub) + "</div>");
      var max = items.length ? items[0][1] : 1;
      var ul = el("ul", "index-list");
      items.forEach(function (it) {
        var li = el("li");
        li.innerHTML = "<span class='nm'>" + esc(it[0]) + "</span>" +
          "<span class='bar' style='width:" +
          Math.max(4, Math.round(72 * it[1] / max)) + "px'></span>" +
          "<span class='ct'>" + it[1] + "</span>";
        li.onclick = function () { toggle(kind, it[0]); };
        ul.appendChild(li);
      });
      c.appendChild(ul);
      return c;
    }
    els.indices.appendChild(card(
      "Scriptural sources", "Texts Swamiji cites, by number of citations detected",
      D.sources, "refs"));
    els.indices.appendChild(card(
      "Philosophical concepts", "Technical terms, by number of verses discussing them",
      D.concepts, "tags"));
  }

  /* ---------- chapter jump ---------- */
  function buildJump() {
    D.chapters.forEach(function (c) {
      var o = el("option", null, "Ch " + c.ch + " \u2014 " + c.name);
      o.value = c.ch;
      els.jump.appendChild(o);
    });
    els.jump.onchange = function () {
      var v = this.value;
      if (!v) return;
      var t = document.getElementById("ch" + v);
      t.classList.add("open");
      t.scrollIntoView({ behavior: "smooth", block: "start" });
      this.value = "";
    };
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    els.chapters = document.getElementById("chapters");
    els.search = document.getElementById("search");
    els.result = document.getElementById("resultLine");
    els.panel = document.getElementById("filterPanel");
    els.indices = document.getElementById("indices");
    els.jump = document.getElementById("jumpTo");
    els.reset = document.getElementById("resetBtn");
    els.controls = document.getElementById("controls");
    els.filterCount = document.getElementById("filterCount");

    var t;
    els.search.addEventListener("input", function () {
      clearTimeout(t);
      var val = this.value;
      t = setTimeout(function () { state.q = val.trim(); render(); }, 220);
    });
    document.getElementById("clearSearch").onclick = function () {
      els.search.value = ""; state.q = ""; render();
    };
    document.getElementById("filterBtn").onclick = function () {
      els.panel.hidden = !els.panel.hidden;
    };
    els.reset.onclick = function () {
      state = { q: "", tags: [], refs: [] };
      els.search.value = "";
      render();
    };
    document.getElementById("expandAll").onclick = function () {
      document.querySelectorAll(".chapter").forEach(function (c) { c.classList.add("open"); });
    };
    document.getElementById("collapseAll").onclick = function () {
      document.querySelectorAll(".chapter").forEach(function (c) { c.classList.remove("open"); });
    };

    buildChips();
    buildIndices();
    buildJump();
    render();

    var top = document.getElementById("toTop");
    window.addEventListener("scroll", function () {
      top.classList.toggle("show", window.scrollY > 700);
    });
    top.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };

    // deep link  #ch7  or  #v2-47
    if (location.hash) {
      var el2 = document.querySelector(location.hash);
      if (el2) {
        var ch = el2.closest(".chapter");
        if (ch) ch.classList.add("open");
        setTimeout(function () { el2.scrollIntoView({ block: "center" }); }, 60);
      }
    }
  });
})();
