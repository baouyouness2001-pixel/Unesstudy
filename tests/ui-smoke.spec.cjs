const { test, expect } = require("@playwright/test");
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

test.describe("Unesstudy UI smoke checks", () => {
  test.beforeEach(async ({ page }) => {
    /* Keep the existing product smoke suite independent from the production
       visitor maintenance gate. A dedicated test below exercises that gate. */
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));
  });

  test("maintenance disabled keeps the site open for visitors", async ({ page }) => {
    await page.unroute("**/js/maintenance.js");
    // Exercise the open-state configuration independently of the live launch switch.
    await page.route("**/js/config.js", async route => {
      const response = await route.fetch();
      const original = await response.text();
      const openConfig = original.replace(/(MAINTENANCE\s*:\s*\{\s*enabled\s*:\s*)(true|false)/, "$1false");
      expect(openConfig).toMatch(/MAINTENANCE\s*:\s*\{\s*enabled\s*:\s*false/);
      await route.fulfill({ response, body: openConfig });
    });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator(".unes-maintenance")).toHaveCount(0);
    await expect(page.locator("#gate")).toBeVisible();
  });

  test("visitors receive the maintenance screen when the admin enables it in config.js", async ({ page }) => {
    await page.unroute("**/js/maintenance.js");
    /* وضع الصيانة يُدار الآن من CONFIG.MAINTENANCE.enabled في js/config.js */
    await page.route("**/js/config.js", route => route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: 'const CONFIG = { siteName: "Unesstudy", logo: "assets/logo.svg", MAINTENANCE: { enabled: true, adminEmail: "baouyouness2001@gmail.com" } };'
    }));
    await page.route("**/js/auth.js", route => route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: 'window.UnesstudyAuth = { getCurrentUser: async () => null };'
    }));
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator(".unes-maintenance")).toBeVisible();
    await expect(page.locator("#unes-maintenance-title")).toHaveText("مغلق للصيانة");
    // The original app DOM is deliberately preserved behind the maintenance overlay.
    await expect(page.locator("#gate")).toHaveCount(1);
    // The AI control remains in the preserved DOM but is covered by the full-screen maintenance layer.
    await expect(page.locator("#uness-ai-open")).toHaveCount(1);
  });

  test("first-visit gate, home cards, navigation, theme and ad banner", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#gate")).toBeVisible();
    await expect(page.locator(".gate-logo")).toHaveAttribute("src", "assets/logo.svg");
    await expect.poll(() => page.locator(".gate-logo").evaluate(img => img.complete && img.naturalWidth === 512)).toBe(true);
    await expect(page.locator("#uness-ai-open")).toBeHidden();
    await page.locator("#name-input").fill("UI Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await expect(page.locator("#welcome")).toBeHidden();
    await expect(page.locator("#wa-fab")).toBeVisible();
    await expect(page.locator("#uness-ai-open")).toBeVisible();
    await expect(page.locator("#uness-ai-open")).toContainText("Unesstudy AI");
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.locator("#uness-ai-close").click();
    await expect(page.locator("#uness-ai-panel")).toBeHidden();
    await expect(page.locator(".soon")).toHaveCount(0);
    await expect(page.locator('.chap-card[data-chap="chap1"] a[download]')).toHaveAttribute("href", /Resume_Chap1_Youness_Baou\.pdf/);
    await expect(page.locator('.chap-card[data-chap="chap2"] a[download]')).toHaveAttribute("href", /Resume_Chap2_Youness_Baou\.pdf/);
    await expect(page.locator('.chap-card[data-chap="chap3"] a[href*="chap3"]')).toHaveCount(0);
    await expect(page.locator('.chap-card[data-chap="chap4"] a[href*="chap4"]')).toHaveCount(0);

    /* Contact details and the contact banner are restricted to contact.html. */
    await expect(page.locator(".ad-banner, [data-ad-video]")).toHaveCount(0);
    await expect(page.locator("#site-footer")).not.toContainText("0600622694");
    await expect(page.locator("#site-footer")).not.toContainText("baouyouness3@gmail.com");

    await page.locator("#menu-btn").click();
    await expect(page.locator("#menu-panel")).toHaveClass(/show/);
    await expect(page.locator("#menu-logout")).toBeHidden();
    await page.locator("#menu-close").click();
    await expect(page.locator("#menu-panel")).toHaveCSS("pointer-events","none");
    await page.locator("#theme-btn").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
    await expect(page.locator("#home")).toBeVisible();
    await expect(page.locator(".h-logo")).toHaveAttribute("src", "assets/logo.svg");
    await expect.poll(() => page.locator(".h-logo").evaluate(img => img.complete && img.naturalWidth === 512)).toBe(true);
    expect(await page.evaluate(()=>localStorage.getItem("yb-name"))).toBeTruthy();
  });

  test("NEXT design keeps the challenge after entry and offers accessible cursor fallbacks", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#gate")).toBeVisible();
    await expect(page.locator("#gate [data-mini-quiz]")).toHaveCount(0);
    await expect(page.locator("#gate .entry-preview")).toBeVisible();
    await expect(page.locator("#home [data-mini-quiz]")).toBeHidden();
    await expect(page.locator("#name-input")).toHaveCSS("cursor", "text");
    await expect(page.locator("body")).toHaveCSS("cursor", /unes-cursor\.svg/);
    await page.locator("#name-input").fill("Design Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await expect(page.locator("#welcome")).toBeHidden();
    const q = page.locator("#home [data-mini-quiz]");
    await expect(q).toBeVisible();
    await q.locator('[data-quiz-option="0"]').click();
    await expect(q.locator("[data-quiz-feedback]")).toContainText("مرة أخرى");
    await q.locator('[data-quiz-option="1"]').click();
    await expect(q.locator("[data-quiz-feedback]")).toContainText("صحيح");
    await q.locator("[data-quiz-next]").click();
    await expect(q.locator("[data-quiz-question]")).toContainText("الدالة");
    await q.locator('[data-quiz-option="2"]').click();
    await expect(q.locator("[data-quiz-feedback]")).toContainText("ممتاز");
    await q.locator("[data-quiz-next]").click();
    await expect(q.locator("[data-quiz-question]")).toContainText("جذرا");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator("body")).not.toHaveCSS("cursor", /unes-cursor\.svg/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  });

  test("Contact page displays the banner and unchanged Instagram reel", async ({ page }) => {
    await page.goto(`${BASE_URL}/contact.html`);
    await expect(page.locator("main .ad-banner")).toBeVisible();
    await expect(page.locator("#wa-display")).toHaveText("0600622694");
    await expect(page.locator("#mail-display")).toHaveText("baouyouness3@gmail.com");
    await expect(page.locator("#site-footer")).not.toContainText("0600622694");
    await expect(page.locator("#site-footer")).not.toContainText("baouyouness3@gmail.com");
    const adWhatsApp = new URL(await page.locator("main .ad-banner-whatsapp").getAttribute("href"));
    expect(adWhatsApp.origin + adWhatsApp.pathname).toBe("https://wa.me/212600622694");
    expect(adWhatsApp.searchParams.get("text")).toContain("Unesstudy");
    expect(adWhatsApp.searchParams.get("text")).toContain("نوع الملف أو المادة");
    expect(adWhatsApp.searchParams.get("text")).toContain("إذا كان عرض الخصم ما زال متاحاً");
    const preparedMessage = new URL(await page.locator("#wa-btn").getAttribute("href")).searchParams.get("text");
    expect(preparedMessage).toContain("Unesstudy");
    expect(preparedMessage).toContain("السلام عليكم، أنا");
    expect(preparedMessage).toContain("[موضوع الرسالة]");
    expect(preparedMessage).not.toContain("أستاذ يونس");
    await expect(page.locator("main .ad-banner-email")).toHaveAttribute("href","mailto:baouyouness3@gmail.com");
    await expect(page.locator("main [data-ad-video-link]")).toHaveAttribute("href","https://www.instagram.com/reel/DgFS92AC_5Y/");
  });

  test("Chapter 2 QCM answers and advances", async ({ page }) => {
    await page.goto(`${BASE_URL}/qcm.html?chap=chap2`);
    await expect(page.locator(".qcm-choice").first()).toBeVisible({ timeout:10000 });
    await expect(page.locator("#q-counter")).toContainText("1 / 22");
    await page.locator(".qcm-choice").first().click();
    await expect(page.locator("#qcm-explain")).toBeVisible();
    await expect(page.locator("#qcm-next")).toBeVisible();
    await page.locator("#qcm-next").click();
    await expect(page.locator("#q-counter")).toContainText("2 / 22");
  });

  test("Chapter 2 flashcards flip and navigate", async ({ page }) => {
    await page.goto(`${BASE_URL}/flashcards.html?chap=chap2`);
    const card=page.locator("#fc-card");
    await expect(card).toBeVisible({ timeout:10000 });
    await expect(card.locator(".fc-q")).toBeVisible();
    await page.locator("#fc-flip").click();
    await expect(card).toHaveClass(/flipped/);
    await expect(card.locator(".fc-a")).toBeVisible();
    await page.locator("#fc-next").click();
    await expect(card.locator(".fc-corner")).toContainText("2 / 29");
  });

  test("mobile layout has no horizontal overflow and keeps contact details off the home page", async ({ page }) => {
    await page.setViewportSize({ width:390,height:844 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Mobile Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout:10000 });
    await expect(page.locator("#uness-ai-open")).toBeVisible();
    const aiBox = await page.locator("#uness-ai-open").boundingBox();
    const waBox = await page.locator("#wa-fab").boundingBox();
    expect(aiBox.y).toBeLessThan(waBox.y);
    const metrics=await page.evaluate(()=>({
      width:document.documentElement.clientWidth,
      scrollWidth:document.documentElement.scrollWidth
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.width+1);
    /* Lessons live inside the Algèbre accordion: open it in place first. */
    await page.locator("#algebre-toggle").click();
    await expect(page.locator(".chapters-grid")).toBeVisible();
    await expect(page.locator(".ad-banner")).toHaveCount(0);
    await expect(page.locator("#site-footer")).not.toContainText("0600622694");
    await expect(page.locator("#site-footer")).not.toContainText("baouyouness3@gmail.com");
  });

  test("site-wide Google sign-out from the menu clears the session and returns to the gate", async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.evaluate(() => {
      const box = { cb: null };
      window.UnesstudyAuth = {
        getIdToken: async () => "test-only-token",
        getApiBaseUrl: () => "https://fake-uness-api.test",
        getCurrentUser: async () => ({ displayName: "Auth Tester", email: "auth@example.com" }),
        onAuthStateChanged: (cb) => { box.cb = cb; setTimeout(() => { try { cb({ displayName: "Auth Tester" }); } catch (e) {} }, 0); return () => {}; },
        signInWithGoogle: async () => ({ displayName: "Auth Tester", email: "auth@example.com" }),
        signOut: async () => { if (box.cb) box.cb(null); }
      };
    });
    await page.locator("#name-input").fill("Signout Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await page.locator("#menu-btn").click();
    await page.locator("#menu-profile-trigger").click();
    await expect(page.locator("#menu-logout")).toBeVisible();
    await page.evaluate(() => { window.confirm = () => true; });
    await page.locator("#menu-logout").click();
    await expect(page.locator("#gate")).toBeVisible({ timeout: 10000 });
    expect(await page.evaluate(() => localStorage.getItem("yb-name"))).toBeNull();
  });

  test("profile editor updates the signed-in name and stores a compressed local avatar", async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.evaluate(() => {
      let user = { uid: "profile-test-uid", displayName: "Profile Tester", email: "profile@example.com", photoURL: "" };
      const listeners = [];
      window.UnesstudyAuth = {
        getCurrentUser: async () => user,
        onAuthStateChanged: (cb) => { listeners.push(cb); cb(user); return () => {}; },
        updateProfile: async (name) => { user = { ...user, displayName: name }; listeners.forEach(cb => cb(user)); return user; },
        signOut: async () => { user = null; listeners.forEach(cb => cb(null)); }
      };
    });
    await page.locator("#name-input").fill("Profile Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await page.locator("#menu-btn").click();
    await page.locator("#menu-profile-trigger").click();
    await expect(page.locator("#profile-name-input")).toBeVisible();
    await expect(page.locator("#menu-delete-account")).toBeVisible();
    await page.locator("#profile-name-input").fill("Updated Profile");
    await page.locator("#profile-save-button").click();
    await expect(page.locator("#profile-display-name")).toContainText("Updated Profile");
    await expect(page.locator("#greeting")).toContainText("Updated Profile");
    await page.locator("#profile-photo-input").setInputFiles({
      name: "avatar.png", mimeType: "image/png",
      buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC", "base64")
    });
    await expect(page.locator("#profile-status")).toContainText("تم حفظ الصورة على هذا المتصفح فقط.");
    expect(await page.evaluate(() => localStorage.getItem("unesstudy-profile-avatar:profile-test-uid"))).toMatch(/^data:image\/jpeg;base64,/);
  });

  test("account deletion warns that saved AI conversations are retained", async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.evaluate(() => {
      const user = { uid: "delete-test-uid", displayName: "Delete Tester", email: "delete@example.com" };
      window.UnesstudyAuth = {
        getCurrentUser: async () => user,
        onAuthStateChanged: (cb) => { cb(user); return () => {}; },
        deleteAccount: async () => { localStorage.setItem("test-account-deleted", "1"); return true; },
        signOut: async () => {}
      };
    });
    await page.locator("#name-input").fill("Delete Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await page.locator("#menu-btn").click();
    await page.locator("#menu-profile-trigger").click();
    await expect(page.locator("#profile-delete-note")).toContainText("محادثاتك المحفوظة");
    await expect(page.locator("#profile-delete-note")).toContainText("قد لا تتمكن من الوصول إليها");
    await page.evaluate(() => { window.confirm = () => true; });
    await page.locator("#menu-delete-account").click();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("test-account-deleted"))).toBe("1");
  });

  test("WhatsApp group invitation appears on every page and remembers dismissal", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    const paths = [
      "/", "/section.html", "/qcm.html?chap=chap2", "/flashcards.html?chap=chap2",
      "/fiche.html?chap=chap2", "/about.html", "/contact.html",
      "/privacy.html", "/terms.html"
    ];

    for (const path of paths) {
      await page.goto(BASE_URL + path);
      const bar = page.locator("#group-invite-bar");
      await expect(bar).toBeVisible();
      const link = bar.locator(".group-invite-join");
      await expect(link).toHaveAttribute("href", "https://chat.whatsapp.com/EiLBxikYgSx48D5xlfBTtr");
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toContainText("انضم الآن");
    }

    await page.goto(BASE_URL + "/");
    await page.locator("#group-invite-close").click();
    await expect(page.locator("#group-invite-bar")).toHaveCount(0);
    await page.reload();
    await expect(page.locator("#group-invite-bar")).toHaveCount(0);
    const dismissedUntil = Number(await page.evaluate(() => localStorage.getItem("uness-group-invite-dismissed-until")));
    expect(dismissedUntil).toBeGreaterThan(Date.now() + 6 * 24 * 60 * 60 * 1000);

    await page.evaluate(() => localStorage.removeItem("uness-group-invite-dismissed-until"));
    await page.setViewportSize({ width: 320, height: 740 });
    await page.reload();
    const mobileBar = page.locator("#group-invite-bar");
    await expect(mobileBar).toBeVisible();
    const mobileMetrics = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      barHeight: document.querySelector("#group-invite-bar").getBoundingClientRect().height,
      barBottom: document.querySelector("#group-invite-bar").getBoundingClientRect().bottom,
      headerTop: document.querySelector("#site-header").getBoundingClientRect().top
    }));
    expect(mobileMetrics.scrollWidth).toBeLessThanOrEqual(mobileMetrics.width + 1);
    expect(mobileMetrics.barHeight).toBeLessThanOrEqual(48);
    expect(mobileMetrics.headerTop).toBeGreaterThanOrEqual(mobileMetrics.barBottom - 1);
  });

});

