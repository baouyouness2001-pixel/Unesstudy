/* ==========================================================================
   algo/app.js — التطبيق الكامل لفضاء « Algorithmique & Programmation »
   -------------------------------------------------------------------------
   الشاشات (hash router):
     #/spaces    دائرتان بخطوط متقطعة متحركة: Algorithmique (مفتوح) و Langage C (مقفول)
     #/path      مسار التعلم (Duolingo): عقد دروس بحالات مقفول/متاح/مكتمل
     #/lesson/X  صفحة الدرس: محتوى + تمرين تفاعلي + QCM مصغّر (نجاح ≥ 70%)
     #/editor    محرّك الخوارزميات: تشغيل/خطوة بخطوة + جدول المتغيرات + organigramme
     #/exos      تمارين TD بحلول مُصادَق عليها + زر «جربها»
     #/qcm/X     QCM الشابتر: تصحيح فوري، ترتيب عشوائي، أفضل نتيجة، إعادة الخاطئ
     #/cards     بطاقات مراجعة بنظام تكرار متباعد مبسط
     #/fiche     فشيت مراجعة قابلة للطباعة
   التقدم محفوظ باسم الزائر في localStorage — بدون حساب ولا خوادم.
   ========================================================================== */

"use strict";

/* محرّك الخوارزميات: window.AlgoEngine في المتصفح (interpreter.js غير معتمد على defer) */
const AE = window.AlgoEngine;

