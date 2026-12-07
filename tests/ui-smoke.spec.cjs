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
    await expect(page.locator("#uness-ai-open")).toHaveAttribute("aria-label", "افتح Uness AI");
    await expect(page.locator("#uness-ai-open")).toHaveCSS("border-radius", "50%");
    await page.locator("#uness-ai-open").click();
    await expect(page.locator("#uness-ai-panel")).toBeVisible();
    await page.route("**/chat", route => route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({answer:"Test reply"})}));
    await page.evaluate(() => Object.defineProperty(window, "UnesstudyAuth", {configurable:true,value:{getIdToken:async()=>"test-token",getApiBaseUrl:()=>"https://uness-ai-backend.baouyouness2001.workers.dev"}}));
    await page.locator("#uness-ai-input").fill("Hello Uness AI");
    await page.locator("#uness-ai-input").press("Enter");
    await expect(page.locator(".uness-ai-message.user")).toContainText("Hello Uness AI");
    await expect(page.locator(".uness-ai-message.assistant").last()).toContainText("Test reply");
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
