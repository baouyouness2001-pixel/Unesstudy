/* ==========================================================================
   main.js — الوظائف المشتركة بين كل صفحات الموقع
   (الهيدر، الفوتر، القائمة الجانبية، الوضع الداكن، زر واتساب الثابت،
    شريط التنقل السفلي، الاختصارات، KaTeX...)
   ========================================================================== */

"use strict";

/* ---------- أدوات صغيرة ---------- */
function $(sel, root){ return (root || document).querySelector(sel); }
function $all(sel, root){ return Array.from((root || document).querySelectorAll(sel)); }

/* ---------- تنظيف HTML القادم من ملفات المحتوى قبل عرضه ---------- */
/* نسمح بعناصر تنسيق محدودة فقط، ونحذف العناصر النشطة وكل السمات. */
function ybSanitizeHTML(value){
  const template = document.createElement("template");
  template.innerHTML = String(value == null ? "" : value);
  const allowed = new Set([
    "B","STRONG","I","EM","U","BR","UL","OL","LI","P","DIV","SPAN",
    "SUB","SUP","CODE","PRE","BLOCKQUOTE","TABLE","THEAD","TBODY","TR","TH","TD"
  ]);
  const blocked = new Set([
    "SCRIPT","STYLE","IFRAME","OBJECT","EMBED","SVG","MATH","TEMPLATE",
    "IMG","VIDEO","AUDIO","SOURCE","FORM","INPUT","BUTTON","LINK","META"
  ]);
  function clean(parent){
    Array.from(parent.childNodes).forEach(node=>{
      if(node.nodeType === 3) return;
      if(node.nodeType !== 1){ node.remove(); return; }
      const tag = node.tagName;
      if(blocked.has(tag)){ node.remove(); return; }
      if(!allowed.has(tag)){
        clean(node);
        while(node.firstChild) node.parentNode.insertBefore(node.firstChild,node);
        node.remove();
        return;
      }
      Array.from(node.attributes).forEach(attr=>node.removeAttribute(attr.name));
      clean(node);
    });
  }
  clean(template.content);
  return template.innerHTML;
}

function lsGet(key, def){
  try{ const v = localStorage.getItem(key); return (v === null) ? def : JSON.parse(v); }
  catch(e){ return def; }
}
function lsSet(key, val){
  try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){}
}
function lsDel(key){
  try{ localStorage.removeItem(key); }catch(e){}
}

/* ---------- الاسم (الدخول بدون حساب) ---------- */
function getMyName(){ return lsGet("yb-name", ""); }
function saveMyName(name){ lsSet("yb-name", String(name).trim()); }

/* ---------- الوضع الداكن ---------- */
function applyTheme(t){ document.documentElement.setAttribute("data-theme", t); }
function currentTheme(){
  return document.documentElement.getAttribute("data-theme") || "light";
}
function initTheme(){
  const saved = lsGet("yb-theme", "");
  if(saved === "dark" || saved === "light"){ applyTheme(saved); }
  else{
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
}
function toggleTheme(){
  const t = (currentTheme() === "dark") ? "light" : "dark";
  applyTheme(t);
  lsSet("yb-theme", t);
}

/* ---------- KaTeX: تحويل الصيغ الرياضية داخل عنصر ---------- */
function ybRenderMath(root){
  if(!window.renderMathInElement) return; /* إن تعذر تحميل المكتبة يبقى النص كما هو */
  try{
    renderMathInElement(root || document.body, {
      delimiters: [
        { left: "$$",  right: "$$",  display: true  },
        { left: "\\[", right: "\\]", display: true  },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
  }catch(e){ /* لا شيء */ }
}

/* ---------- Toast: رسالة صغيرة أسفل الشاشة ---------- */
let ybToastTimer = null;
function showToast(msg){
  const t = $("#toast");
  if(!t) return;
  t.textContent = msg;
  t.hidden = false;
  /* إعادة تشغيل الحركة */
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(ybToastTimer);
  ybToastTimer = setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => { t.hidden = true; }, 300);
  }, 2400);
}

/* ---------- نسخ نص (يعمل حتى عند الفتح بالنقر المزدوج) ---------- */
function copyText(txt, okMsg){
  function fallback(){
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try{
      document.execCommand("copy");
      showToast(okMsg || "تم النسخ");
    }catch(e){
      showToast("تعذر النسخ تلقائياً: " + txt);
    }
    document.body.removeChild(ta);
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt)
      .then(() => showToast(okMsg || "تم النسخ"))
      .catch(fallback);
  }else{
    fallback();
  }
}

