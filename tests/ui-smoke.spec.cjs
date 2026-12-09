const { test, expect } = require("@playwright/test");
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

test.describe("Uness UI smoke checks", () => {
  test("first-visit gate, home cards, navigation, theme and ad banner", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#gate")).toBeVisible();
    await expect(page.locator("#uness-ai-open")).toBeHidden();
    await page.locator("#name-input").fill("UI Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await expect(page.locator("#welcome")).toBeHidden();
    await expect(page.locator("#wa-fab")).toBeVisible();
    await expect(page.locator("#uness-ai-open")).toBeVisible();
    await expect(page.locator("#uness-ai-open")).toContainText("Uness AI");
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.locator("#uness-ai-close").click();
    await expect(page.locator("#uness-ai-panel")).toBeHidden();
    await expect(page.locator(".soon")).toContainText("البحث داخل الموقع");
    await expect(page.locator(".soon")).toContainText("Algorithme et Programmation en langage C — قريباً");
    await expect(page.locator(".soon")).toContainText("مساعد بالذكاء الاصطناعي — قريباً");
    await expect(page.locator(".soon")).not.toContainText("محتوى الشابتر 2");
    await expect(page.locator(".soon")).not.toContainText("QCM لكل فقرة");
    await expect(page.locator(".soon")).not.toContainText("Mode Examen");
    await expect(page.locator(".soon")).not.toContainText("تُبنى بعد إكمال محتوى الشوابتر");
    await expect(page.locator('.chap-card[data-chap="chap1"] a[download]')).toHaveAttribute("href", /Resume_Chap1_Youness_Baou\.pdf/);
    await expect(page.locator('.chap-card[data-chap="chap2"] a[download]')).toHaveAttribute("href", /Resume_Chap2_Youness_Baou\.pdf/);
    await expect(page.locator('.chap-card[data-chap="chap3"] a[href*="chap3"]')).toHaveCount(0);
    await expect(page.locator('.chap-card[data-chap="chap4"] a[href*="chap4"]')).toHaveCount(0);

    const banner=page.locator(".ad-banner");
    await expect(banner).toBeVisible();
    await expect(banner.locator("img")).toHaveAttribute("src","assets/uness-services-banner.png");
    await expect(banner.locator("img")).toHaveAttribute("loading","eager");
    await expect(banner.locator("img")).toHaveAttribute("fetchpriority","high");
    await expect(banner.locator("img")).toHaveCSS("animation-name","none");
    await expect(banner.locator("img")).toHaveCSS("transform","none");
    await expect(banner.locator(".ad-banner-whatsapp")).toHaveAttribute("href","https://wa.me/212600622694");
    await expect(banner.locator(".ad-banner-email")).toHaveAttribute("href","mailto:baouyouness3@gmail.com");
    await expect(page.locator(".ad-card, .ad-mini")).toHaveCount(0);

    const instagramLink=page.locator("[data-ad-video-link]");
    await expect(instagramLink).toBeVisible();
    await expect(instagramLink).toHaveAttribute("href","https://www.instagram.com/reel/DgFS92AC_5Y/");
    await expect(instagramLink).toHaveAttribute("target","_blank");
    await expect(page.locator("[data-ad-video] iframe")).toHaveCount(0);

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
    expect(await page.evaluate(()=>localStorage.getItem("yb-name"))).toBeTruthy();
  });

  test("Contact page displays the banner and unchanged Instagram reel", async ({ page }) => {
    await page.goto(`${BASE_URL}/contact.html`);
    await expect(page.locator("main .ad-banner")).toBeVisible();
    await expect(page.locator("main .ad-banner-whatsapp")).toHaveAttribute("href","https://wa.me/212600622694");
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

  test("calculator evaluates scientific, complex, polynomial and fraction inputs", async ({ page }) => {
    await page.goto(`${BASE_URL}/tools.html`);
    await page.locator("#sci-input").fill("2+3");
    await page.locator("#sci-eq").click();
    await expect(page.locator("#sci-result")).toBeVisible();
    await expect(page.locator("#sci-result")).toContainText("5");
    await page.locator('.calc-mode[data-mode="cx"]').click();
    await page.locator("#cx-input").fill("(1+2i)*(3-i)");
    await page.locator("#cx-eq").click();
    await expect(page.locator("#cx-result")).toBeVisible();
    await expect(page.locator("#cx-result")).toContainText("5");
    await page.locator('.calc-mode[data-mode="poly"]').click();
    await page.locator("#poly-a").fill("x^2+1");
    await page.locator("#poly-b").fill("x+1");
    await page.locator('[data-poly-op="add"]').click();
    await expect(page.locator("#poly-result")).toBeVisible();
    await expect(page.locator("#poly-result")).toContainText("X");
    await page.locator('.calc-mode[data-mode="frac"]').click();
    await page.locator("#frac-input").fill("1/2+1/3");
    await page.locator("#frac-eq").click();
    await expect(page.locator("#frac-result")).toBeVisible();
    await expect(page.locator("#frac-result")).toContainText("5");
  });

  test("mobile layout has no horizontal overflow and banner hotspots remain visible", async ({ page }) => {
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
    await expect(page.locator(".chapters-grid")).toBeVisible();
    await expect(page.locator(".ad-banner")).toBeVisible();
    await expect(page.locator(".ad-banner-whatsapp")).toBeVisible();
    await expect(page.locator(".ad-banner-email")).toBeVisible();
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
    await expect(page.locator("#menu-logout")).toBeVisible();
    await page.evaluate(() => { window.confirm = () => true; });
    await page.locator("#menu-logout").click();
    await expect(page.locator("#gate")).toBeVisible({ timeout: 10000 });
    expect(await page.evaluate(() => localStorage.getItem("yb-name"))).toBeNull();
  });

  test("WhatsApp group invitation appears on every page and remembers dismissal", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    const paths = [
      "/", "/section.html", "/qcm.html?chap=chap2", "/flashcards.html?chap=chap2",
      "/fiche.html?chap=chap2", "/tools.html", "/about.html", "/contact.html",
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
   Uness AI — «عالم المحادثة» (إعادة التصميم الكاملة)
   كل اختبارات هذا المجموعة تستعمل وهمياً للمصادقة (window.UnesstudyAuth)
   ووهمياً للخادم (اعتراض route على رابط chat): لا يوجد أي اتصال حقيقي بجوجل
   أو بخدمة الذكاء الاصطناعي داخل CI أبداً.
   ========================================================================== */

const AI_AUTH_STUB = `
  (() => {
    const stub = {
      getIdToken: async () => "test-token",
      getCurrentUser: async () => ({ displayName: "Tester", email: "tester@example.com" }),
      onAuthStateChanged: (cb) => {
        setTimeout(() => { try { cb({ displayName: "Tester" }); } catch (e) {} }, 0);
        return () => {};
      },
      signInWithGoogle: async () => ({}),
      signOut: async () => {},
      getApiBaseUrl: () => "https://ai-backend.test",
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
  "$$a^2 + b^2 = c^2$$\n\n" +
  "Et maintenant en français : la fonction $f(x)=2x+1$ est affine.";

test.describe("Uness AI chat world (redesign)", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(AI_AUTH_STUB);
    await page.route("**/chat", route => {
      const origin = route.request().headers().origin || "http://127.0.0.1:4173";
      if (route.request().method() === "OPTIONS") {
        return route.fulfill({ status: 204, headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Authorization, Content-Type"
        }});
      }
      return route.fulfill({
        status: 200, contentType: "application/json",
        headers: { "Access-Control-Allow-Origin": origin },
        body: JSON.stringify({ answer: AI_MOCK_ANSWER })
      });
    });
    await page.route("**/conversations**", route => {
      const url = new URL(route.request().url());
      const origin = route.request().headers().origin || "http://127.0.0.1:4173";
      if (route.request().method() === "OPTIONS") {
        return route.fulfill({ status: 204, headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Authorization, Content-Type"
        }});
      }
      const body = url.pathname.endsWith("/messages") ? { messages: [] } : { conversations: [] };
      return route.fulfill({
        status: 200, contentType: "application/json",
        headers: { "Access-Control-Allow-Origin": origin },
        body: JSON.stringify(body)
      });
    });
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("AI Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
  });

  test("world opens, mocked answer reveals with math, copy/regen actions and mixed directions", async ({ page }) => {
    await expect(page.locator("#uness-ai-open")).toBeVisible();
    await expect(page.locator("#uness-ai-open")).toContainText("Uness AI");
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await expect(page.locator("#uness-ai-title")).toContainText("مساعد Uness");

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
  });

  test("clicking the revealing bubble skips the typing animation instantly", async ({ page }) => {
    const longAnswer = Array(160).fill("جملة تجريبية للكشف التدريجي الطويل في مساعد Uness للجبر الأول.").join(" ");
    await page.route("**/chat", route => route.fulfill({
      status: 200, contentType: "application/json",
      body: JSON.stringify({ answer: longAnswer })
    }));
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.locator("#uness-ai-input").fill("أعطني شرحاً طويلاً");
    await page.locator("#uness-ai-send").click();

    await expect(page.locator(".ai-bubble.is-revealing")).toBeVisible({ timeout: 10000 });
    await page.locator(".ai-bubble.is-revealing").click();
    await expect(page.locator(".ai-bubble.is-revealing")).toHaveCount(0, { timeout: 3000 });
    await expect(page.locator(".ai-bubble-assistant").last()).toContainText("للجبر الأول.");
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
    await page.goto(`${BASE_URL}/tools.html`);
    await expect(page.locator("#uness-ai-open")).toBeVisible();
    const aiBox = await page.locator("#uness-ai-open").boundingBox();
    const waBox = await page.locator("#wa-fab").boundingBox();
    expect(aiBox.y).toBeLessThan(waBox.y);
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#uness-ai-panel")).toBeHidden();
  });


  test("creates uniquely titled conversations, saves messages and restores history after reload", async ({ page }) => {
    const conversations = [];
    const messagesById = {};
    let nextId = 1;

    await page.route("**/conversations**", async route => {
      const request = route.request();
      const url = new URL(request.url());
      const method = request.method();
      const origin = request.headers().origin || "http://127.0.0.1:4173";
      if (method === "OPTIONS") {
        return route.fulfill({ status: 204, headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Authorization, Content-Type"
        }});
      }
      const cors = { "Access-Control-Allow-Origin": origin };
      if (url.pathname === "/conversations" && method === "GET") {
        return route.fulfill({
          status: 200, contentType: "application/json", headers: cors,
          body: JSON.stringify({ conversations: conversations.slice().reverse() })
        });
      }
      if (url.pathname === "/conversations" && method === "POST") {
        const body = request.postDataJSON();
        const conversation = { id: nextId++, title: body.title, updated_at: new Date().toISOString() };
        conversations.push(conversation);
        messagesById[String(conversation.id)] = [];
        return route.fulfill({
          status: 201, contentType: "application/json", headers: cors,
          body: JSON.stringify({ conversation })
        });
      }
      const pathParts = url.pathname.split("/");
      if (pathParts.length === 4 && pathParts[1] === "conversations" && pathParts[3] === "messages" && method === "GET") {
        return route.fulfill({
          status: 200, contentType: "application/json", headers: cors,
          body: JSON.stringify({ messages: messagesById[pathParts[2]] || [] })
        });
      }
      return route.continue();
    });

    await page.route("**/chat", async route => {
      const request = route.request();
      const origin = request.headers().origin || "http://127.0.0.1:4173";
      if (request.method() === "OPTIONS") {
        return route.fulfill({ status: 204, headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Authorization, Content-Type"
        }});
      }
      const body = request.postDataJSON();
      const id = String(body.conversationId);
      messagesById[id].push({ role: "user", content: body.message });
      messagesById[id].push({ role: "assistant", content: "جواب محفوظ من Uness AI" });
      return route.fulfill({
        status: 200, contentType: "application/json",
        headers: { "Access-Control-Allow-Origin": origin },
        body: JSON.stringify({ answer: "جواب محفوظ من Uness AI", conversationId: Number(id) })
      });
    });

    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.locator("#uness-ai-input").fill("اشرح قانون نيوتن");
    await page.locator("#uness-ai-send").click();
    await expect(page.locator(".ai-bubble-assistant").last()).toContainText("جواب محفوظ من Uness AI", { timeout: 10000 });
    expect(conversations).toHaveLength(1);
    expect(conversations[0].title).toContain("اشرح قانون نيوتن");

    await page.locator("#uness-ai-menu-btn").click();
    await page.locator("#uness-ai-history-btn").click();
    await expect(page.locator(".ai-history-item")).toHaveText("اشرح قانون نيوتن");

    await page.locator("#uness-ai-newchat").click();
    await page.locator("#uness-ai-input").fill("اشرح قانون نيوتن");
    await page.locator("#uness-ai-send").click();
    await expect(page.locator(".ai-bubble-assistant").last()).toContainText("جواب محفوظ من Uness AI", { timeout: 10000 });
    expect(conversations).toHaveLength(2);
    expect(conversations[1].title).not.toBe(conversations[0].title);

    await page.reload();
    await page.locator("#uness-ai-open").click();
    await expect(page.locator(".ai-bubble-user").first()).toContainText("اشرح قانون نيوتن", { timeout: 10000 });
    await expect(page.locator(".ai-bubble-assistant").first()).toContainText("جواب محفوظ من Uness AI");
  });

});
