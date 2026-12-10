/* ==========================================================================
   home.js — منطق الصفحة الرئيسية:
     1) شاشة الدخول بالاسم (Uness — ما اسمك؟ — ابدأ)
     2) حركة الترحيب «مرحباً [الاسم]» ثم الانتقال التلقائي للدروس (~2 ثانية)
     3) للزائر العائد: «مرحباً بعودتك [الاسم]» قصيرة ثم الدروس
     4) بطاقات الشوابتر بحركة دخول متتالية (stagger) + حلقة تقدم دائرية
     5) صف أدوات داخل كل بطاقة: TD / Flashcards / QCM / Fiche (الخطوة 4)
     6) زر ملخص في أسفل البطاقة: PDF مباشر أو صفحة ملخص أو «قريباً»
     7) الشابتر 3 و4 مقفولان: بطاقة رمادية + نافذة القفل برمز واتساب
   الاسم يُحفظ في localStorage — بدون حساب ولا كلمة سر.
   ========================================================================== */

"use strict";

(function(){

  /* ---------- ملء المعلومات الثابتة ---------- */
  function fillStatic(){
    /* gate-year was removed from the welcome screen; keep this optional
       so a missing decorative element cannot stop the whole app boot. */
    const gateYear = $("#gate-year");
    if(gateYear) gateYear.textContent = CONFIG.academicYear;
    $("#hero-year").textContent = CONFIG.academicYear;
  }

  /* ---------- شاشة الدخول بالاسم ---------- */
  function showGate(){
    $("#gate").hidden = false;
    $("#home").hidden = true;
    const input = $("#name-input");
    setTimeout(() => input.focus(), 400);
  }

  function submitName(){
    const input = $("#name-input");
    const name = input.value.trim();
    if(!name){
      input.focus();
      showToast("اكتب اسمك أولاً للبدء");
      return;
    }
    saveMyName(name);
    /* خروج ناعم من شاشة الدخول ثم حركة الترحيب */
    const gate = $("#gate");
    gate.classList.add("gate-out");
    setTimeout(() => {
      gate.hidden = true;
      gate.classList.remove("gate-out");
      playWelcome(name, false).then(showHome);
    }, 380);
  }

  /* ---------- حركة الترحيب (جديدة أو عائدة) ----------
     تعيد Promise تُنجز بعد اختفاء الشاشة تماماً. */
  function playWelcome(name, returning){
    return new Promise((resolve) => {
      const w   = $("#welcome");
      const pre = $("#welcome-pre");
      const who = $("#welcome-name");

      pre.textContent = returning ? "مرحباً بعودتك" : "مرحباً";
      who.textContent = name || "";
      document.body.classList.add("no-scroll");

      w.hidden = false;
      w.classList.remove("hide");
      /* ننتظر إطاراً ثم نفعّل الحركة لتشتغل الانتقالات */
      requestAnimationFrame(() => {
        w.classList.add("show");
        /* إعادة تشغيل حركة الدخول الداخلية */
        const inner = w.querySelector(".welcome-inner");
        inner.style.animation = "none";
        void inner.offsetWidth;
        inner.style.animation = "";
      });

      const stay = returning ? 1500 : 2100;   /* مدة البقاء قبل الخروج */
      let done = false;

      function finish(){
        if(done) return;
        done = true;
        w.classList.add("hide");
        setTimeout(() => {
          w.hidden = true;
          w.classList.remove("show", "hide");
          document.body.classList.remove("no-scroll");
          resolve();
        }, 500);
      }

      /* الخروج تلقائياً بعد المدة المطلوبة */
      setTimeout(finish, stay);
      /* أو بضغطة واحدة من الزائر (تخطّي) */
      w.onclick = finish;
    });
  }

  /* ---------- حساب تقدم شابتر ----------
     النسبة = الفقرات المكتملة ÷ الفقرات المتوفرة فعلاً في الموقع (بمحتوى). */
  function progressOf(c){
    const doneMap = lsGet("yb-done", {});
    const avail = c.sections.filter(s => SECTION_FILES[c.id + "/" + s.id]);
    if(!avail.length) return { pct: 0, done: 0, total: 0 };
    const done = avail.filter(s => doneMap[c.id + "/" + s.id]).length;
    return { pct: Math.round((done / avail.length) * 100), done, total: avail.length };
  }

  /* ---------- حلقة التقدم الدائرية ---------- */
  const RING_C = 144.5;   /* محيط دائرة نصف قطرها 23 (2π×23) */

  function ringHTML(pct){
    return `
      <div class="ring-wrap" title="نسبة التقدم في الفقرات المتوفرة">
        <svg viewBox="0 0 58 58" aria-hidden="true">
          <circle class="ring-bg"  cx="29" cy="29" r="23"></circle>
          <circle class="ring-val" cx="29" cy="29" r="23"
                  data-target="${RING_C * (1 - pct / 100)}"
                  style="stroke-dashoffset:${RING_C}"></circle>
        </svg>
        <span class="ring-text">${pct}%</span>
      </div>`;
  }

  /* ---------- بطاقة أدوات الشابتر (الخطوة 4) ----------
     صف أدوات صغير داخل كل بطاقة: TD / Flashcards / QCM / Fiche —
     كل أداة تظهر نشطة فقط إذا كانت متوفرة فعلاً في data.js. */
  function toolBtnHTML(c, key, labelFr, labelAr, href, icon, locked){
    const state = (c.tools && c.tools[key] !== undefined) ? c.tools[key] : false;
    /* "hidden" → لا زر إطلاقاً (مثل TD والفشيت في الشابتر 2) */
    if(state === "hidden") return "";
    const ok = !locked && !!state;
    return ok
      ? `<a class="tool-btn" href="${href}" title="${labelAr}">${icon}<span class="tb-fr">${labelFr}</span><span class="tb-ar">${labelAr}</span></a>`
      : `<span class="tool-btn tool-soon" title="يُضاف لاحقاً">${icon}<span class="tb-fr">${labelFr}</span><span class="tb-ar">قريباً</span></span>`;
  }

  const T_ICONS = {
    td: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    fc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h14v12"/></svg>',
    qcm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    fich: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  };

  /* ---------- بطاقة شابتر واحدة ---------- */
  function chapterCardHTML(c, i){
    const locked = (typeof LockSys !== "undefined") && LockSys.isLocked(c.id);
    const p = progressOf(c);

    /* فقرات الشابتر داخل البطاقة */
    const chips = locked
      ? c.sections.map(s => `
          <span class="chip chip-locked" title="مقفول برمز">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            <span>${s.fr}</span>
          </span>`).join("")
      : c.sections.filter(s => !(c.id === "chap1" && s.id === "exercices")).map(s => {
          const hasContent = !!SECTION_FILES[c.id + "/" + s.id];
          return hasContent
            ? `<a class="chip" href="section.html?chap=${c.id}&sec=${s.id}">
                 <span>${s.fr}</span><span class="chip-ar">${s.ar}</span>
               </a>`
            : `<span class="chip chip-soon" title="يُضاف في الخطوات القادمة">
                 <span>${s.fr}</span><span class="chip-ar">${s.ar}</span>
               </span>`;
        }).join("");

    /* صف الأدوات: TD / Flashcards / QCM / Fiche (الخطوة 4) */
    const toolsRow = `
      <div class="tool-row">
        ${toolBtnHTML(c, "td",         "TD",           "تمارين مصححة",   `section.html?chap=${c.id}&sec=exercices`, T_ICONS.td, locked)}
        ${toolBtnHTML(c, "flashcards", "Flashcards",   "بطاقات مراجعة", `flashcards.html?chap=${c.id}`,            T_ICONS.fc, locked)}
        ${toolBtnHTML(c, "qcm",        "QCM",          "اختبار سريع",   `qcm.html?chap=${c.id}`,                   T_ICONS.qcm, locked)}
        ${toolBtnHTML(c, "fiche",      "Fiche",        "ملخص مراجعة",   `fiche.html?chap=${c.id}`,                 T_ICONS.fich, locked)}
      </div>`;

    /* زر الملخص في أسفل البطاقة: PDF مباشر أو صفحة ملخص أو «قريباً»
       الشابتر المقفول يبقى مقفولاً: لا يظهر له زر ملخص ولا يُسرّب مسار الـPDF */
    const resumeBtn = (!locked && c.pdfReady)
      ? `<a class="btn btn-soft" href="${c.pdf}" download>تحميل ملخص الشابتر PDF</a>`
      : (!locked && c.resume
          ? `<a class="btn btn-soft" data-resume-btn="${c.id}" href="${c.resume}">فتح ملخص الشابتر</a>`
          : `<span class="pdf-soon">ملخص — قريباً</span>`);

    return `
      <div class="chap-card ${locked ? "is-locked" : ""}" data-chap="${c.id}" style="--i:${i}">
        ${locked ? `<span class="chap-lock" title="هذا الشابتر مقفول برمز">${ICON_LOCK}</span>` : ""}
        <div class="chap-head">
          <span class="chap-num">${c.num}</span>
          <div class="chap-titles">
            <div class="fr">${c.titleFr}</div>
            <div class="ar">${c.titleAr}</div>
          </div>
        </div>
        ${(c.teacher && !locked) ? `<div class="chap-teacher">${c.teacher}</div>` : ""}
        <div class="chip-list">${chips}</div>
        ${toolsRow}
        <div class="chap-meta">
          <span class="chap-count">${c.sections.length} فقرات</span>
          ${locked
            ? `<span class="chap-locked-badge">${ICON_LOCK} يُفتح برمز</span>`
            : ringHTML(p.pct)}
        </div>
        <div class="chap-foot">
          ${resumeBtn}
        </div>
      </div>`;
  }

  /* ---------- بطاقات المساحات (الخطوة: فضاء الخوارزميات) ----------
     بطاقتان كبيرتان أعلى الصفحة:
       - الجبر 1: يفتح نفس محتوى الدروس الموجود أسفلها بالضبط (بدون أي تغيير).
       - الخوارزميات والبرمجة: يفتح algo.html (دائرتان، مسار، محرّك...). */
  const SPACES = [
    {
      id: "algebre",
      fr: "Algèbre 1",
      ar: "الجبر 1",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20 9 4h2l5 16"/><path d="M6.5 14h7"/><path d="M17 4l3 6-3 6"/></svg>',
      cls: "space-algebre",
      href: null,   /* المحتوى موجود أسفل البطاقة مباشرة — انزلاق سلس إليه */
    },
    {
      id: "algo",
      fr: "Algorithmique & Programmation",
      ar: "الخوارزميات والبرمجة",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m9 9-2 3 2 3"/><path d="m15 9 2 3-2 3"/></svg>',
      cls: "space-algo",
      href: "algo.html",
    },
  ];

  function renderSpaces(){
    const grid = $("#spaces-grid");
    if(!grid) return;
    grid.innerHTML = SPACES.map(s => `
      <button class="space-card ${s.cls}" data-space="${s.id}" ${s.href ? `data-href="${s.href}"` : ""} style="--i:0">
        <span class="sp-icon">${s.icon}</span>
        <span class="sp-titles"><span class="fr" dir="ltr">${s.fr}</span><span class="ar">${s.ar}</span></span>
        <span class="sp-arrow">›</span>
      </button>`).join("");
    $all("#spaces-grid .space-card", grid).forEach(card => {
      card.addEventListener("click", () => {
        const href = card.dataset.href;
        if(href){ location.href = href; return; }
        /* الجبر 1: الانزلاق إلى شبكة الدروس — نفس المحتوى الموجود اليوم */
        const target = $("#chapters-grid");
        if(target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ---------- رسم بطاقات الشوابتر ---------- */
  function renderCards(){
    renderSpaces();
    const grid = $("#chapters-grid");
    grid.innerHTML = CHAPTERS.map(chapterCardHTML).join("");

    /* تشغيل حلقات التقدم بعد الإدخال (حركة امتلاء) */
    requestAnimationFrame(() => {
      $all("#chapters-grid .ring-val").forEach(el => {
        el.style.strokeDashoffset = el.dataset.target;
      });
    });

    /* بطاقات الشوابتر المقفولة: الضغط عليها يفتح نافذة القفل */
    $all("#chapters-grid .chap-card.is-locked").forEach(card => {
      card.addEventListener("click", () => {
        LockSys.openModal(card.dataset.chap, { onSuccess: () => renderCards() });
      });
    });

    /* Task 2: ترقية زر «الملخص» إلى «تحميل ملخص الشابتر PDF» تلقائياً
       عندما يُرفع ملف الـPDF إلى assets/pdf (فحص pdfOnServer في js/data.js).
       الشابتر المقفول لا يُفحص — لا طلب شبكة ولا تسريب للمسار. */
    CHAPTERS.filter(c => !c.pdfReady && c.pdf).forEach(c => {
      pdfOnServer(c).then(ok => {
        if(!ok) return;
        const cur = document.querySelector(`[data-resume-btn="${c.id}"]`);
        if(!cur) return;
        const a = document.createElement("a");
        a.className = "btn btn-soft";
        a.href = c.pdf;
        a.setAttribute("download", "");
        a.textContent = "تحميل ملخص الشابتر PDF";
        cur.replaceWith(a);
      });
    });
  }

  /* ---------- عرض الرئيسية (صفحة الدروس) ---------- */
  function showHome(){
    const name = getMyName();
    document.body.classList.remove("entry-pending");
    $("#gate").hidden = true;
    $("#welcome").hidden = true;
    $("#home").hidden = false;

    $("#greeting").textContent = name ? ("أهلاً بك يا " + name) : "أهلاً بك";
    renderCards();

    /* زر «ابدأ الدراسة»: يكمل من آخر فقرة تمت زيارتها */
    const last = lsGet("yb-last", "");
    const btn = $("#continue-btn");
    btn.textContent = last ? "تابع من حيث توقفت" : "ابدأ الدراسة";
    btn.onclick = () => {
      if(last){ location.href = last; }
      else{
        const c = CHAPTERS[0], s = c.sections[0];
        location.href = "section.html?chap=" + c.id + "&sec=" + s.id;
      }
    };
  }

  /* ---------- دخول Google: تجاوز شاشة إدخال الاسم ---------- */
  window.UnesstudyGoogleEntry = function (googleName) {
    const name = String(googleName || "Google").trim() || "Google";
    saveMyName(name);
    const gate = $("#gate");
    if (!gate || !$("#home")) return;
    gate.classList.add("gate-out");
    setTimeout(() => {
      gate.hidden = true;
      gate.classList.remove("gate-out");
      playWelcome(name, false).then(showHome);
    }, 380);
  };

  /* ---------- الإقلاع ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    fillStatic();
    $("#start-btn").addEventListener("click", submitName);
    $("#name-input").addEventListener("keydown", (e) => {
      if(e.key === "Enter") submitName();
    });

    const name = getMyName();
    if(name){
      /* زائر عائد: ترحيب قصير ثم الدروس مباشرة */
      playWelcome(name, true).then(showHome);
    }else{
      /* زائر جديد: شاشة الدخول بالاسم */
      showGate();
    }
  });

})();