/* ---------- أيقونات SVG مشتركة ---------- */
const ICON_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
const ICON_SUN  = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const ICON_MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICON_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const ICON_WA   = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5.3.6.9 2.2 1 2.3.1.2.1.3 0 .5-.3.7-.7 1-.5 1.3.7 1.2 1.6 2 2.7 2.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.3 1.1c.3.2.5.3.6.4 0 .2 0 .7-.2 1.4z"/></svg>';
const ICON_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const ICON_PHONE= '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
const ICON_DOC  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>';
const ICON_HOME2= '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>';
const ICON_INFO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>';
const ICON_TOOLS= '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16v12H5.2L4 17.2z"/><path d="M8 9h8M8 12h5"/></svg>';

/* ---------- شريط التنقل السفلي للهاتف ----------
   يُبنى تلقائياً في كل الصفحات، ويظهر فقط على الشاشات الصغيرة (CSS).
   العناصر: الرئيسية — الدروس (يفتح القائمة) — عن الموقع
   (الحاسبة والأدوات والخوارزميات ليست في شريط التنقل السفلي) */
function buildBottomNav(){
  const isFrench = document.documentElement.lang === "fr";
  const nav = document.getElementById("bottom-nav");
  if(!nav) return;

  const page = location.pathname.split("/").pop() || "index.html";
  const onHome = (page === "index.html" || page === "");

  const items = [
    { id:"home",  label:(document.documentElement.lang === "fr" ? "Accueil" : "الرئيسية"), icon:ICON_HOME2, active:onHome,
      href:"index.html" },
    { id:"lessons",label:(document.documentElement.lang === "fr" ? "Cours" : "الدروس"),   icon:ICON_MENU,  active:false,
      href:null },   /* فتح القائمة الجانبية */
    { id:"about",  label:(document.documentElement.lang === "fr" ? "À propos" : "عن الموقع"), icon:ICON_INFO,  active:(page === "about.html"),
      href:"about.html" },
  ];

  nav.innerHTML = items.map(it => `
    <a class="bn-item ${it.active ? "active" : ""}" ${it.href ? `href="${it.href}"` : "href=\"#\""} data-bn="${it.id}"
       aria-label="${it.label}">
      ${it.icon}
      <span>${it.label}</span>
    </a>`).join("");

  /* زر «الدروس» يفتح القائمة الجانبية بدل الانتقال لصفحة */
  const lessons = nav.querySelector('[data-bn="lessons"]');
  if(lessons){
    lessons.addEventListener("click", (e) => {
      e.preventDefault();
      toggleMenu();
    });
  }

  /* عند فتح القائمة نعلّم زر الدروس بأنه نشط */
  const p = document.getElementById("menu-panel");
  if(p){
    new MutationObserver(() => {
      const open = p.classList.contains("show");
      lessons.classList.toggle("active", open && !items.some(i => i.active));
    }).observe(p, { attributes:true, attributeFilter:["class"] });
  }
}

/* ---------- الهيدر (اسم الموقع Unesstudy فقط — بدون أي أسماء شخصية) ----------
   زر الملف الشخصي في الهيدر مباشرة تحت شريط دعوة مجموعة واتساب،
   ويفتح لوحة الملف الشخصي المنسدلة (نفس معرّفات العناصر السابقة). */
