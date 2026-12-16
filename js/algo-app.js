/* ==========================================================================
   algo-app.js — قارئ مسار الخوارزميات والبرمجة بلغة C
   --------------------------------------------------------------------------
   تصميم جديد بسيط وثابت:
     1) واجهة الاختيار (hub): شابتران مفتوحان + فضاء Langage C مقفول.
     2) عرض الشابتر: فقرات الدرس (فرنسي + شرح عربي) من ملف الملخص الرسمي،
        فشيت المراجعة، تمارين مصححة (إظهار الحل)، وQCM تفاعلي.
   لا يوجد أي محرر أكواد تفاعلي ولا مفسّر: الأكواد تُعرض للقراءة فقط.
   المصدر: js/algo-data.js (المحتوى حصرياً من ملخصات الموقع في assets/pdf).
   ========================================================================== */

"use strict";

(function(){

  /* ---------- أدوات ---------- */
  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function el(id){ return document.getElementById(id); }

  const state = { view: "hub", chap: null };

  function currentChap(){
    return ALGO_COURSE.chapters.find(c => c.id === state.chap) || null;
  }

  /* ---------- قراءة الرابط ---------- */
  function readUrlParams(){
    const params = new URLSearchParams(location.search);
    const view = params.get("view");
    const chap = params.get("chap");
    const chapExists = !!(chap && ALGO_COURSE.chapters.some(c => c.id === chap));
    if(view === "chapter" && chapExists){
      state.view = "chapter"; state.chap = chap;
    }else{
      state.view = "hub"; state.chap = null;
    }
  }

  function pushUrl(){
    const url = (state.view === "chapter")
      ? "algo.html?view=chapter&chap=" + encodeURIComponent(state.chap)
      : "algo.html";
    history.replaceState(null, "", url);
  }

  /* ---------- نافذة طلب فتح فضاء Langage C ---------- */
  function openAlgoCModal(){
    const cfg = (typeof CONFIG !== "undefined" && CONFIG.locks && CONFIG.locks.algoC) || { locked: true };
    if(!cfg.locked) return;
    const waHref = (typeof whatsappLink === "function" && typeof algoCUnlockMsg === "function")
      ? whatsappLink(algoCUnlockMsg()) : "#";
    const root = el("algo-app");
    if(!root || el("algo-c-modal")) return;

    root.insertAdjacentHTML("beforeend", `
      <div class="lock-backdrop show" id="algo-c-backdrop" role="dialog" aria-modal="true" aria-label="فضاء Langage C مقفل">
        <div class="lock-modal" id="algo-c-modal">
          <span class="lock-ico">${ICON_LOCK}</span>
          <h3>فضاء Langage C مقفل</h3>
          <p class="lock-p">هذا الفضاء يُفتح بعد نشر ملخصه الرسمي. يمكنك طلب فتحه أو الإشعار عند توفره عبر واتساب.</p>
          <a class="btn btn-primary btn-big" href="${esc(waHref)}" target="_blank" rel="noopener">اطلب فتحه على واتساب</a>
          <button class="btn btn-ghost lock-close" id="algo-c-close" type="button">إغلاق</button>
        </div>
      </div>`);

    const close = () => {
      const b = el("algo-c-backdrop");
      if(b) b.remove();
    };
    el("algo-c-close").addEventListener("click", close);
    el("algo-c-backdrop").addEventListener("click", (e) => {
      if(e.target.id === "algo-c-backdrop") close();
    });
  }

  /* ---------- عرض البلوكات ---------- */
  function blockHTML(b){
    if(b.t === "p"){
      return `<div class="al-block"><p class="al-fr" dir="ltr">${esc(b.fr)}</p>${b.ar ? `<p class="al-ar">${esc(b.ar)}</p>` : ""}</div>`;
    }
    if(b.t === "code"){
      return `<div class="al-block al-code-wrap"><span class="al-code-title">${esc(b.title || "Algorithme")}</span><pre class="al-code" dir="ltr">${esc(b.code)}</pre></div>`;
    }
    if(b.t === "note"){
      return `<div class="al-block al-note"><span class="al-tag">شرح بالعربية</span><p>${esc(b.ar)}</p></div>`;
    }
    if(b.t === "warn"){
      return `<div class="al-block al-warn"><span class="al-tag">${esc(b.title || "تنبيه")}</span><p>${esc(b.ar)}</p></div>`;
    }
    if(b.t === "table"){
      const head = (b.head || []).map(h => `<th>${esc(h)}</th>`).join("");
      const rows = (b.rows || []).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
      return `<div class="al-block al-table-wrap"><table class="al-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    if(b.t === "mem"){
      const steps = (b.steps || []).map(s =>
        `<div class="al-mem-step"><span class="al-mem-op" dir="ltr">${esc(s.op)}</span><span class="al-mem-state" dir="ltr">${esc(s.state)}</span></div>`).join("");
      return `<div class="al-block al-mem"><span class="al-tag">${esc(b.title || "État mémoire")}</span>${steps}</div>`;
    }
    return "";
  }

  /* ---------- QCM ---------- */
  function qcmHTML(chap){
    const items = (chap.qcm || []).map((q, qi) => {
      const choices = q.choices.map((c, ci) =>
        `<button type="button" class="al-qcm-choice" data-q="${qi}" data-c="${ci}">${esc(c)}</button>`).join("");
      return `<div class="al-qcm-item" data-q="${qi}">
          <p class="al-qcm-q" dir="ltr">${esc(q.qFr)}</p>
          <div class="al-qcm-choices">${choices}</div>
          <p class="al-qcm-explain" hidden>${esc(q.ar)}</p>
        </div>`;
    }).join("");
    return `<section class="al-qcm" id="algo-qcm">
        <h3 class="al-sec-title">QCM — اختبار سريع <span class="al-sec-ar">${esc(chap.titleAr)}</span></h3>
        ${items}
      </section>`;
  }

  function bindQCM(chap){
    const root = el("algo-chapter-view");
    if(!root) return;
    root.querySelectorAll(".al-qcm-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".al-qcm-item");
        if(item.classList.contains("answered")) return;
        const qi = Number(btn.dataset.q), ci = Number(btn.dataset.c);
        const q = chap.qcm[qi];
        item.classList.add("answered");
        item.querySelectorAll(".al-qcm-choice").forEach((b, i) => {
          b.disabled = true;
          if(i === q.correct) b.classList.add("is-correct");
        });
        if(ci !== q.correct) btn.classList.add("is-wrong");
        const ex = item.querySelector(".al-qcm-explain");
        if(ex) ex.hidden = false;
      });
    });
  }

  /* ---------- عرض الشابتر ---------- */
  function chapterHTML(chap){
    const lessons = (chap.lessons || []).map(l => `
      <article class="al-lesson" id="lesson-${esc(l.id)}">
        <h3 class="al-lesson-title">${esc(l.titleFr)} <span class="al-lesson-ar">${esc(l.titleAr)}</span></h3>
        ${(l.blocks || []).map(blockHTML).join("")}
      </article>`).join("");

    const fiche = chap.fiche ? `
      <section class="al-fiche" id="algo-fiche">
        <h3 class="al-sec-title">${esc(chap.fiche.titleFr)} <span class="al-sec-ar">${esc(chap.fiche.titleAr)}</span></h3>
        ${(chap.fiche.items || []).map(it => `
          <div class="al-fiche-item">
            <p class="al-fr" dir="ltr">${esc(it.fr)}</p>
            <p class="al-ar">${esc(it.ar)}</p>
          </div>`).join("")}
      </section>` : "";

    const exercices = (chap.exercices || []).map(ex => `
      <div class="al-ex" id="ex-${esc(ex.id)}">
        <div class="al-ex-head"><span class="al-ex-tag">${esc(ex.tag)}</span><b dir="ltr">${esc(ex.titleFr)}</b></div>
        <p class="al-fr" dir="ltr">${esc(ex.statementFr)}</p>
        ${ex.code ? `<pre class="al-code" dir="ltr">${esc(ex.code)}</pre>` : ""}
        ${ex.solutionCode ? `<button type="button" class="btn btn-soft al-show-sol" data-ex="${esc(ex.id)}">أظهر الحل</button>
          <pre class="al-code al-solution" dir="ltr" hidden>${esc(ex.solutionCode)}</pre>` : ""}
        <div class="al-note al-explain" hidden><span class="al-tag">شرح بالعربية</span><p>${esc(ex.explainAr)}</p></div>
      </div>`).join("");

    return `
      <div class="algo-header-card al-header">
        <button type="button" class="algo-back-btn" id="algo-back">← كل الشوابتر</button>
        <h1 class="al-chap-title">${esc(chap.titleFr)}</h1>
        <p class="al-chap-sub">${esc(chap.titleAr)} — ${esc(chap.subtitleAr || "")}</p>
        ${chap.pdfReady && chap.pdf ? `<a class="btn btn-primary al-pdf-btn" id="algo-pdf-dl" href="${esc(chap.pdf)}" download>تحميل ملخص الشابتر PDF</a>` : ""}
        <span class="al-source">${esc(ALGO_COURSE.sourceNoteAr || "")}</span>
      </div>
      <div id="algo-chapter-view">
        ${lessons}
        ${fiche}
        <section class="al-exos" id="algo-exercices">
          <h3 class="al-sec-title">Exercices corrigés <span class="al-sec-ar">تمارين مصححة</span></h3>
          ${exercices}
        </section>
        ${qcmHTML(chap)}
      </div>`;
  }

  function bindChapter(chap){
    const back = el("algo-back");
    if(back) back.addEventListener("click", () => { state.view = "hub"; render(); });
    const root = el("algo-chapter-view");
    if(root){
      root.querySelectorAll(".al-show-sol").forEach(btn => {
        btn.addEventListener("click", () => {
          const ex = btn.closest(".al-ex");
          const sol = ex.querySelector(".al-solution");
          const explain = ex.querySelector(".al-explain");
          if(sol) sol.hidden = !sol.hidden;
          if(explain) explain.hidden = !explain.hidden;
          btn.textContent = sol && !sol.hidden ? "إخفاء الحل" : "أظهر الحل";
        });
      });
    }
    bindQCM(chap);
  }

  /* ---------- واجهة الاختيار (hub) ---------- */
  function hubHTML(){
    const chapters = ALGO_COURSE.chapters.map(c => `
      <button type="button" class="al-hub-chap" data-chap="${esc(c.id)}">
        <span class="al-hub-num">Chapitre ${c.num}</span>
        <span class="al-hub-fr">${esc(c.titleFr)}</span>
        <span class="al-hub-ar">${esc(c.titleAr)}</span>
        <span class="al-hub-open">مفتوح — اضغط للدخول ←</span>
      </button>`).join("");

    return `
      <section class="hub-stage">
        <h1 class="hub-title">الخوارزميات والبرمجة</h1>
        <p class="hub-sub" dir="ltr">${esc(ALGO_COURSE.titleFr)} — ${esc(ALGO_COURSE.module || "")}</p>
        <p class="al-hub-note">${esc(ALGO_COURSE.sourceNoteAr || "")}</p>
        <div class="al-hub-list">
          ${chapters}
          <button type="button" class="al-hub-chap is-locked" id="algo-langage-c-btn">
            <span class="al-hub-num">Langage C</span>
            <span class="al-hub-fr">Programmation en C</span>
            <span class="al-hub-ar">البرمجة بلغة C</span>
            <span class="al-hub-locked">${ICON_LOCK} مقفل — حتى نشر ملخصه الرسمي</span>
          </button>
        </div>
      </section>`;
  }

  function bindHub(){
    const root = el("algo-app");
    if(!root) return;
    root.querySelectorAll(".al-hub-chap[data-chap]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.view = "chapter"; state.chap = btn.dataset.chap; render();
      });
    });
    const cBtn = el("algo-langage-c-btn");
    if(cBtn) cBtn.addEventListener("click", openAlgoCModal);
  }

  /* ---------- الرسم ---------- */
  function render(){
    const root = el("algo-app");
    if(!root) return;
    if(state.view === "chapter"){
      const chap = currentChap();
      if(!chap){ state.view = "hub"; }
      else{
        root.innerHTML = chapterHTML(chap);
        bindChapter(chap);
        pushUrl();
        window.scrollTo({ top: 0 });
        return;
      }
    }
    root.innerHTML = hubHTML();
    bindHub();
    pushUrl();
  }

  /* ---------- الإقلاع ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    readUrlParams();
    render();
  });

})();
