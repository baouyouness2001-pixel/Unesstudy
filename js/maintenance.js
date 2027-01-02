/* ==========================================================================
   maintenance.js — Visitor-only maintenance screen.
   Only the verified Google account listed in config.js can bypass the screen.
   This is a presentation gate for this static site, not server-side API access
   control. The Cloudflare Worker/API is intentionally left unchanged.
   ========================================================================== */
(function () {
  "use strict";

  const isFrench = document.documentElement.lang === "fr";
  let maintenanceScreen = null;

  /* وضع الصيانة يُدار من config.js (CONFIG.MAINTENANCE.enabled).
     إن كان الموقع مفتوحاً نُظهر الصفحة فوراً دون أي فحص أو وميض. */
  function maintenanceEnabled(){
    try{
      return !!(typeof CONFIG !== "undefined" && CONFIG.MAINTENANCE && CONFIG.MAINTENANCE.enabled);
    }catch(e){ return false; }
  }

  function adminEmail(){
    try{
      const email = CONFIG && CONFIG.MAINTENANCE && CONFIG.MAINTENANCE.adminEmail;
      if(typeof email === "string" && email) return email;
    }catch(e){}
    return "baouyouness2001@gmail.com";
  }

  /* Prevent page flash while Firebase restores the existing login session.
     maintenance.js يُحمَّل قبل config.js لذلك القرار النهائي يتأجل
     إلى DOMContentLoaded حيث يكون CONFIG متاحاً. */
  document.documentElement.style.visibility = "hidden";

  function revealSite() {
    if (maintenanceScreen) {
      document.body.classList.remove("unes-gated");
      maintenanceScreen.remove();
      maintenanceScreen = null;
    }
    document.documentElement.style.visibility = "visible";
  }

  const ADMIN_EMAIL = adminEmail();

  function isAdmin(user) {
    return !!(
      user &&
      typeof user.email === "string" &&
      user.email.trim().toLowerCase() === ADMIN_EMAIL &&
      user.emailVerified === true
    );
  }

  function admitAdmin(auth) {
    // A session can end in another tab, even on a standalone policy page.
    // Reload behind the gate so a subsequent login cannot see the old view.
    auth.onAuthStateChanged(user => {
      if (isAdmin(user)) {
        revealSite();
      } else {
        document.documentElement.style.visibility = "hidden";
        location.reload();
      }
    });
  }

  function showMaintenance(auth) {
    if (maintenanceScreen) {
      document.documentElement.style.visibility = "visible";
      return;
    }

    const style = document.createElement("style");
    // Keep the underlying controls unreachable if entry.css fails to load.
    style.textContent = [
      "body.unes-gated > :not(.unes-maintenance){display:none!important}",
      "html,body{min-height:100%;margin:0!important;}",
      ".unes-maintenance{position:fixed;inset:0;z-index:2147483647;min-height:100vh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;overflow:auto;padding:24px;text-align:center;direction:rtl;background:#f4f6fb;color:#17233d;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;}",
      ".unes-maintenance-card{width:min(520px,100%);box-sizing:border-box;padding:42px 28px;border:1px solid #e1e7f0;border-radius:24px;background:#fff;box-shadow:0 18px 55px rgba(24,42,76,.09);}",
      ".unes-maintenance-logo{width:76px;height:76px;object-fit:contain;margin:0 auto 18px;}",
      ".unes-maintenance h1{margin:0 0 12px;font-size:clamp(1.8rem,6vw,2.5rem);font-weight:900;color:#142747;}",
      ".unes-maintenance p{margin:0;color:#5e6c82;font-size:1.04rem;line-height:1.9;}",
      ".unes-maintenance-mark{width:54px;height:4px;margin:24px auto 0;border-radius:8px;background:#c49a45;}",
      ".unes-maintenance-login{display:flex;align-items:center;justify-content:center;width:30px;height:30px;margin:19px auto 0;padding:0;border:1px solid rgba(27,55,107,.18);border-radius:50%;background:rgba(27,55,107,.055);color:#1b376b;opacity:.48;cursor:pointer;transition:opacity .18s ease,background .18s ease,transform .18s ease;}",
      ".unes-maintenance-login:hover,.unes-maintenance-login:focus-visible{opacity:1;background:rgba(27,55,107,.12);transform:scale(1.08);outline:2px solid rgba(27,55,107,.25);outline-offset:2px;}",
      ".unes-maintenance-login:disabled{opacity:.35;cursor:wait;}",
      ".unes-maintenance-login svg{width:15px;height:15px;}",
      ".unes-maintenance-status{min-height:1.5em;margin-top:10px!important;font-size:.82rem!important;color:#a33!important;}",
      "@media(prefers-color-scheme:dark){.unes-maintenance{background:#101827;color:#eef3fb}.unes-maintenance-card{background:#182438;border-color:#2a3b55}.unes-maintenance h1{color:#fff}.unes-maintenance p{color:#bdc9da}.unes-maintenance-login{background:rgba(160,185,255,.08);border-color:rgba(160,185,255,.2);color:#b8caff}.unes-maintenance-login:hover,.unes-maintenance-login:focus-visible{background:rgba(160,185,255,.18)}.unes-maintenance-status{color:#ffb4a9!important}}"
    ].join("");
    document.head.appendChild(style);

    maintenanceScreen = document.createElement("main");
    maintenanceScreen.className = "unes-maintenance";
    maintenanceScreen.setAttribute("role", "main");
    maintenanceScreen.setAttribute("aria-labelledby", "unes-maintenance-title");

    const card = document.createElement("section");
    card.className = "unes-maintenance-card";

    const logo = document.createElement("img");
    logo.className = "unes-maintenance-logo";
    logo.src = "assets/logo.svg";
    logo.alt = "Unesstudy";

    const heading = document.createElement("h1");
    heading.id = "unes-maintenance-title";
    heading.textContent = isFrench ? "Fermé pour maintenance" : "مغلق للصيانة";

    const message = document.createElement("p");
    message.textContent = isFrench
      ? "Le site Unesstudy est temporairement indisponible pour maintenance. Merci de revenir bientôt."
      : "موقع Unesstudy مغلق مؤقتاً لإجراء بعض أعمال الصيانة والتطوير. شكراً لتفهمكم، نراكم قريباً.";

    const mark = document.createElement("div");
    mark.className = "unes-maintenance-mark";
    mark.setAttribute("aria-hidden", "true");

    /* Small, discreet key icon: opens the admin-only Google sign-in flow. */
    const loginButton = document.createElement("button");
    loginButton.type = "button";
    loginButton.className = "unes-maintenance-login";
    loginButton.setAttribute("aria-label", isFrench ? "Accès administrateur" : "دخول المسؤول");
    loginButton.title = isFrench ? "Accès administrateur" : "دخول المسؤول";
    loginButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/></svg>';

    const status = document.createElement("p");
    status.className = "unes-maintenance-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.textContent = "";

    loginButton.addEventListener("click", async function () {
      if (!auth || typeof auth.signInWithGoogle !== "function") {
        status.textContent = isFrench
          ? "Le service de connexion est indisponible."
          : "خدمة تسجيل الدخول غير متاحة حالياً.";
        return;
      }
      loginButton.disabled = true;
      status.textContent = isFrench ? "Connexion à Google..." : "جارٍ تسجيل الدخول عبر Google...";
      try {
        /* Do not await getCurrentUser()/signOut() here: that can consume the
           browser's transient user activation and cause the Google popup to be
           blocked before it opens. The auth module requests account selection. */
        const user = await auth.signInWithGoogle();
        if (isAdmin(user) && isAdmin(await auth.getCurrentUser())) {
          admitAdmin(auth);
          return;
        }
        status.textContent = isFrench
          ? "Ce compte Google n'a pas l'autorisation administrateur."
          : "هاد الحساب ما عندوش صلاحية Admin.";
      } catch (error) {
        if (error?.code === "auth/popup-blocked") {
          status.textContent = isFrench
            ? "Autorisez les fenêtres pop-up pour ce site, puis réessayez."
            : "اسمح بالنوافذ المنبثقة لهذا الموقع ثم حاول مرة أخرى.";
        } else if (error?.code === "auth/popup-closed-by-user") {
          status.textContent = isFrench ? "Connexion annulée." : "تم إلغاء تسجيل الدخول.";
        } else {
          status.textContent = isFrench
            ? "Échec de connexion. Réessayez."
            : "تعذر تسجيل الدخول. حاول مرة أخرى.";
          console.warn("[Unesstudy Maintenance Auth]", error?.code || "Sign-in failed");
        }
      } finally {
        loginButton.disabled = false;
      }
    });

    card.append(logo, heading, message, mark, loginButton, status);
    maintenanceScreen.appendChild(card);
    document.body.classList.add("unes-gated");
    document.body.appendChild(maintenanceScreen);
    document.documentElement.style.visibility = "visible";
  }

  function loadAuthModule() {
    if (window.UnesstudyAuth) return Promise.resolve(window.UnesstudyAuth);
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-maintenance-auth="true"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(window.UnesstudyAuth), { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = "js/auth.js";
      script.async = true;
      script.dataset.maintenanceAuth = "true";
      script.onload = () => window.UnesstudyAuth
        ? resolve(window.UnesstudyAuth)
        : reject(new Error("Authentication module unavailable"));
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function checkAccess() {
    /* الموقع مفتوح (CONFIG.MAINTENANCE.enabled = false): لا فحص ولا شاشة صيانة */
    if(!maintenanceEnabled()){
      revealSite();
      return;
    }
    try {
      const auth = await loadAuthModule();
      const user = await auth.getCurrentUser();
      if (isAdmin(user)) admitAdmin(auth);
      else showMaintenance(auth);
    } catch (error) {
      /* Fail closed: no verified identity means the maintenance screen stays. */
      showMaintenance(window.UnesstudyAuth || null);
      console.warn("[Unesstudy Maintenance Check]", error?.code || "Session unavailable");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkAccess, { once: true });
  } else {
    checkAccess();
  }
})();