function buildHeader(){
  const h = $("#site-header");
  if(!h) return;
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
        <button class="icon-btn" id="menu-profile-trigger" type="button" title="الملف الشخصي" aria-label="الملف الشخصي" aria-expanded="false" aria-controls="menu-profile-panel">
          <span class="menu-profile-trigger-avatar-wrap">
            <img id="menu-profile-trigger-avatar" alt="الصورة الشخصية" hidden>
            <svg id="menu-profile-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
          </span>
        </button>
        <button class="icon-btn" id="theme-btn" title="الوضع الداكن / الفاتح (D)" aria-label="تبديل الوضع الداكن">${ICON_SUN}${ICON_MOON}</button>
        <button class="icon-btn" id="menu-btn" title="القائمة والإعدادات (M)" aria-label="فتح القائمة والإعدادات">${ICON_MENU}</button>
      </div>
    </div>
    <div class="profile-dropdown" id="profile-dropdown" hidden>
      <section class="menu-profile" id="menu-profile-panel" aria-labelledby="profile-section-title">
        <h3 id="profile-section-title">الملف الشخصي والحساب</h3>
        <div class="profile-identity">
          <img id="profile-avatar" src="assets/logo.svg" alt="الصورة الشخصية">
          <div class="profile-identity-copy"><b id="profile-display-name">زائر</b><span id="profile-email">الاسم محفوظ في هذا المتصفح</span></div>
        </div>
        <label class="profile-field-label" for="profile-name-input">الاسم</label>
        <input id="profile-name-input" class="profile-input" type="text" maxlength="50" autocomplete="name" placeholder="اكتب اسمك">
        <div class="profile-actions">
          <button class="btn btn-soft" id="profile-photo-button" type="button">تغيير الصورة</button>
          <input id="profile-photo-input" type="file" accept="image/jpeg,image/png,image/webp" hidden>
          <button class="btn btn-primary" id="profile-save-button" type="button">حفظ التعديلات</button>
        </div>
        <p class="profile-hint">الصورة الشخصية تُحفظ في هذا المتصفح فقط، ولا تُرفع إلى خادم الموقع.</p>
        <p id="profile-status" class="profile-status" role="status" aria-live="polite"></p>
        <button class="menu-logout" id="menu-logout" type="button" hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg>
          تسجيل الخروج من الحساب
        </button>
        <button class="menu-delete-account" id="menu-delete-account" type="button" hidden>حذف الحساب</button>
        <p class="profile-delete-note" id="profile-delete-note">حذف الحساب لا يحذف محادثاتك المحفوظة في Unesstudy AI؛ ستبقى في قاعدة البيانات، لكن قد لا تتمكن من الوصول إليها بعد حذف الحساب. اطلب حذفها بشكل منفصل إذا رغبت.</p>
      </section>
    </div>`;
  $("#theme-btn").addEventListener("click", toggleTheme);
  $("#menu-btn").addEventListener("click", toggleMenu);
  initProfileControls();
  initProfileDropdown();
}

/* ---------- لوحة الملف الشخصي المنسدلة (تحت شريط واتساب مباشرة) ---------- */
function initProfileDropdown(){
  const trigger = $("#menu-profile-trigger");
  const dropdown = $("#profile-dropdown");
  if(!trigger || !dropdown) return;

  function closeDropdown(){
    dropdown.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  }

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = dropdown.hidden;
    dropdown.hidden = !willOpen;
    trigger.setAttribute("aria-expanded", String(willOpen));
    if(willOpen) syncMenuAuthControl();
  });

  document.addEventListener("click", (e) => {
    if(dropdown.hidden) return;
    if(dropdown.contains(e.target) || trigger.contains(e.target)) return;
    closeDropdown();
  });

  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape" && !dropdown.hidden) closeDropdown();
  });
}

/* عنوان الفقرة داخل الهيدر (تُستعمل من slides.js) */
function ybSetHeaderTitle(fr, ar){
  const el = $("#h-title");
  if(!el) return;
  el.innerHTML = `
    <div class="h-sec-fr">${fr || ""}</div>
    ${ar ? `<div class="h-sec-ar">${ar}</div>` : ""}`;
}

/* ---------- الفوتر ----------
   اسم المالك يظهر مرة واحدة فقط هنا، في الجملة الثابتة CONFIG.footerCredit */
function buildFooter(){
  const f = $("#site-footer");
  if(!f) return;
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
          <a href="${whatsappLink()}" target="_blank" rel="noopener" title="واتساب">${ICON_WA} ${CONFIG.phoneDisplay}</a>
          <a href="mailto:${CONFIG.email}" title="بريد إلكتروني">${ICON_MAIL} ${CONFIG.email}</a>
          <a href="tel:${CONFIG.phoneIntl}" title="اتصال">${ICON_PHONE} اتصال</a>
          <a href="about.html" title="عن الموقع">عن الموقع</a>
          <a href="contact.html" title="صفحة التواصل">صفحة التواصل</a>
          <a href="privacy.html" title="سياسة الخصوصية">سياسة الخصوصية</a>
          <a href="terms.html" title="شروط الاستخدام">شروط الاستخدام</a>
        </div>
      </div>
      <div class="f-credit">${CONFIG.footerCredit}</div>
      <div class="f-copy">© ${CONFIG.academicYear} — ${CONFIG.siteName} — جميع الحقوق محفوظة</div>
    </div>`;
}

/* ---------- زر واتساب ثابت أنيق + أيقونة مساعد Unesstudy ----------
   واجهة المساعد («عالم المحادثة»: البومة، الفقاعات، الكشف التدريجي)
   تُبنى بالكامل في js/ai-assistant.js (window.UnesstudyAI).
   هنا نُركّبها فقط داخل #fab-root، ثم نضيف زر واتساب إلى نفس المكدس
   حتى يبقى واتساب يعمل حتى لو تعذر تحميل واجهة المساعد لأي سبب. */
function buildFab(){
  const root = $("#fab-root");
  if(!root) return;

  if(window.UnesstudyAI && typeof window.UnesstudyAI.mount === "function"){
    try{ window.UnesstudyAI.mount(root); }
    catch(e){ console.error("Unesstudy AI init failed:", e); }
  }

  let stack = $("#fab-stack");
  if(!stack){
    stack = document.createElement("div");
    stack.className = "fab-stack";
    stack.id = "fab-stack";
    root.appendChild(stack);
  }
  stack.insertAdjacentHTML("beforeend",
    `<a class="fab" id="wa-fab" href="${whatsappLink()}" target="_blank" rel="noopener" aria-label="راسلني على واتساب" title="راسلني على واتساب">
      ${ICON_WA}<span class="fab-tip">راسلني على واتساب</span>
    </a>`);
}