/* ==========================================================================
   Unesstudy AI — «عالم المحادثة» (إعادة التصميم الكاملة)
   كل اختبارات هذا المجموعة تستعمل وهمياً للمصادقة (window.UnesstudyAuth)
   ووهمياً للخادم (اعتراض route على رابط chat): لا يوجد أي اتصال حقيقي بجوجل
   أو بخدمة الذكاء الاصطناعي داخل CI أبداً.
   ========================================================================== */

const AI_AUTH_STUB = `
  (() => {
    let currentUser = { displayName: "Tester", email: "tester@example.com" };
    let authListener = null;
    sessionStorage.setItem("uness-ai-google-approved", "1");
    const stub = {
      getIdToken: async () => {
        if (!currentUser) throw new Error("Google sign-in is required");
        return "test-token";
      },
      getCurrentUser: async () => currentUser,
      onAuthStateChanged: (cb) => {
        authListener = cb;
        setTimeout(() => { try { cb(currentUser); } catch (e) {} }, 0);
        return () => { authListener = null; };
      },
      signInWithGoogle: async () => {
        sessionStorage.setItem("uness-ai-google-approved", "1");
        currentUser = { displayName: "Tester", email: "tester@example.com" };
        if (authListener) authListener(currentUser);
        return currentUser;
      },
      signOut: async () => {},
      getApiBaseUrl: () => "https://uness-ai-backend.baouyouness2001.workers.dev",
    };
    window.__setAIAuthUser = (user) => {
      currentUser = user;
      if (authListener) authListener(currentUser);
    };
    try {
      /* auth.js يحاول استبدال window.UnesstudyAuth عند تحميله — نُبقي الوهم فقط */
      Object.defineProperty(window, "UnesstudyAuth", {
        configurable: true,
        get() { return stub; },
        set() {},
      });
    } catch (e) {}
  })();
`;

