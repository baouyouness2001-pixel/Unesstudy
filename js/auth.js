/* ==========================================================================
   auth.js — Optional Firebase Google Sign-In for Unesstudy.
   This module never blocks the existing name-entry flow or offline browsing.
   Firebase credentials are public web-app configuration, NOT API secrets.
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
      script.src = src;
      script.async = true;
      script.dataset.unessFirebase = src;
      script.onload = () => {
        script.dataset.loaded = "true";
        resolve();
      };
      script.onerror = () => reject(new Error("Firebase SDK could not be loaded"));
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

  async function getIdToken(forceRefresh) {
    if (!API_KEY_READY) throw new Error("Firebase configuration is not complete");
    const auth = await initFirebase();
    const user = auth.currentUser;
    if (!user) throw new Error("Google sign-in is required");
    return user.getIdToken(!!forceRefresh);
  }

  async function signOut() {
    if (!API_KEY_READY) return;
    const auth = await initFirebase();
    await auth.signOut();
  }

  window.UnesstudyAuth = Object.freeze({
    getIdToken,
    signOut,
    getApiBaseUrl: () => API_BASE_URL || "",
  });

  function addSignInControl() {
    if (!API_KEY_READY) return;
    const card = document.querySelector("#gate .gate-card");
    if (!card || document.getElementById("uness-google-signin")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.id = "uness-google-signin";
    button.className = "btn btn-ghost btn-big";
    button.textContent = "تسجيل اختياري بواسطة Google";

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
        const auth = await initFirebase();
        const provider = new firebase.auth.GoogleAuthProvider();
        await auth.signInWithPopup(provider);
        status.textContent = "تم تسجيل الدخول اختيارياً. يمكنك متابعة الدخول باسمك.";
      } catch (error) {
        status.textContent = "تعذر تسجيل الدخول الآن. يمكنك متابعة استعمال الموقع بشكل عادي.";
      } finally {
        button.disabled = false;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", addSignInControl);
})();
