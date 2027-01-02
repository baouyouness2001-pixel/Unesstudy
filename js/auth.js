/* ==========================================================================
   auth.js — Firebase Google Sign-In for Unesstudy.
   The existing name-entry flow remains available and unchanged.
   ========================================================================== */
(function () {
  "use strict";

  const AUTH = typeof CONFIG !== "undefined" ? CONFIG.AUTH : null;
  const FIREBASE_CONFIG = AUTH && AUTH.FIREBASE_CONFIG;
  const API_BASE_URL = AUTH && AUTH.API_BASE_URL;
  const API_KEY_READY = FIREBASE_CONFIG &&
    typeof FIREBASE_CONFIG.apiKey === "string" &&
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.apiKey !== "REPLACE_WITH_FIREBASE_WEB_API_KEY" &&
    typeof FIREBASE_CONFIG.appId === "string" &&
    FIREBASE_CONFIG.appId &&
    FIREBASE_CONFIG.appId !== "REPLACE_WITH_FIREBASE_WEB_APP_ID";

  let firebaseReady = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-uness-firebase="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === "true") return resolve();
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const script = document.createElement("script");
      const integrityByUrl = {
        "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js":
          "sha384-ZaR6mWzmJtrRibZ1Vm7SoHFr8OXjyAuGAXalGDKqbxFT18oi/z+oZLIRFkpeNor1",
        "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js":
          "sha384-I1LYojsZ5RM1cOda44Z2h42Qa6YfsQ1XkXxREnhp4ueYBR/4d1pG1K+NZM537Vsj",
      };
      script.src = src;
      script.integrity = integrityByUrl[src];
      script.crossOrigin = "anonymous";
      script.async = true;
      script.dataset.unessFirebase = src;
      script.onload = () => {
        script.dataset.loaded = "true";
        resolve();
      };
      script.onerror = () => {
        // A failed script will never dispatch another load event on retry.
        script.remove();
        reject(new Error("Firebase SDK could not be loaded"));
      };
      document.head.appendChild(script);
    });
  }

  async function initFirebase() {
    if (firebaseReady) return firebaseReady;
    firebaseReady = (async () => {
      await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
      await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js");
      const app = firebase.apps.length
        ? firebase.app()
        : firebase.initializeApp(FIREBASE_CONFIG);
      return app.auth();
    })();
    try {
      return await firebaseReady;
    } catch (error) {
      firebaseReady = null;
      throw error;
    }
  }

  async function signInWithGoogle() {
    if (!API_KEY_READY) throw new Error("Firebase configuration is not complete");
    const auth = await initFirebase();
    const provider = new firebase.auth.GoogleAuthProvider();
    /* Explicit account picker lets the admin choose the authorized Google account. */
    provider.setCustomParameters({ prompt: "select_account" });
    const credential = await auth.signInWithPopup(provider);
    const user = credential && credential.user ? credential.user : null;
    if (user) {
      window.dispatchEvent(new CustomEvent("unesstudy:google-sign-in-success", {
        detail: { user: user }
      }));
    }
    return user;
  }

  let authObserverStarted = false;
  let authObserverError = null;
  let currentUser = null;
  let authStateSettled = false;
  let resolveAuthState;
  let authStateReady;
  const authStateListeners = new Set();

  function startAuthObserver() {
    if (authObserverStarted) return;
    authObserverStarted = true;
    authObserverError = null;
    authStateSettled = false;
    authStateReady = new Promise((resolve) => { resolveAuthState = resolve; });
    initFirebase().then((auth) => {
      auth.onAuthStateChanged((user) => {
        currentUser = user || null;
        authStateSettled = true;
        if (resolveAuthState) {
          resolveAuthState(currentUser);
          resolveAuthState = null;
        }
        authStateListeners.forEach((listener) => {
          try { listener(currentUser); } catch (error) {
            console.error("[Unesstudy Auth Listener]", error);
          }
        });
      }, observerFailed);
    }).catch(observerFailed);
  }

  function observerFailed(error) {
    authObserverError = error;
    currentUser = null;
    authObserverStarted = false;
    authStateSettled = false;
    resolveAuthState?.(null);
    resolveAuthState = null;
    for (const listener of authStateListeners) {
      try { listener(null); } catch (err) { console.error("[Unesstudy Auth Listener]", err); }
    }
  }

  async function waitForAuthState() {
    if (!API_KEY_READY) throw new Error("Firebase configuration is not complete");
    startAuthObserver();
    await authStateReady;
    if (authObserverError) throw authObserverError;
    return currentUser;
  }

  function onAuthStateChanged(listener) {
    if (typeof listener !== "function") return () => {};
    authStateListeners.add(listener);
    startAuthObserver();
    if (authStateSettled) listener(currentUser);
    return () => authStateListeners.delete(listener);
  }

  async function getCurrentUser() {
    return waitForAuthState();
  }

  async function getIdToken(forceRefresh) {
    const user = await waitForAuthState();
    if (!user) {
      const error = new Error("Google sign-in is required");
      error.code = "auth/no-current-user";
      throw error;
    }
    return user.getIdToken(!!forceRefresh);
  }

  async function signOut() {
    if (!API_KEY_READY) return;
    const auth = await initFirebase();
    await auth.signOut();
  }

  async function updateProfile(displayName) {
    const name = String(displayName || "").trim();
    if (!name || name.length > 50) throw new Error("الاسم مطلوب ويجب ألا يتجاوز 50 حرفاً.");
    const user = await waitForAuthState();
    if (!user) {
      const error = new Error("سجّل الدخول بحساب Google أولاً.");
      error.code = "auth/no-current-user";
      throw error;
    }
    await user.updateProfile({ displayName: name });
    // An outstanding profile update must never restore a signed-out user.
    if (currentUser !== user) throw new Error("Session changed");
    authStateListeners.forEach((listener) => {
      try { listener(user); } catch (error) { console.error("[Unesstudy Auth Listener]", error); }
    });
    return user;
  }

  async function deleteAccount() {
    const auth = await initFirebase();
    const user = auth.currentUser || await waitForAuthState();
    if (!user) {
      const error = new Error("لا يوجد حساب مسجّل الدخول لحذفه.");
      error.code = "auth/no-current-user";
      throw error;
    }
    try {
      await user.delete();
    } catch (error) {
      if (!error || error.code !== "auth/requires-recent-login") throw error;
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await user.reauthenticateWithPopup(provider);
      await user.delete();
    }
    currentUser = null;
    return true;
  }

  window.UnesstudyAuth = Object.freeze({
    getIdToken,
    getCurrentUser,
    onAuthStateChanged,
    signInWithGoogle,
    signOut,
    updateProfile,
    deleteAccount,
    getApiBaseUrl: () => API_BASE_URL || "",
  });

  function explainAuthError(error) {
    const code = error && error.code ? error.code : "unknown";
    const messages = {
      "auth/unauthorized-domain": "رابط الموقع غير مضاف إلى Authorized domains في Firebase.",
      "auth/operation-not-allowed": "تسجيل Google غير مفعّل في Firebase Authentication.",
      "auth/popup-blocked": "المتصفح منع النافذة المنبثقة؛ اسمح بالنوافذ المنبثقة لهذا الموقع.",
      "auth/popup-closed-by-user": "تم إغلاق نافذة Google قبل إكمال تسجيل الدخول.",
      "auth/network-request-failed": "تعذّر الاتصال بالإنترنت أو بخدمة Firebase.",
      "auth/invalid-api-key": "مفتاح Firebase API غير صالح أو عليه قيود تمنع هذا الموقع.",
      "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "مفتاح Firebase API غير صالح.",
    };
    const explanation = messages[code] || (error && error.message) || "خطأ غير معروف أثناء تسجيل الدخول.";
    return { code, explanation };
  }

  function addSignInControl() {
    if (!API_KEY_READY) return;
    const card = document.querySelector("#gate .gate-card");
    if (!card || document.getElementById("uness-google-signin")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.id = "uness-google-signin";
    button.className = "btn btn-ghost btn-big";
    button.setAttribute("aria-label", "المتابعة باستخدام Google");
    button.innerHTML =
      '<svg aria-hidden="true" viewBox="0 0 48 48" width="22" height="22" style="flex:none">' +
      '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
      '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.91c-.58 2.96-2.25 5.48-4.73 7.18l7.64 5.93c4.46-4.12 7.16-10.2 7.16-17.58z"/>' +
      '<path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19z"/>' +
      '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.87l-7.64-5.93c-2.12 1.42-4.84 2.27-8.27 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>' +
      '</svg><span>المتابعة باستخدام Google</span>';

    const status = document.createElement("p");
    status.id = "uness-auth-status";
    status.className = "gate-note";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    const startButton = document.getElementById("start-btn");
    if (startButton) startButton.insertAdjacentElement("afterend", button);
    else card.appendChild(button);
    button.insertAdjacentElement("afterend", status);

    button.addEventListener("click", async () => {
      button.disabled = true;
      status.textContent = "جارٍ الاتصال بـ Google...";
      try {
        const user = await signInWithGoogle();
        const displayName = user && user.displayName
          ? user.displayName
          : (user && user.email ? user.email.split("@")[0] : "Google");
        status.textContent = "تم تسجيل الدخول بنجاح باستخدام Google. جارٍ فتح الموقع...";
        if (typeof window.UnesstudyGoogleEntry === "function") {
          window.UnesstudyGoogleEntry(displayName);
        } else {
          throw new Error("The site entry handler is not available");
        }
      } catch (error) {
        const detail = explainAuthError(error);
        status.textContent = detail.explanation + " (رمز الخطأ: " + detail.code + ")";
        console.error("[Unesstudy Google Sign-In]", error);
      } finally {
        button.disabled = false;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", addSignInControl);
})();