let menuAuthModulePromise = null;

function loadMenuAuthModule(){
  if(window.UnesstudyAuth) return Promise.resolve(window.UnesstudyAuth);
  if(menuAuthModulePromise) return menuAuthModulePromise;
  menuAuthModulePromise = new Promise((resolve,reject)=>{
    const script = document.createElement("script");
    script.src = "js/auth.js";
    script.async = true;
    script.onload = () => window.UnesstudyAuth
      ? resolve(window.UnesstudyAuth)
      : reject(new Error("تعذر تحميل خدمة تسجيل الدخول."));
    script.onerror = () => reject(new Error("تعذر تحميل ملف تسجيل الدخول."));
    document.head.appendChild(script);
  }).catch(error=>{
    menuAuthModulePromise = null;
    throw error;
  });
  return menuAuthModulePromise;
}

let profileAuthUser = null;

function profileAvatarStorageKey(user) {
  return "unesstudy-profile-avatar:" + (user && user.uid ? user.uid : "local");
}

function setProfileUI(user) {
  profileAuthUser = user || null;
  const nameInput = $("#profile-name-input");
  const avatar = $("#profile-avatar");
  const nameLabel = $("#profile-display-name");
  const emailLabel = $("#profile-email");
  const deleteButton = $("#menu-delete-account");
  if(!nameInput || !avatar || !nameLabel || !emailLabel) return;
  let savedAvatar = "";
  try { savedAvatar = localStorage.getItem(profileAvatarStorageKey(user)) || ""; } catch(e) {}
  const displayName = (user && user.displayName) || getMyName() || "زائر";
  nameInput.value = (user && user.displayName) || getMyName() || "";
  nameLabel.textContent = displayName;
  emailLabel.textContent = user && user.email ? user.email : "الاسم محفوظ في هذا المتصفح";
  const googlePhoto = user && user.photoURL ? user.photoURL : "";
  avatar.src = savedAvatar || googlePhoto || "assets/logo.svg";
  const triggerAvatar = $("#menu-profile-trigger-avatar");
  const triggerIcon = $("#menu-profile-trigger-icon");
  const triggerWrap = $(".menu-profile-trigger-avatar-wrap");
  const triggerName = $("#menu-profile-trigger-name");
  if(triggerAvatar){
    triggerAvatar.src = googlePhoto || savedAvatar || "";
    triggerAvatar.hidden = !googlePhoto && !savedAvatar;
  }
  if(triggerIcon) triggerIcon.hidden = !!googlePhoto || !!savedAvatar;
  if(triggerWrap) triggerWrap.hidden = !googlePhoto && !savedAvatar;
  avatar.hidden = !googlePhoto && !savedAvatar;
  if(triggerName) triggerName.textContent = displayName;
  if(deleteButton) deleteButton.hidden = !user;
}

function prepareProfileImage(file) {
  return new Promise((resolve,reject) => {
    if(!file || !/^image\/(jpeg|png|webp)$/i.test(file.type)) {
      reject(new Error("اختَر صورة بصيغة JPG أو PNG أو WebP.")); return;
    }
    if(file.size > 5 * 1024 * 1024) {
      reject(new Error("حجم الصورة كبير؛ الحد الأقصى هو 5 ميغابايت.")); return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("تعذرت قراءة الصورة."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("ملف الصورة غير صالح."));
      image.onload = () => {
        const side = 320, scale = Math.min(side/image.width,side/image.height);
        const width = Math.max(1,Math.round(image.width*scale));
        const height = Math.max(1,Math.round(image.height*scale));
        const canvas = document.createElement("canvas");
        canvas.width=width; canvas.height=height;
        const context=canvas.getContext("2d");
        if(!context){reject(new Error("تعذر تجهيز الصورة."));return;}
        context.drawImage(image,0,0,width,height);
        try {
          const dataUrl=canvas.toDataURL("image/jpeg",0.78);
          if(dataUrl.length>260000){reject(new Error("الصورة الناتجة كبيرة؛ اختَر صورة أصغر."));return;}
          resolve(dataUrl);
        } catch(error) { reject(new Error("تعذر حفظ الصورة في هذا المتصفح.")); }
      };
      image.src=String(reader.result||"");
    };
    reader.readAsDataURL(file);
  });
}

