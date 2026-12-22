const { test, expect } = require("@playwright/test");
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

/* ==========================================================================
   Suite de fumée Unesstudy — adaptée au NOUVEAU design de la page d'accueil
   (branche feat/editorial-redesign-20261222).
   Couverture conservée : portail de maintenance, catalogue, accordéons
   accessibles, liens réels vers les pages d'apprentissage, PDF téléchargeables,
   QCM express (dialogue), carte de révision interactive, bascule de langue
   arabe (RTL) / français (LTR), parallaxe (avec ET sans mouvement réduit),
   pages internes inchangées (contact, QCM ch.2, flashcards ch.2, algo, IA),
   barre d'invitation WhatsApp, débordement horizontal mobile/desktop.
   ========================================================================== */

test.describe("Unesstudy UI smoke checks", () => {
  test.beforeEach(async ({ page }) => {
    /* Les tests d'interface testent l'application elle-même, pas le portail
       de maintenance de production (un test dédié ci-dessous l'exerce). */
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));
  });

  test("visitors receive the maintenance screen when no verified admin is signed in", async ({ page }) => {
    await page.unroute("**/js/maintenance.js");
    await page.route("**/js/auth.js", route => route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: 'window.UnesstudyAuth = { getCurrentUser: async () => null };'
    }));
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator(".unes-maintenance")).toBeVisible();
    await expect(page.locator("#unes-maintenance-title")).toHaveText("مغلق للصيانة");
  });

  test("new homepage: bilingual identity, catalogue, accordion, real links and PDFs", async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);

    /* Logo réel du projet */
    await expect(page.locator(".brand img")).toHaveAttribute("src", "assets/logo.svg");
    await expect.poll(() => page.locator(".brand img").evaluate(img => img.complete && img.naturalWidth === 512)).toBe(true);

    /* Langue par défaut : arabe, RTL */
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

    /* Catalogue : cinq matières — 2 ouvertes, 3 à venir */
    await expect(page.locator("#catalogue-grid .course-card")).toHaveCount(5);
    await expect(page.locator("#course-algebre")).toBeVisible();
    await expect(page.locator("#course-algo")).toBeVisible();
    for (const id of ["course-analyse", "course-mecanique", "course-thermo"]) {
      await expect(page.locator(`#${id}`)).toHaveClass(/soon-card/);
    }

    /* Aucun lien mort vers les chapitres non publiés (chap3 / chap4) */
    await expect(page.locator('#course-algebre a[href*="chap3"]')).toHaveCount(0);
    await expect(page.locator('#course-algebre a[href*="chap4"]')).toHaveCount(0);
    await expect(page.locator("#course-algebre .chap-soon")).toHaveCount(2);

    /* PDF réels des résumés d'Algorithmique (3 chapitres) */
    for (const n of [1, 2, 3]) {
      await page.locator(`#chap-toggle-algo-chap${n}`).click();
      await expect(page.locator(`#chap-panel-algo-chap${n} a[download][href*="Resume_Algo_Chap${n}_Youness_Baou.pdf"]`)).toBeVisible();
    }

    /* Accordéon accessible : le chapitre 1 s'ouvre sur place, sans navigation */
    const urlBefore = page.url();
    await page.locator("#chap-toggle-chap1").click();
    await expect(page.locator("#chap-toggle-chap1")).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator('#chap-panel-chap1 a[href="section.html?chap=chap1&sec=raisonnement"]')).toBeVisible();
    expect(page.url()).toBe(urlBefore);
    await page.locator("#chap-toggle-chap1").click();
    await expect(page.locator("#chap-toggle-chap1")).toHaveAttribute("aria-expanded", "false");

    /* Outils réels du chapitre 1 : TD, QCM, cartes, fiche, PDF téléchargeable */
    await page.locator("#chap-toggle-chap1").click();
    const chap1 = page.locator("#chap-panel-chap1");
    await expect(chap1.locator('.tool-chip[href="section.html?chap=chap1&sec=exercices"]')).toBeVisible();
    await expect(chap1.locator('a[href="qcm.html?chap=chap1"]')).toBeVisible();
    await expect(chap1.locator('a[href="flashcards.html?chap=chap1"]')).toBeVisible();
    await expect(chap1.locator('a[href="fiche.html?chap=chap1"]')).toBeVisible();
    await expect(chap1.locator('a[download][href*="Resume_Chap1_Youness_Baou.pdf"]')).toBeVisible();

    /* Chapitre 2 : pas de TD (masqué volontairement), PDF réel */
    await page.locator("#chap-toggle-chap2").click();
    const chap2 = page.locator("#chap-panel-chap2");
    await expect(chap2.locator('a[href*="sec=exercices"]')).toHaveCount(0);
    await expect(chap2.locator('a[href="qcm.html?chap=chap2"]')).toBeVisible();
    await expect(chap2.locator('a[download][href*="Resume_Chap2_Youness_Baou.pdf"]')).toBeVisible();

    /* Une leçon du chapitre 1 navigue réellement vers la page de cours */
    await chap1.locator('a[href="section.html?chap=chap1&sec=raisonnement"]').click();
    await expect(page).toHaveURL(/section\.html\?chap=chap1&sec=raisonnement/);
  });

  test("language toggle switches AR (RTL) to FR (LTR) and persists", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#catalogue-grid .course-card")).toHaveCount(5);

    await page.locator('[data-lang-btn="fr"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.locator(".act-title").first()).toContainText("Les maths");

    /* Le catalogue est reconstruit dans la langue choisie */
    await expect(page.locator("#course-algebre .course-id h3")).toContainText("Algèbre 1");
    await expect(page.locator("#cat-count")).toContainText("5");

    /* Persistance après rechargement */
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");

    /* Retour à l'arabe */
    await page.locator('[data-lang-btn="ar"]').click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator(".act-title").first()).toContainText("الرياضيات");
  });

  test("catalogue search and availability filters work", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#catalogue-grid .course-card")).toHaveCount(5);

    /* Recherche sans accent sur un chapitre français */
    await page.locator("#cat-search").fill("polynomes");
    await expect(page.locator("#course-algebre")).toBeVisible();
    await expect(page.locator("#course-algo")).toBeHidden();
    await expect(page.locator("#course-analyse")).toBeHidden();
    await expect(page.locator("#cat-count")).toContainText("1");

    /* Recherche en arabe */
    await page.locator("#cat-search").fill("التحليل");
    await expect(page.locator("#course-analyse")).toBeVisible();
    await expect(page.locator("#course-algebre")).toBeHidden();

    /* Aucun résultat : état vide assumé */
    await page.locator("#cat-search").fill("zzzzz");
    await expect(page.locator("#cat-empty")).toBeVisible();
    await expect(page.locator("#cat-count")).toContainText("0");

    /* Filtres de disponibilité */
    await page.locator("#cat-search").fill("");
    await page.locator('[data-filter="open"]').click();
    await expect(page.locator("#course-algebre")).toBeVisible();
    await expect(page.locator("#course-analyse")).toBeHidden();
    await expect(page.locator("#cat-count")).toContainText("2");

    await page.locator('[data-filter="soon"]').click();
    await expect(page.locator("#course-algebre")).toBeHidden();
    await expect(page.locator("#course-thermo")).toBeVisible();
    await expect(page.locator("#cat-count")).toContainText("3");

    await page.locator('[data-filter="all"]').click();
    await expect(page.locator("#cat-count")).toContainText("5");
  });

  test("QCM express dialog gives instant feedback and links to the full QCM", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator('[data-lang-btn="fr"]').click();

    await page.locator("#qcm-open-btn").click();
    await expect(page.locator("#qcm-dialog")).toBeVisible();
    await expect(page.locator(".qcm-choice").first()).toBeVisible({ timeout: 10000 });
    await expect(page.locator("#qcm-counter")).toContainText("1 / 2");

    /* Bonne réponse (choix B) : marquage + explication visible */
    await page.locator('.qcm-choice[data-i="1"]').first().click();
    await expect(page.locator(".qcm-choice.correct").first()).toBeVisible();
    await expect(page.locator("#qcm-explain")).toBeVisible();
    await expect(page.locator(".qcm-choice")).toHaveCount(3);

    await page.locator("#qcm-next").click();
    await expect(page.locator("#qcm-counter")).toContainText("2 / 2");

    /* Mauvaise réponse : le choix faux ET le bon sont signalés */
    await page.locator('.qcm-choice[data-i="0"]').first().click();
    await expect(page.locator(".qcm-choice.wrong").first()).toBeVisible();
    await expect(page.locator(".qcm-choice.correct").first()).toBeVisible();

    /* Résultat (1 bonne réponse sur 2) + lien vers le vrai QCM du chapitre + rejouer */
    await page.locator("#qcm-next").click();
    await expect(page.locator(".qcm-score")).toContainText("1 / 2");
    await expect(page.locator('#qcm-dialog a[href="qcm.html?chap=chap1"]')).toBeVisible();

    await page.locator("#qcm-again").click();
    await expect(page.locator("#qcm-counter")).toContainText("1 / 2");

    /* Fermeture au clavier */
    await page.keyboard.press("Escape");
    await expect(page.locator("#qcm-dialog")).toBeHidden();
  });

  test("interactive revision card flips, navigates and links to the full deck", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);

    const card = page.locator("#try-fc-card");
    await expect(card).toBeVisible({ timeout: 10000 });
    await expect(card.locator(".fc-front .fc-body")).not.toBeEmpty();

    /* Retournement par clic */
    await card.click();
    await expect(card).toHaveClass(/flipped/);
    await expect(card.locator(".fc-back")).toBeVisible();
    await expect(card.locator(".fc-back .fc-body")).not.toBeEmpty();

    /* Navigation dans la série */
    await expect(page.locator("#try-fc-count")).toContainText("1 / 3");
    await expect(page.locator("#try-fc-prev")).toBeDisabled();
    await page.locator("#try-fc-next").click();
    await expect(page.locator("#try-fc-count")).toContainText("2 / 3");
    await expect(page.locator("#try-fc-prev")).toBeEnabled();
    await page.locator("#try-fc-next").click();
    await expect(page.locator("#try-fc-count")).toContainText("3 / 3");
    await expect(page.locator("#try-fc-next")).toBeDisabled();

    /* Retournement par clavier (bouton dédié) */
    await page.locator("#try-fc-flip").click();
    await expect(card).toHaveClass(/flipped/);

    /* Lien vers le vrai jeu de cartes du chapitre 1 */
    await expect(page.locator('a.tool-chip[href="flashcards.html?chap=chap1"]').last()).toBeVisible();
  });

  test("reduced motion: hero becomes a comfortable static vertical story", async ({ page }) => {
    /* La configuration Playwright émule reducedMotion: reduce */
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);

    await expect(page.locator("#hero")).not.toHaveClass(/js-on/);
    for (const n of [1, 2, 3]) {
      await expect(page.locator(`.act[data-act="${n}"]`)).toBeVisible();
    }
    await expect(page.locator(".scroll-cue")).toBeHidden();
  });

  test("with motion allowed: scroll-driven hero crossfades through three acts", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "no-preference", viewport: { width: 1365, height: 900 } });
    const page = await ctx.newPage();
    await page.route("**/js/maintenance.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));

    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#hero")).toHaveClass(/js-on/);
    await expect(page.locator("#hero")).toHaveClass(/act-1/);

    /* Défilement jusqu'au premier tiers : acte 2 */
    await page.evaluate(() => {
      const hero = document.getElementById("hero");
      window.scrollTo({ top: hero.offsetTop + (hero.offsetHeight - window.innerHeight) * 0.5, behavior: "instant" });
    });
    await expect(page.locator("#hero")).toHaveClass(/act-2/, { timeout: 5000 });

    /* Fin du héros : acte 3 */
    await page.evaluate(() => {
      const hero = document.getElementById("hero");
      window.scrollTo({ top: hero.offsetTop + (hero.offsetHeight - window.innerHeight) * 0.98, behavior: "instant" });
    });
    await expect(page.locator("#hero")).toHaveClass(/act-3/, { timeout: 5000 });

    /* La variable de progression du parallaxe est bien mise à jour */
    const p = await page.evaluate(() => document.getElementById("hero").style.getPropertyValue("--p"));
    expect(parseFloat(p)).toBeGreaterThan(0.9);

    /* Les points latéraux sautent directement à un acte */
    await page.locator('.hero-dots button[data-act="1"]').click();
    await expect(page.locator("#hero")).toHaveClass(/act-1/, { timeout: 5000 });
    await ctx.close();
  });

  test("desktop layout has no horizontal overflow, footer keeps contact details off the home page", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.width + 1);

    /* Lien du groupe WhatsApp conservé ; coordonnées personnelles restreintes
       à contact.html (règle produit inchangée) */
    await expect(page.locator('a[href="https://chat.whatsapp.com/EiLBxikYgSx48D5xlfBTtr"]')).toBeVisible();
    const footer = page.locator(".site-footer");
    await expect(footer).not.toContainText("0600622694");
    await expect(footer).not.toContainText("baouyouness3@gmail.com");
    await expect(page.locator(".ad-banner, [data-ad-video]")).toHaveCount(0);
  });

  test("mobile layout (390px): no overflow, controls reachable, interactions work", async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`);

    const metrics = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.width + 1);

    /* Navigation desktop masquée, bascule de langue accessible.
       Le CTA d'entête disparaît sur petit écran (le héros reprend son rôle). */
    await expect(page.locator(".topnav")).toBeHidden();
    await expect(page.locator(".lang-switch")).toBeVisible();
    await expect(page.locator(".header-cta")).toBeHidden();

    /* Accordéon + QCM + carte utilisables au doigt */
    await page.locator("#chap-toggle-chap1").click();
    await expect(page.locator('#chap-panel-chap1 a[href="section.html?chap=chap1&sec=raisonnement"]')).toBeVisible();

    await page.locator("#qcm-open-btn").click();
    await expect(page.locator(".qcm-choice").first()).toBeVisible({ timeout: 10000 });
    await page.locator('.qcm-choice[data-i="1"]').first().click();
    await expect(page.locator("#qcm-explain")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#qcm-dialog")).toBeHidden();

    const card = page.locator("#try-fc-card");
    await expect(card).toBeVisible({ timeout: 10000 });
    await card.click();
    await expect(card).toHaveClass(/flipped/);
  });

});

/* ==========================================================================
   Unesstudy AI — «عالم المحادثة» (unchanged feature, pages internes)
   Le nouveau design de l'accueil n'embarque pas le lanceur IA (il reste sur
   toutes les pages internes) : la suite est réorientée vers about.html.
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
    await page.goto(`${BASE_URL}/about.html`);
    await expect(page.locator("#uness-ai-open")).toBeVisible({ timeout: 10000 });
  });

  test("Google sign-in event also unlocks Unesstudy AI", async ({ page }) => {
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

    const dirs = await bubble.locator("[dir='auto']").evaluateAll(els =>
      els.map(e => getComputedStyle(e).direction));
    expect(dirs).toContain("rtl");
    expect(dirs).toContain("ltr");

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
    await page.goto(`${BASE_URL}/about.html`);
    await expect(page.locator("#uness-ai-open")).toBeVisible({ timeout: 10000 });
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

test.describe("Contact page", () => {
  test("Contact page displays the banner and unchanged Instagram reel", async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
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
});

test.describe("Chapter learning pages (unchanged engines)", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));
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
});

test.describe("Signed-in menu (unchanged, on inner pages)", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));
  });

  test("site-wide Google sign-out from the menu clears the session and returns to the new home", async ({ page }) => {
    await page.goto(`${BASE_URL}/about.html`);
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
    await page.locator("#menu-btn").click();
    await page.locator("#menu-profile-trigger").click();
    await page.evaluate(() => { window.confirm = () => true; });
    await page.locator("#menu-logout").click();
    await expect(page).toHaveURL(/\/index\.html$/, { timeout: 10000 });
    expect(await page.evaluate(() => localStorage.getItem("yb-name"))).toBeNull();
  });

  test("profile editor updates the signed-in name and stores a compressed local avatar", async ({ page }) => {
    await page.goto(`${BASE_URL}/about.html`);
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
    await page.locator("#menu-btn").click();
    await page.locator("#menu-profile-trigger").click();
    await expect(page.locator("#profile-name-input")).toBeVisible();
    await expect(page.locator("#menu-delete-account")).toBeVisible();
    await page.locator("#profile-name-input").fill("Updated Profile");
    await page.locator("#profile-save-button").click();
    await expect(page.locator("#profile-display-name")).toContainText("Updated Profile");
    await page.locator("#profile-photo-input").setInputFiles({
      name: "avatar.png", mimeType: "image/png",
      buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC", "base64")
    });
    await expect(page.locator("#profile-status")).toContainText("تم حفظ الصورة على هذا المتصفح فقط.");
    expect(await page.evaluate(() => localStorage.getItem("unesstudy-profile-avatar:profile-test-uid"))).toMatch(/^data:image\/jpeg;base64,/);
  });

  test("account deletion warns that saved AI conversations are retained", async ({ page }) => {
    await page.goto(`${BASE_URL}/about.html`);
    await page.evaluate(() => {
      const user = { uid: "delete-test-uid", displayName: "Delete Tester", email: "delete@example.com" };
      window.UnesstudyAuth = {
        getCurrentUser: async () => user,
        onAuthStateChanged: (cb) => { cb(user); return () => {}; },
        deleteAccount: async () => { localStorage.setItem("test-account-deleted", "1"); return true; },
        signOut: async () => {}
      };
    });
    await page.locator("#menu-btn").click();
    await page.locator("#menu-profile-trigger").click();
    await expect(page.locator("#profile-delete-note")).toContainText("محادثاتك المحفوظة");
    await expect(page.locator("#profile-delete-note")).toContainText("قد لا تتمكن من الوصول إليها");
    await page.evaluate(() => { window.confirm = () => true; });
    await page.locator("#menu-delete-account").click();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("test-account-deleted"))).toBe("1");
  });
});

test.describe("WhatsApp group invitation (inner pages with the shared shell)", () => {
  test("invitation appears on every inner page and remembers dismissal", async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
    await page.setViewportSize({ width: 1365, height: 900 });
    const paths = [
      "/section.html", "/qcm.html?chap=chap2", "/flashcards.html?chap=chap2",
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

    /* La nouvelle page d'accueil propose le même groupe via son propre pied de page */
    await page.goto(BASE_URL + "/");
    await expect(page.locator('a[href="https://chat.whatsapp.com/EiLBxikYgSx48D5xlfBTtr"]').first()).toBeVisible();

    await page.goto(BASE_URL + "/section.html");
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

test.describe("Algorithmique & Programmation space", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));
  });

  test("catalogue leads to the algo course and the course keeps working", async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#course-algo")).toBeVisible();

    /* Depuis le catalogue : chapitre d'algo → page du cours */
    await page.locator("#chap-toggle-algo-chap1").click();
    await page.locator('#chap-panel-algo-chap1 a[href="algo.html"]').click();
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
   Chess removal guard (unchanged) — plus de jeu d'échecs nulle part.
   ========================================================================== */

test.describe("Chess removal guard", () => {
  test("no chess page, link or script remains anywhere on the site", async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200, contentType: "application/javascript", body: ""
    }));

    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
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
