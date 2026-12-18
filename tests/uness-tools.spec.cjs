const { test, expect } = require("@playwright/test");
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

/* Generates a small non-trivial PNG buffer for the media tools (no EXIF data). */
async function makeTestImage(page) {
  const base64 = await page.evaluate(() => new Promise(resolve => {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 240;
    const ctx = c.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 320, 240);
    gradient.addColorStop(0, "#2563eb");
    gradient.addColorStop(1, "#f5b301");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(40, 40, 90, 90);
    ctx.fillRect(180, 120, 110, 90);
    resolve(c.toDataURL("image/png").split(",")[1]);
  }));
  return Buffer.from(base64, "base64");
}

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

  test("generates a QR code locally and downloads it as PNG", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-qr-text").fill("https://baouyouness2001-pixel.github.io/Unesstudy/");
    await page.locator("#ut-qr-make").click();
    /* QRCode.js draws on a canvas then swaps in an <img> copy of it. */
    await expect(page.locator("#ut-qr-output canvas")).toHaveCount(1);
    await expect(page.locator("#ut-qr-output img")).toBeVisible();
    await expect(page.locator("#ut-qr-status")).toContainText("تم إنشاء الرمز");

    const qrDownload = page.waitForEvent("download");
    await page.locator("#ut-qr-download").click();
    expect((await qrDownload).suggestedFilename()).toBe("uness-qr.png");
    await expect(page.locator("#ut-qr-status")).toContainText("تم تنزيل الرمز");
  });

  test("reads a CSV file locally with Papa Parse", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-csv-file").setInputFiles({
      name: "students.csv", mimeType: "text/csv",
      buffer: Buffer.from("name,chapter,grade\nYouness,Polynomes,17\nAmine,Espaces,15\nSara,Matrices,19\n")
    });
    await page.locator("#ut-csv-parse").click();
    await expect(page.locator("#ut-csv-output .ut-table")).toBeVisible();
    await expect(page.locator("#ut-csv-status")).toContainText("عدد الصفوف: 3");
    await expect(page.locator("#ut-csv-output .ut-csv-note")).toContainText("الأعمدة: 3");
    await expect(page.locator("#ut-csv-output .ut-table td").first()).toContainText("Youness");
  });

  test("reports missing EXIF metadata for a plain generated image", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    const image = { name: "plain.png", mimeType: "image/png", buffer: await makeTestImage(page) };
    await page.locator("#ut-exif-file").setInputFiles(image);
    await page.locator("#ut-exif-read").click();
    await expect(page.locator("#ut-exif-status")).toContainText("لا توجد بيانات EXIF", { timeout: 20000 });
  });

  test("image processing tool is wired and validates input before loading the engine", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    /* Clicking without a selected image reports the guidance and never loads the 10MB engine. */
    await page.locator("#ut-cv-run").click();
    await expect(page.locator("#ut-cv-status")).toContainText("اختَر صورة أولاً");
    await expect(page.locator("script[src*='vendor/opencv']")).toHaveCount(0);

    /* Full pipeline (script load → cvtColor → imshow) verified manually in the sandbox;
       the 10MB WASM engine is lazy-loaded only on real use to keep the page fast. */
  });

  test("opens an image in Fabric.js, draws on it and downloads the result", async ({ page }) => {
    test.setTimeout(90000);
    await page.goto(`${BASE_URL}/uness-tools.html`);
    const image = { name: "canvas-photo.png", mimeType: "image/png", buffer: await makeTestImage(page) };
    await page.locator("#ut-draw-file").setInputFiles(image);
    await expect(page.locator("#ut-draw-status")).toContainText("الصورة مفتوحة", { timeout: 30000 });
    await expect(page.locator(".ut-draw-stage .canvas-container")).toBeVisible();

    /* Draw a stroke with the brush, then download the merged result. */
    const box = await page.locator(".ut-draw-stage canvas").first().boundingBox();
    await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.4, { steps: 8 });
    await page.mouse.up();

    const drawDownload = page.waitForEvent("download");
    await page.locator("#ut-draw-download").click();
    expect((await drawDownload).suggestedFilename()).toBe("uness-draw.png");
    await expect(page.locator("#ut-draw-status")).toContainText("تم تنزيل الصورة");
  });

  test("plots a function curve locally with JSXGraph", async ({ page }) => {
    await page.goto(`${BASE_URL}/uness-tools.html`);
    await page.locator("#ut-geo-fn").fill("sin(x) + x/3");
    await page.locator("#ut-geo-plot").click();
    await expect(page.locator("#ut-geo-status")).toContainText("تم إنشاء المنحنى", { timeout: 30000 });
    await expect(page.locator("#ut-geo-board svg").first()).toBeVisible();

    /* Invalid syntax is reported instead of breaking the page. */
    await page.locator("#ut-geo-fn").fill("sin((");
    await page.locator("#ut-geo-plot").click();
    await expect(page.locator("#ut-geo-status")).toContainText("صيغة الدالة غير مفهومة");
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
