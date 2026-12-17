# Uness Tools — locally hosted dependencies

These files are vendored for the static GitHub Pages site. The browser does not fetch these libraries from a CDN at runtime.

- Versions and selected license options: [VERSIONS.txt](VERSIONS.txt)
- Third-party license notices: [licenses/](licenses/)
- Project attribution: [CREDITS.md](../../CREDITS.md)

The UI lazy-loads each library only when its tool is used. KaTeX is already stored separately in `vendor/katex/`; MathJax is an optional second renderer. chess.js (BSD-2-Clause) lives in `vendor/chess/` with its own `LICENSE`.

Bundled libraries: pdf-lib (two-file PDF merge), JSZip (local ZIP archive), Fuse.js (course search), Chart.js (charts), MathJax (optional math rendering).

The 2026-12 restructure removed the PDF reader, Mermaid diagrams, Tesseract OCR, Highlight.js viewer and DOMPurify along with their bundles (PDF.js CMaps/fonts, Tesseract WASM/core/language data included), because those tools are gone from the site. Keep all upstream copyright and license notices when updating the remaining assets.
