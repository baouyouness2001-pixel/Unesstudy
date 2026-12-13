const { test, expect } = require("@playwright/test");
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

test.describe("Unesstudy content security checks", () => {
  test.beforeEach(async ({ page }) => {
    /* Keep course-content security tests focused on their own pages and scripts. */
    await page.route("**/js/maintenance.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
  });
  test("HTML sanitizer removes executable markup and event attributes", async ({ page }) => {
    await page.goto(`${BASE_URL}/qcm.html?chap=chap2`);
    const sanitized = await page.evaluate(() => ybSanitizeHTML(
      '<b onclick="alert(1)">Safe</b>' +
      '<img src=x onerror="alert(2)">' +
      '<script>alert(3)</script>' +
      '<svg onload="alert(4)"><circle></circle></svg>' +
      '<iframe src="javascript:alert(5)"></iframe>' +
      '<a href="javascript:alert(6)">Safe link text</a>' +
      '<custom-wrap><script>alert(7)</script><b>Nested safe text</b></custom-wrap>'
    ));

    expect(sanitized).toContain("<b>Safe</b>");
    expect(sanitized).toContain("Safe link text");
    expect(sanitized).toContain("<b>Nested safe text</b>");
    expect(sanitized).not.toMatch(/onclick|onerror|onload|<script|<img|<svg|<iframe|javascript:/i);
  });

  test("QCM and flashcards continue to render real course content", async ({ page }) => {
    await page.goto(`${BASE_URL}/qcm.html?chap=chap2`);
    await expect(page.locator(".qcm-q")).toBeVisible({ timeout: 10000 });
    await expect(page.locator(".qcm-choice")).toHaveCount(3);

    await page.goto(`${BASE_URL}/flashcards.html?chap=chap2`);
    await expect(page.locator("#fc-card")).toBeVisible({ timeout: 10000 });
    await expect(page.locator(".fc-q")).toBeVisible();
    await page.locator("#fc-flip").click();
    await expect(page.locator(".fc-a")).toBeVisible();
  });

  test("lesson content retains allowed emphasis and list formatting", async ({ page }) => {
    await page.goto(`${BASE_URL}/section.html?chap=chap1&sec=ensembles`);
    await expect(page.locator(".slide")).toBeVisible({ timeout: 10000 });
    await expect(page.locator(".slide-blocks b, .slide-blocks ul, .slide-blocks li").first()).toBeVisible();
  });
});