const AI_MOCK_ANSWER =
  "هذا **شرح مبسط** لنظرية فيثاغورس.\n\n" +
  "وسنطبق القانون على مثلث قائم بسيط داخل الامتحان دون تعقيد.\n\n" +
  "Oui, bien sûr ! Youness Baou هو مؤسس Unesstudy، وكيهتم بتطوير موارد تعليمية للطلبة.\n\n" +
  "$$a^2 + b^2 = c^2$$\n\n" +
  "Et maintenant en français : la fonction $f(x)=2x+1$ est affine.";

test.describe("Unesstudy AI chat world (redesign)", () => {
  test.beforeEach(async ({ page }) => {
    /* Existing AI feature tests exercise the app, not the production maintenance overlay. */
    await page.route("**/js/maintenance.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
    await page.addInitScript(AI_AUTH_STUB);
    await page.route("**/conversations", route => {
      if (route.request().method() === "POST") {
        const body = route.request().postDataJSON();
        return route.fulfill({ status: 201, contentType: "application/json",
          body: JSON.stringify({ conversation: { id: 101, title: body.title, created_at: "2026-12-09", updated_at: "2026-12-09" } }) });
      }
      return route.fulfill({ status: 200, contentType: "application/json",
        body: JSON.stringify({ conversations: [{ id: 101, title: "اشرح لي نظرية فيثاغورس", message_count: 2 }] }) });
    });
    await page.route("**/conversations/*/messages", route => route.fulfill({
      status: 200, contentType: "application/json",
      body: JSON.stringify({ conversation: { id: 101, title: "محادثة محفوظة" }, messages: [
        { id: 1, role: "user", content: "سؤال قديم", created_at: "2026-12-09" },
        { id: 2, role: "assistant", content: "جواب قديم", created_at: "2026-12-09" }
      ] })
    }));
    await page.route("**/chat", route => route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ answer: AI_MOCK_ANSWER })
    }));
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("AI Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
  });

  test("Google sign-in from the site entry screen also unlocks Unesstudy AI", async ({ page }) => {
    await page.evaluate(() => {
      sessionStorage.removeItem("uness-ai-google-approved");
      window.__setAIAuthUser({ displayName: "Tester", email: "tester@example.com" });
      window.dispatchEvent(new CustomEvent("unesstudy:google-sign-in-success", {
        detail: { user: { displayName: "Tester", email: "tester@example.com" } }
      }));
    });
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-auth")).toBeHidden();
    await expect(page.locator("#uness-ai-form")).toBeVisible();
    await expect(page.locator("#uness-ai-history-btn")).toBeVisible();
  });

  test("AI opens automatically for a remembered Firebase user and blocks name-only visitors", async ({ page }) => {
    await page.evaluate(() => {
      sessionStorage.removeItem("uness-ai-google-approved");
      window.__setAIAuthUser({ displayName: "Tester", email: "tester@example.com" });
    });
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-auth")).toBeHidden();
    await expect(page.locator("#uness-ai-form")).toBeVisible();
    await expect(page.locator("#uness-ai-history-btn")).toBeVisible();

    let chatRequests = 0;
    page.on("request", request => {
      if (request.url().includes("/chat")) chatRequests++;
    });
    await page.locator("#uness-ai-input").fill("سؤال تجريبي");
    await page.locator("#uness-ai-send").click();
    await expect(page.locator(".ai-bubble-assistant").last()).toContainText("شرح مبسط", { timeout: 15000 });
    expect(chatRequests).toBe(1);

    await page.evaluate(() => window.__setAIAuthUser(null));
    await expect(page.locator("#uness-ai-auth")).toBeVisible();
    await expect(page.locator("#uness-ai-form")).toBeHidden();
    await expect(page.locator("#uness-ai-messages")).toBeEmpty();
  });

  test("world opens, mocked answer reveals with math, copy/regen actions and mixed directions", async ({ page }) => {
    await expect(page.locator("#uness-ai-open")).toBeVisible();
    await expect(page.locator("#uness-ai-open")).toContainText("Unesstudy AI");
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await expect(page.locator("#uness-ai-title")).toContainText("مساعد Unesstudy");

    await page.locator("#uness-ai-input").fill("اشرح لي نظرية فيثاغورس");
    await page.locator("#uness-ai-send").click();
    await expect(page.locator(".ai-bubble-user")).toContainText("نظرية فيثاغورس");

    const bubble = page.locator(".ai-bubble-assistant").last();
    await expect(bubble).toContainText("شرح مبسط", { timeout: 15000 });
    await expect(bubble).toContainText("Et maintenant en français");
    await expect(bubble.locator(".katex").first()).toBeVisible();
    await expect(page.locator(".ai-msg-actions").last()).toBeVisible();

    /* كل فقرة تحمل dir="auto": العربية rtl والفرنسية ltr */
    const dirs = await bubble.locator("[dir='auto']").evaluateAll(els =>
      els.map(e => getComputedStyle(e).direction));
    expect(dirs).toContain("rtl");
    expect(dirs).toContain("ltr");

    /* Latin/French runs embedded in one Arabic paragraph must be isolated LTR. */
    const latinRuns = await bubble.locator(".ai-ltr").evaluateAll(els =>
      els.map(el => ({ text: el.textContent, direction: getComputedStyle(el).direction,
        unicodeBidi: getComputedStyle(el).unicodeBidi }))
    );
    for (const phrase of ["Oui, bien sûr !", "Youness Baou", "Unesstudy"]) {
      expect(latinRuns.some(run => run.text.includes(phrase) &&
        run.direction === "ltr" && run.unicodeBidi === "isolate")).toBeTruthy();
    }
  });

  test("creates a titled conversation and restores it from saved history", async ({ page }) => {
    await page.locator("#uness-ai-open").click();
    await page.locator("#uness-ai-input").fill("اشرح لي نظرية فيثاغورس");
    await page.locator("#uness-ai-send").click();
    await expect(page.locator(".ai-bubble-assistant").last()).toContainText("شرح مبسط", { timeout: 15000 });
    await page.locator("#uness-ai-history-btn").click();
    await expect(page.locator("#uness-ai-history")).toBeVisible();
    await expect(page.locator(".ai-history-item").first()).toContainText("اشرح لي نظرية فيثاغورس");
    await page.locator(".ai-history-item").first().click();
    await expect(page.locator(".ai-bubble-user")).toContainText("سؤال قديم");
    await expect(page.locator(".ai-bubble-assistant").last()).toContainText("جواب قديم");
  });

  test("deletes a saved conversation through the authenticated DELETE endpoint", async ({ page }) => {
    let deleteRequest = null;
    await page.route("**/conversations/101", async route => {
      if (route.request().method() === "DELETE") {
        deleteRequest = {
          method: route.request().method(),
          authorization: route.request().headers().authorization
        };
        return route.fulfill({
          status: 200, contentType: "application/json",
          body: JSON.stringify({ success: true, deletedConversationId: 101 })
        });
      }
      return route.continue();
    });

    await page.evaluate(() => { window.confirm = () => true; });
    await page.locator("#uness-ai-open").click();
    await page.locator("#uness-ai-history-btn").click();
    await expect(page.locator(".ai-history-item").first()).toContainText("اشرح لي نظرية فيثاغورس");
    await page.locator(".ai-history-delete").first().click();

    await expect.poll(() => deleteRequest && deleteRequest.method).toBe("DELETE");
    expect(deleteRequest.authorization).toBe("Bearer test-token");
    await expect(page.locator(".ai-history-empty")).toContainText("مازال ما عندك حتى محادثة محفوظة.");
  });

  test("clicking the revealing bubble skips the typing animation instantly", async ({ browser }) => {
    /* The progressive reveal only runs when motion is allowed. The global
       playwright.config emulates reducedMotion to keep other suites
       deterministic, so this test opts out with its own context and
       replicates the describe-level mocked endpoints. */
    const ctx = await browser.newContext({ reducedMotion: "no-preference", viewport: { width: 1365, height: 900 } });
    const page = await ctx.newPage();
    await page.route("**/js/maintenance.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
    await page.addInitScript(AI_AUTH_STUB);
    await page.route("**/conversations", route => {
      if (route.request().method() === "POST") {
        const body = route.request().postDataJSON();
        return route.fulfill({ status: 201, contentType: "application/json",
          body: JSON.stringify({ conversation: { id: 201, title: body.title, created_at: "2026-12-18", updated_at: "2026-12-18" } }) });
      }
      return route.fulfill({ status: 200, contentType: "application/json",
        body: JSON.stringify({ conversations: [] }) });
    });
    await page.route("**/conversations/*/messages", route => route.fulfill({
      status: 200, contentType: "application/json",
      body: JSON.stringify({ conversation: { id: 201, title: "محادثة تجريبية" }, messages: [] })
    }));
    const longAnswer = Array(160).fill("جملة تجريبية للكشف التدريجي الطويل في مساعد Unesstudy للجبر الأول.").join(" ");
    await page.route("**/chat", route => route.fulfill({
      status: 200, contentType: "application/json",
      body: JSON.stringify({ answer: longAnswer })
    }));
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("AI Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.locator("#uness-ai-input").fill("أعطني شرحاً طويلاً");
    await page.locator("#uness-ai-send").click();

    await expect(page.locator(".ai-bubble.is-revealing")).toBeVisible({ timeout: 10000 });
    await page.locator(".ai-bubble.is-revealing").click();
    await expect(page.locator(".ai-bubble.is-revealing")).toHaveCount(0, { timeout: 3000 });
    await expect(page.locator(".ai-bubble-assistant").last()).toContainText("للجبر الأول.");
    await ctx.close();
  });

  test("closing via the X button or Escape hides the world", async ({ page }) => {
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.locator("#uness-ai-close").click();
    await expect(page.locator("#uness-ai-panel")).toBeHidden();

    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#uness-ai-panel")).toBeHidden();
    await expect(page.locator("#uness-ai-open")).toBeFocused();
  });

  test("no horizontal overflow with the world open at 360/390/768/1440", async ({ page }) => {
    for (const width of [360, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: width >= 768 ? 900 : 780 });
      await page.locator("#uness-ai-open").click();
      await expect(page.locator("#uness-ai-panel")).toBeVisible();
      const m = await page.evaluate(() => ({
        w: document.documentElement.clientWidth,
        sw: document.documentElement.scrollWidth
      }));
      expect(m.sw).toBeLessThanOrEqual(m.w + 1);
      await page.locator("#uness-ai-close").click();
      await expect(page.locator("#uness-ai-panel")).toBeHidden();
    }
  });

  test("launcher works on inner pages and sits above the WhatsApp button", async ({ page }) => {
    await page.goto(`${BASE_URL}/about.html`);
    await expect(page.locator("#uness-ai-open")).toBeVisible();
    const aiBox = await page.locator("#uness-ai-open").boundingBox();
    const waBox = await page.locator("#wa-fab").boundingBox();
    expect(aiBox.y).toBeLessThan(waBox.y);
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#uness-ai-panel")).toBeHidden();
  });

});

