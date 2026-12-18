# Uness Tools — locally hosted dependencies

These files are vendored for the static GitHub Pages site. The browser does not fetch these libraries from a CDN at runtime.

- Versions and selected license options: [VERSIONS.txt](VERSIONS.txt)
- Third-party license notices: [licenses/](licenses/)
- Project attribution: [CREDITS.md](../../CREDITS.md)

The UI lazy-loads each library only when its tool is used. KaTeX is already stored separately in `vendor/katex/`; MathJax is an optional second renderer.

Bundled here: pdf-lib (local PDF merge), JSZip (local ZIP archive), Fuse.js (course search), Chart.js (charts), MathJax (optional math rendering).

Additional media/data libraries are vendored in their own folders (each with its upstream license):
`vendor/papaparse/` (CSV reading), `vendor/fabric/` (image drawing), `vendor/opencv/` (image processing, single-file WASM build requiring `'wasm-unsafe-eval'` in the page CSP), `vendor/exifr/` (EXIF metadata), `vendor/qrcodejs/` (QR codes), `vendor/jsxgraph/` (interactive geometry).

The 2026-12 restructure removed the PDF reader, Mermaid diagrams, Tesseract OCR, Highlight.js viewer, DOMPurify and the chess game, along with their bundles (Tesseract WASM/core/language data deleted; PDF.js CMaps/fonts remain pending cleanup), because those tools are gone from the site. Keep all upstream copyright and license notices when updating the remaining assets.
