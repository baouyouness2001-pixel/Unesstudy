/* ==========================================================================
   contact.js — صفحة التواصل: تعبئة الأرقام والروابط من config.js + نسخ البريد
   ========================================================================== */

"use strict";

(function(){

  document.addEventListener("DOMContentLoaded", () => {

    $("#c-year").textContent    = CONFIG.academicYear;
    $("#wa-display").textContent  = CONFIG.phoneDisplay;
    $("#tel-display").textContent = CONFIG.phoneDisplay;
    $("#mail-display").textContent= CONFIG.email;

    /* رسالة موحّدة؛ نحدّث الاسم لحظة النقر حتى نستخدم اسم Google بعد اكتمال تسجيل الدخول. */
    const whatsappButton = $("#wa-btn");
    whatsappButton.href = whatsappLink();
    whatsappButton.addEventListener("click", () => {
      whatsappButton.href = whatsappLink();
    });

    /* الهاتف */
    $("#tel-btn").href = "tel:" + CONFIG.phoneIntl;

    /* البريد */
    const subject = encodeURIComponent("سؤال من موقع الجبر 1 — Algèbre 1");
    $("#mail-btn").href = "mailto:" + CONFIG.email + "?subject=" + subject;

    /* نسخ البريد بنقرة واحدة */
    $("#copy-mail-btn").addEventListener("click", () => {
      copyText(CONFIG.email, "تم نسخ البريد: " + CONFIG.email);
    });

  });

})();