const AlgoApp = (function(){

  /* ================= الحالة والتخزين ================= */

  function storeKey(){ return "yb-algo:" + (getMyName() || "invite"); }

  function loadState(){
    const st = lsGet(storeKey(), null);
    return st || { lessons: {}, xp: 0, streak: { last: "", n: 0 }, qcmBest: {}, cards: {}, editorCode: "" };
  }
  function saveState(st){ lsSet(storeKey(), st); }

  /* الحالة تُحمّل عند الإقلاع (boot) وليس عند تحميل الملف — لأن main.js
     (تعريف lsGet وgetMyName) يُحمّل بعد هذا الملف في ترتيب السكريبتات. */
  let state = null;

  function ensureState(){
    if(state === null) state = loadState();
    return state;
  }

  function touchStreak(){
    const d = new Date();
    const today = d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
    if(state.streak.last === today) return;
    const y = new Date(d.getTime() - 86400000);
    const yesterday = y.getFullYear() + "-" + String(y.getMonth()+1).padStart(2,"0") + "-" + String(y.getDate()).padStart(2,"0");
    state.streak.n = (state.streak.last === yesterday) ? state.streak.n + 1 : 1;
    state.streak.last = today;
  }

  function addXp(n){
    state.xp += n;
    touchStreak();
    saveState(state);
  }

  /* الدرس مفتوح إذا كان الأول في شابه، أو إذا سبقه مكتمل بنجاح */
  function lessonUnlocked(idx, list){
    if(idx === 0) return true;
    const prev = list[idx - 1];
    return !!(state.lessons[prev.id] && state.lessons[prev.id].done);
  }
  function allLessons(){
    return (window.ALGO_LESSONS_CH1 || []).concat(window.ALGO_LESSONS_CH2 || []).concat(window.ALGO_LESSONS_CH3 || []);
  }
  function lessonsOf(chap){
    return allLessons().filter(l => l.chap === chap);
  }

  /* ================= أدوات HTML ================= */

  function esc(s){
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffle(arr){
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  const ICON_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5.3.6.9 2.2 1 2.3.1.2.1.3 0 .5-.3.7-.7 1-.5 1.3.7 1.2 1.6 2 2.7 2.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.3 1.1c.3.2.5.3.6.4 0 .2 0 .7-.2 1.4z"/></svg>';

  const BLOCK_META = {
    definition: { fr: "Définition",         ar: "تعريف",           cls: "def" },
    theoreme:   { fr: "Théorème",           ar: "نظرية",           cls: "thm" },
    syntaxe:    { fr: "Syntaxe",            ar: "الصيغة والقواعد",  cls: "prop" },
    methode:    { fr: "Méthode",            ar: "منهجية",          cls: "meth" },
    exemple:    { fr: "Exemple",            ar: "مثال",            cls: "ex" },
    remarque:   { fr: "Remarque",           ar: "ملاحظة",          cls: "rem" },
    attention:  { fr: "Attention",          ar: "انتبه!",          cls: "atten" },
    erreur:     { fr: "Erreurs fréquentes", ar: "أخطاء شائعة",      cls: "err" },
    astuce:     { fr: "Astuces",            ar: "نصيحة",           cls: "ast" },
  };

  function codeBlockHTML(code, small){
    return `
      <div class="algo-code ${small ? "small" : ""}">
        <pre dir="ltr">${esc(code)}</pre>
        <button class="algo-try-btn" data-try-code="${esc(encodeURIComponent(code))}" title="جرّبه في المحرّك">${ICON_PLAY} <span>جرّبه في المحرّك</span></button>
      </div>`;
  }

  /* ================= الشاشة 1: الدائرتان ================= */

  function renderSpaces(root){
    const c = ALGO_COURSE;
    root.innerHTML = `
      <div class="algo-spaces">
        <div class="algo-welcome card">
          <h2 class="algo-h2">مرحباً بك في فضاء <b>الخوارزميات والبرمجة</b></h2>
          <p class="muted">Module : ${esc(c.module)} — ${esc(c.schoolAr)}</p>
          <p class="algo-teacher">أستاذ المادة : <b>${esc(c.teacher)}</b><br><span class="hand algo-thanks">${esc(c.teacherThanksAr)}</span></p>
        </div>
        <div class="algo-orbit" id="algo-orbit">
          <svg class="algo-orbit-svg" viewBox="0 0 640 260" aria-hidden="true">
            <path class="dash-anim" d="M 165 130 C 260 60, 380 60, 475 130" />
            <path class="dash-anim rev" d="M 475 150 C 380 220, 260 220, 165 150" />
          </svg>
          <button class="algo-circle open" id="algo-circle-open" data-go="#/path">
            <span class="ac-fr">Algorithmique</span>
            <span class="ac-ar">الخوارزميات — مفتوح للجميع</span>
            <span class="ac-badge">مجاني</span>
          </button>
          <button class="algo-circle locked" id="algo-circle-c" aria-haspopup="dialog">
            <span class="ac-lock">${ICON_LOCK}</span>
            <span class="ac-fr">Langage C</span>
            <span class="ac-ar">مقفول — بدون محتوى حتى الآن</span>
            <span class="ac-badge soon">قريباً</span>
          </button>
        </div>
        <p class="algo-hint hand">اختر الدائرة الخضراء للبدء — المسار خطوة بخطوة كما في التطبيقات التعليمية</p>
      </div>`;

    $("#algo-circle-open", root).addEventListener("click", () => go("#/path"));
    $("#algo-circle-c", root).addEventListener("click", openCLockModal);
  }

  /* نافذة قفل لغة C: رمز بصمة SHA-256 في js/config.js فقط + زر واتساب */
  function openCLockModal(){
    const cfg = (CONFIG && CONFIG.algoC) || { locked: true, hash: "" };
    const name = getMyName() || "....";
    const root = $("#algo-screen-root");
    root.insertAdjacentHTML("beforeend", `
      <div class="algo-lock-backdrop" id="algo-lock-bd" role="dialog" aria-modal="true">
        <div class="algo-lock-modal">
          <div class="algo-lock-icon">${ICON_LOCK}</div>
          <h3>قسم « Langage C » مقفول</h3>
          <p>${esc(ALGO_COURSE.cSpace.soonAr)}</p>
          <a class="btn btn-wa btn-big" id="algo-lock-wa" target="_blank" rel="noopener">${ICON_WA} اطلب فتحه</a>
          <input class="lock-input" id="algo-lock-code" type="text" placeholder="أدخل رمز الفتح" autocomplete="off" spellcheck="false">
          <button class="btn btn-primary btn-big" id="algo-lock-open" type="button">افتح</button>
          <p class="lock-error" id="algo-lock-err"></p>
          <button class="btn btn-ghost" id="algo-lock-close" type="button">إغلاق</button>
        </div>
      </div>`);
    const msg = "مرحباً يونس، أنا " + name + "، بغيت فتح قسم Langage C في الموقع";
    $("#algo-lock-wa").href = whatsappLink(msg);
    const bd = $("#algo-lock-bd");
    requestAnimationFrame(() => bd.classList.add("show"));

    function close(){ bd.classList.remove("show"); setTimeout(() => bd.remove(), 240); }
    function tryOpen(){
      const code = $("#algo-lock-code").value;
      const given = sha256Hex(String(code).trim());
      if(cfg.hash && given === String(cfg.hash).trim().toLowerCase()){
        lsSet("yb-algo-c-open", true);
        showToast("تم فتح قسم Langage C — المحتوى سيضاف لاحقاً");
        close();
        /* حتى بعد الفتح: لا يوجد محتوى C في المستودع — نعرض بطاقة فارغة فقط */
        const circle = $("#algo-circle-c");
        if(circle){ circle.classList.remove("locked"); circle.classList.add("unlocked-empty"); }
      } else {
        const err = $("#algo-lock-err");
        err.textContent = "رمز غير صحيح";
        setTimeout(() => { err.textContent = ""; }, 2600);
      }
    }
    $("#algo-lock-open").addEventListener("click", tryOpen);
    $("#algo-lock-code").addEventListener("keydown", (e) => { if(e.key === "Enter") tryOpen(); });
    $("#algo-lock-close").addEventListener("click", close);
    bd.addEventListener("click", (e) => { if(e.target === bd) close(); });
  }

  /* ================= الشاشة 2: مسار التعلم ================= */

  function renderPath(root){
    const ls = allLessons();
    const doneCount = ls.filter(l => state.lessons[l.id] && state.lessons[l.id].done).length;
    let lastChap = null;
    let side = 0;
    const nodes = ls.map((l, idx) => {
      const st = state.lessons[l.id] || {};
      const unlocked = lessonUnlocked(idx, ls);
      let chapHead = "";
      if(l.chap !== lastChap){
        lastChap = l.chap;
        const ch = getAlgoChapter(l.chap);
        side = 0;
        chapHead = `
          <div class="algo-chap-head">
            <span class="algo-chap-num">${ch.num}</span>
            <div><b>${esc(ch.titleFr)}</b><span>${esc(ch.titleAr)}</span></div>
          </div>`;
      }
      const stateCls = st.done ? "done" : unlocked ? "open" : "locked";
      const cls = "path-node " + stateCls + (side % 2 ? " right" : "");
      side++;
      const inner = st.done
        ? `<span class="pn-check">${ICON_CHECK}</span>`
        : unlocked ? `<span class="pn-num">${l.num}</span>` : ICON_LOCK;
      return `
        ${chapHead}
        <div class="${cls}" ${unlocked ? `data-lesson="${l.id}"` : ""} role="${unlocked ? "button" : "listitem"}" tabindex="${unlocked ? "0" : "-1"}">
          ${inner}
          <div class="pn-label">
            <span class="pn-fr">${esc(l.titleFr)}</span>
            <span class="pn-ar">${esc(l.titleAr)} · ${l.minutes} د · ${st.done ? ("أفضل نتيجة " + Math.round((st.best || 0) * 100) + "%") : (unlocked ? "متاح" : "يُفتح بعد إتمام الدرس السابق")}</span>
          </div>
        </div>
        ${idx < ls.length - 1 ? '<div class="path-link" aria-hidden="true"></div>' : ""}`;
    }).join("");

    root.innerHTML = `
      <div class="algo-path">
        <div class="algo-path-top card">
          <div class="ap-stats">
            <span class="ap-xp">⚡ ${state.xp} XP</span>
            <span class="ap-streak" title="أيام متتالية من المراجعة">🔥 ${state.streak.n} يوم</span>
            <span class="ap-prog">${doneCount} / ${ls.length} درس</span>
          </div>
          <button class="btn btn-primary" id="algo-continue">تابع من حيث توقفت</button>
        </div>
        <div class="algo-path-list">${nodes}</div>
      </div>`;

    $all(".path-node[data-lesson]", root).forEach(el => {
      const open = () => { go("#/lesson/" + el.dataset.lesson); };
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => { if(e.key === "Enter") open(); });
    });

    const btn = $("#algo-continue", root);
    const next = ls.find((l, idx) => lessonUnlocked(idx, ls) && !(state.lessons[l.id] && state.lessons[l.id].done));
    btn.addEventListener("click", () => {
      go("#/lesson/" + (next ? next.id : ls[0].id));
    });
  }

  /* ================= الشاشة 3: صفحة الدرس ================= */

  function renderLesson(root, lessonId){
    const ls = allLessons();
    const idx = ls.findIndex(l => l.id === lessonId);
    if(idx < 0){ go("#/path"); return; }
    const l = ls[idx];
    const ch = getAlgoChapter(l.chap);

    const blocksHTML = l.blocks.map(b => {
      const meta = BLOCK_META[b.type] || BLOCK_META.remarque;
      let body = "";
      if(b.code) body += codeBlockHTML(b.code);
      if(b.table){
        body += `<div class="algo-truth"><table><thead>${b.table[0].map(h => `<th>${esc(h)}</th>`).join("")}</thead><tbody>${
          b.table.slice(1).map(row => `<tr>${row.map(c => `<td dir="ltr">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      }
      if(b.fr) body += `<p class="algo-fr" dir="ltr">${b.fr}</p>`;
      if(b.ar) body += `<p class="algo-ar">${b.ar}</p>`;
      if(b.items){
        body += b.items.map(it => `<div class="algo-err-item"><p class="algo-fr" dir="ltr">✗ ${it.fr}</p><p class="algo-ar">✓ ${it.ar}</p></div>`).join("");
      }
      return `<div class="algo-block ${meta.cls}"><span class="ab-tag">${meta.fr} · ${meta.ar}</span>${body}</div>`;
    }).join("");

    /* تمرين تفاعلي مصغّر (إن وُجد تمرين TD مرتبط بالشابتر) */
    const exo = (window.ALGO_EXOS || []).find(e => e.chap === l.chap);
    const exoHTML = exo ? `
      <div class="algo-block ex">
        <span class="ab-tag">Exercice interactif · تمرين</span>
        <p class="algo-fr" dir="ltr">${esc(exo.statementFr).replace(/\n/g, "<br>")}</p>
        <p class="algo-ar muted">المصدر: ${esc(exo.src)} — اكتب خوارزميتك في المحرّك ثم شغّلها، والحل المُتحقق منه في تبويب التمارين.</p>
        <button class="btn btn-soft" data-open-editor="${esc(encodeURIComponent(l.id))}">${ICON_PLAY} افتح المحرّك وجرب</button>
      </div>` : "";

    root.innerHTML = `
      <div class="algo-lesson">
        <div class="algo-lesson-head card">
          <button class="btn btn-ghost" data-go="#/path">← المسار</button>
          <div>
            <span class="algo-lsrc">${esc(ch.titleFr)} — ${esc(l.src)}</span>
            <h2 class="algo-h2">${esc(l.titleFr)}</h2>
            <p class="algo-ltitle-ar">${esc(l.titleAr)} · ${l.minutes} دقيقة تقريباً</p>
          </div>
        </div>
        <div class="algo-blocks">${blocksHTML}${exoHTML}</div>
        <div class="algo-quiz card" id="algo-quiz"></div>
      </div>`;

    $all("[data-try-code]", root).forEach(btn => {
      btn.addEventListener("click", () => {
        state.editorCode = decodeURIComponent(btn.dataset.tryCode);
        saveState(state);
        go("#/editor");
      });
    });
    const ob = $("[data-open-editor]", root);
    if(ob) ob.addEventListener("click", () => go("#/editor"));

    renderMiniQuiz($("#algo-quiz", root), l, ls, idx);
  }

  /* --- QCM مصغّر للدرس: 4 أسئلة، النجاح ≥ 70% (3/4) --- */
  function renderMiniQuiz(box, l, ls, idx){
    const questions = l.quiz.map(q => ({ q: q.q, choices: shuffle(q.choices.map((c, i) => ({ t: c, ok: i === q.answer }))), explainAr: q.explainAr, src: q.src }));
    let qi = 0, score = 0, wrong = [];

    function show(){
      if(qi >= questions.length){ finish(); return; }
      const q = questions[qi];
      box.innerHTML = `
        <div class="aq-head"><b>QCM الدرس — ${qi + 1} / ${questions.length}</b><span class="muted">النجاح: 70% على الأقل</span></div>
        <p class="aq-q" dir="ltr">${esc(q.q)}</p>
        <div class="aq-choices">${q.choices.map((c, i) => `<button class="aq-choice" data-i="${i}" dir="ltr">${esc(c.t)}</button>`).join("")}</div>
        <div class="aq-explain" id="aq-explain" hidden></div>
        <div class="aq-actions"><button class="btn btn-primary" id="aq-next" hidden>${qi + 1 < questions.length ? "السؤال التالي" : "إنهاء"}</button></div>`;
      $all(".aq-choice", box).forEach(btn => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.i, 10);
          const ok = q.choices[i].ok;
          if(ok) score++;
          else wrong.push(q);
          $all(".aq-choice", box).forEach((b2, j) => {
            b2.disabled = true;
            if(q.choices[j].ok) b2.classList.add("good");
            if(j === i && !ok) b2.classList.add("bad");
          });
          const ex = $("#aq-explain", box);
          ex.hidden = false;
          ex.innerHTML = (ok ? '<span class="good-txt">أحسنت!</span> ' : '<span class="bad-txt">خطأ — </span> ')
            + esc(q.explainAr) + '<span class="aq-src">المصدر: ' + esc(q.src) + '</span>';
          $("#aq-next", box).hidden = false;
        });
      });
      $("#aq-next", box).addEventListener("click", () => { qi++; show(); });
    }

    function finish(){
      const ratio = score / questions.length;
      const passed = ratio >= ALGO_COURSE.quizPassRatio;
      const prev = state.lessons[l.id] || {};
      const best = Math.max(prev.best || 0, ratio);
      if(passed && !prev.done) addXp(20 + (ratio === 1 ? 10 : 0));
      state.lessons[l.id] = { done: prev.done || passed, best: best };
      saveState(state);

      box.innerHTML = `
        <div class="aq-result ${passed ? "pass" : "nopass"}">
          <span class="aqr-emoji">${passed ? "🎉" : "💪"}</span>
          <b>${score} / ${questions.length}</b>
          <p>${passed ? "أكملت الدرس بنجاح — فُتح الدرس التالي!" : "تحتاج 70% على الأقل (3 من 4) لفتح الدرس التالي. راجع الشرح وحاول مرة أخرى."}</p>
          <div class="aqr-actions">
            <button class="btn btn-soft" id="aq-retry">إعادة الاختبار</button>
            ${passed ? `<button class="btn btn-primary" data-go="#/path">إلى المسار</button>` : `<button class="btn btn-soft" data-go="#/lesson/${l.id}">إعادة الدرس</button>`}
          </div>
        </div>`;
      $("#aq-retry", box).addEventListener("click", () => { qi = 0; score = 0; wrong = []; show(); });
      $all("[data-go]", box).forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
    }

    show();
  }

  /* ================= الشاشة 4: المحرّك ================= */

  let edStepper = null;
  let edRunner = null;

  function renderEditor(root){
    const code = state.editorCode || "";
    root.innerHTML = `
      <div class="algo-editor">
        <div class="algo-ed-head card">
          <h2 class="algo-h2">محرّك الخوارزميات (pseudo-code)</h2>
          <p class="muted">اكتب خوارزميتك كما في المقرر: Algorithme / Variable / Début / Fin — التشكيل غير إجباري. الحد الأقصى للتنفيذ: ${AE.MAX_STEPS_DEFAULT} خطوة.</p>
        </div>
        <div class="algo-ed-grid">
          <div class="algo-ed-left">
            <div class="algo-code-wrap">
              <div class="algo-gutter" id="ed-gutter" dir="ltr"></div>
              <textarea id="ed-code" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off"
                placeholder="Algorithme Exemple&#10;Variable x : Entier&#10;Début&#10;   x ← 3&#10;   Ecrire('x = ', x)&#10;Fin"></textarea>
            </div>
            <div class="algo-ed-actions">
              <button class="btn btn-primary" id="ed-run">${ICON_PLAY} تشغيل</button>
              <button class="btn btn-soft" id="ed-step">خطوة بخطوة</button>
              <button class="btn btn-ghost" id="ed-reset">تصفير</button>
              <span class="algo-ed-note">المدخلات (Lire) تُطلب منك عند الحاجة</span>
            </div>
            <div class="algo-io">
              <div class="algo-out-wrap">
                <b>المخرجات (Ecrire)</b>
                <pre id="ed-out" dir="ltr" class="algo-out"></pre>
              </div>
            </div>
            <div class="algo-input-row" id="ed-input-row" hidden>
              <label for="ed-input">Lire — أدخل قيمة لـ <b id="ed-input-var"></b>:</label>
              <input id="ed-input" type="text" autocomplete="off">
              <button class="btn btn-primary" id="ed-input-ok">موافق</button>
            </div>
            <div class="algo-error" id="ed-error" hidden></div>
          </div>
          <div class="algo-ed-right">
            <div class="algo-vars card">
              <b>جدول المتغيرات</b>
              <table id="ed-vars"><tbody><tr><td class="muted">شغّل الخوارزمية لرؤية القيم</td></tr></tbody></table>
            </div>
            <div class="algo-flow card">
              <b>Organigramme — مخطط التدفق</b>
              <div id="ed-flow"></div>
            </div>
          </div>
        </div>
      </div>`;

    const ta = $("#ed-code", root);
    ta.value = code;
    updateGutter();
    ta.addEventListener("input", () => {
      state.editorCode = ta.value;
      saveState(state);
      updateGutter();
    });
    ta.addEventListener("scroll", () => {
      const g = $("#ed-gutter", root);
      g.scrollTop = ta.scrollTop;
    });

    function updateGutter(){
      const n = ta.value.split("\n").length;
      $("#ed-gutter", root).innerHTML = Array.from({ length: n }, (_, i) => `<div>${i + 1}</div>`).join("");
    }

    function setError(err){
      const el = $("#ed-error", root);
      if(!err){ el.hidden = true; el.textContent = ""; return; }
      el.hidden = false;
      el.innerHTML = (err.line ? '<b>السطر ' + err.line + ':</b> ' : "") + esc(err.msg);
    }

    function showVars(vars){
      const tbl = $("#ed-vars tbody", root);
      const vKeys = Object.keys(vars.vars);
      const cKeys = Object.keys(vars.consts);
      if(!vKeys.length && !cKeys.length){
        tbl.innerHTML = '<tr><td class="muted">لا توجد متغيرات مُصرّحة</td></tr>';
        return;
      }
      tbl.innerHTML =
        cKeys.map(k => {
          const c = vars.consts[k];
          return `<tr><td dir="ltr">${esc(c.name)}</td><td class="muted">ثابت</td><td dir="ltr">${esc(AE.fmt(c.value))}</td></tr>`;
        }).join("") +
        vKeys.map(k => {
          const v = vars.vars[k];
          const val = v.value === undefined ? "—" : AE.fmt(v.value);
          return `<tr><td dir="ltr">${esc(v.name)}</td><td class="muted">${esc(v.type)}</td><td dir="ltr">${esc(val)}</td></tr>`;
        }).join("");
    }

    function renderFlow(highlightStmtId, highlightLine){
      const res = AE.flowchart(ta.value);
      const box = $("#ed-flow", root);
      if(!res.ok){
        box.innerHTML = '<p class="muted">أصلح خطأ الصيغة لرؤية المخطط — ' + esc(res.error.msg) + '</p>';
        return;
      }
      const W = res.W, H = res.H;
      const minX = Math.min.apply(null, res.nodes.map(n => n.x));
      const maxX = Math.max.apply(null, res.nodes.map(n => n.x));
      const maxY = Math.max.apply(null, res.nodes.map(n => n.y));
      const ox = 30 - minX * 260, oy = 20;
      const width = (maxX - minX) * 260 + W + 60;
      const height = (maxY + 1) * (H + 24) + 40;
      const byId = {}; res.nodes.forEach(n => byId[n.id] = n);
      const shapes = res.nodes.map(n => {
        const x = n.x * 260 + ox, y = n.y * (H + 24) + oy;
        n._cx = x + W / 2; n._cy = y + H / 2;
        const hl = (n.stmtId && highlightStmtId === n.stmtId) || (!n.stmtId && highlightLine && n.line === highlightLine);
        const cls = "fc-" + n.kind + (hl ? " fc-active" : "");
        if(n.kind === "start" || n.kind === "end"){
          return `<rect class="${cls}" x="${x + 30}" y="${y}" width="${W - 60}" height="${H}" rx="${H / 2}"/><text x="${n._cx}" y="${n._cy}" class="fc-t">${esc(n.text)}</text>`;
        }
        if(n.kind === "cond"){
          return `<polygon class="${cls}" points="${n._cx},${y} ${x + W},${n._cy} ${n._cx},${y + H} ${x},${n._cy}"/>` +
                 `<text x="${n._cx}" y="${n._cy}" class="fc-t">${esc(n.text.slice(0, 26))}</text>`;
        }
        if(n.kind === "case"){
          return `<polygon class="${cls}" points="${x + 18},${y} ${x + W - 18},${y} ${x + W},${n._cy} ${x + W - 18},${y + H} ${x + 18},${y + H} ${x},${n._cy}"/>` +
                 `<text x="${n._cx}" y="${n._cy}" class="fc-t">${esc(n.text.slice(0, 24))}</text>`;
        }
        if(n.kind === "io"){
          return `<polygon class="${cls}" points="${x + 14},${y} ${x + W},${y} ${x + W - 14},${y + H} ${x},${y + H}"/>` +
                 `<text x="${n._cx}" y="${n._cy}" class="fc-t">${esc(n.text.slice(0, 24))}</text>`;
        }
        if(n.kind === "merge"){
          return `<circle class="${cls}" cx="${n._cx}" cy="${n._cy}" r="8"/>`;
        }
        if(n.kind === "back"){
          return "";
        }
        return `<rect class="${cls}" x="${x}" y="${y}" width="${W}" height="${H}" rx="8"/><text x="${n._cx}" y="${n._cy}" class="fc-t">${esc(n.text.slice(0, 26))}</text>`;
      }).join("");
      const arrows = res.edges.map(e => {
        const a = byId[e.from], b = byId[e.to];
        if(!a || !b || a.kind === "back" || b.kind === "back") return "";
        let path;
        const loopBack = b.y <= a.y;
        if(loopBack){
          const bx = Math.max(a._cx, b._cx) + 46;
          path = `M ${a._cx} ${a._cy} L ${bx} ${a._cy} L ${bx} ${b._cy} L ${b._cx + W / 2} ${b._cy}`;
        } else {
          path = `M ${a._cx} ${a._cy} L ${b._cx} ${b._y0 !== undefined ? b._y0 : b._cy}`;
        }
        const lx = (a._cx + b._cx) / 2, ly = (a._cy + b._cy) / 2;
        return `<path class="fc-e" d="${path}"/>${e.label ? `<text class="fc-l" x="${lx}" y="${ly - 4}" dir="ltr">${esc(e.label)}</text>` : ""}`;
      }).join("");
      box.innerHTML = `<svg viewBox="0 0 ${width} ${height}" class="fc-svg" role="img" aria-label="مخطط تدفق الخوارزمية">${arrows}${shapes}</svg>`;
    }

    function addOut(lines){
      $("#ed-out", root).textContent += (lines || []).join("\n") + ((lines && lines.length) ? "\n" : "");
    }

    function finishRun(status){
      if(status === "ok") showToast("اكتمل التنفيذ ✓");
    }

    function runAll(){
      resetOutputs();
      edStepper = null;
      edRunner = null;
      const r = AE.run(ta.value, { inputs: collectInputs() });
      addOut(r.output || []);
      if(r.parseError || r.runError){
        setError(r.parseError || r.runError);
        renderFlow(null, (r.parseError || r.runError).line);
        return;
      }
      setError(null);
      showVars(r.vars);
      renderFlow(null, null);
      finishRun("ok");
    }

    let pendingQueue = [];
    function collectInputs(){
      const q = pendingQueue.slice();
      pendingQueue = [];
      return q;
    }

    function resetOutputs(){
      $("#ed-out", root).textContent = "";
      setError(null);
      showVars({ consts: {}, vars: {} });
      renderFlow(null, null);
    }

    /* الخطوة بخطوة */
    function startStep(){
      resetOutputs();
      try{
        edStepper = new AE.Stepper(ta.value, {});
      }catch(e){
        setError(AE.parse ? { line: 0, msg: e.message } : { line: 0, msg: e.message });
        edStepper = null;
        return;
      }
      stepOnce();
    }

    function stepOnce(){
      if(!edStepper) return;
      const r = edStepper.step();
      if(r === null){
        if(edStepper.error){ setError(edStepper.error); edStepper = null; return; }
        showToast("انتهت الخطوات — الخوارزمية اكتملت ✓");
        edStepper = null;
        return;
      }
      if(r.waiting){
        showVars(r.evt.vars || edStepper.it.snapshotVars());
        askInput(r.waiting.name, () => stepOnce());
        return;
      }
      const evt = r.evt;
      showVars(evt.vars);
      if(evt.outputLen > 0){
        const out = edStepper.it.output;
        $("#ed-out", root).textContent = out.join("\n") + "\n";
      }
      renderFlow(evt.id, evt.line);
      highlightCodeLine(evt.line);
    }

    function highlightCodeLine(line){
      const g = $("#ed-gutter", root);
      $all("div", g).forEach((d, i) => d.classList.toggle("hl", i + 1 === line));
    }

    function askInput(varName, cb){
      const row = $("#ed-input-row", root);
      row.hidden = false;
      $("#ed-input-var", root).textContent = varName;
      const inp = $("#ed-input", root);
      inp.value = "";
      inp.focus();
      const ok = $("#ed-input-ok", root);
      function submit(){
        row.hidden = true;
        ok.removeEventListener("click", submit);
        inp.removeEventListener("keydown", onKey);
        if(edStepper) edStepper.provide(inp.value);
        if(edRunner && edRunner.waiting){ edRunner.interpreter.pendingValue = inp.value; edRunner.interpreter.waiting = null; resumeRunner(cb); return; }
        cb();
      }
      function onKey(e){ if(e.key === "Enter") submit(); }
      ok.addEventListener("click", submit);
      inp.addEventListener("keydown", onKey);
    }

    function resumeRunner(cb){
      const it = edRunner.interpreter;
      try{
        let r = it.gen.next();
        while(!r.done){
          if(it.waiting){ edRunner = { interpreter: it, waiting: true }; askInput(it.waiting.name, () => resumeRunner(cb)); return; }
          r = it.gen.next();
        }
        addOut(it.output.slice(edRunner.shown || 0));
        edRunner.shown = it.output.length;
        showVars(it.snapshotVars());
        edRunner = null;
        finishRun("ok");
        if(cb) cb();
      }catch(e){
        setError(e.algo ? { line: e.line, msg: e.msg } : { line: 0, msg: e.message });
        edRunner = null;
      }
    }

    /* تشغيل تفاعلي: عند الانتظار نطلب القيمة من المستخدم */
    function runInteractive(){
      resetOutputs();
      edStepper = null;
      const r = AE.run(ta.value, { inputs: [] });
      addOut(r.output || []);
      edRunner = { interpreter: r.interpreter, waiting: !!(r.paused), shown: (r.output || []).length };
      if(r.parseError || r.runError){
        setError(r.parseError || r.runError);
        renderFlow(null, (r.parseError || r.runError).line);
        return;
      }
      showVars(r.vars);
      renderFlow(null, null);
      if(r.paused){
        askInput(r.waiting.name, () => {});
      } else {
        finishRun("ok");
      }
    }

    $("#ed-run", root).addEventListener("click", runInteractive);
    $("#ed-step", root).addEventListener("click", startStep);
    $("#ed-reset", root).addEventListener("click", () => { resetOutputs(); edStepper = null; edRunner = null; highlightCodeLine(0); });
    renderFlow(null, null);
  }

  /* ================= الشاشة 5: التمارين ================= */

  function renderExos(root){
    const exos = window.ALGO_EXOS || [];
    const chapters = ALGO_COURSE.chapters;
    root.innerHTML = `
      <div class="algo-exos">
        <div class="algo-ed-head card">
          <h2 class="algo-h2">تمارين TD مصححة</h2>
          <p class="muted">النصوص بالفرنسية كما في السلاسل — الحلول مُتحقّق منها بتشغيلها على محرّك الموقع نفسه. حاول أن تحل قبل كشف الحل.</p>
        </div>
        ${chapters.map(ch => {
          const list = exos.filter(e => e.chap === ch.id);
          if(!list.length) return "";
          return `
            <h3 class="algo-chap-head"><span class="algo-chap-num">${ch.num}</span><div><b>${esc(ch.titleFr)}</b><span>${esc(ch.titleAr)}</span></div></h3>
            ${list.map((e, i) => `
              <div class="algo-exo card">
                <div class="ax-head"><span class="ax-src">${esc(e.src)}</span><b>Exercice ${i + 1}</b></div>
                <p class="algo-fr" dir="ltr">${esc(e.statementFr).replace(/\n/g, "<br>")}</p>
                <div class="ax-actions">
                  <button class="btn btn-soft" data-sol="${e.id}">كشف الحل خطوة بخطوة</button>
                  <button class="btn btn-ghost" data-try="${e.id}">${ICON_PLAY} اكتب خوارزميتك في المحرّك</button>
                </div>
                <div class="ax-sol" id="sol-${e.id}" hidden>
                  <p class="algo-ar">${esc(e.solutionAr)}</p>
                  ${codeBlockHTML(e.solutionCode)}
                  <p class="muted ax-verify">✓ تم تشغيل هذا الحل على المحرّك والناتج مطابق — جرّب نفس المدخلات.</p>
                </div>
              </div>`).join("")}`;
        }).join("")}
      </div>`;

    $all("[data-sol]", root).forEach(b => {
      b.addEventListener("click", () => {
        const sol = $("#sol-" + b.dataset.sol, root);
        sol.hidden = !sol.hidden;
        b.textContent = sol.hidden ? "كشف الحل خطوة بخطوة" : "إخفاء الحل";
      });
    });
    $all("[data-try]", root).forEach(b => {
      b.addEventListener("click", () => {
        const e = exos.find(x => x.id === b.dataset.try);
        state.editorCode = e.solutionCode;
        saveState(state);
        go("#/editor");
      });
    });
  }

  /* ================= الشاشة 6: QCM الشابتر ================= */

  function renderQCM(root, chapId){
    const bank = (window.ALGO_QCM || {})[chapId] || [];
    const ch = getAlgoChapter(chapId);
    if(!ch || !bank.length){ go("#/path"); return; }
    const bestKey = chapId;
    const best = state.qcmBest[bestKey] || 0;

    let questions = shuffle(bank).map(q => ({ q: q.q, choices: shuffle(q.choices.map((c, i) => ({ t: c, ok: i === q.answer }))), explainAr: q.explainAr, src: q.src }));
    let qi = 0, score = 0, wrong = [];

    root.innerHTML = `
      <div class="algo-qcm card" id="algo-qcm-box">
        <div class="aq-head"><h2 class="algo-h2">QCM — ${esc(ch.titleFr)}</h2><span class="muted">أفضل نتيجة محفوظة: ${Math.round(best * 100)}%</span></div>
        <div id="aq-zone"></div>
      </div>`;

    const zone = $("#aq-zone", root);

    function show(){
      if(qi >= questions.length){ finish(); return; }
      const q = questions[qi];
      zone.innerHTML = `
        <p class="aq-counter">${qi + 1} / ${questions.length}</p>
        <p class="aq-q" dir="ltr">${esc(q.q)}</p>
        <div class="aq-choices">${q.choices.map((c, i) => `<button class="aq-choice" data-i="${i}" dir="ltr">${esc(c.t)}</button>`).join("")}</div>
        <div class="aq-explain" id="aq-explain" hidden></div>
        <div class="aq-actions"><button class="btn btn-primary" id="aq-next" hidden>${qi + 1 < questions.length ? "التالي" : "النتيجة"}</button></div>`;
      $all(".aq-choice", zone).forEach(btn => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.i, 10);
          const ok = q.choices[i].ok;
          if(ok) score++; else wrong.push(q);
          $all(".aq-choice", zone).forEach((b2, j) => {
            b2.disabled = true;
            if(q.choices[j].ok) b2.classList.add("good");
            if(j === i && !ok) b2.classList.add("bad");
          });
          const ex = $("#aq-explain", zone);
          ex.hidden = false;
          ex.innerHTML = (ok ? '<span class="good-txt">صحيح!</span> ' : '<span class="bad-txt">خطأ — </span> ') + esc(q.explainAr) + '<span class="aq-src">المصدر: ' + esc(q.src) + '</span>';
          $("#aq-next", zone).hidden = false;
        });
      });
      $("#aq-next", zone).addEventListener("click", () => { qi++; show(); });
    }

    function finish(){
      const ratio = score / questions.length;
      state.qcmBest[bestKey] = Math.max(best, ratio);
      addXp(Math.round(ratio * 10));
      zone.innerHTML = `
        <div class="aq-result ${ratio >= ALGO_COURSE.quizPassRatio ? "pass" : "nopass"}">
          <span class="aqr-emoji">${ratio >= 0.7 ? "🏆" : "💪"}</span>
          <b>${score} / ${questions.length} — ${Math.round(ratio * 100)}%</b>
          <p>أفضل نتيجة محفوظة لهذا الشابتر: ${Math.round(state.qcmBest[bestKey] * 100)}%</p>
          <div class="aqr-actions">
            <button class="btn btn-soft" id="aq-retry-all">إعادة كل الأسئلة</button>
            ${wrong.length ? '<button class="btn btn-primary" id="aq-retry-wrong">إعادة الأسئلة الخاطئة فقط (' + wrong.length + ')</button>' : ""}
            <button class="btn btn-ghost" data-go="#/path">إلى المسار</button>
          </div>
        </div>`;
      $("#aq-retry-all", zone).addEventListener("click", () => { qi = 0; score = 0; wrong = []; questions = shuffle(bank).map(q => ({ q: q.q, choices: shuffle(q.choices.map((c, i) => ({ t: c, ok: i === q.answer }))), explainAr: q.explainAr, src: q.src })); show(); });
      const rw = $("#aq-retry-wrong", zone);
      if(rw) rw.addEventListener("click", () => { questions = shuffle(wrong); qi = 0; score = 0; wrong = []; show(); });
      $all("[data-go]", zone).forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
    }

    show();
  }

  /* ================= الشاشة 7: البطاقات ================= */

  const SRS_STEPS = [1, 2, 4, 8, 16]; /* أيام */

  function renderCards(root){
    const cards = window.ALGO_FLASHCARDS || [];
    const srs = state.cards;
    const due = (c) => {
      const s = srs[c.front];
      if(!s) return true;
      return (Date.now() - s.last) >= SRS_STEPS[Math.min(s.box, SRS_STEPS.length - 1)] * 86400000;
    };
    const queue = cards.filter(due);
    let cur = null, flipped = false;

    function show(){
      if(!queue.length){
        root.innerHTML = `
          <div class="algo-cards card">
            <h2 class="algo-h2">بطاقات المراجعة</h2>
            <div class="aq-result pass"><span class="aqr-emoji">🌟</span><b>لا بطاقات مستحقة الآن!</b>
            <p>كل البطاقات في مواعيدها حسب التكرار المتباعد. عد لاحقاً أو راجعها قسراً.</p>
            <button class="btn btn-soft" id="ac-force">مراجعة كل البطاقات الآن (${cards.length})</button></div>
          </div>`;
        $("#ac-force", root).addEventListener("click", () => { queue.push.apply(queue, shuffle(cards)); show(); });
        return;
      }
      cur = queue[0];
      flipped = false;
      const st = srs[cur.front];
      root.innerHTML = `
        <div class="algo-cards card">
          <div class="aq-head"><h2 class="algo-h2">بطاقات المراجعة</h2><span class="muted">متبقي في الجلسة: ${queue.length} — مستوى البطاقة: ${st ? st.box + 1 : 1}</span></div>
          <div class="ac-flip-wrap"><div class="ac-flip ${flipped ? "flipped" : ""}" id="ac-flip" role="button" tabindex="0">
            <div class="ac-face front"><span class="ac-f-fr" dir="ltr">${esc(cur.front)}</span><span class="ac-f-hint">انقر لقلب البطاقة</span></div>
            <div class="ac-face back">
              <span class="ac-f-fr" dir="ltr">${esc(cur.back)}</span>
              <span class="ac-f-ar">${esc(cur.ar)}</span>
            </div>
          </div></div>
          <div class="ac-actions" ${flipped ? "" : "hidden"}>
            <button class="btn btn-ghost" id="ac-no">لم أعرفها</button>
            <button class="btn btn-primary" id="ac-yes">عرفتها ✓</button>
          </div>
        </div>`;
      const flip = $("#ac-flip", root);
      function doFlip(){
        flipped = !flipped;
        flip.classList.toggle("flipped", flipped);
        $(".ac-actions", root).hidden = !flipped;
      }
      flip.addEventListener("click", doFlip);
      flip.addEventListener("keydown", (e) => { if(e.key === "Enter" || e.key === " ") doFlip(); });
      $("#ac-no", root).addEventListener("click", () => {
        srs[cur.front] = { box: 0, last: Date.now() };
        saveState(state);
        queue.shift();
        show();
      });
      $("#ac-yes", root).addEventListener("click", () => {
        const s = srs[cur.front] || { box: -1 };
        s.box = Math.min((s.box < 0 ? 0 : s.box) + 1, SRS_STEPS.length - 1);
        s.last = Date.now();
        srs[cur.front] = s;
        addXp(2);
        queue.shift();
        show();
      });
    }

    show();
  }

  /* ================= الشاشة 8: الفشيت ================= */

  function renderFiche(root){
    const f = window.ALGO_FICHE;
    root.innerHTML = `
      <div class="algo-fiche" id="algo-fiche-print">
        <div class="algo-fiche-head">
          <h2 class="algo-h2 hand">${esc(f.titleFr)}</h2>
          <p class="algo-fiche-ar">${esc(f.titleAr)} — ${esc(ALGO_COURSE.module)} · ${esc(ALGO_COURSE.teacher)}</p>
          <button class="btn btn-primary no-print" onclick="window.print()">🖨 طباعة الفشيت</button>
        </div>
        ${f.sections.map(s => `
          <div class="algo-fiche-sec">
            <h3><span dir="ltr">${esc(s.hFr)}</span><span class="ar">${esc(s.hAr)}</span></h3>
            ${s.items.map(it => `
              <div class="af-item">
                ${it.code ? `<pre class="af-code" dir="ltr">${esc(it.code)}</pre>` : ""}
                ${it.fr ? `<p class="algo-fr" dir="ltr">${esc(it.fr)}</p>` : ""}
                ${it.ar ? `<p class="algo-ar">${esc(it.ar)}</p>` : ""}
              </div>`).join("")}
          </div>`).join("")}
      </div>`;
  }

  /* ================= التوجيه والقوائم ================= */

  const NAV = [
    { h: "#/path",   fr: "Path",    ar: "المسار" },
    { h: "#/editor", fr: "Éditeur", ar: "المحرّك" },
    { h: "#/exos",   fr: "Exos",    ar: "تمارين" },
    { h: "#/qcm",    fr: "QCM",     ar: "اختبار" },
    { h: "#/cards",  fr: "Cards",   ar: "بطاقات" },
    { h: "#/fiche",  fr: "Fiche",   ar: "فشيت" },
  ];

  let currentHash = "#/spaces";
  let qcmChap = "algo1";

  function go(h){
    if(h === "#/qcm"){ h = "#/qcm/" + qcmChap; }
    location.hash = h;
  }

  function render(){
    const root = $("#algo-screen-root");
    if(!root) return;
    currentHash = location.hash || "#/spaces";
    root.innerHTML = "";
    edStepper = null; edRunner = null;

    /* تفعيل عنصر التنقل النشط */
    $all(".algo-tab").forEach(t => t.classList.toggle("active", currentHash.indexOf(t.dataset.h) === 0));

    if(currentHash === "#/spaces"){ renderSpaces(root); }
    else if(currentHash === "#/path"){ renderPath(root); }
    else if(currentHash.indexOf("#/lesson/") === 0){ renderLesson(root, currentHash.split("/")[2]); }
    else if(currentHash === "#/editor"){ renderEditor(root); }
    else if(currentHash === "#/exos"){ renderExos(root); }
    else if(currentHash.indexOf("#/qcm/") === 0){
      qcmChap = currentHash.split("/")[2] || "algo1";
      renderQCM(root, qcmChap);
    }
    else if(currentHash === "#/cards"){ renderCards(root); }
    else if(currentHash === "#/fiche"){ renderFiche(root); }
    else { renderSpaces(root); }

    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function buildNav(){
    const bar = $("#algo-nav");
    if(!bar) return;
    bar.innerHTML = `
      <a class="algo-tab" data-h="#/spaces" href="#/spaces"><span>المساحات</span><small>Spaces</small></a>` +
      NAV.map(n => `<a class="algo-tab" data-h="${n.h}" href="${n.h}"><span>${n.ar}</span><small>${n.fr}</small></a>`).join("");
  }

  function boot(){
    ensureState();
    buildNav();
    window.addEventListener("hashchange", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", boot);

  return {
    go: go,
    render: render,
    state: () => state,
  };
})();
