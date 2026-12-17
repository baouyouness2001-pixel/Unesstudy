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

    await page.locator("#ut-search-query").fill("Implication");
    await page.locator("#ut-search-button").click();
    await expect(page.locator("#ut-search-results .ut-result").first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator("#ut-search-status")).toContainText("عدد النتائج");
  });

  test("removed tools are gone site-wide", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    for (const id of ["ut-pdf", "ut-ocr", "ut-code", "ut-diagram", "ut-pdf-file", "ut-ocr-file", "ut-code-input"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
    }
    const html = await page.content();
    expect(html).not.toContain("highlight.min.js");
    expect(html).not.toContain("mermaid");
    expect(html).not.toContain("tesseract");
    expect(html).not.toContain("pdfjs");
    expect(html).not.toContain("github-dark.min.css");
  });

  test("merge tool combines two PDFs, two text files and rejects mixed types", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.addScriptTag({ url: `${BASE_URL}/vendor/uness-tools/pdf-lib/pdf-lib.min.js` });
    const pdfBytes = await page.evaluate(async () => {
      const document = await PDFLib.PDFDocument.create();
      document.addPage([320, 220]);
      return Array.from(await document.save());
    });
    const pdfBuffer = Buffer.from(pdfBytes);
    const pdfFile = { name: "sample.pdf", mimeType: "application/pdf", buffer: pdfBuffer };

    /* PDF + PDF */
    await page.locator("#ut-merge-file-a").setInputFiles(pdfFile);
    await page.locator("#ut-merge-file-b").setInputFiles({ ...pdfFile, name: "sample-2.pdf" });
    await expect(page.locator("#ut-merge-name-a")).toContainText("sample.pdf");
    await expect(page.locator("#ut-merge-name-b")).toContainText("sample-2.pdf");
    const mergedDownload = page.waitForEvent("download");
    await page.locator("#ut-merge-run").click();
    expect((await mergedDownload).suggestedFilename()).toBe("uness-merged.pdf");
    await expect(page.locator("#ut-merge-status")).toContainText("بنجاح");

    /* نص + نص */
    await page.locator("#ut-merge-file-a").setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("Premiere partie") });
    await page.locator("#ut-merge-file-b").setInputFiles({ name: "suite.txt", mimeType: "text/plain", buffer: Buffer.from("Deuxieme partie") });
    const txtDownload = page.waitForEvent("download");
    await page.locator("#ut-merge-run").click();
    expect((await txtDownload).suggestedFilename()).toBe("uness-merged.txt");

    /* نوعان مختلفان → رسالة خطأ واضحة، ولا يوجد أي تنزيل */
    await page.locator("#ut-merge-file-a").setInputFiles(pdfFile);
    await page.locator("#ut-merge-file-b").setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("text") });
    await page.locator("#ut-merge-run").click();
    await expect(page.locator("#ut-merge-status")).toContainText("النوعان مختلفان");
  });

  test("merge tool combines two CSV files into one", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    const csvA = { name: "list-a.csv", mimeType: "text/csv", buffer: Buffer.from("nom,note\nAli,15\nSara,17") };
    const csvB = { name: "list-b.csv", mimeType: "text/csv", buffer: Buffer.from("nom,note\nYouness,18") };
    await page.locator("#ut-merge-file-a").setInputFiles(csvA);
    await page.locator("#ut-merge-file-b").setInputFiles(csvB);
    const csvDownload = page.waitForEvent("download");
    await page.locator("#ut-merge-run").click();
    expect((await csvDownload).suggestedFilename()).toBe("uness-merged.csv");
    await expect(page.locator("#ut-merge-status")).toContainText("بنجاح");
  });

  test("CSV tool reads a table and downloads JSON", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-csv-file").setInputFiles({
      name: "grades.csv", mimeType: "text/csv",
      buffer: Buffer.from("nom,note\nAli,15\nSara,17\nOmar,14")
    });
    await expect(page.locator("#ut-csv-status")).toContainText("عدد الصفوف: 4");
    await expect(page.locator(".ut-csv-table tr")).toHaveCount(4);
    await page.locator("#ut-csv-download").click();
  });

  test("QR generator renders a canvas locally", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-qr-render").click();
    await expect.poll(() => page.locator("#ut-qr-output canvas").count()).toBeGreaterThan(0);
    await expect(page.locator("#ut-qr-download")).toBeEnabled();
    await expect(page.locator("#ut-qr-status")).toContainText("تم إنشاء الرمز محلياً");
  });

  test("image toolbox loads, applies grayscale and downloads", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    const imageBase64 = await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 60; canvas.height = 40;
      const context = canvas.getContext("2d");
      context.fillStyle = "#e05561";
      context.fillRect(0, 0, 60, 40);
      return canvas.toDataURL("image/png").split(",")[1];
    });
    await page.locator("#ut-image-file").setInputFiles({
      name: "photo.png", mimeType: "image/png", buffer: Buffer.from(imageBase64, "base64")
    });
    await expect(page.locator("#ut-image-status")).toContainText("تم تحميل الصورة محلياً");
    await page.locator("#ut-image-op").selectOption("gray");
    await page.locator("#ut-image-apply").click();
    await expect(page.locator("#ut-image-status")).toContainText("تم تطبيق العملية محلياً");
    await expect(page.locator("#ut-image-download")).toBeEnabled();
  });

  test("function plotter draws x^2 on canvas", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-plot-render").click();
    await expect.poll(() => page.locator("#ut-plot-canvas").evaluate(canvas => canvas.width)).toBeGreaterThan(0);
    await expect(page.locator("#ut-plot-status")).toContainText("تم الرسم محلياً");
    await page.locator("#ut-plot-input").fill("2*x+1");
    await page.locator("#ut-plot-render").click();
    await expect(page.locator("#ut-plot-status")).toContainText("تم الرسم محلياً");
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
