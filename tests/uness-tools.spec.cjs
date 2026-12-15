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

  test("renders formulas, diagrams, code, charts and searches course content", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 1000 });
    await page.goto(`${BASE_URL}/uness-tools.html`);

    await page.locator("#ut-math-katex").click();
    await expect(page.locator("#ut-math-output .katex")).toBeVisible();

    await page.locator("#ut-math-mathjax").click();
    await expect(page.locator("#ut-math-output mjx-container")).toBeVisible({ timeout: 15000 });

    await page.locator("#ut-diagram-render").click();
    await expect(page.locator("#ut-diagram-output svg")).toBeVisible({ timeout: 15000 });

    await page.locator("#ut-code-render").click();
    await expect(page.locator("#ut-code-output .hljs")).toBeVisible();
    await expect(page.locator("#ut-code-output .hljs-keyword").first()).toBeVisible();

    await page.locator("#ut-chart-render").click();
    await expect.poll(() => page.locator("#ut-chart-canvas").evaluate(canvas => canvas.width)).toBeGreaterThan(0);

    await page.locator("#ut-search-query").fill("Implication");
    await page.locator("#ut-search-button").click();
    await expect(page.locator("#ut-search-results .ut-result").first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator("#ut-search-status")).toContainText("عدد النتائج");
  });

  test("opens and merges PDFs locally and creates a ZIP archive", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.addScriptTag({ url: `${BASE_URL}/vendor/uness-tools/pdf-lib/pdf-lib.min.js` });
    const pdfBytes = await page.evaluate(async () => {
      const document = await PDFLib.PDFDocument.create();
      document.addPage([320, 220]);
      return Array.from(await document.save());
    });
    const pdfBuffer = Buffer.from(pdfBytes);
    const pdfFile = { name: "sample.pdf", mimeType: "application/pdf", buffer: pdfBuffer };

    await page.locator("#ut-pdf-file").setInputFiles(pdfFile);
    await expect.poll(() => page.locator("#ut-pdf-canvas").evaluate(canvas => canvas.width)).toBeGreaterThan(0);
    await expect(page.locator("#ut-pdf-status")).toContainText("تم فتح الملف");

    await page.locator("#ut-pdf-merge-files").setInputFiles([
      pdfFile,
      { ...pdfFile, name: "sample-2.pdf" }
    ]);
    const mergedDownload = page.waitForEvent("download");
    await page.locator("#ut-pdf-merge").click();
    expect((await mergedDownload).suggestedFilename()).toBe("uness-merged.pdf");

    await page.locator("#ut-zip-files").setInputFiles([
      { name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("Unesstudy local tools") },
      { name: "summary.txt", mimeType: "text/plain", buffer: Buffer.from("No remote upload") }
    ]);
    const zipDownload = page.waitForEvent("download");
    await page.locator("#ut-zip-create").click();
    expect((await zipDownload).suggestedFilename()).toBe("uness-files.zip");
  });

  test("runs OCR with bundled Arabic/French/English language assets", async ({ page }) => {
    test.setTimeout(150000);
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-ocr-language").selectOption("eng");
    const imageBase64 = await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 480;
      canvas.height = 120;
      const context = canvas.getContext("2d");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#111";
      context.font = "bold 42px Arial";
      context.fillText("UNESS OCR TEST 123", 18, 76);
      return canvas.toDataURL("image/png").split(",")[1];
    });
    await page.locator("#ut-ocr-file").setInputFiles({
      name: "ocr-test.png",
      mimeType: "image/png",
      buffer: Buffer.from(imageBase64, "base64")
    });
    await page.locator("#ut-ocr-run").click();
    await expect(page.locator("#ut-ocr-status")).toContainText("اكتمل استخراج النص محلياً.", { timeout: 120000 });
    await expect(page.locator("#ut-ocr-progress")).toHaveJSProperty("value", 1);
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
