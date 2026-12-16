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

  test("renders formulas, labeled charts and searches course content", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 1000 });
    await page.goto(`${BASE_URL}/uness-tools.html`);

    await page.locator("#ut-math-katex").click();
    await expect(page.locator("#ut-math-output .katex")).toBeVisible();

    await page.locator("#ut-math-mathjax").click();
    await expect(page.locator("#ut-math-output mjx-container")).toBeVisible({ timeout: 15000 });

    await page.locator("#ut-chart-labels").fill("TD1, TD2, TD3, TD4, TD5");
    await page.locator("#ut-chart-render").click();
    await expect.poll(() => page.locator("#ut-chart-canvas").evaluate(canvas => canvas.width)).toBeGreaterThan(0);
    await expect(page.locator("#ut-chart-status")).toContainText("تم إنشاء الرسم البياني");
    await expect(page.locator("#ut-chart-download")).toBeEnabled();

    await page.locator("#ut-search-query").fill("Implication");
    await page.locator("#ut-search-button").click();
    await expect(page.locator("#ut-search-results .ut-result").first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator("#ut-search-status")).toContainText("عدد النتائج");
  });

  test("merges two PDFs through the two-file merge block and creates a ZIP archive", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.addScriptTag({ url: `${BASE_URL}/vendor/uness-tools/pdf-lib/pdf-lib.min.js` });
    const pdfBytes = await page.evaluate(async () => {
      const document = await PDFLib.PDFDocument.create();
      document.addPage([320, 220]);
      return Array.from(await document.save());
    });
    const pdfBuffer = Buffer.from(pdfBytes);
    const pdfFile = { name: "sample.pdf", mimeType: "application/pdf", buffer: pdfBuffer };

    await page.locator("#ut-merge-file-a").setInputFiles(pdfFile);
    await page.locator("#ut-merge-file-b").setInputFiles({ ...pdfFile, name: "sample-2.pdf" });
    const mergedDownload = page.waitForEvent("download");
    await page.locator("#ut-merge-two").click();
    expect((await mergedDownload).suggestedFilename()).toBe("uness-merged.pdf");
    await expect(page.locator("#ut-merge-status")).toContainText("تم دمج الملفين");

    await page.locator("#ut-pdf-merge-files").setInputFiles([
      pdfFile,
      { ...pdfFile, name: "sample-2.pdf" }
    ]);
    const multiDownload = page.waitForEvent("download");
    await page.locator("#ut-pdf-merge").click();
    expect((await multiDownload).suggestedFilename()).toBe("uness-merged.pdf");
    await expect(page.locator("#ut-pdf-merge-status")).toContainText("تم الدمج");

    const zipDownload = page.waitForEvent("download");
    await page.locator("#ut-zip-files").setInputFiles([
      { name: "a.txt", mimeType: "text/plain", buffer: Buffer.from("A") },
      { name: "b.txt", mimeType: "text/plain", buffer: Buffer.from("B") }
    ]);
    await page.locator("#ut-zip-create").click();
    expect((await zipDownload).suggestedFilename()).toBe("uness-files.zip");
    await expect(page.locator("#ut-zip-status")).toContainText("تم إنشاء ملف ZIP");
  });

  test("two-file merge validates types and merges text and CSV locally", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);

    /* نوعان مختلفان → رسالة خطأ واضحة بدون أي دمج */
    await page.locator("#ut-merge-file-a").setInputFiles({ name: "a.txt", mimeType: "text/plain", buffer: Buffer.from("A") });
    await page.locator("#ut-merge-file-b").setInputFiles({ name: "a.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4") });
    await page.locator("#ut-merge-two").click();
    await expect(page.locator("#ut-merge-status")).toContainText("نوعين مختلفين");

    /* نصان → دمج نصي */
    await page.locator("#ut-merge-file-a").setInputFiles({ name: "a.txt", mimeType: "text/plain", buffer: Buffer.from("Hello") });
    await page.locator("#ut-merge-file-b").setInputFiles({ name: "b.txt", mimeType: "text/plain", buffer: Buffer.from("World") });
    const textDownload = page.waitForEvent("download");
    await page.locator("#ut-merge-two").click();
    expect((await textDownload).suggestedFilename()).toBe("uness-merged.txt");
    await expect(page.locator("#ut-merge-status")).toContainText("تم دمج النصين");

    /* ملفا CSV → دمج أسطر عبر PapaParse */
    const csvA = "name,score\nAli,15\nSara,17\n";
    const csvB = "name,score\nOmar,14\n";
    await page.locator("#ut-merge-file-a").setInputFiles({ name: "a.csv", mimeType: "text/csv", buffer: Buffer.from(csvA) });
    await page.locator("#ut-merge-file-b").setInputFiles({ name: "b.csv", mimeType: "text/csv", buffer: Buffer.from(csvB) });
    const csvDownload = page.waitForEvent("download");
    await page.locator("#ut-merge-two").click();
    const csvFile = await csvDownload;
    expect(csvFile.suggestedFilename()).toBe("uness-merged.csv");
    const stream = await csvFile.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const mergedCsv = Buffer.concat(chunks).toString("utf8");
    expect(mergedCsv).toContain("Ali");
    expect(mergedCsv).toContain("Omar");
    /* سطر عناوين واحد فقط بعد دمج الملفين */
    expect(mergedCsv.split("\n").filter(line => line.includes("name,score")).length).toBe(1);
    await expect(page.locator("#ut-merge-status")).toContainText("4 سطراً");
  });

  test("generates a QR code locally and offers PNG download", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-qr-input").fill("https://baouyouness2001-pixel.github.io/Unesstudy/");
    await page.locator("#ut-qr-render").click();
    await expect.poll(() => page.locator("#ut-qr-stage img").count()).toBeGreaterThan(0);
    await expect(page.locator("#ut-qr-stage img")).toBeVisible();
    await expect(page.locator("#ut-qr-download")).toBeEnabled();
    await expect(page.locator("#ut-qr-status")).toContainText("تم إنشاء الرمز");
  });

  test("reads photo metadata locally with Exifr", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    /* صورة PNG بلا EXIF: الأداة تعمل وتذكر غياب البيانات بدل الانهيار */
    await page.locator("#ut-exif-file").setInputFiles({
      name: "photo.png", mimeType: "image/png",
      buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC", "base64")
    });
    await expect(page.locator("#ut-exif-status")).toContainText("تمت القراءة محلياً", { timeout: 15000 });
    await expect(page.locator("#ut-exif-output")).toContainText("لا توجد بيانات EXIF");
  });

  test("links to the local chess game", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await expect(page.locator('#ut-chess a[href="chess.html"]')).toBeVisible();
  });
});