test.describe("Algorithmique & Programmation space", () => {
  test.beforeEach(async ({ page }) => {
    // This suite tests the app itself, not the visitor maintenance overlay.
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));
  });

  test("home shows five study-space cards (2 open, 3 locked) and algo course works", async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Algo Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });

    /* Five study-space cards: Algèbre 1 + Algorithmique open, three locked spaces. */
    await expect(page.locator("#spaces-grid .space-card")).toHaveCount(5);
    await expect(page.locator("#space-algebre-card")).toBeVisible();
    await expect(page.locator("#space-algo-card")).toBeVisible();
    for (const id of ["space-analyse-card", "space-mecanique-card", "space-thermo-card"]) {
      const card = page.locator(`#${id}`);
      await expect(card).toBeVisible();
      await expect(card).toHaveClass(/space-card-locked/);
    }

    await page.locator("#space-algo-card").click();
    await expect(page).toHaveURL(/algo\.html/);
    await expect(page.locator("#hub-algo-btn")).toBeVisible();
    await expect(page.locator("#hub-c-btn")).toBeVisible();

    await page.locator("#hub-c-btn").click();
    await expect(page.locator("#algo-c-modal")).toBeVisible();
    await expect(page.locator("#algo-c-modal")).toContainText("اطلب فتحه");
    await page.locator("#algo-c-close").click();

    await page.locator("#hub-algo-btn").click();
    await expect(page.locator(".algo-header-card .algo-teacher-line")).toHaveCount(0);
    await expect(page.locator('.algo-chap-tools a[download][href*="Resume_Algo_Chap1_Youness_Baou.pdf"]')).toBeVisible();

    /* Lesson path: chapter 1 lesson 1 is open, lesson 2 stays locked until 70%. */
    const circles = page.locator(".path-circle");
    await expect(circles.nth(0)).not.toBeDisabled();
    await expect(circles.nth(1)).toBeDisabled();

    /* Lessons are static course pages now — the interactive IDE was removed. */
    await circles.nth(0).click();
    const lessonArticle = page.locator("article.lesson-card");
    await expect(lessonArticle).toBeVisible();
    await expect(lessonArticle).toContainText("Définition");
    await expect(page.locator("#ide-run")).toHaveCount(0);
    await expect(page.locator("#ide-console")).toHaveCount(0);
  });

  test("algo space has no horizontal overflow on mobile and desktop", async ({ page }) => {
    for (const width of [390, 1365]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(`${BASE_URL}/algo.html?view=path`);
      await expect(page.locator(".algo-header-card")).toBeVisible();
      const m = await page.evaluate(() => ({
        w: document.documentElement.clientWidth,
        sw: document.documentElement.scrollWidth
      }));
      expect(m.sw).toBeLessThanOrEqual(m.w + 1);
    }
  });
});

