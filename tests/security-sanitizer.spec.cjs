const { test, expect } = require("@playwright/test");
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

test.describe("Unesstudy content security checks", () => {
  test.beforeEach(async ({ page }) => {
    /* Exercise the renderer in isolation from Firebase. */
    await page.route("**/js/maintenance.js", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
  });
  test("HTML sanitizer removes executable markup and event attributes", async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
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

  test("assistant markdown keeps formatting and treats raw HTML as text", async ({ page }) => {
    await page.goto(BASE_URL+'/');
    const result = await page.evaluate(() => {
      const article = document.createElement('article');
      renderAnswer(article, '**Example**\n\n- One\n- Two\n\n<img src=x onerror="alert(1)">\n\n| Unfinished |');
      return {
        strong:article.querySelector('b,strong')?.textContent,
        list:article.querySelectorAll('li').length,
        unsafe:article.querySelectorAll('img,script,iframe,[onerror]').length,
        text:article.textContent
      };
    });
    expect(result).toMatchObject({strong:'Example',list:2,unsafe:0});
    expect(result.text).toContain('Unfinished');
  });
  test("local questions are rendered as plain text",async ({page}) => {
    await page.goto(BASE_URL+'/');
    await page.locator('#name').fill('Test User');
    await page.locator('#entry-form button').click();
    const value = '<img src=x onerror="alert(1)">';
    await page.locator('#study-prompt').fill(value);
    await page.locator('#ask-button').click();
    await expect(page.locator('.question-row')).toContainText(value);
    await expect(page.locator('#chat-feed img')).toHaveCount(0);
  });
});