function initProfileControls() {
  setProfileUI(null);
  const photoButton=$("#profile-photo-button"), photoInput=$("#profile-photo-input");
  const saveButton=$("#profile-save-button"), deleteButton=$("#menu-delete-account");
  if(photoButton&&photoInput){
    photoButton.addEventListener("click",()=>photoInput.click());
    photoInput.addEventListener("change",async()=>{
      const status=$("#profile-status"), file=photoInput.files&&photoInput.files[0];
      if(!file)return;
      photoButton.disabled=true;
      try{
        const dataUrl=await prepareProfileImage(file);
        localStorage.setItem(profileAvatarStorageKey(profileAuthUser),dataUrl);
        $("#profile-avatar").src=dataUrl;
        status.textContent="تم حفظ الصورة على هذا المتصفح فقط.";
      }catch(error){status.textContent=error.message||"تعذر حفظ الصورة.";}
      finally{photoButton.disabled=false;photoInput.value="";}
    });
  }
  if(saveButton){
    saveButton.addEventListener("click",async()=>{
      const input=$("#profile-name-input"),status=$("#profile-status"),name=input.value.trim();
      if(!name||name.length>50){status.textContent="اكتب اسماً صحيحاً (من 1 إلى 50 حرفاً).";input.focus();return;}
      saveButton.disabled=true;
      try{
        if(profileAuthUser&&window.UnesstudyAuth&&typeof window.UnesstudyAuth.updateProfile==="function"){
          await window.UnesstudyAuth.updateProfile(name);
          profileAuthUser=await window.UnesstudyAuth.getCurrentUser();
        }
        saveMyName(name);
        $("#profile-display-name").textContent=name;
        const greeting=$("#greeting");
        if(greeting)greeting.textContent="أهلاً بك يا "+name;
        status.textContent=profileAuthUser?"تم تحديث الاسم في حسابك المرتبط بـGoogle والموقع.":"تم تحديث الاسم في هذا المتصفح.";
      }catch(error){status.textContent="تعذر تحديث الاسم: "+(error.message||"حاول مرة أخرى.");}
      finally{saveButton.disabled=false;}
    });
  }
  if(deleteButton){
    deleteButton.addEventListener("click",async()=>{
      const confirmed=window.confirm("تأكيد حذف الحساب؟ سيتم حذف حساب الدخول من Firebase نهائياً.\n\nمهم: محادثات Unesstudy AI المحفوظة في قاعدة البيانات لن تُحذف بهذا الإجراء، لكنها قد تصبح غير متاحة لك بعد حذف الحساب. كما أن التقدم الدراسي المحلي لن يُمسح تلقائياً.\n\nقد يطلب Google تأكيد الهوية من جديد.");
      if(!confirmed)return;
      deleteButton.disabled=true;
      try{
        const auth=await loadMenuAuthModule();
        if(typeof auth.deleteAccount!=="function")throw new Error("خدمة حذف الحساب غير متاحة حالياً.");
        const avatarKey = profileAvatarStorageKey(profileAuthUser);
        await auth.deleteAccount();
        lsDel("yb-name"); lsDel(avatarKey);
        window.location.href="index.html";
      }catch(error){
        $("#profile-status").textContent="تعذر حذف الحساب: "+(error.message||"سجّل الدخول من جديد ثم أعد المحاولة.");
        deleteButton.disabled=false;
      }
    });
  }
}

function syncMenuAuthControl(){
  const button=$("#menu-logout");
  if(!button||button.dataset.authObserver==="true")return;
  button.dataset.authObserver="true";
  loadMenuAuthModule().then(async auth=>{
    if(typeof auth.getCurrentUser==="function"){
      try{const user=await auth.getCurrentUser();button.hidden=!user;setProfileUI(user);}
      catch(error){button.hidden=true;setProfileUI(null);}
    }
    if(typeof auth.onAuthStateChanged==="function"){
      auth.onAuthStateChanged(user=>{button.hidden=!user;setProfileUI(user);});
    }
  }).catch(()=>{button.hidden=true;setProfileUI(null);button.dataset.authObserver="";});
}


