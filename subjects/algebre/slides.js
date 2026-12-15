/* ==========================================================================
   slides.js — محرك السلايدات داخل صفحة الفقرة (section.html)
   يقرأ ?chap=chapX&sec=secY من الرابط، يتحقق أولاً من قفل الشابتر،
   ثم يحمّل ملف المحتوى ويعرض الشرائح واحدة واحدة مع:
     - أزرار السابق/التالي + نقاط تقدم قابلة للنقر
     - السحب بالهاتف + أسهم الحاسوب
     - انتقالات سلسة بالاتجاه (slide + fade + عمق خفيف) — CSS خالص
     - شريط تقدم، عداد الشرائح، زر «مكتمل ✓»
     - حلول التمارين مخفية خلف زر «عرض الحل» (يفتحه الزائر بنفسه)
   ========================================================================== */

"use strict";

(function(){

  /* ---------- 1) قراءة المعاملات من الرابط ---------- */
  const params = new URLSearchParams(location.search);
  const chapId = params.get("chap") || "chap1";
  const secId  = params.get("sec")  || "raisonnement";

  const chapter  = getChapter(chapId);
  const section  = getSection(chapId, secId);

  /* ---------- 2) أنواع الصناديق: اسم فرنسي + تسمية عربية + لون ثابت ---------- */
  const BLOCK_TYPES = {
    definition : { fr: "Définition",          ar: "تعريف" },
    theoreme   : { fr: "Théorème",            ar: "نظرية" },
    proposition: { fr: "Proposition",         ar: "خاصية" },
    methode    : { fr: "Méthode",             ar: "طريقة" },
    exemple    : { fr: "Exemple",             ar: "مثال" },
    remarque   : { fr: "Remarque",            ar: "ملاحظة" },
    preuve     : { fr: "Démonstration",       ar: "برهان" },
    attention  : { fr: "Attention",           ar: "انتباه" },
    erreur     : { fr: "Erreurs fréquentes",  ar: "أخطاء شائعة" },
    astuce     : { fr: "Astuces",             ar: "نصائح وحيل" },
    exercice   : { fr: "Exercice",            ar: "تمرين" },
    solution   : { fr: "Correction",          ar: "الحل" },
  };

  /* ---------- أيقونة القفل (تُستعمل في الشاشات المقفولة) ---------- */
  const ICON_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  /* ---------- أيقونات زر «عرض الحل» (عين + سهم لأسفل) ---------- */
  const ICON_EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ICON_CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';

  /* ---------- 3) حالة المحرك ---------- */
  const posKey  = "yb-pos:" + chapId + "/" + secId;   /* آخر شريحة تمت قراءتها */
  const doneMap = lsGet("yb-done", {});               /* الفقرات المكتملة */
  const doneKey = chapId + "/" + secId;
  let slides = [];
  let cur = 0;
  let lastDir = "";   /* اتجاه آخر انتقال: next أو prev (للحركة) */

  /* ---------- 4) بناء HTML لصندوق واحد ---------- */
  function pairHTML(fr, ar, arClass){
    let s = "";
    if(fr) s += `<div class="fr" dir="ltr">${ybSanitizeHTML(fr)}</div>`;
    if(ar) s += `<div class="${arClass || "ar"}" dir="rtl">${ybSanitizeHTML(ar)}</div>`;
    return s;
  }

  function blockHTML(b){
    if(!b || !b.type || !Object.prototype.hasOwnProperty.call(BLOCK_TYPES, b.type)) return "";
    const meta = BLOCK_TYPES[b.type];
    if(!meta) return "";

    let inner = "";
    if(Array.isArray(b.items)){
      inner = `<ul class="box-list">` + b.items.map(it => {
        return `<li>${pairHTML(it.fr, it.ar, "ar")}</li>`;
      }).join("") + `</ul>`;
    }else{
      inner = pairHTML(b.fr, b.ar);
    }

    /* صندوق الحل (Correction): مخفي افتراضياً خلف زر «عرض الحل».
       الزائر يحاول التمرين على الورق أولاً، ثم يفتح الحل بنفسه عند الحاجة.
       الصيغ الرياضية تُرسم عادي داخل الحل المخفي (KaTeX لا يحتاج عنصراً ظاهراً). */
    if(b.type === "solution"){
      return `
      <div class="sol-wrap">
        <button type="button" class="sol-toggle" aria-expanded="false">
          <span class="sol-toggle-icon" aria-hidden="true">${ICON_EYE}</span>
          <span class="sol-toggle-txt">عرض الحل</span>
          <span class="sol-toggle-fr">Correction</span>
          <span class="sol-toggle-chev" aria-hidden="true">${ICON_CHEV}</span>
        </button>
        <div class="box box-solution sol-panel" hidden>
          <div class="box-head">
            <span class="box-name hand">${meta.fr}</span>
            <span class="box-name-ar">${meta.ar}</span>
          </div>
          <div class="box-body">${inner}</div>
        </div>
      </div>`;
    }

    return `
      <div class="box box-${b.type}">
        <div class="box-head">
          <span class="box-name hand">${meta.fr}</span>
          <span class="box-name-ar">${meta.ar}</span>
        </div>
        <div class="box-body">${inner}</div>
      </div>`;
  }

  /* ---------- 5) عرض الشريحة الحالية ---------- */
  function render(){
    const s = slides[cur];
    const c = $("#slide-container");

    /* انتقال سلس بالاتجاه: الشريحة التالية تدخل من اليسار في القراءة العربية */
    c.innerHTML = `
      <article class="slide ${lastDir ? "dir-" + lastDir : ""}">
        <div class="slide-top">
          <span class="slide-num">${cur + 1} / ${slides.length}</span>
          <h2 class="slide-title hand">${ybSanitizeHTML(s.title || "")}</h2>
          ${s.titleAr ? `<span class="slide-title-ar">${ybSanitizeHTML(s.titleAr)}</span>` : ""}
        </div>
        <div class="slide-blocks">${(s.blocks || []).map(blockHTML).join("")}</div>
      </article>`;

    /* شريط التقدم */
    const pct = ((cur + 1) / slides.length) * 100;
    $("#progress-bar").style.width = pct + "%";

    /* العداد والأزرار */
    $("#slide-counter").textContent = (cur + 1) + " / " + slides.length;
    $("#prev-btn").disabled = (cur === 0);
    $("#next-btn").disabled = (cur === slides.length - 1);

    /* نقاط التقدم */
    $all("#dots .dot-nav").forEach((d, i) => d.classList.toggle("active", i === cur));

    /* حالة زر مكتمل */
    updateDoneBtn();

    /* حفظ موضع القراءة */
    lsSet(posKey, cur);
    lsSet("yb-last", "subjects/algebre/section.html?chap=" + chapId + "&sec=" + secId);

    /* تحويل الصيغ الرياضية */
    ybRenderMath(c);

    /* عند الوصول لآخر شريحة */
    if(cur === slides.length - 1 && !doneMap[doneKey]){
      showToast("أحسنت! وصلت لآخر شريحة — لا تنسَ ضغط «مكتمل ✓» بالأسفل");
    }

    /* تمرير لأعلى الشريحة عند التنقل */
    const track = document.querySelector(".progress-track");
    window.scrollTo({ top: (track ? track.offsetTop : 0), behavior: "smooth" });
  }

  function goTo(i, dir){
    const n = Math.max(0, Math.min(slides.length - 1, i));
    if(n === cur) { render(); return; }
    lastDir = dir || (n > cur ? "next" : "prev");
    cur = n;
    render();
  }
  function next(){ goTo(cur + 1, "next"); }
  function prev(){ goTo(cur - 1, "prev"); }

  /* ---------- 6) زر «مكتمل ✓» ---------- */
  function updateDoneBtn(){
    const b = $("#done-btn");
    if(!b) return;
    const done = !!doneMap[doneKey];
    b.classList.toggle("active", done);
    b.textContent = done ? "مكتمل ✓ — تم الحفظ" : "مكتمل ✓";
  }

  function toggleDone(){
    doneMap[doneKey] = !doneMap[doneKey];
    if(!doneMap[doneKey]) delete doneMap[doneKey];
    lsSet("yb-done", doneMap);
    updateDoneBtn();
    showToast(doneMap[doneKey] ? "أحسنت يا " + (getMyName() || "صديقي") + "! تم تسجيل إنجاز الفقرة" : "تم إلغاء الإنجاز");
  }

  /* ---------- 7) أزرار أسفل الفقرة (ملخص / Exercices / QCM) ---------- */
  function wireActions(){
    $("#done-btn").addEventListener("click", toggleDone);

    /* زر الملخص: يفتح فشيت المراجعة للشابتر إن وُجدت (الخطوة 4) */
    $("#sum-btn").addEventListener("click", () => {
      const c = getChapter(chapId);
      const hasFiche = (typeof SECTION_FILES !== "undefined") && !!SECTION_FILES[chapId + "/fiche"];
      if(hasFiche && c){
        location.href = "fiche.html?chap=" + c.id;
      }else{
        showToast("فشيت المراجعة لهذا الشابتر تأتي مع اكتمال محتواه في الخطوات القادمة");
      }
    });

    $("#ex-btn").addEventListener("click", () => {
      /* إذا كان الشابتر يملك قسماً للتمارين المصححة، ننتقل إليه مباشرة */
      const exRegistered = (typeof SECTION_FILES !== "undefined") && !!SECTION_FILES[chapId + "/exercices"];
      if(exRegistered){
        location.href = "section.html?chap=" + chapId + "&sec=exercices";
      }else{
        showToast("تمارين هذا الشابتر لم تُضف بعد — سنشتغل عليها لاحقاً");
      }
    });

    /* زر QCM: يفتح اختبار الشابتر إن وُجد (الخطوة 4) */
    $("#qcm-btn").addEventListener("click", () => {
      const hasQcm = (typeof SECTION_FILES !== "undefined") && !!SECTION_FILES[chapId + "/qcm"];
      if(hasQcm){
        location.href = "qcm.html?chap=" + chapId;
      }else{
        showToast("اختبار QCM لهذا الشابتر يُضاف مع اكتمال محتواه");
      }
    });
  }

  /* ---------- 8) التنقل: أزرار + أسهم + سحب + نقاط ---------- */
  function wireNav(){
    $("#next-btn").addEventListener("click", next);
    $("#prev-btn").addEventListener("click", prev);

    /* أسهم الحاسوب — في RTL: السهم الأيسر = التالي */
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if(tag === "input" || tag === "textarea" || e.target.isContentEditable) return;
      if(e.key === "ArrowLeft"){ e.preventDefault(); next(); }
      else if(e.key === "ArrowRight"){ e.preventDefault(); prev(); }
    });

    /* السحب على الهاتف */
    const c = $("#slide-container");
    let startX = 0, startY = 0, moved = false;
    c.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      moved = false;
    }, { passive: true });
    c.addEventListener("touchmove", () => { moved = true; }, { passive: true });
    c.addEventListener("touchend", (e) => {
      if(moved) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if(Math.abs(dx) < 55 || Math.abs(dy) > Math.abs(dx)) return;
      /* RTL: السحب لليسار = التالي */
      if(dx < 0) next(); else prev();
    }, { passive: true });

    /* نقاط التقدم: نقر للانتقال المباشر */
    $all("#dots .dot-nav").forEach(d => {
      d.addEventListener("click", () => goTo(parseInt(d.dataset.i, 10)));
    });
  }

  /* ---------- 9) فقرة بدون محتوى بعد ---------- */
  function placeholder(msg){
    $("#slide-container").innerHTML = `
      <div class="card ph-card">
        <span class="ph-badge">قريبًا</span>
        <h2 class="hand">${section ? section.fr : ""}</h2>
        ${section ? `<p class="slide-title-ar">${section.ar}</p>` : ""}
        <p>${msg || "محتوى هذه الفقرة يُضاف بالترتيب: الشابتر 1 ثم 2 ثم 3 ثم 4، فقرة بفقرة، حسب الخطوات المتفق عليها."}</p>
        <a class="btn btn-primary" href="${u("index.html")}">العودة للرئيسية</a>
      </div>`;
    $("#progress-bar").style.width = "0%";
    $("#nav-row").style.display = "none";
    $("#dots").style.display = "none";
    $("#section-actions").style.display = "none";
    $("#slide-counter").textContent = "— / —";
  }

  /* ---------- 9-ب) شابتر مقفول: حجب المحتوى كلياً ----------
     حتى لو كتب الزائر الرابط المباشر للفقرة، لا يظهر أي محتوى:
     نعرض شاشة القفل مع زر واتساب وحقل الرمز فقط. */
  function renderLockedSection(){
    $("#slide-container").innerHTML = `
      <div class="card ph-card locked-page">
        <span class="lock-icon-lg">${ICON_LOCK}</span>
        <span class="ph-badge">مقفول برمز</span>
        <h2 class="hand">${section ? section.fr : "Shapitre"}</h2>
        ${section ? `<p class="slide-title-ar">${section.ar}</p>` : ""}
        <p>الشابتر ${chapter.num} مقفول. أرسل لي رسالة واتساب لأعطيك رمز الفتح، أو أدخل الرمز إن كان لديك:</p>
        <a class="btn btn-wa btn-big" id="lock-page-wa" target="_blank" rel="noopener">طلب الرمز على واتساب</a>
        <div class="lock-inline">
          <input id="lock-page-input" class="lock-input" type="text"
                 placeholder="أدخل رمز الفتح" autocomplete="off" spellcheck="false">
          <button id="lock-page-open" class="btn btn-primary" type="button">افتح</button>
        </div>
        <p class="lock-error" id="lock-page-error"></p>
        <a class="btn btn-ghost" href="${u("index.html")}">العودة للرئيسية</a>
      </div>`;
    $("#progress-bar").style.width = "0%";
    $("#nav-row").style.display = "none";
    $("#dots").style.display = "none";
    $("#section-actions").style.display = "none";
    $("#slide-counter").textContent = "— / —";

    $("#lock-page-wa").href = whatsappLink(lockUnlockMsg(chapter.num));

    const input = $("#lock-page-input");
    const errEl = $("#lock-page-error");

    function tryOpen(){
      if(LockSys.checkCode(chapId, input.value)){
        /* نفس منطق النافذة: حفظ الفتح ثم إعادة تحميل الصفحة لعرض المحتوى */
        const m = lsGet("yb-unlocked", {});
        m[chapId] = true;
        lsSet("yb-unlocked", m);
        showToast("أحسنت! تم فتح الشابتر " + chapter.num);
        setTimeout(() => location.reload(), 800);
      }else{
        errEl.textContent = "رمز غير صحيح";
        setTimeout(() => { errEl.textContent = ""; }, 2600);
        input.focus();
        input.select();
      }
    }

    $("#lock-page-open").addEventListener("click", tryOpen);
    input.addEventListener("keydown", (e) => {
      if(e.key === "Enter"){ e.preventDefault(); tryOpen(); }
    });
    setTimeout(() => input.focus(), 300);
  }

  /* ---------- 10) تحميل ملف المحتوى ---------- */
  function loadContentFile(src, onOk, onErr){
    const s = document.createElement("script");
    s.src = src;
    s.onload = onOk;
    s.onerror = onErr;
    document.head.appendChild(s);
  }

  /* تحميل عدة ملفات بالتتابع — للفقرات المقسمة على أكثر من ملف */
  function loadContentFiles(list, onOk, onErr){
    let i = 0;
    const next = () => {
      if(i >= list.length){ onOk(); return; }
      loadContentFile(list[i++], next, onErr);
    };
    next();
  }

  /* ---------- 11) الإقلاع ---------- */
  document.addEventListener("DOMContentLoaded", () => {

    if(!chapter || !section){
      placeholder("الرابط غير صحيح: تأكد من معاملي chap و sec في العنوان.");
      return;
    }

    document.title = "Chapitre " + chapter.num + " — " + section.fr + " — " + CONFIG.siteName;
    ybSetHeaderTitle(section.fr, section.ar);

    /* ---------- فتح/إغلاق الحلول ----------
       تفويض الأحداث على الحاوية: يعمل مع كل التمارين في كل الشرائح،
       حتى بعد إعادة رسم الشريحة عند كل تنقل. */
    $("#slide-container").addEventListener("click", (e) => {
      const btn = e.target.closest(".sol-toggle");
      if(!btn) return;
      const wrap  = btn.closest(".sol-wrap");
      const panel = wrap ? wrap.querySelector(".sol-panel") : null;
      if(!panel) return;
      const willOpen = panel.hidden;           /* الحالة الجديدة بعد النقر */
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      btn.classList.toggle("open", willOpen);
      wrap.classList.toggle("open", willOpen);
      const txt = btn.querySelector(".sol-toggle-txt");
      if(txt) txt.textContent = willOpen ? "إخفاء الحل" : "عرض الحل";
    });

    /* القفل أولاً: قبل أي محتوى، ومن الرابط المباشر أيضاً */
    if((typeof LockSys !== "undefined") && LockSys.isLocked(chapId)){
      renderLockedSection();
      return;
    }

    const entry = (typeof SECTION_FILES !== "undefined") ? SECTION_FILES[chapId + "/" + secId] : null;
    const files = Array.isArray(entry) ? entry : (entry ? [entry] : null);
    if(!files){
      placeholder();
      return;
    }

    loadContentFiles(files,
      /* نجاح التحميل */
      () => {
        const C = window.SECTION_CONTENT;
        if(!C || !C.slides || !C.slides.length){
          placeholder("ملف المحتوى موجود لكنه فارغ أو غير مكتمل.");
          return;
        }
        slides = C.slides;

        /* بناء نقاط التقدم (نقطة لكل شريحة) */
        const dots = $("#dots");
        dots.innerHTML = slides.map((_, i) =>
          `<button class="dot-nav" data-i="${i}" aria-label="شريحة ${i + 1}" title="شريحة ${i + 1}"></button>`
        ).join("");

        cur = Math.min(Math.max(0, lsGet(posKey, 0)), slides.length - 1);
        wireNav();
        wireActions();
        render();
      },
      /* فشل التحميل */
      () => placeholder("تعذر تحميل ملفات المحتوى: " + files.join(" + "))
    );
  });

})();
