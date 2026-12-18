const { test, expect } = require("@playwright/test");
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

test.describe("Uness Tools — local open-source utilities", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/js/maintenance.js", route => route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: ""
    }));
  });

  test("renders formulas, charts and searches course content", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 1000 });
    await page.goto(`${BASE_URL}/uness-tools.html`);

    await page.locator("#ut-math-katex").click();
    await expect(page.locator("#ut-math-output .katex")).toBeVisible();

    await page.locator("#ut-math-mathjax").click();
    await expect(page.locator("#ut-math-output mjx-container")).toBeVisible({ timeout: 15000 });

    await page.locator("#ut-chart-render").click();
    await expect.poll(() => page.locator("#ut-chart-canvas").evaluate(canvas => canvas.width)).toBeGreaterThan(0);
    await expect(page.locator("#ut-chart-status")).toContainText("تم إنشاء الرسم البياني");

    await page.locator("#ut-search-query").fill("Implication");
    await page.locator("#ut-search-button").click();
    await expect(page.locator("#ut-search-results .ut-result").first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator("#ut-search-status")).toContainText("عدد النتائج");
  });

  test("removed tools stay removed (no PDF reader, diagrams, OCR, code viewer, chess)", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    for (const id of ["ut-pdf", "ut-diagram", "ut-ocr", "ut-code"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
    }
    await expect(page.locator('link[href*="highlight"]')).toHaveCount(0);
    await expect(page.locator('script[src*="vendor/chess"]')).toHaveCount(0);
    const chessPage = await page.request.get(`${BASE_URL}/chess.html`);
    expect(chessPage.status()).toBe(404);
  });

  test("merges several PDF files locally in the chosen order with type validation", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.addScriptTag({ url: `${BASE_URL}/vendor/uness-tools/pdf-lib/pdf-lib.min.js` });
    const makePdf = async (pages) => await page.evaluate(async (count) => {
      const document = await PDFLib.PDFDocument.create();
      for (let i = 0; i < count; i++) document.addPage([320, 220]);
      return Array.from(await document.save());
    }, pages);
    const pdfFile = (name, pages) => makePdf(pages).then(bytes => ({
      name, mimeType: "application/pdf", buffer: Buffer.from(bytes)
    }));

    /* The merge block exposes a single multi-file selector plus the ordered list. */
    await expect(page.locator(".ut-merge-block input[type='file']")).toHaveCount(1);
    await expect(page.locator("#ut-merge-files")).toHaveAttribute("multiple", "");

    /* Type validation: non-PDF files are rejected on selection. */
    await page.locator("#ut-merge-files").setInputFiles({
      name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("not a pdf")
    });
    await expect(page.locator("#ut-merge-status")).toContainText("ليست PDF");
    await expect(page.locator("#ut-merge-count")).toContainText("العدد: 0");

    /* Happy path: three PDFs merged in the chosen order. */
    await page.locator("#ut-merge-files").setInputFiles([
      await pdfFile("part-1.pdf", 1),
      await pdfFile("part-2.pdf", 2),
      await pdfFile("part-3.pdf", 3)
    ]);
    await expect(page.locator("#ut-merge-list .ut-merge-item")).toHaveCount(3);
    await expect(page.locator("#ut-merge-count")).toContainText("العدد: 3");

    const mergedDownload = page.waitForEvent("download");
    await page.locator("#ut-merge").click();
    expect((await mergedDownload).suggestedFilename()).toBe("uness-merged.pdf");
    await expect(page.locator("#ut-merge-status")).toContainText("تم الدمج محلياً");

    /* Order can be adjusted by removing a middle file; two files minimum is enforced. */
    await page.locator("#ut-merge-list .ut-merge-item").nth(1).locator(".ut-merge-remove").click();
    await expect(page.locator("#ut-merge-count")).toContainText("العدد: 2");

    /* A single file is refused with a clear message. */
    await page.locator("#ut-merge-list .ut-merge-item").nth(0).locator(".ut-merge-remove").click();
    await page.locator("#ut-merge").click();
    await expect(page.locator("#ut-merge-status")).toContainText("اختَر ملفين PDF على الأقل");
  });

  test("QR tool guides empty input without loading any engine", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-qr-text").fill("");
    await page.locator("#ut-qr-make").click();
    await expect(page.locator("#ut-qr-status")).toContainText("اكتب النص أو الرابط أولاً");
    /* Engines are provisioned by scripts/vendor-sync.sh and lazy-loaded only on real use. */
    await expect(page.locator('script[src*="vendor/qrcodejs"]')).toHaveCount(0);
  });

  test("CSV tool guides empty selection without loading any engine", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-csv-parse").click();
    await expect(page.locator("#ut-csv-status")).toContainText("اختَر ملف CSV أولاً");
    await expect(page.locator('script[src*="vendor/papaparse"]')).toHaveCount(0);
  });

  test("EXIF tool guides empty input without loading any engine", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-exif-read").click();
    await expect(page.locator("#ut-exif-status")).toContainText("اختَر صورة أولاً");
    await expect(page.locator('script[src*="vendor/exifr"]')).toHaveCount(0);
  });

  test("image editor exposes brush controls and lazy-loads its engine", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await expect(page.locator("#ut-draw-file")).toBeVisible();
    await expect(page.locator("#ut-draw-color")).toBeVisible();
    await expect(page.locator("#ut-draw-size")).toBeVisible();
    await expect(page.locator("#ut-draw-download")).toBeVisible();
    await expect(page.locator('script[src*="vendor/fabric"]')).toHaveCount(0);
  });

  test("image processing tool is wired and validates input before loading the engine", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-cv-run").click();
    await expect(page.locator("#ut-cv-status")).toContainText("اختَر صورة أولاً");
    await expect(page.locator('script[src*="vendor/opencv"]')).toHaveCount(0);
  });

  test("geometry tool guides empty input without loading any engine", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-geo-fn").fill("");
    await page.locator("#ut-geo-plot").click();
    await expect(page.locator("#ut-geo-status")).toContainText("اكتب الدالة أولاً");
    await expect(page.locator('script[src*="vendor/jsxgraph"]')).toHaveCount(0);
  });

  test("has no horizontal overflow on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await expect(page.locator(".ut-intro")).toBeVisible();
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.width + 1);
  });
});
