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

  test("removed tools stay removed (no PDF reader, diagrams, OCR, code viewer)", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    for (const id of ["ut-pdf", "ut-diagram", "ut-ocr", "ut-code"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
    }
    await expect(page.locator('link[href*="highlight"]')).toHaveCount(0);
  });

  test("merges exactly two PDF files locally with type validation", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.addScriptTag({ url: `${BASE_URL}/vendor/uness-tools/pdf-lib/pdf-lib.min.js` });
    const pdfBytes = await page.evaluate(async () => {
      const document = await PDFLib.PDFDocument.create();
      document.addPage([320, 220]);
      return Array.from(await document.save());
    });
    const pdfBuffer = Buffer.from(pdfBytes);
    const pdfFile = { name: "sample.pdf", mimeType: "application/pdf", buffer: pdfBuffer };

    /* The merge block exposes exactly two file selectors. */
    await expect(page.locator(".ut-merge-block input[type='file']")).toHaveCount(2);

    /* Type validation: a non-PDF file is rejected on selection. */
    await page.locator("#ut-merge-file-a").setInputFiles({
      name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("not a pdf")
    });
    await expect(page.locator("#ut-merge-status")).toContainText("ليس PDF");

    /* Happy path: both selectors filled, merge produces a download. */
    await page.locator("#ut-merge-file-a").setInputFiles(pdfFile);
    await page.locator("#ut-merge-file-b").setInputFiles({ ...pdfFile, name: "sample-2.pdf" });
    await expect(page.locator("#ut-merge-count")).toContainText("2 / 2");
    const mergedDownload = page.waitForEvent("download");
    await page.locator("#ut-merge").click();
    expect((await mergedDownload).suggestedFilename()).toBe("uness-merged.pdf");
    await expect(page.locator("#ut-merge-status")).toContainText("تم الدمج محلياً");

    /* Missing second file is reported, not downloaded. */
    await page.locator("#ut-merge-file-a").setInputFiles(pdfFile);
    await page.locator("#ut-merge-file-b").setInputFiles([]);
    await page.locator("#ut-merge").click();
    await expect(page.locator("#ut-merge-status")).toContainText("اختَر الملفين");
  });

  test("creates a ZIP archive locally", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-zip-files").setInputFiles([
      { name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("Unesstudy local tools") },
      { name: "summary.txt", mimeType: "text/plain", buffer: Buffer.from("No remote upload") }
    ]);
    const zipDownload = page.waitForEvent("download");
    await page.locator("#ut-zip-create").click();
    expect((await zipDownload).suggestedFilename()).toBe("uness-files.zip");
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