/* ==========================================================================
   Algèbre accordion — خانة الجبر 1 القابلة للفتح في مكانها
   الضغط على بطاقة «الجبر 1» يفتح دروس الجبر داخلها في مكانها،
   بدون أي تنقل في الرابط وبدون نزول إلى أسفل الصفحة.
   ========================================================================== */
test.describe("Algèbre accordion", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));
  });

  test("clicking Algèbre opens the lessons in place without navigating or dropping below", async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Accordion Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });

    /* Closed by default: no chapter cards visible, no navigation. */
    const urlBefore = page.url();
    await expect(page.locator(".chapters-grid")).toBeHidden();
    await expect(page.locator("#algebre-toggle")).toHaveAttribute("aria-expanded", "false");

    /* The redesigned homepage has a taller product preview. Bring the
       control into view first, then test the accordion's own scroll effect
       rather than counting the browser's necessary pre-click scroll. */
    await page.locator("#algebre-toggle").scrollIntoViewIfNeeded();
    const scrollBefore = await page.evaluate(() => window.scrollY);
    /* One click opens the panel in place. */
    await page.locator("#algebre-toggle").click();
    await expect(page.locator("#space-algebre-card")).toHaveClass(/is-open/);
    await expect(page.locator("#algebre-toggle")).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".chapters-grid")).toBeVisible();
    await expect(page.locator('.chap-card[data-chap="chap1"]')).toBeVisible();
    await expect(page.locator('.chap-card[data-chap="chap2"]')).toBeVisible();
    await expect(page.locator('.chap-card[data-chap="chap3"]')).toBeVisible();

    /* The URL must not change and the page must not jump to the bottom. */
    expect(page.url()).toBe(urlBefore);
    const scrollAfter = await page.evaluate(() => window.scrollY);
    expect(Math.abs(scrollAfter - scrollBefore)).toBeLessThanOrEqual(32);

    /* A second click closes the panel again. */
    await page.locator("#algebre-toggle").click();
    await expect(page.locator("#algebre-toggle")).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".chapters-grid")).toBeHidden();
  });

  test("links inside the opened Algèbre accordion keep working", async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Accordion Tester 2");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });

    await page.locator("#algebre-toggle").click();
    await expect(page.locator(".chapters-grid")).toBeVisible();

    /* A chapter chip inside the accordion navigates normally (no swallowed click). */
    await page.locator('.chap-card[data-chap="chap1"] a.chip').first().click();
    await expect(page).toHaveURL(/section\.html\?chap=chap1/);
  });
});

