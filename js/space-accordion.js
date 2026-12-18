/* ==========================================================================
   space-accordion.js — فتح دروس الجبر 1 داخل خانة الجبر نفسها
   --------------------------------------------------------------------------
   ضغطة على بطاقة «الجبر 1» تفتح لوحة الدروس في مكانها (بدون أي نزول
   للأسفل أو قفزة في الصفحة)، وضغطة ثانية تُغلقها.
   خفيفة وسريعة: تبديل كلاس واحد فقط — الحركة يتكفل بها CSS.
   CSP-safe: بدون أي inline event handlers.
   ========================================================================== */

"use strict";

(function(){
  function init(){
    const card   = document.getElementById("space-algebre-card");
    const toggle = document.getElementById("algebre-toggle");
    const panel  = document.getElementById("algebre-lessons");
    if(!card || !toggle || !panel) return;

    let open = false;

    function apply(){
      card.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      panel.setAttribute("aria-hidden", open ? "false" : "true");
    }

    toggle.addEventListener("click", function(){
      open = !open;
      apply();
    });

    apply();
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  }else{
    init();
  }
})();
