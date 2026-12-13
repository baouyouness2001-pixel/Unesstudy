/* ==========================================================================
   maintenance.js — Visitor-only maintenance screen.
   Admin access requires a verified Google account matching the exact email.
   This is a presentation gate for the static site, not server-side data access
   control. The Worker/API remains deployed and unchanged.
   ========================================================================== */
(function () {
  "use strict";

  const ADMIN_EMAIL = "baouyouness2001@gmail.com";
  const isFrench = document.documentElement.lang === "fr";

  /* Hide the site while Firebase restores the signed-in session. */
  document.documentElement.style.visibility = "hidden";

  function revealSite() {
    document.documentElement.style.visibility = "visible";
    document.documentElement.removeAttribute("data-maintenance");
  }

  function showMaintenance() {
    const style = document.createElement("style");
    style.textContent = [
      "html,body{min-height:100%;margin:0!important;background:#f4f6fb!important;}",
      "body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif!important;}",
      ".unes-maintenance{min-height:100vh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;direction:rtl;color:#17233d;}",
      ".unes-maintenance-card{width:min(520px,100%);box-sizing:border-box;padding:42px 28px;border:1px solid #e1e7f0;border-radius:24px;background:#fff;box-shadow:0 18px 55px rgba(24,42,76,.09);}",
      ".unes-maintenance-logo{width:76px;height:76px;object-fit:contain;margin:0 auto 18px;}",
      ".unes-maintenance h1{margin:0 0 12px;font-size:clamp(1.8rem,6vw,2.5rem);font-weight:900;color:#142747;}",
      ".unes-maintenance p{margin:0;color:#5e6c82;font-size:1.04rem;line-height:1.9;}",
      ".unes-maintenance-mark{width:54px;height:4px;margin:24px auto 0;border-radius:8px;background:#c49a45;}",
      "@media(prefers-color-scheme:dark){.unes-maintenance{background:#101827;color:#eef3fb}.unes-maintenance-card{background:#182438;border-color:#2a3b55}.unes-maintenance h1{color:#fff}.unes-maintenance p{color:#bdc9da}}"
    ].join("");
    document.head.appendChild(style);
    document.body.innerHTML =
      '<main class="unes-maintenance" role="main" aria-labelledby="unes-maintenance-title">' +
        '<section class="unes-maintenance-card">' +
          '<img class="unes-maintenance-logo" src="assets/logo.svg" alt="Unesstudy">' +
          '<h1 id="unes-maintenance-title">' + (isFrench ? "Fermé pour maintenance" : "مغلق للصيانة") + '</h1>' +
          '<p>' + (isFrench
            ? "Le site Unesstudy est temporairement indisponible pour maintenance. Merci de revenir bientôt."
            : "موقع Unesstudy مغلق مؤقتاً لإجراء بعض أعمال الصيانة والتطوير. شكراً لتفهمكم، نراكم قريباً.") + '</p>' +
          '<div class="unes-maintenance-mark" aria-hidden="true"></div>' +
        '</section>' +
      '</main>';
    revealSite();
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
    try {
      const auth = await loadAuthModule();
      const user = await auth.getCurrentUser();
      const isAdmin = !!(
        user &&
        user.email &&
        user.email.toLowerCase() === ADMIN_EMAIL &&
        user.emailVerified === true
      );
      if (isAdmin) revealSite();
      else showMaintenance();
    } catch (error) {
      /* Fail closed: if identity cannot be verified, visitors see maintenance. */
      showMaintenance();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkAccess, { once: true });
  } else {
    checkAccess();
  }
})();
