/* ==========================================================================
   fiche.js — محرك فشيت المراجعة / الملخص (الخطوة 4 + ملخص الشابتر 1)
   يقرأ ?chap=chapX ثم يحمّل ملف الفشيت من js/content/chapX-fiche.js
   ويجعل window.FICHE_CONTENT متاحاً بهذا الشكل:
     { chap, titleFr, titleAr,
       groups: [ { sec, fr, ar, items:[ { t, fr, ar } ] } ] }
   الصفحة قابلة للطباعة: زر «حفظ PDF (طباعة)» يفتح نافذة طباعة نظيفة
   (CSS @media print يخفي الواجهة ويبقي الورقة فقط).
   ========================================================================== */

"use strict";

(function(){

  /* ---------- 1) قراءة الشابتر من الرابط ---------- */
  const params = new URLSearchParams(location.search);
  const chapId = params.get("chap") || "chap1";
  const chapter = getChapter(chapId);

  /* أنواع الصناديق — نفس ألوان الموقع المعروفة للزائر من الدروس */
  const BOX_LABELS = {
    definition : { fr:"Définition",   ar:"تعريف" },
    theoreme   : { fr:"Théorème",     ar:"نظرية" },
    proposition: { fr:"Proposition",  ar:"خاصية" },
    methode    : { fr:"Méthode",      ar:"طريقة" },
    remarque   : { fr:"Remarque",     ar:"ملاحظة" },
    erreur     : { fr:"À éviter",     ar:"خطأ شائع" },
    astuce     : { fr:"Astuce",       ar:"نصيحة" },
    attention  : { fr:"Attention",    ar:"انتباه" },
  };

  /* ---------- 2) بناء صندوق واحد ---------- */
  function boxHTML(it){
    const type = Object.prototype.hasOwnProperty.call(BOX_LABELS, it.t) ? it.t : "remarque";
    const meta = BOX_LABELS[type];
    return `
      <div class="box box-${type} fiche-box">
        <div class="box-head">
          <span class="box-name hand">${meta.fr}</span>
          <span class="box-name-ar">${meta.ar}</span>
        </div>
        <div class="box-body">
          <div class="fr" dir="ltr">${ybSanitizeHTML(it.fr)}</div>
          ${it.ar ? `<div class="ar" dir="rtl">${ybSanitizeHTML(it.ar)}</div>` : ""}
        </div>
      </div>`;
  }

  /* ---------- 3) بناء الورقة كاملة ---------- */
  function renderFiche(data){
    const sheet = $("#fiche-sheet");
    const c = chapter;

    sheet.innerHTML = `
      <div class="fiche-head">
        <img class="fh-logo" src="${CONFIG.logo}" alt="Logo ${CONFIG.siteName}" onerror="this.onerror=null;this.src='assets/logo.jpg';">
        <h1 class="hand">${ybSanitizeHTML(data.titleFr)}</h1>
        <div class="fh-ar">${ybSanitizeHTML(data.titleAr)}</div>
        <div class="fh-meta">
          ${CONFIG.siteName} — ${CONFIG.module} — ${CONFIG.schoolAr}<br>
          ${CONFIG.academicYear}
        </div>
      </div>

      ${(data.groups || []).map(g => `
        <section class="fiche-group">
          <div class="fiche-group-title">
            <span>${ybSanitizeHTML(g.fr)}</span>
            <span class="fg-ar">${ybSanitizeHTML(g.ar || "")}</span>
            <span class="fg-line"></span>
          </div>
          ${(g.items || []).map(boxHTML).join("")}
        </section>`).join("")}

      <div class="fiche-foot">
        فشيت مراجعة — ${CONFIG.module} — ${CONFIG.academicYear}<br>
        تواصل: واتساب ${CONFIG.phoneDisplay} — ${CONFIG.email}
      </div>`;

    ybRenderMath(sheet);
  }

  /* ---------- 4) التشغيل ---------- */
  document.addEventListener("DOMContentLoaded", () => {

    if(!chapter){
      $("#fiche-sheet").innerHTML = `
        <div class="ph-card">
          <span class="ph-badge">رابط غير صحيح</span>
          <h2 class="hand">لا يوجد شابتر بهذا الاسم</h2>
          <a class="btn btn-primary" href="index.html">العودة للرئيسية</a>
        </div>`;
      return;
    }

    document.title = "فشيت الشابتر " + chapter.num + " — " + chapter.titleFr + " — " + CONFIG.siteName;
    ybSetHeaderTitle("Fiche — Chapitre " + chapter.num, "فشيت مراجعة / ملخص");
    $("#fiche-back").href = "index.html";

    /* الشابتر المقفول */
    if((typeof LockSys !== "undefined") && LockSys.isLocked(chapId)){
      $("#fiche-sheet").innerHTML = `
        <div class="ph-card">
          <span class="ph-badge">مقفول برمز</span>
          <h2 class="hand">الشابتر ${chapter.num} مقفول</h2>
          <p>افتح الشابتر من الرئيسية أولاً بإدخال رمز الفتح.</p>
          <a class="btn btn-primary" href="index.html">العودة للرئيسية</a>
        </div>`;
      $("#fiche-print").style.display = "none";
      return;
    }

    /* ملف الفشيت */
    const src = (typeof SECTION_FILES !== "undefined") && SECTION_FILES[chapId + "/fiche"];
    if(!src){
      $("#fiche-sheet").innerHTML = `
        <div class="ph-card">
          <span class="ph-badge">قريبًا</span>
          <h2 class="hand">فشيت هذا الشابتر لم تُضف بعد</h2>
          <p>تُضاف فشيت المراجعة مع اكتمال محتوى كل شابتر.</p>
          <a class="btn btn-primary" href="index.html">العودة للرئيسية</a>
        </div>`;
      $("#fiche-print").style.display = "none";
      return;
    }

    const s = document.createElement("script");
    s.src = src;
    s.onload = () => {
      const data = window.FICHE_CONTENT;
      if(!data || !data.groups || !data.groups.length){
        $("#fiche-sheet").innerHTML = `<div class="ph-card"><span class="ph-badge">فارغ</span><h2>ملف الفشيت فارغ</h2></div>`;
        return;
      }
      renderFiche(data);
    };
    s.onerror = () => {
      $("#fiche-sheet").innerHTML = `<div class="ph-card"><span class="ph-badge">خطأ</span><h2>تعذر تحميل ملف الفشيت</h2></div>`;
    };
    document.head.appendChild(s);

    /* زر الطباعة */
    $("#fiche-print").addEventListener("click", () => window.print());
  });

})();
