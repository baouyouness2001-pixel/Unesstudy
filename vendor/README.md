# Uness Tools — locally hosted dependencies

These files are vendored for the static GitHub Pages site. The browser does not fetch these libraries from a CDN at runtime.

- Versions and selected license options: [VERSIONS.txt](VERSIONS.txt)
- Third-party license notices: [licenses/](licenses/)
- Project attribution: [CREDITS.md](../../CREDITS.md)

The UI lazy-loads each library only when its tool is used. KaTeX is already stored separately in `vendor/katex/`; MathJax is an optional second renderer.

Bundled here: pdf-lib (local PDF merge), JSZip (local ZIP archive), Fuse.js (course search), Chart.js (charts), MathJax (optional math rendering).

## Media/data engines (2026-12)

Six additional engines power the new media/data tools: Papa Parse (CSV), QRCode.js (QR codes), Exifr (EXIF metadata), Fabric.js (image drawing), JSXGraph (function curves) and OpenCV.js (image processing).

They are provisioned by `scripts/vendor-sync.sh` — pinned upstream URLs with per-file sha256 verification (exact versions and sources are documented in the script and in [VERSIONS.txt](VERSIONS.txt)). Run it once from the repository root, then commit the resulting `vendor/` files:

    bash scripts/vendor-sync.sh
    git add vendor && git commit -m "chore(vendor): fetch media engines" && git push

Until the script has been run, the corresponding tools show a clear "engine not loaded" message and make no external request. `vendor/jsxgraph/jsxgraph.css` is committed directly (referenced from the page head). OpenCV.js additionally requires `'wasm-unsafe-eval'` in the page CSP — already scoped to `uness-tools.html` only.

The 2026-12 restructure removed the PDF reader, Mermaid diagrams, Tesseract OCR, Highlight.js viewer, DOMPurify and the chess game, along with their bundles (Tesseract WASM/core/language data deleted; PDF.js CMaps/fonts remain pending cleanup), because those tools are gone from the site. Keep all upstream copyright and license notices when updating the remaining assets.
