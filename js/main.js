/* ==========================================================================
   main.js — الوظائف المشتركة بين كل صفحات الموقع
   (الهيدر، الفوتر، القائمة الجانبية، الوضع الداكن، زر واتساب الثابت،
    شريط التنقل السفلي، الاختصارات، KaTeX...)
   ========================================================================== */

"use strict";

/* ---------- أدوات صغيرة ---------- */
function $(sel, root){ return (root || document).querySelector(sel); }
function $all(sel, root){ return Array.from((root || document).querySelectorAll(sel)); }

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
   العناصر: الرئيسية — الدروس (يفتح القائمة) — الأدوات (الحاسبة) — عن الموقع */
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
    { id:"tools",  label:(document.documentElement.lang === "fr" ? "Outils" : "الأدوات"),  icon:ICON_TOOLS, active:(page === "tools.html"),
      href:"tools.html" },   /* صفحة الحاسبة: علمية، عقدية، متعددات حدود، كسور */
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

/* ---------- الهيدر (اسم الموقع Uness فقط — بدون أي أسماء شخصية) ---------- */
function buildHeader(){
  const h = $("#site-header");
  if(!h) return;
  h.innerHTML = `
    <div class="h-inner">
      <a class="h-brand" href="index.html">
        <img class="h-logo" src="${CONFIG.logo}" alt="Logo ${CONFIG.siteName}"
             onerror="this.onerror=null;this.src='assets/logo.jpg';">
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
          <img src="${CONFIG.logo}" alt="Logo" onerror="this.onerror=null;this.src='assets/logo.jpg';">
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

/* ---------- زر واتساب ثابت أنيق (يظهر في كل الصفحات) ---------- */

function buildFab(){
  const root = $("#fab-root");
  if(!root) return;
  const aiFace = '<span class="uness-ai-avatar" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="19" fill="#203d86" stroke="#fff" stroke-width="1.2"/><path d="M15 20a9 9 0 0 1 18 0v8a9 9 0 0 1-18 0z" fill="#f8fbff"/><path d="M19 24h.1m9.8 0h.1" stroke="#16265b" stroke-width="3.5" stroke-linecap="round"/><path d="M20 30c2.2 2.2 5.8 2.2 8 0" stroke="#e02027" stroke-width="1.8" stroke-linecap="round"/><path d="M24 11V6m-2-1h4" stroke="#f5d36b" stroke-width="1.8" stroke-linecap="round"/></svg></span>';
  root.innerHTML = '<div class="fab-stack" id="fab-stack">' +
    '<button class="uness-ai-fab" id="uness-ai-open" type="button" aria-label="افتح Uness AI" aria-controls="uness-ai-panel" aria-expanded="false">' +
      aiFace + '<span class="uness-ai-label">Uness AI</span><span class="uness-ai-spark" aria-hidden="true">✦</span></button>' +
    '<a class="fab" id="wa-fab" href="' + whatsappLink() + '" target="_blank" rel="noopener" aria-label="راسلني على واتساب" title="راسلني على واتساب">' +
      ICON_WA + '<span class="fab-tip">راسلني على واتساب</span></a></div>' +
    '<section class="uness-ai-panel" id="uness-ai-panel" role="dialog" aria-labelledby="uness-ai-title" hidden>' +
      '<header class="uness-ai-head">' + aiFace.replace("uness-ai-avatar","uness-ai-avatar uness-ai-avatar-large") +
        '<div class="uness-ai-head-copy"><strong id="uness-ai-title">Uness AI</strong><span><i></i> مساعدك الدراسي الذكي</span></div>' +
        '<button class="uness-ai-close" id="uness-ai-close" type="button" aria-label="إغلاق المحادثة">×</button></header>' +
      '<div class="uness-ai-conversations" id="uness-ai-conversations" hidden>' +
        '<label class="uness-ai-conversation-label" for="uness-ai-conversation-select">المحادثات السابقة</label>' +
        '<select id="uness-ai-conversation-select" aria-label="اختر محادثة"></select>' +
        '<button id="uness-ai-new" type="button">＋ محادثة جديدة</button></div>' +
      '<div class="uness-ai-messages" id="uness-ai-messages" aria-live="polite">' +
        '<div class="uness-ai-welcome"><span class="uness-ai-welcome-icon">✦</span><strong>مرحباً بك في Uness AI</strong><p>أنا مساعدك الدراسي. اسألني على الدروس أو التمارين أو أي فكرة بغيتي تفهمها.</p></div></div>' +
      '<div class="uness-ai-auth" id="uness-ai-auth" hidden><p>باش تستعمل المساعد، سجّل الدخول بحساب Google أولاً.</p><button id="uness-ai-google" type="button">المتابعة باستخدام Google</button></div>' +
      '<form class="uness-ai-compose" id="uness-ai-form">' +
        '<textarea id="uness-ai-input" rows="1" maxlength="4000" placeholder="اكتب سؤالك هنا..." aria-label="رسالتك إلى Uness AI" required></textarea>' +
        '<button id="uness-ai-send" type="submit" aria-label="إرسال الرسالة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></svg></button></form>' +
      '<p class="uness-ai-status" id="uness-ai-status" role="status"></p></section>';

  const panel=$("#uness-ai-panel"), open=$("#uness-ai-open"), input=$("#uness-ai-input");
  const messages=$("#uness-ai-messages"), status=$("#uness-ai-status");
  const authBox=$("#uness-ai-auth"), google=$("#uness-ai-google"), send=$("#uness-ai-send");
  const conversationsBar=$("#uness-ai-conversations");
  const conversationSelect=$("#uness-ai-conversation-select");
  const newConversationButton=$("#uness-ai-new");
  let pendingMessage="", activeConversationId=null, conversations=[], historyRequest=0;

  let authModulePromise=null;
  function ensureAuthModule(){
    if(window.UnesstudyAuth) return Promise.resolve(window.UnesstudyAuth);
    if(authModulePromise) return authModulePromise;
    authModulePromise=new Promise((resolve,reject)=>{
      const script=document.createElement("script");
      script.src="js/auth.js";
      script.async=true;
      script.onload=()=>{
        if(window.UnesstudyAuth) resolve(window.UnesstudyAuth);
        else reject(new Error("تعذر تحميل خدمة تسجيل الدخول."));
      };
      script.onerror=()=>reject(new Error("تعذر تحميل ملف تسجيل الدخول."));
      document.head.appendChild(script);
    }).catch(error=>{authModulePromise=null;throw error;});
    return authModulePromise;
  }

  function showWelcome(){
    messages.innerHTML='<div class="uness-ai-welcome"><span class="uness-ai-welcome-icon">✦</span><strong>مرحباً بك في Uness AI</strong><p>أنا مساعدك الدراسي. اسألني على الدروس أو التمارين أو أي فكرة بغيتي تفهمها.</p></div>';
  }
  function addMessage(value,role){
    const node=document.createElement("div");
    node.className="uness-ai-message "+role;
    node.textContent=String(value==null?"":value);
    messages.appendChild(node);
    messages.scrollTop=messages.scrollHeight;
    return node;
  }
  function setBusy(busy){
    send.disabled=busy; input.disabled=busy;
    newConversationButton.disabled=busy; conversationSelect.disabled=busy;
  }
  async function apiRequest(path,options){
    const auth=await ensureAuthModule();
    const token=await auth.getIdToken(false);
    const base=auth.getApiBaseUrl();
    if(!base) throw new Error("رابط خدمة Uness AI غير مضبوط.");
    const response=await fetch(base.replace(/\/+$/,"")+path,{
      method:(options&&options.method)||"GET",
      headers:Object.assign({"Authorization":"Bearer "+token},(options&&options.body?{"Content-Type":"application/json"}:{}),(options&&options.headers)||{}),
      body:options&&options.body?JSON.stringify(options.body):undefined
    });
    let data={}; try{data=await response.json();}catch(e){}
    if(!response.ok) throw new Error(data.error||data.message||("HTTP "+response.status));
    return data;
  }
  function renderConversationOptions(){
    conversationSelect.innerHTML="";
    conversations.forEach(item=>{
      const option=document.createElement("option");
      option.value=String(item.id);
      option.textContent=item.title||"محادثة";
      conversationSelect.appendChild(option);
    });
    conversationSelect.value=activeConversationId==null?"":String(activeConversationId);
    conversationsBar.hidden=false;
  }
  async function loadConversationMessages(id){
    const requestId=++historyRequest;
    const data=await apiRequest("/conversations/"+encodeURIComponent(id)+"/messages");
    if(requestId!==historyRequest||String(activeConversationId)!==String(id)) return;
    messages.replaceChildren();
    const rows=Array.isArray(data.messages)?data.messages:[];
    if(!rows.length){showWelcome();return;}
    rows.forEach(row=>{
      if((row.role==="user"||row.role==="assistant")&&typeof row.content==="string") addMessage(row.content,row.role);
    });
    messages.scrollTop=messages.scrollHeight;
  }
  async function loadConversations(preferredId){
    const data=await apiRequest("/conversations");
    conversations=Array.isArray(data.conversations)?data.conversations:[];
    if(!conversations.length){
      const created=await apiRequest("/conversations",{method:"POST",body:{title:"محادثة جديدة"}});
      if(created.conversation) conversations=[created.conversation];
    }
    const wanted=preferredId==null?null:String(preferredId);
    const selected=conversations.find(item=>String(item.id)===wanted)||conversations[0]||null;
    activeConversationId=selected?Number(selected.id):null;
    renderConversationOptions();
    if(activeConversationId!=null) await loadConversationMessages(activeConversationId);
    else showWelcome();
  }
  async function createConversation(){
    setBusy(true); status.textContent="جارٍ إنشاء محادثة جديدة...";
    try{
      const data=await apiRequest("/conversations",{method:"POST",body:{title:"محادثة جديدة"}});
      if(!data.conversation||!data.conversation.id) throw new Error("لم يتم إنشاء المحادثة.");
      await loadConversations(data.conversation.id);
      status.textContent="تم إنشاء محادثة جديدة."; input.focus();
    }catch(error){status.textContent="تعذر إنشاء المحادثة: "+(error.message||"حاول مرة أخرى.");}
    finally{setBusy(false);}
  }
  async function handleAuthUser(user){
    if(!user){
      activeConversationId=null; conversations=[]; conversationsBar.hidden=true;
      showWelcome(); authBox.hidden=false; status.textContent="سجّل الدخول لعرض محادثاتك.";
      return;
    }
    authBox.hidden=true;
    status.textContent="مسجل الدخول باسم "+(user.displayName||(user.email?user.email.split("@")[0]:"Google"))+".";
    try{await loadConversations();status.textContent="";}
    catch(error){conversationsBar.hidden=true;status.textContent="تعذر تحميل المحادثات: "+(error.message||"حاول تحديث الصفحة.");}
  }
  async function openChat(){
    if(document.body.classList.contains("entry-pending")) return;
    panel.hidden=false; open.setAttribute("aria-expanded","true");
    try{
      const auth=await ensureAuthModule();
      await handleAuthUser(await auth.getCurrentUser());
    }catch(error){authBox.hidden=false;status.textContent="تعذر التحقق من جلسة Google. حاول تحديث الصفحة.";}
    input.focus();
  }
  function closeChat(){panel.hidden=true;open.setAttribute("aria-expanded","false");open.focus();}
  async function sendMessage(value){
    const message=String(value||"").trim(); if(!message) return;
    try{await (await ensureAuthModule()).getIdToken(false);}
    catch(error){
      if(error&&error.code==="auth/no-current-user"){
        pendingMessage=message;authBox.hidden=false;status.textContent="تسجيل الدخول مطلوب قبل بدء المحادثة.";
      }else status.textContent="تعذر التحقق من جلسة Google. حدّث الصفحة وحاول مجدداً.";
      return;
    }
    authBox.hidden=true;
    if(activeConversationId==null){
      try{await loadConversations();}
      catch(error){status.textContent="تعذر تحميل المحادثات: "+error.message;return;}
    }
    addMessage(message,"user"); input.value=""; input.style.height="auto";
    setBusy(true); status.textContent="Uness AI كايحضّر الجواب...";
    const typing=addMessage("...","assistant typing");
    try{
      const data=await apiRequest("/chat",{method:"POST",body:{message,conversationId:activeConversationId}});
      if(data.conversationId) activeConversationId=Number(data.conversationId);
      typing.textContent=String(data.answer||"لم يصلني جواب واضح. حاول مرة أخرى.");
      typing.classList.remove("typing"); status.textContent="";
      await loadConversations(activeConversationId);
    }catch(error){
      typing.remove();
      addMessage("وقع مشكل أثناء الاتصال: "+(error.message||"حاول مرة أخرى."),"assistant error");
      status.textContent="تحقق من الإنترنت وحاول مجدداً.";
    }finally{setBusy(false);input.focus();messages.scrollTop=messages.scrollHeight;}
  }

  open.addEventListener("click",openChat);
  $("#uness-ai-close").addEventListener("click",closeChat);
  $("#uness-ai-form").addEventListener("submit",event=>{event.preventDefault();if(!send.disabled)sendMessage(input.value);});
  input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,112)+"px";});
  conversationSelect.addEventListener("change",async()=>{
    const id=Number(conversationSelect.value);
    if(!Number.isSafeInteger(id)||id<=0) return;
    activeConversationId=id; setBusy(true); status.textContent="جارٍ تحميل المحادثة...";
    try{await loadConversationMessages(id);status.textContent="";}
    catch(error){status.textContent="تعذر تحميل المحادثة: "+(error.message||"حاول مرة أخرى.");}
    finally{setBusy(false);}
  });
  newConversationButton.addEventListener("click",createConversation);
  google.addEventListener("click",async()=>{
    google.disabled=true;google.textContent="جارٍ الاتصال بـ Google...";
    try{
      const auth=await ensureAuthModule();
      await auth.signInWithGoogle();
      await handleAuthUser(await auth.getCurrentUser());
      const pending=pendingMessage;pendingMessage="";
      if(pending) await sendMessage(pending);
      else status.textContent="تم تسجيل الدخول. اكتب سؤالك الآن.";
    }catch(error){status.textContent=error.message||"تعذر تسجيل الدخول باستخدام Google.";}
    finally{google.disabled=false;google.textContent="المتابعة باستخدام Google";}
  });
  ensureAuthModule().then(auth=>{
    if(typeof auth.onAuthStateChanged==="function") auth.onAuthStateChanged(user=>{handleAuthUser(user);});
  }).catch(error=>{status.textContent=error.message||"تعذر تحميل خدمة تسجيل الدخول.";});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!panel.hidden)closeChat();});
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

function syncMenuAuthControl(){
  const button = $("#menu-logout");
  if(!button || button.dataset.authObserver === "true") return;
  button.dataset.authObserver = "true";
  loadMenuAuthModule().then(async auth=>{
    if(typeof auth.getCurrentUser === "function"){
      try{
        button.hidden = !(await auth.getCurrentUser());
      }catch(error){
        button.hidden = true;
      }
    }
    if(typeof auth.onAuthStateChanged === "function"){
      auth.onAuthStateChanged(user=>{
        button.hidden = !user;
      });
    }
  }).catch(()=>{
    button.hidden = true;
    button.dataset.authObserver = "";
  });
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

  root.innerHTML = `
    <div class="menu-backdrop" id="menu-backdrop"></div>
    <aside class="menu-panel" id="menu-panel" aria-hidden="true">
      <div class="menu-head">
        <img src="${CONFIG.logo}" alt="Logo" onerror="this.onerror=null;this.src='assets/logo.jpg';">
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
        <a class="menu-link" href="tools.html">
          ${ICON_TOOLS}
          ${document.documentElement.lang === "fr" ? "Outils et calculatrice" : "الأدوات والحاسبة"}
        </a>
        <a class="menu-link" href="about.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          ${document.documentElement.lang === "fr" ? "À propos" : "عن الموقع"}
        </a>
        <a class="menu-link" href="contact.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>
          ${document.documentElement.lang === "fr" ? "Contact" : "تواصل معي"}
        </a>
        <div class="menu-sep"></div>
        <button class="menu-logout" id="menu-logout" type="button" hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg>
          ${isFrench ? "Se déconnecter de Unesstudy" : "تسجيل الخروج من Unesstudy"}
        </button>
        <div class="menu-sep"></div>
        ${chaptersHTML}
        <button class="menu-danger" id="menu-reset" type="button">${isFrench ? "Modifier mon nom / Effacer mes données" : "تغيير الاسم / مسح بياناتي"}</button>
        <p class="menu-note">${isFrench ? "Le nom et la progression sont conservés dans ce navigateur. Le compte Google et les conversations IA sont traités séparément ; consultez la politique de confidentialité." : "الاسم والتقدم الدراسي محفوظان في هذا المتصفح، أما حساب Google ومحادثات المساعد فتُعالج بشكل منفصل؛ راجع سياسة الخصوصية."}</p>
      </div>
    </aside>`;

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

  /* Task 2: إظهار «${isFrench ? "Télécharger le résumé du chapitre (PDF)" : "تحميل ملخص الشابتر PDF"}» في القائمة الجانبية تلقائياً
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