/* ---------- القائمة الجانبية (Menu drawer) — تحترم أقفال الشوابتر ---------- */
function buildMenu(){
  const isFrench = document.documentElement.lang === "fr";
  const root = $("#menu-root");
  if(!root) return;

  const chaptersHTML = CHAPTERS.map(c => {
    const locked = (typeof LockSys !== "undefined") && LockSys.isLocked(c.id);

    /* فقرات الشابتر: إن كان مقفولاً نعرض ملاحظة بدل روابط الفقرات */
    const secsHTML = locked
      ? `<p class="menu-locked-note">${ICON_LOCK} ${isFrench ? "Ce chapitre est verrouillé. Cliquez sur son titre pour demander le code d’accès." : "هذا الشابتر مقفول برمز — اضغط على عنوانه لطلب رمز الفتح."}</p>`
      : (
          c.sections.map(s => `
            <a href="section.html?chap=${c.id}&sec=${s.id}">
              <span class="fr">${s.fr}</span>
              <span class="ar">${s.ar}</span>
            </a>`).join("") +
          (c.pdfReady
            ? `<a class="menu-pdf" href="${c.pdf}" download>${ICON_DOC} ${isFrench ? "Télécharger le résumé du chapitre (PDF)" : "تحميل ملخص الشابتر PDF"}</a>`
            : "")
        );

    return `
      <div class="menu-chap ${locked ? "is-locked" : ""}" data-chap="${c.id}">
        <button class="menu-chap-head" type="button" data-locked="${locked ? "1" : "0"}" aria-expanded="false">
          <span class="menu-chap-num">${c.num}</span>
          <span class="menu-chap-titles">
            <span class="fr">${c.titleFr}</span>
            <span class="ar">${c.titleAr}</span>
          </span>
          ${locked
            ? `<span class="menu-lock">${ICON_LOCK}</span>`
            : `<svg class="menu-chap-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>`}
        </button>
        <div class="menu-sec-list">${secsHTML}</div>
      </div>`;
  }).join("");

  const algoMenuHTML = (typeof ALGO_CHAPTERS_CFG !== "undefined" ? ALGO_CHAPTERS_CFG : []).map(ac => `
      <div class="menu-chap" data-chap="${ac.id}">
        <button class="menu-chap-head" type="button" data-locked="0" aria-expanded="false">
          <span class="menu-chap-num">A${ac.num}</span>
          <span class="menu-chap-titles">
            <span class="fr">${ac.titleFr}</span>
            <span class="ar">${ac.titleAr}</span>
          </span>
          <svg class="menu-chap-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="menu-sec-list">
          <a href="algo.html?view=chapter&chap=${ac.id}">
            <span class="fr">Le chapitre</span>
            <span class="ar">قراءة الشابتر</span>
          </a>
          ${ac.pdfReady && ac.pdf ? `<a class="menu-pdf" href="${ac.pdf}" download>${ICON_DOC} ${isFrench ? "Télécharger le résumé du chapitre (PDF)" : "تحميل ملخص الشابتر PDF"}</a>` : ""}
        </div>
      </div>`).join("");

  root.innerHTML = `
    <div class="menu-backdrop" id="menu-backdrop"></div>
    <aside class="menu-panel" id="menu-panel" aria-hidden="true">
      <div class="menu-head">
        <img src="${CONFIG.logo}" alt="Logo">
        <div class="menu-head-titles">
          <b>${CONFIG.siteName}</b>
          
        </div>
        <button class="icon-btn" id="menu-close" aria-label="${isFrench ? "Fermer le menu" : "إغلاق القائمة"}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="menu-body">
        <a class="menu-link" href="index.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>
          ${document.documentElement.lang === "fr" ? "Accueil" : "الرئيسية"}
        </a>
        <a class="menu-link" href="algo.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h14"/></svg>
          ${isFrench ? "Algorithmique" : "الخوارزميات والبرمجة"}
        </a>
        <a class="menu-link" href="uness-tools.html">
          ${ICON_TOOLS}
          ${document.documentElement.lang === "fr" ? "Uness Tools" : "Uness Tools — الأدوات المحلية"}
        </a>
        <a class="menu-link" href="about.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          ${document.documentElement.lang === "fr" ? "À propos" : "عن الموقع"}
        </a>
        <a class="menu-link" href="contact.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>
          ${document.documentElement.lang === "fr" ? "Contact" : "تواصل معي"}
        </a>
        ${CONFIG.GROUP_ENABLED ? `<a class="menu-link menu-group-link" href="${CONFIG.GROUP_URL}" target="_blank" rel="noopener noreferrer">${ICON_WA}<span>${CONFIG.GROUP_TEXT || "انضم إلى مجموعة Unesstudy"}</span></a>` : ""}
        <p class="menu-profile-note">الملف الشخصي متاح من زر الملف في الأعلى (تحت شريط مجموعة واتساب مباشرة).</p>
        <div class="menu-sep"></div>
        ${chaptersHTML}
        <p class="menu-section-label">Algorithmique</p>
        ${algoMenuHTML}
        <button class="menu-danger" id="menu-reset" type="button">${isFrench ? "Modifier mon nom / Effacer mes données" : "مسح بياناتي المحلية"}</button>
        <p class="menu-note">${isFrench ? "Modifiez votre nom et votre photo depuis le profil. La suppression du compte ne supprime pas les conversations enregistrées." : "يمكنك تعديل اسمك وصورتك من الملف الشخصي. حذف الحساب لا يحذف محادثات المساعد المحفوظة؛ راجع سياسة الخصوصية."}</p>
      </div>
    </aside>`;

  /* الملف الشخصي الآن في الهيدر (buildHeader) — لا إعادة ربط هنا */

  /* فتح/إغلاق */
  $("#menu-backdrop").addEventListener("click", closeMenu);
  $("#menu-close").addEventListener("click", closeMenu);

  /* رؤوس الشوابتر: مقفول → نافذة القفل، مفتوح → أكورديون */
  $all(".menu-chap-head").forEach(btn => {
    btn.addEventListener("click", () => {
      if(btn.dataset.locked === "1"){
        const item = btn.closest(".menu-chap");
        LockSys.openModal(item.dataset.chap, { onSuccess: () => location.reload() });
        return;
      }
      const item = btn.closest(".menu-chap");
      const wasOpen = item.classList.contains("open");
      /* أغلق البقية لتبقى القائمة مرتبة */
      $all(".menu-chap.open").forEach(x => x.classList.remove("open"));
      if(!wasOpen) item.classList.add("open");
      btn.setAttribute("aria-expanded", wasOpen ? "false" : "true");
    });
  });

  /* تسجيل الخروج من الموقع بالكامل عبر Firebase Authentication */
  $("#menu-logout").addEventListener("click", async()=>{
    if(!window.confirm("واش متأكد بغيتي تسجل الخروج من Unesstudy؟ غادي ترجع لشاشة البداية، ولكن التقدم الدراسي والمحادثات المحفوظة ما غاديش يتمسحو.")) return;
    const button = $("#menu-logout");
    button.disabled = true;
    try{
      const auth = await loadMenuAuthModule();
      await auth.signOut();
      lsDel("yb-name");
      location.href = "index.html";
    }catch(error){
      showToast("تعذر تسجيل الخروج: " + (error.message || "حاول مرة أخرى."));
      button.disabled = false;
    }
  });

  /* مسح البيانات */
  $("#menu-reset").addEventListener("click", resetMyData);

  /* كل رابط داخل القائمة يغلق القائمة */
  $all("#menu-panel a").forEach(a => a.addEventListener("click", closeMenu));

  /* Task 2: إظهار «تحميل ملخص الشابتر PDF» في القائمة الجانبية تلقائياً
     بمجرد رفع الملف إلى assets/pdf (فحص pdfOnServer في js/data.js).
     الشابتر المقفول لا يُفحص — لا طلب شبكة ولا تسريب للمسار. */
  CHAPTERS.filter(c => !c.pdfReady && c.pdf).forEach(c => {
    pdfOnServer(c).then(ok => {
      if(!ok) return;
      const list = document.querySelector(`.menu-chap[data-chap="${c.id}"] .menu-sec-list`);
      if(list && !list.querySelector(".menu-pdf")){
        list.insertAdjacentHTML("beforeend",
          `<a class="menu-pdf" href="${c.pdf}" download>${ICON_DOC} ${isFrench ? "Télécharger le résumé du chapitre (PDF)" : "تحميل ملخص الشابتر PDF"}</a>`);
        const a = list.querySelector(".menu-pdf:last-child");
        if(a) a.addEventListener("click", closeMenu);
      }
    });
  });
}

function openMenu(){
  if(document.body.classList.contains("entry-pending")) return;
  syncMenuAuthControl();
  const p = $("#menu-panel"), b = $("#menu-backdrop");
  if(!p) return;
  p.classList.add("show");
  b.classList.add("show");
  p.setAttribute("aria-hidden", "false");
}
function closeMenu(){
  const p = $("#menu-panel"), b = $("#menu-backdrop");
  if(!p) return;
  p.classList.remove("show");
  b.classList.remove("show");
  p.setAttribute("aria-hidden", "true");
}
function toggleMenu(){
  ($("#menu-panel") && $("#menu-panel").classList.contains("show")) ? closeMenu() : openMenu();
}

/* ---------- مسح البيانات الشخصية ---------- */
function resetMyData(){
  const ok = confirm("سيتم مسح اسمك وتقدمك ونتائجك وملاحظاتك وأي فتح للشوابتر المقفولة من هذا المتصفح.\nالوضع الداكن يبقى كما هو.\nمتابعة؟");
  if(!ok) return;
  const keys = [];
  for(let i = 0; i < localStorage.length; i++){
    const k = localStorage.key(i);
    if(k && k.indexOf("yb-") === 0 && k !== "yb-theme") keys.push(k);
  }
  keys.forEach(lsDel);
  for(let i = localStorage.length - 1; i >= 0; i--){
    const key = localStorage.key(i);
    if(key && key.indexOf("unesstudy-profile-avatar:") === 0) lsDel(key);
  }
  showToast("تم مسح بياناتك");
  setTimeout(() => { location.href = "index.html"; }, 600);
}


/* ---------- شريط دعوة مجموعة واتساب ---------- */
const GROUP_INVITE_DISMISS_KEY = "uness-group-invite-dismissed-until";

function groupInviteWasDismissed(){
  try{
    const dismissedUntil = Number(localStorage.getItem(GROUP_INVITE_DISMISS_KEY) || 0);
    if(dismissedUntil > Date.now()) return true;
    if(dismissedUntil) localStorage.removeItem(GROUP_INVITE_DISMISS_KEY);
  }catch(e){}
  return false;
}

function buildGroupInviteBar(){
  if(!CONFIG.GROUP_ENABLED || groupInviteWasDismissed()) return;
  const header = $("#site-header");
  if(!header || $("#group-invite-bar")) return;

  const style = document.createElement("style");
  style.id = "group-invite-bar-styles";
  style.textContent = [
    "#group-invite-bar{width:100%;background:#25D366;color:#fff;direction:rtl;line-height:1.35;font-family:inherit;padding:6px 12px;}",
    "#group-invite-bar *{box-sizing:border-box;}",
    "#group-invite-bar .group-invite-inner{width:min(1120px,100%);min-width:0;margin:0 auto;display:flex;align-items:center;justify-content:center;gap:10px;}",
    "#group-invite-bar .group-invite-icon{display:flex;align-items:center;justify-content:center;flex:0 0 22px;width:22px;height:22px;}",
    "#group-invite-bar .group-invite-icon svg{display:block;width:22px;height:22px;}",
    "#group-invite-bar .group-invite-text{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font-size:.88rem;font-weight:800;}",
    "#group-invite-bar .group-invite-join{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:30px;padding:4px 13px;border:1px solid rgba(255,255,255,.65);border-radius:99px;color:#fff;font-size:.78rem;font-weight:800;text-decoration:none;white-space:nowrap;}",
    "#group-invite-bar .group-invite-join:hover{background:rgba(0,0,0,.10);}",
    "#group-invite-bar .group-invite-close{flex:0 0 28px;width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:0;border-radius:50%;background:transparent;color:#fff;font:inherit;font-size:22px;line-height:1;cursor:pointer;}",
    "#group-invite-bar .group-invite-close:hover{background:rgba(0,0,0,.12);}",
    "#group-invite-bar a:focus-visible,#group-invite-bar button:focus-visible{outline:2px solid #fff;outline-offset:2px;}",
    "@media(max-width:480px){#group-invite-bar{padding:5px 8px;}#group-invite-bar .group-invite-inner{gap:6px;}#group-invite-bar .group-invite-icon,#group-invite-bar .group-invite-icon svg{width:19px;height:19px;}#group-invite-bar .group-invite-icon{flex-basis:19px;}#group-invite-bar .group-invite-text{font-size:.76rem;text-align:start;}#group-invite-bar .group-invite-join{min-height:28px;padding:4px 9px;font-size:.7rem;}#group-invite-bar .group-invite-close{flex-basis:24px;width:24px;height:24px;font-size:20px;}}",
    "@media print{#group-invite-bar{display:none!important;}}"
  ].join("\n");
  document.head.appendChild(style);

  const bar = document.createElement("div");
  bar.id = "group-invite-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", CONFIG.GROUP_TEXT);
  bar.dir = "rtl";
  bar.innerHTML =
    '<div class="group-invite-inner">' +
      '<span class="group-invite-icon">' + ICON_WA.replace("<svg ", '<svg aria-hidden="true" focusable="false" ') + '</span>' +
      '<span class="group-invite-text"></span>' +
      '<a class="group-invite-join" target="_blank" rel="noopener noreferrer"></a>' +
      '<button class="group-invite-close" id="group-invite-close" type="button" aria-label="إغلاق" title="إغلاق">×</button>' +
    '</div>';
  bar.querySelector(".group-invite-text").textContent = CONFIG.GROUP_TEXT;
  const joinLink = bar.querySelector(".group-invite-join");
  joinLink.href = CONFIG.GROUP_URL;
  joinLink.textContent = CONFIG.GROUP_BTN;
  header.parentNode.insertBefore(bar, header);

  bar.querySelector("#group-invite-close").addEventListener("click", () => {
    try{
      localStorage.setItem(GROUP_INVITE_DISMISS_KEY, String(Date.now() + 7 * 24 * 60 * 60 * 1000));
    }catch(e){}
    bar.remove();
  });
}

/* ---------- اختصارات لوحة المفاتيح ----------
   M : القائمة   |   D : الوضع الداكن
   الأسهم ← → : التنقل بين الشرائح (تُدار في slides.js داخل صفحات الفقرات)
--------------------------------------------------------------- */
document.addEventListener("keydown", (e) => {
  const t = e.target;
  const tag = (t.tagName || "").toLowerCase();
  if(tag === "input" || tag === "textarea" || t.isContentEditable) return;

  /* أثناء شاشة الترحيب لا نتفاعل مع الاختصارات */
  const w = document.getElementById("welcome");
  if(w && !w.hidden) return;

  if(e.key === "m" || e.key === "M"){ toggleMenu(); }
  else if(e.key === "d" || e.key === "D"){ toggleTheme(); }
});

/* ---------- التشغيل الأولي ---------- */
document.addEventListener("DOMContentLoaded", () => {
  buildGroupInviteBar();
  initTheme();
  buildHeader();
  buildFooter();
  buildMenu();
  buildFab();
  buildBottomNav();
  ybRenderMath(document.body); /* في حال وجود صيغ في صفحات ثابتة */
});