/* ==========================================================================
   Chess removal guard (2026-12) — the chess game was fully removed from the
   site. This suite keeps that guarantee under test: no chess page, no chess
   link and no chess script may remain anywhere on the site.
   ========================================================================== */

test.describe("Chess removal guard", () => {
  test("no chess page, link or script remains anywhere on the site", async ({ page }) => {
    // This suite tests the app itself, not the visitor maintenance overlay.
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));

    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Guard Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });

    await expect(page.locator('a[href="chess.html"]')).toHaveCount(0);
    await expect(page.locator('script[src*="chess"]')).toHaveCount(0);

    const home = await page.content();
    expect(home).not.toMatch(/chess/i);

    expect((await page.request.get(`${BASE_URL}/chess.html`)).status()).toBe(404);
    expect((await page.request.get(`${BASE_URL}/js/chess-game.js`)).status()).toBe(404);
    expect((await page.request.get(`${BASE_URL}/tools.html`)).status()).toBe(404);
    expect((await page.request.get(`${BASE_URL}/uness-tools.html`)).status()).toBe(404);

    for (const pagePath of ["/algo.html"]) {
      await page.goto(`${BASE_URL}${pagePath}`);
      const body = await page.content();
      expect(body).not.toMatch(/chess/i);
    }
  });
});
