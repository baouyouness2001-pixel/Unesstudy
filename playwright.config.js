/* Playwright configuration for the Unesstudy smoke suites.
   The workflows run: `npx playwright test tests/ui-smoke.spec.cjs tests/security-sanitizer.spec.cjs tests/uness-tools.spec.cjs`
   against a locally served static site (python3 -m http.server 4173).

   reducedMotion: 'reduce' emulates users who prefer reduced motion. The site
   already honors the media query (css/algo.css and css/style-glass.css disable
   continuous animations), so emulating it keeps Playwright actionability checks
   (visible, enabled, stable) deterministic on elements that float or pulse. */
module.exports = {
  testDir: "tests",
  testMatch: "**/*.spec.cjs",
  use: {
    reducedMotion: "reduce",
  },
};
