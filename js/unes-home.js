/* ==========================================================================
   unes-home.js — Moteur de la nouvelle page d'accueil Unesstudy
   Dépend (déjà chargées) : js/config.js (CONFIG), js/data.js (CHAPTERS,
   ALGO_CHAPTERS_CFG, getChapter…), js/contents.js (SECTION_FILES),
   js/unes-i18n.js (window.UnesI18N) et vendor/katex (rendu des formules).

   Contenu : tout le catalogue est construit depuis les VRAIES données du
   site (js/data.js + SECTION_FILES) et les VRAIS fichiers de contenu
   (js/content/chap1-qcm.js, js/content/chap1-flashcards.js) — rien n'est
   inventé, aucun fichier n'est déclaré s'il n'existe pas.
   ========================================================================== */

"use strict";

(function () {

  var I18N = window.UnesI18N || { t: function (k) { return k; }, tf: function (k, v) { return k; }, showToast: function () {} };
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* data.js / contents.js déclarent leurs registres avec `const` : ils sont
     accessibles comme identifiants globaux, mais PAS comme propriétés de
     `window`. On lit donc l'identifiant nu, avec un garde-fou typeof. */
  function chaptersData() {
    try { return (typeof CHAPTERS !== "undefined" && CHAPTERS) ? CHAPTERS : (window.CHAPTERS || []); }
    catch (e) { return window.CHAPTERS || []; }
  }
  function algoChaptersCfg() {
    try { return (typeof ALGO_CHAPTERS_CFG !== "undefined" && ALGO_CHAPTERS_CFG) ? ALGO_CHAPTERS_CFG : (window.ALGO_CHAPTERS_CFG || []); }
    catch (e) { return window.ALGO_CHAPTERS_CFG || []; }
  }
  function sectionFiles() {
    try { return (typeof SECTION_FILES !== "undefined" && SECTION_FILES) ? SECTION_FILES : (window.SECTION_FILES || {}); }
    catch (e) { return window.SECTION_FILES || {}; }
  }

  /* ------------------------------------------------------------------
     Outils génériques
  ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    } catch (e) { /* formule invalide : on laisse le texte brut */ }
  }

  function stripAccents(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function loadScriptOnce(src) {
    if (window.__unesLoadedScripts && window.__unesLoadedScripts[src]) {
      return window.__unesLoadedScripts[src];
    }
    var promise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error(" Chargement impossible : " + src)); };
      document.head.appendChild(s);
    });
    window.__unesLoadedScripts = window.__unesLoadedScripts || {};
    window.__unesLoadedScripts[src] = promise;
    return promise;
  }

  /* Icônes SVG inline (dessinées pour ce redesign — original, sans licence tierce) */
  var ICONS = {
    chev: '<svg class="chap-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    pen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 10 6-10 6L2 8Z"/><path d="m2 14 10 6 10-6"/></svg>',
    pdf: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    flip: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>',
    prev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>'
  };

  /* ------------------------------------------------------------------
     1. Héros parallaxe (3 actes, croisés au défilement)
  ------------------------------------------------------------------ */
  function initHero() {
    var hero = document.getElementById("hero");
    if (!hero) return;

    if (REDUCED) {
      document.documentElement.classList.add("no-motion");
      return; /* flux vertical statique prévu par le CSS */
    }

    hero.classList.add("js-on");
    document.documentElement.classList.remove("no-js");

    var ticking = false;

    function update() {
      ticking = false;
      var total = hero.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      var p = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / total));
      hero.style.setProperty("--p", p.toFixed(4));
      var act = p < 1 / 3 ? 1 : (p < 2 / 3 ? 2 : 3);
      hero.classList.remove("act-1", "act-2", "act-3");
      hero.classList.add("act-" + act);
      hero.querySelectorAll(".hero-dots button").forEach(function (d) {
        d.setAttribute("aria-current", d.getAttribute("data-act") === String(act) ? "true" : "false");
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    /* Points latéraux : aller directement à un acte */
    hero.querySelectorAll(".hero-dots button").forEach(function (dot) {
      dot.addEventListener("click", function () {
        var n = parseInt(dot.getAttribute("data-act"), 10) || 1;
        var total = hero.offsetHeight - window.innerHeight;
        var target = hero.offsetTop + total * ((n - 1) / 3 + 0.08);
        window.scrollTo({ top: target, behavior: "smooth" });
      });
    });
  }

  /* Apparitions au défilement */
  function initReveal() {
    if (REDUCED || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     2. Catalogue — construit depuis js/data.js (VRAIES données)
  ------------------------------------------------------------------ */
  var SUBJECTS = [
    {
      id: "algebre", avail: "open", glyph: "A1", glyphClass: "algebre",
      titleFr: "Algèbre 1", titleAr: "الجبر 1",
      descKey: "cat.algebre.desc"
    },
    {
      id: "algo", avail: "open", glyph: "C", glyphClass: "algo",
      titleFr: "Algorithmique & Programmation en C", titleAr: "الخوارزمية والبرمجة بلغة C",
      descKey: "cat.algo.desc"
    },
    {
      id: "analyse", avail: "soon", glyph: "f", glyphClass: "soon",
      titleFr: "Analyse", titleAr: "التحليل",
      descKey: "cat.soon.analyse.desc"
    },
    {
      id: "mecanique", avail: "soon", glyph: "m", glyphClass: "soon",
      titleFr: "Mécanique du point et optique", titleAr: "ميكانيك النقطة والبصريات",
      descKey: "cat.soon.meca.desc"
    },
    {
      id: "thermo", avail: "soon", glyph: "T", glyphClass: "soon",
      titleFr: "Thermodynamique", titleAr: "الديناميكا الحرارية",
      descKey: "cat.soon.thermo.desc"
    }
  ];

  var SECTION_ORDER = { chap1: ["raisonnement", "ensembles", "demonstrations", "applications", "relations", "exercices"] };

  /* Rangée d'outils d'un chapitre — ne lie QUE ce qui existe réellement */
  function toolsRow(chap) {
    var tools = chap.tools || {};
    var chips = [];

    if (tools.td === true) {
      chips.push('<a class="tool-chip" href="section.html?chap=' + chap.id + '&sec=exercices" aria-label="' + esc(I18N.t("tool.td.aria")) + '">' + ICONS.pen + '<span>' + esc(I18N.t("tool.td")) + '</span></a>');
    }
    if (tools.qcm === true) {
      chips.push('<a class="tool-chip" href="qcm.html?chap=' + chap.id + '" aria-label="' + esc(I18N.t("tool.qcm.aria")) + '">' + ICONS.check + '<span>' + esc(I18N.t("tool.qcm")) + '</span></a>');
    }
    if (tools.flashcards === true) {
      chips.push('<a class="tool-chip" href="flashcards.html?chap=' + chap.id + '" aria-label="' + esc(I18N.t("tool.cards.aria")) + '">' + ICONS.layers + '<span>' + esc(I18N.t("tool.cards")) + '</span></a>');
    }
    if (tools.fiche === true) {
      chips.push('<a class="tool-chip" href="fiche.html?chap=' + chap.id + '" aria-label="' + esc(I18N.t("tool.fiche.aria")) + '">' + ICONS.book + '<span>' + esc(I18N.t("tool.fiche")) + '</span></a>');
    }
    if (chap.pdf && chap.pdfReady) {
      chips.push('<a class="tool-chip is-pdf" href="' + esc(chap.pdf) + '" download aria-label="' + esc(I18N.t("tool.pdf.aria")) + '">' + ICONS.pdf + '<span>' + esc(I18N.t("tool.pdf")) + '</span></a>');
    }
    if (!chips.length) return "";
    return '<div class="tool-row">' + chips.join("") + '</div>';
  }

  function sectionLink(chapId, sec) {
    return '<a class="sec-link" href="section.html?chap=' + chapId + '&sec=' + sec.id + '" aria-label="' + esc(I18N.t("sec.aria")) + ' — ' + esc(sec.fr) + '">' +
      '<span class="sec-dot" aria-hidden="true"></span>' +
      '<span>' + esc(sec.fr) + '</span>' +
      '<span class="sec-ar">' + esc(sec.ar) + '</span></a>';
  }

  function algebreChapters() {
    var html = "";
    chaptersData().forEach(function (chap) {
      var available = chap.tools && (chap.tools.qcm || chap.tools.fiche || chap.tools.flashcards || chap.tools.td);
      if (!available) {
        /* Chapitres pas encore publiés (chap3, chap4) — aucune fausse promesse */
        html += '<div class="chap-soon">' +
          '<span class="chap-num">' + String(chap.num).padStart(2, "0") + '</span>' +
          '<span class="chap-names"><span class="fr-line">' + esc(chap.titleFr) + '</span>' +
          '<span class="ar-line">' + esc(chap.titleAr) + '</span></span>' +
          '<span class="soonee">' + ICONS.lock + esc(I18N.t("cat.chap.soon")) + '</span></div>';
        return;
      }
      var sections = (SECTION_ORDER[chap.id] || []).map(function (sid) {
        return (chap.sections || []).find(function (s) { return s.id === sid; });
      }).filter(Boolean);

      var search = stripAccents([chap.titleFr, chap.titleAr].concat(sections.map(function (s) { return s.fr + " " + s.ar; })).join(" "));

      html += '<div class="chap-item" data-open="false" data-search="' + esc(search) + '">' +
        '<h3 class="chap-head">' +
        '<button type="button" class="chap-toggle" id="chap-toggle-' + chap.id + '" aria-expanded="false" aria-controls="chap-panel-' + chap.id + '">' +
        '<span class="chap-num" aria-hidden="true">' + String(chap.num).padStart(2, "0") + '</span>' +
        '<span class="chap-names"><span class="fr-line">' + esc(chap.titleFr) + '</span>' +
        '<span class="ar-line">' + esc(chap.titleAr) + '</span></span>' +
        ICONS.chev +
        '</button></h3>' +
        '<div class="chap-panel" id="chap-panel-' + chap.id + '" role="region" aria-labelledby="chap-toggle-' + chap.id + '">' +
        '<div class="chap-panel-inner"><div class="chap-panel-pad">' +
        '<ul class="sec-list">' + sections.map(function (s) { return sectionLink(chap.id, s); }).join("") + '</ul>' +
        toolsRow(chap) +
        '</div></div></div></div>';
    });
    return html;
  }

  function algoChapters() {
    var html = "";
    algoChaptersCfg().forEach(function (chap) {
      var search = stripAccents(chap.titleFr + " " + chap.titleAr);
      html += '<div class="chap-item" data-open="false" data-search="' + esc(search) + '">' +
        '<h3 class="chap-head">' +
        '<button type="button" class="chap-toggle" id="chap-toggle-' + chap.id + '" aria-expanded="false" aria-controls="chap-panel-' + chap.id + '">' +
        '<span class="chap-num" aria-hidden="true">' + String(chap.num).padStart(2, "0") + '</span>' +
        '<span class="chap-names"><span class="fr-line">' + esc(chap.titleFr) + '</span>' +
        '<span class="ar-line">' + esc(chap.titleAr) + '</span></span>' +
        ICONS.chev +
        '</button></h3>' +
        '<div class="chap-panel" id="chap-panel-' + chap.id + '" role="region" aria-labelledby="chap-toggle-' + chap.id + '">' +
        '<div class="chap-panel-inner"><div class="chap-panel-pad">' +
        '<a class="sec-link" href="algo.html"><span class="sec-dot" aria-hidden="true"></span><span>' +
        esc(I18N.t("cat.open.course")) + ' — ' + esc(chap.titleFr) + '</span></a>' +
        (chap.pdf && chap.pdfReady
          ? '<div class="tool-row"><a class="tool-chip is-pdf" href="' + esc(chap.pdf) + '" download aria-label="' + esc(I18N.t("tool.pdf.aria")) + '">' + ICONS.pdf + '<span>' + esc(I18N.t("tool.pdf")) + '</span></a></div>'
          : "") +
        '</div></div></div></div>';
    });
    return html;
  }

  function courseCard(sub) {
    var lang = I18N.lang;
    var title = lang === "ar" ? sub.titleAr : sub.titleFr;
    var other = lang === "ar" ? sub.titleFr : sub.titleAr;
    var search = stripAccents([sub.titleFr, sub.titleAr, I18N.t(sub.descKey)].join(" "));

    if (sub.avail === "soon") {
      return '<article class="course-card soon-card" id="course-' + sub.id + '" data-avail="soon" data-search="' + esc(search) + '">' +
        '<div class="course-top">' +
        '<span class="course-glyph ' + sub.glyphClass + '" aria-hidden="true">' + esc(sub.glyph) + '</span>' +
        '<div class="course-id"><h3>' + esc(title) + '</h3><p>' + esc(other) + ' — ' + esc(I18N.t(sub.descKey)) + '</p></div>' +
        '<span class="course-status soon">' + ICONS.lock + esc(I18N.t("cat.status.soon")) + '</span>' +
        '</div>' +
        '<p class="soon-note">' + esc(I18N.t("cat.soon.note")) + '</p>' +
        '</article>';
    }

    var body = sub.id === "algebre" ? algebreChapters() : algoChapters();

    return '<article class="course-card" id="course-' + sub.id + '" data-avail="open" data-search="' + esc(search) + '">' +
      '<div class="course-top">' +
      '<span class="course-glyph ' + sub.glyphClass + '" aria-hidden="true">' + esc(sub.glyph) + '</span>' +
      '<div class="course-id"><h3>' + esc(title) + '</h3><p>' + esc(I18N.t(sub.descKey)) + '</p></div>' +
      '<span class="course-status open">' + ICONS.check + esc(I18N.t("cat.status.open")) + '</span>' +
      '</div>' +
      '<div class="chap-list">' + body + '</div>' +
      '</article>';
  }

  function renderCatalogue() {
    var grid = document.getElementById("catalogue-grid");
    if (!grid) return;
    grid.innerHTML = SUBJECTS.map(courseCard).join("");

    /* Accordéons */
    grid.querySelectorAll(".chap-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".chap-item");
        var open = item.getAttribute("data-open") === "true";
        item.setAttribute("data-open", open ? "false" : "true");
        btn.setAttribute("aria-expanded", open ? "false" : "true");
      });
    });

    applyFilters();
  }

  /* Recherche + filtres */
  var currentFilter = "all";

  function applyFilters() {
    var grid = document.getElementById("catalogue-grid");
    var input = document.getElementById("cat-search");
    var count = document.getElementById("cat-count");
    var empty = document.getElementById("cat-empty");
    if (!grid) return;

    var q = stripAccents(input ? input.value : "").trim();
    var visible = 0;

    grid.querySelectorAll(".course-card").forEach(function (card) {
      var avail = card.getAttribute("data-avail");
      var okFilter = currentFilter === "all" || currentFilter === avail;
      var hay = card.getAttribute("data-search") || "";

      /* Recherche aussi dans les chapitres (accordéons) de la carte */
      var chapHit = false;
      card.querySelectorAll(".chap-item").forEach(function (item) {
        var itemHay = item.getAttribute("data-search") || "";
        var hit = q && (itemHay.indexOf(q) !== -1);
        if (q) item.classList.toggle("is-hidden", !hit && itemHay.indexOf(q) === -1);
        else item.classList.remove("is-hidden");
        if (hit) chapHit = true;
      });

      var okSearch = !q || hay.indexOf(q) !== -1 || chapHit;
      var show = okFilter && okSearch;
      card.classList.toggle("is-hidden", !show);
      if (show) visible++;
    });

    if (count) count.textContent = I18N.tf("cat.results", { n: visible });
    if (empty) empty.hidden = visible !== 0;
  }

  function initCatalogueTools() {
    var input = document.getElementById("cat-search");
    if (input) input.addEventListener("input", applyFilters);

    document.querySelectorAll(".chip-filter").forEach(function (chip) {
      chip.addEventListener("click", function () {
        currentFilter = chip.getAttribute("data-filter") || "all";
        document.querySelectorAll(".chip-filter").forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        applyFilters();
      });
    });
  }

  /* ------------------------------------------------------------------
     3. QCM express (dialogue natif) — vrai contenu du chapitre 1
  ------------------------------------------------------------------ */
  var qcmState = { questions: null, cur: 0, score: 0, answered: false };

  function ensureQCMContent() {
    if (window.QCM_CONTENT && window.QCM_CONTENT.questions && window.QCM_CONTENT.questions.length) {
      return Promise.resolve();
    }
    var src = sectionFiles()["chap1/qcm"] || "js/content/chap1-qcm.js";
    return loadScriptOnce(src);
  }

  function qcmRenderQuestion() {
    var body = document.getElementById("qcm-body");
    if (!body || !qcmState.questions) return;
    var Q = qcmState.questions[qcmState.cur];
    var total = qcmState.questions.length;
    var letters = ["A", "B", "C", "D"];

    body.innerHTML =
      '<div class="qcm-progress"><span id="qcm-counter">' + esc(I18N.tf("qcm.progress", { a: qcmState.cur + 1, b: total })) + '</span>' +
      '<span class="qcm-track" aria-hidden="true"><span class="qcm-fill" style="width:' + Math.round((qcmState.cur) / total * 100) + '%"></span></span></div>' +
      '<p class="qcm-question">' + esc(Q.q) + '</p>' +
      '<div class="qcm-choices">' +
      Q.choices.map(function (c, i) {
        return '<button type="button" class="qcm-choice" data-i="' + i + '">' +
          '<span class="q-letter" aria-hidden="true">' + (letters[i] || i + 1) + '</span>' +
          '<span>' + esc(c) + '</span></button>';
      }).join("") +
      '</div>' +
      '<div class="qcm-explain" id="qcm-explain" hidden></div>' +
      '<div class="qcm-actions"><button type="button" class="btn btn-primary" id="qcm-next" hidden>' +
      esc(qcmState.cur === total - 1 ? I18N.t("qcm.finish") : I18N.t("qcm.next")) +
      '</button></div>';

    renderMath(body);

    body.querySelectorAll(".qcm-choice").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (qcmState.answered) return;
        qcmState.answered = true;
        var chosen = parseInt(btn.getAttribute("data-i"), 10);
        var ok = chosen === Q.correct;
        if (ok) qcmState.score++;

        body.querySelectorAll(".qcm-choice").forEach(function (b) {
          b.disabled = true;
          if (parseInt(b.getAttribute("data-i"), 10) === Q.correct) b.classList.add("correct");
        });
        if (!ok) btn.classList.add("wrong");

        var ex = body.querySelector("#qcm-explain");
        ex.innerHTML =
          '<span class="verdict ' + (ok ? "ok" : "bad") + '">' + esc(ok ? I18N.t("qcm.verdict.ok") : I18N.t("qcm.verdict.bad")) + '</span>' +
          '<div class="why"><b>' + esc(I18N.t("qcm.why")) + '</b> ' + esc(Q.why || "") + '</div>';
        ex.hidden = false;
        renderMath(ex);

        var fill = body.querySelector(".qcm-fill");
        if (fill) fill.style.width = Math.round((qcmState.cur + 1) / total * 100) + "%";

        var nextBtn = body.querySelector("#qcm-next");
        nextBtn.hidden = false;
        nextBtn.focus();
      });
    });

    body.querySelector("#qcm-next").addEventListener("click", function () {
      qcmState.cur++;
      if (qcmState.cur >= qcmState.questions.length) qcmRenderResult();
      else { qcmState.answered = false; qcmRenderQuestion(); }
    });
  }

  function qcmRenderResult() {
    var body = document.getElementById("qcm-body");
    var total = qcmState.questions.length;
    body.innerHTML =
      '<div class="qcm-result">' +
      '<span class="qcm-score">' + qcmState.score + ' / ' + total + '</span>' +
      '<p class="qcm-question">' + esc(I18N.t("qcm.result.t")) + '</p>' +
      '<p>' + esc(I18N.t("qcm.result.d")) + '</p>' +
      '<div class="qcm-actions">' +
      '<button type="button" class="btn btn-ghost-dark btn-primary" id="qcm-again">' + esc(I18N.t("qcm.result.again")) + '</button>' +
      '<a class="btn btn-primary" href="qcm.html?chap=chap1">' + esc(I18N.t("qcm.result.full")) + '</a>' +
      '</div></div>';

    body.querySelector("#qcm-again").addEventListener("click", function () {
      qcmState.cur = 0;
      qcmState.score = 0;
      qcmState.answered = false;
      qcmRenderQuestion();
    });
  }

  function initQCMDialog() {
    var dialog = document.getElementById("qcm-dialog");
    var opener = document.getElementById("qcm-open-btn");
    if (!dialog || !opener) return;

    opener.addEventListener("click", function () {
      dialog.showModal();
      qcmState.cur = 0;
      qcmState.score = 0;
      qcmState.answered = false;
      var body = document.getElementById("qcm-body");
      body.innerHTML = '<p class="try-preview">' + esc(I18N.t("try.qcm.prev")) + '</p>';
      ensureQCMContent().then(function () {
        /* Questions réelles du fichier du chapitre 1 — extrait déterministe */
        qcmState.questions = window.QCM_CONTENT.questions.slice(0, 2);
        qcmRenderQuestion();
      }).catch(function () {
        body.innerHTML = '<p class="try-preview">' + esc(I18N.t("try.qcm.prev")) + '</p><p>' + esc(I18N.t("cat.empty.d")) + '</p>';
      });
    });

    /* Fermeture : bouton + clic sur l'arrière-plan (Échap est natif) */
    var closeBtn = dialog.querySelector(".qcm-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ------------------------------------------------------------------
     4. Carte mémoire interactive — vraies cartes du chapitre 1
  ------------------------------------------------------------------ */
  var fcState = { cards: null, cur: 0 };

  function autoDir(s) {
    var str = String(s || "");
    for (var _i = 0; _i < str.length; _i++) {
      if (/[\u0600-\u06FF]/.test(str[_i])) return "rtl";
      if (/[a-zA-Z]/.test(str[_i])) return "ltr";
    }
    return "rtl";
  }

  function fcBackHTML(a) {
    return String(a || "").split("\n")
      .filter(function (line) { return line.trim() !== ""; })
      .map(function (line) {
        var dir = autoDir(line);
        return '<div class="fc-line-' + (dir === "rtl" ? "ar" : "fr") + '" dir="' + dir + '">' + esc(line) + '</div>';
      }).join("");
  }

  function fcRender() {
    var card = document.getElementById("try-fc-card");
    if (!card || !fcState.cards || !fcState.cards.length) return;
    var c = fcState.cards[fcState.cur];
    var lang = I18N.lang;
    var qDir = autoDir(c.q);
    card.classList.remove("flipped");

    card.innerHTML =
      '<div class="fc-face fc-front">' +
      '<span class="fc-tag" dir="' + autoDir(c.tag) + '">' + esc(c.tag || "") + '</span>' +
      '<div class="fc-body" dir="' + qDir + '">' + esc(c.q) + '</div>' +
      '<span class="fc-hint">' + ICONS.flip + ' ' + esc(I18N.t("try.fc.hint")) + '</span>' +
      '<span class="fc-corner">' + (fcState.cur + 1) + ' / ' + fcState.cards.length + '</span>' +
      '</div>' +
      '<div class="fc-face fc-back">' +
      '<span class="fc-tag">' + esc(I18N.t("try.fc.answer")) + '</span>' +
      '<div class="fc-body">' + fcBackHTML(c.a) + '</div>' +
      '<span class="fc-corner">' + (fcState.cur + 1) + ' / ' + fcState.cards.length + '</span>' +
      '</div>';

    renderMath(card);

    var count = document.getElementById("try-fc-count");
    if (count) count.textContent = (fcState.cur + 1) + " / " + fcState.cards.length;
    var prev = document.getElementById("try-fc-prev");
    var next = document.getElementById("try-fc-next");
    if (prev) prev.disabled = fcState.cur === 0;
    if (next) next.disabled = fcState.cur === fcState.cards.length - 1;
  }

  function ensureFlashcards() {
    if (window.FC_CONTENT && window.FC_CONTENT.cards && window.FC_CONTENT.cards.length) {
      return Promise.resolve();
    }
    var src = sectionFiles()["chap1/flashcards"] || "js/content/chap1-flashcards.js";
    return loadScriptOnce(src);
  }

  function initFlashcard() {
    var card = document.getElementById("try-fc-card");
    if (!card) return;

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    var flipAria = function () { return I18N.t("try.fc.flip"); };
    card.setAttribute("aria-label", flipAria());

    function flip() { card.classList.toggle("flipped"); }
    card.addEventListener("click", flip);
    card.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
    });

    var flipBtn = document.getElementById("try-fc-flip");
    if (flipBtn) flipBtn.addEventListener("click", flip);
    var prev = document.getElementById("try-fc-prev");
    var next = document.getElementById("try-fc-next");
    if (prev) prev.addEventListener("click", function () { if (fcState.cur > 0) { fcState.cur--; fcRender(); } });
    if (next) next.addEventListener("click", function () { if (fcState.cards && fcState.cur < fcState.cards.length - 1) { fcState.cur++; fcRender(); } });

    ensureFlashcards().then(function () {
      /* Trois cartes réelles du chapitre 1 (format identique à flashcards.html) */
      fcState.cards = window.FC_CONTENT.cards.slice(0, 3);
      fcRender();
    }).catch(function () { /* reste silencieux : la carte reste vide si le fichier manque */ });
  }

  /* ------------------------------------------------------------------
     5. Recoloration à chaque changement de langue
  ------------------------------------------------------------------ */
  function onLangChange() {
    renderCatalogue();       /* reconstruit avec les titres de la langue courante */
    if (fcState.cards) fcRender();
    if (document.getElementById("qcm-dialog") && document.getElementById("qcm-dialog").open && qcmState.questions) {
      if (qcmState.cur >= qcmState.questions.length) qcmRenderResult();
      else { qcmState.answered = false; qcmRenderQuestion(); }
    }
    var card = document.getElementById("try-fc-card");
    if (card) card.setAttribute("aria-label", I18N.t("try.fc.flip"));
  }

  /* ------------------------------------------------------------------
     6. Divers
  ------------------------------------------------------------------ */
  function initYear() {
    var y = document.getElementById("ft-year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
     Boot
  ------------------------------------------------------------------ */
  function boot() {
    document.documentElement.classList.remove("no-js");
    initHero();
    initReveal();
    renderCatalogue();
    initCatalogueTools();
    initQCMDialog();
    initFlashcard();
    initYear();

    document.addEventListener("unes:lang", onLangChange);

    /* Le REDUCED peut changer à chaud */
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      var onMq = function () {
        var now = mq.matches;
        document.documentElement.classList.toggle("no-motion", now);
        if (!now) { /* retour au mode animé : recalcul de l'acte courant */ }
      };
      if (mq.addEventListener) mq.addEventListener("change", onMq);
      else if (mq.addListener) mq.addListener(onMq);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

})();
