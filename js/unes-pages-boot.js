/* ==========================================================================
   unes-pages-boot.js — pont de coquille pour les pages internes
   -------------------------------------------------------------------------
   Chargé APRÈS main.js (defer) : les pages internes recarénées embarquent
   leur topbar/pied de page éditoriaux statiques avec data-static="1".
   On redéclare ici buildHeader/buildFooter (la dernière déclaration
   globale gagne) pour :
     - brancher les boutons thème + menu sur la topbar statique,
     - mettre à jour l'année du pied de page statique,
     - conserver l'entête/pied historiques pour toute page sans data-static
       (comportement identique à main.js, copie conforme).
   Aucun autre mécanisme n'est touché : menu latéral, FAB, IA, navigation
   basse et barre d'invitation WhatsApp continuent de fonctionner.
   ========================================================================== */

"use strict";
/* global $, CONFIG, ICON_MENU, ICON_SUN, ICON_MOON, toggleTheme, toggleMenu */

/* ---------- Header : branche statique + repli historique ---------- */
function buildHeader(){
  const h = $("#site-header");
  if(!h) return;

  /* Coquille éditoriale statique : brancher les boutons, ne pas réécrire */
  if(h.dataset.static === "1"){
    const themeBtn = $("#theme-btn");
    const menuBtn = $("#menu-btn");
    if(themeBtn) themeBtn.addEventListener("click", toggleTheme);
    if(menuBtn) menuBtn.addEventListener("click", toggleMenu);
    return;
  }

  /* Repli historique (page sans coquille statique) — copie de main.js */
  h.innerHTML = `
    <div class="h-inner">
      <a class="h-brand" href="index.html">
        <img class="h-logo" src="${CONFIG.logo}" alt="Logo ${CONFIG.siteName}">
        <span class="h-name">
          <b>${CONFIG.siteName}</b>
        </span>
      </a>
      <div class="h-center" id="h-title"></div>
      <div class="h-actions">
        <button class="icon-btn" id="theme-btn" title="الوضع الداكن / الفاتح (D)" aria-label="تبديل الوضع الداكن">${ICON_SUN}${ICON_MOON}</button>
        <button class="icon-btn" id="menu-btn" title="القائمة والإعدادات (M)" aria-label="فتح القائمة والإعدادات">${ICON_MENU}</button>
      </div>
    </div>`;
  $("#theme-btn").addEventListener("click", toggleTheme);
  $("#menu-btn").addEventListener("click", toggleMenu);
}

/* ---------- Footer : année du pied statique + repli historique ---------- */
function buildFooter(){
  const f = $("#site-footer");
  if(!f) return;

  /* Pied éditorial statique : seulement l'année à jour */
  if(f.dataset.static === "1"){
    const year = $("#ft-year");
    if(year) year.textContent = String(new Date().getFullYear());
    return;
  }

  /* Repli historique (page sans pied statique) — copie de main.js */
  f.innerHTML = `
    <div class="f-inner">
      <div class="f-top">
        <div class="f-brand">
          <img src="${CONFIG.logo}" alt="Logo">
          <div class="f-brand-t">
            <b>${CONFIG.siteName}</b>

          </div>
        </div>
        <div class="f-contact">
          <a href="about.html" title="عن الموقع">عن الموقع</a>
          <a href="contact.html" title="صفحة التواصل">صفحة التواصل</a>
          <a href="privacy.html" title="سياسة الخصوصية">سياسة الخصوصية</a>
          <a href="terms.html" title="شروط الاستخدام">شروط الاستخدام</a>
        </div>
      </div>
      <div class="f-credit">${CONFIG.footerCredit}</div>
      <div class="f-copy">© ${CONFIG.siteName} — جميع الحقوق محفوظة</div>
    </div>`;
}
