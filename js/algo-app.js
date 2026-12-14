/* ==========================================================================
   algo-app.js — واجهة وتفاعل فضاء الخوارزميات والبرمجة (Unesstudy)
   يعمل بالكامل دون أي inline event handlers التزاماً بسياسة CSP.
   ========================================================================== */

"use strict";

(function(){
  const app = document.getElementById("algo-app");
  if(!app) return;

  /* ---------- حالة التقدم لكل زائر بالاسم ---------- */
  function storageKey(){
    const name = (typeof visitorName === "function" && visitorName()) || "guest";
    return "yb-algo-v1:" + name.toLowerCase();
  }

  function loadProgress(){
    const def = {
      xp: 0,
      streak: 0,
      lastDay: "",
      completed: {},   /* { "c1-l1": 100, ... } */
      lastLesson: "c1-l1",
      qcmBest: {}      /* { "algo-chap1": 100 } */
    };
    return (typeof lsGet === "function") ? lsGet(storageKey(), def) : def;
  }

  function saveProgress(p){
    if(typeof lsSet === "function") lsSet(storageKey(), p);
  }

  function touchStreak(p){
    const today = new Date().toISOString().slice(0, 10);
    if(p.lastDay === today) return;
    if(p.lastDay){
      const d1 = new Date(p.lastDay);
      const d2 = new Date(today);
      const diff = Math.round((d2 - d1) / 86400000);
      p.streak = (diff === 1) ? (p.streak + 1) : 1;
    }else{
      p.streak = 1;
    }
    p.lastDay = today;
  }

  function allLessonsFlat(){
    const out = [];
    ALGO_COURSE.chapters.forEach(c => {
      c.lessons.forEach(l => out.push({ chap: c, lesson: l }));
    });
    return out;
  }

  function isLessonUnlocked(lessonId, prog){
    const flat = allLessonsFlat();
    const idx = flat.findIndex(x => x.lesson.id === lessonId);
    if(idx <= 0) return true;
    const prevId = flat[idx - 1].lesson.id;
    return Number(prog.completed[prevId] || 0) >= 70;
  }

  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let state = {
    view: "hub",          /* hub | path | lesson | ide | exercices | qcm | flashcards | fiche */
    chapId: "algo-chap1",
    lessonId: "c1-l1",
    ideCode: "",
    ideInput: ""
  };

  /* قراءة الحالة من الرابط عند الفتح */
  function readUrlParams(){
    const sp = new URLSearchParams(location.search);
    if(sp.get("view")) state.view = sp.get("view");
    if(sp.get("chap")) state.chapId = sp.get("chap");
    if(sp.get("lesson")) state.lessonId = sp.get("lesson");
  }

  function currentChap(){
    return ALGO_COURSE.chapters.find(c => c.id === state.chapId) || ALGO_COURSE.chapters[0];
  }

  /* ---------- نافذة قفل Langage C (SHA-256 + واتساب بدون أي محتوى C) ---------- */
  function openAlgoCModal(){
    const cfg = (typeof CONFIG !== "undefined" && CONFIG.locks && CONFIG.locks.algoC) || { locked: true, hash: "" };
    if(!cfg.locked){
      showToast("تم التحقق من الرمز — المحتوى قيد الإعداد.");
      return;
    }
    let root = document.getElementById("lock-root");
    if(!root){
      root = document.createElement("div");
      root.id = "lock-root";
      document.body.appendChild(root);
    }
    const waHref = (typeof whatsappLink === "function" && typeof algoCUnlockMsg === "function")
      ? whatsappLink(algoCUnlockMsg())
      : "#";
    root.innerHTML = `
      <div class="lock-backdrop show" id="algo-c-backdrop" role="dialog" aria-modal="true" aria-label="فضاء Langage C مقفل">
        <div class="lock-modal" id="algo-c-modal">
          <div class="lock-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
          </div>
          <h3 class="lock-title">فضاء Langage C مقفول حالياً</h3>
          <p class="lock-sub">
            هذا الفضاء مقفول ولا يحتوي على دروس حالياً. يمكنك طلب فتحه عبر واتساب أو إدخال الرمز إن توفر لديك:
          </p>
          <a class="btn btn-wa btn-big" href="${esc(waHref)}" target="_blank" rel="noopener">
            اطلب فتحه
          </a>
          <input class="lock-input" id="algo-c-code" type="text" placeholder="أدخل رمز الفتح" autocomplete="off" spellcheck="false">
          <button class="btn btn-primary btn-big lock-open-btn" id="algo-c-open" type="button">افتح</button>
          <p class="lock-error" id="algo-c-err"></p>
          <button class="btn btn-ghost lock-close" id="algo-c-close" type="button">إغلاق</button>
        </div>
      </div>`;

    const close = () => { root.innerHTML = ""; };
    document.getElementById("algo-c-close").addEventListener("click", close);
    document.getElementById("algo-c-backdrop").addEventListener("click", (e) => {
      if(e.target.id === "algo-c-backdrop") close();
    });
    document.getElementById("algo-c-open").addEventListener("click", () => {
      const code = document.getElementById("algo-c-code").value.trim();
      const err = document.getElementById("algo-c-err");
      if(cfg.hash && typeof sha256Hex === "function" && sha256Hex(code) === cfg.hash.toLowerCase()){
        close();
        showToast("الرمز صحيح — سيتم فتح فضاء C عند إضافته.");
      }else{
        err.textContent = "رمز غير صحيح";
      }
    });
  }

  /* ---------- 1) شاشة الدائرتين المتصلتين (Motion Graphic) ---------- */
  function renderHub(){
    app.innerHTML = `
      <div class="algo-crumb">
        <a class="algo-back-btn" href="index.html">← العودة إلى الرئيسية</a>
      </div>
      <section class="hub-stage">
        <h1 class="hub-title">الخوارزميات والبرمجة</h1>
        <p class="hub-sub" dir="ltr">Algorithmique &amp; Programmation — اختر المسار للبدء</p>

        <div class="hub-diagram">
          <button type="button" class="hub-node hub-node-open" id="hub-algo-btn">
            <span class="hub-node-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h14"/><circle cx="19" cy="12" r="2"/></svg>
            </span>
            <span class="hub-node-title">Algorithmique</span>
            <span class="hub-node-ar">الخوارزميات</span>
            <span class="hub-node-status">مفتوح مجاناً</span>
          </button>

          <svg class="hub-connectors" viewBox="0 0 150 76" aria-hidden="true">
            <path class="hub-dash-path" d="M 8 24 Q 75 2 142 24" />
            <path class="hub-dash-path is-muted" d="M 142 52 Q 75 74 8 52" />
          </svg>

          <button type="button" class="hub-node hub-node-locked" id="hub-c-btn">
            <span class="hub-node-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            </span>
            <span class="hub-node-title">Langage C</span>
            <span class="hub-node-ar">لغة C</span>
            <span class="hub-node-status">مقفل برمز</span>
          </button>
        </div>
      </section>`;

    document.getElementById("hub-algo-btn").addEventListener("click", () => {
      state.view = "path";
      render();
    });
    document.getElementById("hub-c-btn").addEventListener("click", openAlgoCModal);
  }

  /* ---------- 2) مسار التعلم على طريقة Duolingo ---------- */
  function renderPath(){
    const prog = loadProgress();
    const flat = allLessonsFlat();
    const doneCount = flat.filter(x => Number(prog.completed[x.lesson.id] || 0) >= 70).length;
    const pct = Math.round((doneCount / flat.length) * 100);
    const chap = currentChap();

    const tabsHTML = ALGO_COURSE.chapters.map(c => `
      <button type="button" class="algo-chap-tab ${c.id === chap.id ? "is-active" : ""}" data-chap-tab="${c.id}">
        <div class="algo-chap-tab-num">الفصل ${c.num}</div>
        <div class="algo-chap-tab-fr">${esc(c.titleFr)}</div>
        <div class="algo-chap-tab-ar">${esc(c.titleAr)}</div>
      </button>`).join("");

    const pdfBtnHTML = (chap.pdfReady && chap.pdf)
      ? `<a class="btn btn-soft" href="${esc(chap.pdf)}" download>تحميل ملخص الشابتر PDF</a>`
      : "";

    const nodesHTML = chap.lessons.map((l, idx) => {
      const score = Number(prog.completed[l.id] || 0);
      const completed = score >= 70;
      const unlocked = isLessonUnlocked(l.id, prog);
      const cls = completed ? "is-completed" : (unlocked ? "is-available" : "is-locked");
      const offset = (idx % 3 === 1) ? "offset-left" : (idx % 3 === 2 ? "offset-right" : "");
      const icon = completed ? "✓" : (unlocked ? (idx + 1) : "🔒");
      const conn = (idx < chap.lessons.length - 1)
        ? `<svg class="path-connector-svg" viewBox="0 0 60 40" aria-hidden="true">
             <path class="path-connector-line ${completed ? "" : "is-locked"}" d="M 30 0 Q 38 20 30 40" />
           </svg>`
        : "";
      return `
        <div class="path-step-wrap">
          <div class="path-node-row ${offset}">
            <button type="button" class="path-circle ${cls}" data-lesson-id="${l.id}" ${unlocked ? "" : "disabled"}>
              ${icon}
            </button>
            <div class="path-label-card">
              <div class="path-label-fr">${esc(l.titleFr)}</div>
              <div class="path-label-ar">${esc(l.titleAr)} • ${esc(l.duration)}</div>
            </div>
          </div>
          ${conn}
        </div>`;
    }).join("");

    app.innerHTML = `
      <div class="algo-crumb">
        <button type="button" class="algo-back-btn" id="back-hub">← العودة لاختيار المسار</button>
        <button type="button" class="btn btn-primary" id="continue-algo-btn">تابع من حيث توقفت</button>
      </div>

      <section class="algo-header-card">
        <div class="algo-header-top">
          <div>
            <h1 class="algo-course-title">مسار الخوارزميات — <span dir="ltr">Algorithmique</span></h1>
            <p class="algo-teacher-line">
              أستاذ المادة: <strong dir="ltr">${esc(ALGO_COURSE.teacher)}</strong> — ${esc(ALGO_COURSE.teacherThankAr)}
            </p>
          </div>
          <div class="algo-stats-bar">
            <span class="stat-pill xp">⭐ ${prog.xp} XP</span>
            <span class="stat-pill streak">🔥 ${prog.streak} يوم</span>
            <span class="stat-pill">${doneCount} / ${flat.length} دروس</span>
          </div>
        </div>
        <div class="algo-progress-row">
          <div class="algo-progress-track"><div class="algo-progress-fill" style="width:${pct}%"></div></div>
          <strong>${pct}%</strong>
        </div>
      </section>

      <div class="algo-chap-tabs">${tabsHTML}</div>

      <div class="algo-chap-tools">
        <div class="algo-tools-group">
          <button type="button" class="algo-tool-chip" data-tool="exercices">✏️ تمارين TD (${chap.exercices.length})</button>
          <button type="button" class="algo-tool-chip" data-tool="qcm">✅ اختبار QCM (${chap.qcm.length})</button>
          <button type="button" class="algo-tool-chip" data-tool="flashcards">🗂️ بطاقات المراجعة (${chap.flashcards.length})</button>
          <button type="button" class="algo-tool-chip" data-tool="fiche">📄 Fiche de révision</button>
          <button type="button" class="algo-tool-chip" data-tool="ide">💻 محرر الأكواد</button>
        </div>
        ${pdfBtnHTML}
      </div>

      <div class="algo-path-canvas">${nodesHTML}</div>`;

    document.getElementById("back-hub").addEventListener("click", () => { state.view = "hub"; render(); });
    document.getElementById("continue-algo-btn").addEventListener("click", () => {
      const target = prog.lastLesson || "c1-l1";
      const found = flat.find(x => x.lesson.id === target) || flat[0];
      state.chapId = found.chap.id;
      state.lessonId = found.lesson.id;
      state.view = "lesson";
      render();
    });

    app.querySelectorAll("[data-chap-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.chapId = btn.dataset.chapTab;
        render();
      });
    });

    app.querySelectorAll("[data-tool]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.tool;
        if(state.view === "ide" && !state.ideCode) state.ideCode = chap.lessons[0].exampleCode;
        render();
      });
    });

    app.querySelectorAll("[data-lesson-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const lid = btn.dataset.lessonId;
        if(!isLessonUnlocked(lid, prog)){
          showToast("أكمل الدرس السابق بنسبة 70% على الأقل لفتح هذا الدرس.");
          return;
        }
        state.lessonId = lid;
        state.view = "lesson";
        render();
      });
    });
  }

  /* ---------- 3) مكوّن محرر الأكواد + المخطط الانسيابي ---------- */
  function mountIDE(container, initialCode, initialInput){
    let session = null;
    container.innerHTML = `
      <div class="ide-grid">
        <div class="ide-panel">
          <div class="ide-toolbar">
            <button type="button" class="btn btn-primary" id="ide-run">▶ تشغيل</button>
            <button type="button" class="btn btn-soft" id="ide-step">⏭ خطوة بخطوة</button>
            <button type="button" class="btn btn-ghost" id="ide-reset">↺ إعادة</button>
          </div>
          <div class="ide-editor-wrap">
            <div class="ide-lines" id="ide-lines"></div>
            <textarea class="ide-textarea" id="ide-code" spellcheck="false">${esc(initialCode || "")}</textarea>
          </div>
          <div class="ide-stdin-row">
            <label for="ide-stdin"><strong>مدخلات Lire (مفصولة بفاصلة):</strong></label>
            <input type="text" class="ide-stdin-input" id="ide-stdin" value="${esc(initialInput || "")}" placeholder="مثال: 5, 10">
          </div>
          <div id="ide-err-box"></div>
          <p style="margin:10px 0 4px;font-weight:700">المخرجات (Écrire):</p>
          <div class="ide-console" id="ide-console"></div>
        </div>

        <div class="ide-panel">
          <p style="margin:0 0 8px;font-weight:700">جدول المتغيرات (Tableau de suivi):</p>
          <table class="var-table">
            <thead><tr><th>Variable</th><th>Type</th><th>Valeur</th></tr></thead>
            <tbody id="ide-vars"><tr><td colspan="3">اضغط تشغيل أو خطوة بخطوة...</td></tr></tbody>
          </table>
          <p style="margin:14px 0 6px;font-weight:700">المخطط الانسيابي (Organigramme):</p>
          <div class="flowchart-box" id="ide-flow"></div>
        </div>
      </div>`;

    const ta = container.querySelector("#ide-code");
    const linesEl = container.querySelector("#ide-lines");
    const stdinEl = container.querySelector("#ide-stdin");
    const errEl = container.querySelector("#ide-err-box");
    const outEl = container.querySelector("#ide-console");
    const varsEl = container.querySelector("#ide-vars");
    const flowEl = container.querySelector("#ide-flow");

    function updateLineNumbers(activeLine){
      const count = ta.value.split(/\r?\n/).length;
      let html = "";
      for(let i = 1; i <= count; i++){
        html += `<div class="ide-line-num ${activeLine === i ? "is-active" : ""}">${i}</div>`;
      }
      linesEl.innerHTML = html;
    }

    function renderFlow(activeNodeId){
      try{
        const ast = AlgoInterpreter.parseProgram(ta.value);
        flowEl.innerHTML = AlgoInterpreter.generateFlowchartSVG(ast, activeNodeId);
      }catch(e){
        flowEl.innerHTML = `<span style="color:var(--muted);font-size:.82rem">المخطط يظهر عند سلامة البنية.</span>`;
      }
    }

    function renderState(st){
      updateLineNumbers(st.done ? null : st.currentLine);
      outEl.textContent = st.outputs.join("\n");
      errEl.innerHTML = st.error ? `<div class="ide-error">${esc(st.error)}</div>` : "";
      varsEl.innerHTML = st.vars.length
        ? st.vars.map(v => `<tr><td>${esc(v.name)}</td><td>${esc(v.type)}</td><td><strong>${esc(v.value)}</strong></td></tr>`).join("")
        : `<tr><td colspan="3">لا توجد متغيرات مصرّح بها</td></tr>`;
      renderFlow(st.done ? null : st.activeNodeId);
    }

    function initSession(){
      const inputs = stdinEl.value.trim() ? stdinEl.value.split(",").map(s => s.trim()) : [];
      try{
        session = AlgoInterpreter.createSession(ta.value, inputs);
        errEl.innerHTML = "";
        return true;
      }catch(e){
        errEl.innerHTML = `<div class="ide-error">${esc(e.message)}</div>`;
        return false;
      }
    }

    container.querySelector("#ide-run").addEventListener("click", () => {
      if(!initSession()) return;
      const st = session.runAll();
      renderState(st);
    });

    container.querySelector("#ide-step").addEventListener("click", () => {
      if(!session){
        if(!initSession()) return;
      }
      const st = session.step();
      renderState(st);
      if(st.done) session = null;
    });

    container.querySelector("#ide-reset").addEventListener("click", () => {
      session = null;
      errEl.innerHTML = "";
      outEl.textContent = "";
      varsEl.innerHTML = `<tr><td colspan="3">تمت إعادة الضبط</td></tr>`;
      updateLineNumbers(null);
      renderFlow(null);
    });

    ta.addEventListener("input", () => {
      session = null;
      updateLineNumbers(null);
      renderFlow(null);
    });

    updateLineNumbers(null);
    renderFlow(null);
  }

  /* ---------- 4) صفحة الدرس الفردي ---------- */
  function renderLesson(){
    const chap = currentChap();
    const lesson = chap.lessons.find(l => l.id === state.lessonId) || chap.lessons[0];
    const prog = loadProgress();
    prog.lastLesson = lesson.id;
    saveProgress(prog);

    const quizHTML = lesson.quiz.map((q, qi) => `
      <div class="lesson-card" data-lquiz="${qi}">
        <p class="fr-ltr"><strong>Q${qi + 1}: ${esc(q.qFr)}</strong></p>
        <div class="algo-tools-group" style="margin-top:8px">
          ${q.choices.map((ch, ci) => `
            <button type="button" class="algo-tool-chip fr-ltr" data-lchoice="${qi}:${ci}">${esc(ch)}</button>`).join("")}
        </div>
        <div class="quiz-fb" id="lquiz-fb-${qi}" style="margin-top:8px;font-size:.88rem"></div>
      </div>`).join("");

    app.innerHTML = `
      <div class="algo-crumb">
        <button type="button" class="algo-back-btn" id="back-path">← العودة إلى المسار</button>
        <span class="stat-pill">${esc(lesson.source)}</span>
      </div>

      <article class="lesson-card">
        <h1 class="fr-ltr" style="margin:0">${esc(lesson.titleFr)}</h1>
        <h2 style="margin:4px 0 12px;color:var(--primary)">${esc(lesson.titleAr)}</h2>

        <div class="lesson-block">
          <p class="fr-ltr" style="margin:0"><strong>Définition :</strong> ${esc(lesson.defFr)}</p>
        </div>

        <div class="lesson-block is-syntax">
          <p class="fr-ltr" style="margin:0 0 6px"><strong>Syntaxe :</strong></p>
          <pre class="pseudo-pre">${esc(lesson.syntaxFr)}</pre>
        </div>

        <div class="lesson-block is-ar">
          <p style="margin:0"><strong>الشرح بالعربية:</strong> ${esc(lesson.arExplain)}</p>
        </div>

        <p style="font-weight:700;margin:14px 0 4px">مثال من المقرر (جرّبه خطوة بخطوة):</p>
        <div id="lesson-ide-mount"></div>
      </article>

      <section class="lesson-card">
        <h3 style="margin-top:0">تمرين تطبيقي سريع</h3>
        <p>${esc(lesson.miniExercise.promptAr)}</p>
        <button type="button" class="btn btn-soft" id="load-mini-ex">تحميل التمرين في المحرر أعلاه</button>
      </section>

      <section>
        <h3>اختبار الدرس المصغّر (يتطلب 70% لفتح الدرس الموالي)</h3>
        ${quizHTML}
        <button type="button" class="btn btn-primary btn-big" id="submit-lquiz">تصحيح الاختبار</button>
        <div id="lquiz-result" style="margin-top:12px"></div>
      </section>`;

    document.getElementById("back-path").addEventListener("click", () => { state.view = "path"; render(); });
    mountIDE(document.getElementById("lesson-ide-mount"), lesson.exampleCode, lesson.exampleInput);

    document.getElementById("load-mini-ex").addEventListener("click", () => {
      mountIDE(document.getElementById("lesson-ide-mount"), lesson.miniExercise.starter, "");
      showToast("تم تحميل التمرين في المحرر!");
    });

    const selected = {};
    app.querySelectorAll("[data-lchoice]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [qi, ci] = btn.dataset.lchoice.split(":").map(Number);
        selected[qi] = ci;
        app.querySelectorAll(`[data-lchoice^="${qi}:"]`).forEach(b => { b.style.borderColor = ""; b.style.background = ""; });
        btn.style.borderColor = "var(--primary)";
        btn.style.background = "var(--primary-soft)";
      });
    });

    document.getElementById("submit-lquiz").addEventListener("click", () => {
      let ok = 0;
      lesson.quiz.forEach((q, qi) => {
        const fb = document.getElementById("lquiz-fb-" + qi);
        if(selected[qi] === q.correct){
          ok++;
          fb.innerHTML = `<span style="color:var(--ex);font-weight:700">✓ صحيح!</span> ${esc(q.ar)} (${esc(q.source)})`;
        }else{
          fb.innerHTML = `<span style="color:var(--err);font-weight:700">✗ خطأ.</span> ${esc(q.ar)} (${esc(q.source)})`;
        }
      });
      const pct = Math.round((ok / lesson.quiz.length) * 100);
      const resEl = document.getElementById("lquiz-result");
      if(pct >= 70){
        const p = loadProgress();
        const firstTime = Number(p.completed[lesson.id] || 0) < 70;
        p.completed[lesson.id] = Math.max(Number(p.completed[lesson.id] || 0), pct);
        if(firstTime) p.xp += 25;
        touchStreak(p);
        saveProgress(p);
        resEl.innerHTML = `<div class="lesson-block is-ar"><strong>أحسنت! نتيجتك ${pct}% — تم فتح الدرس الموالي (+25 XP).</strong></div>`;
      }else{
        resEl.innerHTML = `<div class="lesson-block is-err"><strong>نتيجتك ${pct}% — تحتاج إلى 70% على الأقل للانتقال. أعد المحاولة!</strong></div>`;
      }
    });
  }

  /* ---------- 5) محرر الأكواد المستقل ---------- */
  function renderIDE(){
    const chap = currentChap();
    app.innerHTML = `
      <div class="algo-crumb">
        <button type="button" class="algo-back-btn" id="back-path">← العودة إلى المسار</button>
        <span class="stat-pill">محرر الخوارزميات — Algorithmique فقط</span>
      </div>
      <div id="standalone-ide"></div>`;
    document.getElementById("back-path").addEventListener("click", () => { state.view = "path"; render(); });
    mountIDE(document.getElementById("standalone-ide"), state.ideCode || chap.lessons[0].exampleCode, state.ideInput);
  }

  /* ---------- 6) تمارين TD ---------- */
  function renderExercices(){
    const chap = currentChap();
    const listHTML = chap.exercices.map((ex, i) => `
      <div class="lesson-card">
        <div class="algo-header-top">
          <span class="space-badge">${esc(ex.tag)}</span>
          <strong class="fr-ltr">${esc(ex.titleFr)}</strong>
        </div>
        <p class="fr-ltr" style="margin:10px 0">${esc(ex.statementFr)}</p>
        ${ex.codeGiven ? `<pre class="pseudo-pre">${esc(ex.codeGiven)}</pre>` : ""}
        <div class="algo-tools-group">
          <button type="button" class="btn btn-soft" data-reveal-ex="${i}">إظهار الحل خطوة بخطوة</button>
          <button type="button" class="btn btn-primary" data-try-ex="${i}">جرّب في المحرر</button>
        </div>
        <div id="ex-sol-${i}" hidden style="margin-top:12px">
          <pre class="pseudo-pre">${esc(ex.solutionCode)}</pre>
          <div class="lesson-block is-ar"><strong>الشرح:</strong> ${esc(ex.solutionAr)}</div>
        </div>
      </div>`).join("");

    app.innerHTML = `
      <div class="algo-crumb">
        <button type="button" class="algo-back-btn" id="back-path">← العودة إلى المسار</button>
        <strong>تمارين TD — الفصل ${chap.num}</strong>
      </div>
      ${listHTML}`;

    document.getElementById("back-path").addEventListener("click", () => { state.view = "path"; render(); });
    app.querySelectorAll("[data-reveal-ex]").forEach(b => {
      b.addEventListener("click", () => {
        const el = document.getElementById("ex-sol-" + b.dataset.revealEx);
        el.hidden = !el.hidden;
      });
    });
    app.querySelectorAll("[data-try-ex]").forEach(b => {
      b.addEventListener("click", () => {
        const ex = chap.exercices[Number(b.dataset.tryEx)];
        state.ideCode = ex.codeGiven || ex.solutionCode;
        state.view = "ide";
        render();
      });
    });
  }

  /* ---------- 7) QCM الفصل ---------- */
  function renderQCM(){
    const chap = currentChap();
    let questions = chap.qcm.map((q, i) => ({ ...q, origIdx: i }));
    let cur = 0;
    let score = 0;
    let wrongList = [];

    function draw(){
      if(cur >= questions.length){
        const pct = Math.round((score / questions.length) * 100);
        const p = loadProgress();
        p.qcmBest[chap.id] = Math.max(Number(p.qcmBest[chap.id] || 0), pct);
        saveProgress(p);
        app.innerHTML = `
          <div class="algo-crumb"><button type="button" class="algo-back-btn" id="back-path">← العودة</button></div>
          <div class="lesson-card" style="text-align:center">
            <h2>انتهى الاختبار!</h2>
            <p style="font-size:1.3rem;font-weight:800">${score} / ${questions.length} (${pct}%)</p>
            <p>أفضل نتيجة محفوظة: ${p.qcmBest[chap.id]}%</p>
            <div class="algo-tools-group" style="justify-content:center">
              ${wrongList.length ? `<button type="button" class="btn btn-primary" id="retry-wrong">إعادة الأسئلة الخاطئة فقط (${wrongList.length})</button>` : ""}
              <button type="button" class="btn btn-soft" id="restart-qcm">إعادة الاختبار كاملاً</button>
            </div>
          </div>`;
        document.getElementById("back-path").addEventListener("click", () => { state.view = "path"; render(); });
        const rw = document.getElementById("retry-wrong");
        if(rw) rw.addEventListener("click", () => { questions = wrongList.slice(); cur = 0; score = 0; wrongList = []; draw(); });
        document.getElementById("restart-qcm").addEventListener("click", () => { questions = chap.qcm.slice(); cur = 0; score = 0; wrongList = []; draw(); });
        return;
      }

      const q = questions[cur];
      app.innerHTML = `
        <div class="algo-crumb">
          <button type="button" class="algo-back-btn" id="back-path">← العودة</button>
          <span class="stat-pill">السؤال ${cur + 1} / ${questions.length}</span>
          <button type="button" class="algo-tool-chip" id="shuffle-qcm">🔀 خلط الأسئلة</button>
        </div>
        <div class="lesson-card">
          <p class="fr-ltr"><strong>${esc(q.qFr)}</strong></p>
          <div style="display:grid;gap:8px;margin-top:12px">
            ${q.choices.map((c, idx) => `<button type="button" class="algo-tool-chip fr-ltr" data-qc="${idx}">${esc(c)}</button>`).join("")}
          </div>
          <div id="qcm-fb" style="margin-top:12px"></div>
          <button type="button" class="btn btn-primary" id="qcm-next" hidden style="margin-top:12px">السؤال التالي ←</button>
        </div>`;

      document.getElementById("back-path").addEventListener("click", () => { state.view = "path"; render(); });
      document.getElementById("shuffle-qcm").addEventListener("click", () => {
        questions.sort(() => Math.random() - 0.5);
        cur = 0; score = 0; wrongList = []; draw();
      });
      app.querySelectorAll("[data-qc]").forEach(btn => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.dataset.qc);
          const fb = document.getElementById("qcm-fb");
          app.querySelectorAll("[data-qc]").forEach(b => b.disabled = true);
          if(picked === q.correct){
            score++;
            fb.innerHTML = `<div class="lesson-block is-ar">✓ إجابة صحيحة! ${esc(q.ar)} (${esc(q.source)})</div>`;
          }else{
            wrongList.push(q);
            fb.innerHTML = `<div class="lesson-block is-err">✗ خطأ. الصحيح: <strong dir="ltr">${esc(q.choices[q.correct])}</strong><br>${esc(q.ar)} (${esc(q.source)})</div>`;
          }
          document.getElementById("qcm-next").hidden = false;
        });
      });
      document.getElementById("qcm-next").addEventListener("click", () => { cur++; draw(); });
    }
    draw();
  }

  /* ---------- 8) بطاقات المراجعة 3D ---------- */
  function renderFlashcards(){
    const chap = currentChap();
    const queue = chap.flashcards.slice();
    let idx = 0;

    function draw(){
      if(idx >= queue.length) idx = 0;
      const card = queue[idx];
      app.innerHTML = `
        <div class="algo-crumb">
          <button type="button" class="algo-back-btn" id="back-path">← العودة</button>
          <span class="stat-pill">${idx + 1} / ${queue.length}</span>
        </div>
        <div class="fc-3d-wrap">
          <div class="fc-3d-card" id="fc-3d-card">
            <div class="fc-3d-face">
              <span class="space-badge">اضغط لقلب البطاقة</span>
              <h2 class="fr-ltr" style="margin-top:14px">${esc(card.fr)}</h2>
            </div>
            <div class="fc-3d-face fc-3d-back">
              <p class="fr-ltr"><strong>${esc(card.defFr)}</strong></p>
              <p style="margin-top:8px">${esc(card.ar)}</p>
            </div>
          </div>
        </div>
        <div class="algo-tools-group" style="justify-content:center">
          <button type="button" class="btn btn-soft" id="fc-knew">✓ عرفتها</button>
          <button type="button" class="btn btn-ghost" id="fc-again">↺ لم أعرفها (أعدها لاحقاً)</button>
        </div>`;

      document.getElementById("back-path").addEventListener("click", () => { state.view = "path"; render(); });
      document.getElementById("fc-3d-card").addEventListener("click", (e) => e.currentTarget.classList.toggle("is-flipped"));
      document.getElementById("fc-knew").addEventListener("click", () => { idx++; draw(); });
      document.getElementById("fc-again").addEventListener("click", () => {
        queue.push(queue.splice(idx, 1)[0]);
        draw();
      });
    }
    draw();
  }

  /* ---------- 9) ورقة المراجعة القابلة للطباعة (Fiche de révision) ---------- */
  function renderFiche(){
    const chap = currentChap();
    app.innerHTML = `
      <div class="algo-crumb no-print">
        <button type="button" class="algo-back-btn" id="back-path">← العودة</button>
        <button type="button" class="btn btn-primary" id="print-fiche">🖨️ طباعة / حفظ PDF</button>
      </div>
      <div class="lesson-card">
        <h1 class="fr-ltr" style="margin:0">Fiche de révision — Chapitre ${chap.num}</h1>
        <p style="color:var(--muted)">${esc(chap.titleAr)}</p>
        <div class="fiche-print-grid">
          ${chap.fiche.map(f => `
            <div class="lesson-block">
              <strong class="fr-ltr">${esc(f.titleFr)}</strong>
              <pre class="pseudo-pre">${esc(f.bodyFr)}</pre>
              <p style="margin:4px 0 0">${esc(f.ar)}</p>
            </div>`).join("")}
        </div>
      </div>`;
    document.getElementById("back-path").addEventListener("click", () => { state.view = "path"; render(); });
    document.getElementById("print-fiche").addEventListener("click", () => window.print());
  }

  function render(){
    if(state.view === "hub") renderHub();
    else if(state.view === "path") renderPath();
    else if(state.view === "lesson") renderLesson();
    else if(state.view === "ide") renderIDE();
    else if(state.view === "exercices") renderExercices();
    else if(state.view === "qcm") renderQCM();
    else if(state.view === "flashcards") renderFlashcards();
    else if(state.view === "fiche") renderFiche();
    else renderHub();
  }

  document.addEventListener("DOMContentLoaded", () => {
    readUrlParams();
    render();
  });
})();
