# Uness Tools — locally hosted dependencies

These files are vendored for the static GitHub Pages site. The browser does not fetch these libraries from a CDN at runtime.

- Versions and selected license options: [VERSIONS.txt](VERSIONS.txt)
- Third-party license notices: [licenses/](licenses/)
- Project attribution: [CREDITS.md](../../CREDITS.md)

The UI lazy-loads each library only when its tool is used. KaTeX is already stored separately in `vendor/katex/`; MathJax is an optional second renderer.

## Current tool set (lazy-loaded local engines)

| Tool | Engine | Vendor path |
| --- | --- | --- |
| Smart course search | Fuse.js | `vendor/uness-tools/fuse/fuse.min.mjs` |
| Formula rendering | KaTeX + MathJax | `vendor/katex/`, `vendor/uness-tools/mathjax/tex-svg.js` |
| File merge (dual selectors, type validation) | pdf-lib (PDF), Papa Parse (CSV), plain text | `vendor/uness-tools/pdf-lib/`, `vendor/papaparse/` |
| CSV → JSON | Papa Parse | `vendor/papaparse/papaparse.min.js` |
| QR generator | QRCode.js | `vendor/qrcodejs/qrcode.min.js` |
| Charts | Chart.js | `vendor/uness-tools/chartjs/chart.umd.min.js` |
| ZIP packing | JSZip | `vendor/uness-tools/jszip/jszip.min.js` |
| Chess game | chess.js (rules) + original Minimax AI | `vendor/chess/chess.esm.min.js` |

Image toolbox and function plotter are implemented in plain JavaScript on `<canvas>` (no third-party engine).

## Removed tools (2026-12 restructure)

The PDF reader (PDF.js), flowchart generator (Mermaid), OCR (Tesseract.js) and code viewer (Highlight.js) were removed from Uness Tools. Their engine files and license notices were deleted, and every site-wide reference was removed so no broken link remains. `pdfjs/cmaps/` and `pdfjs/standard_fonts/` are inert data folders left as leftovers pending a bulk git cleanup; nothing loads them.

## Stockfish (not bundled)

Stockfish and its WASM builds are GPL-3.0, which is incompatible with bundling into this Apache-2.0 licensed site code. The chess game therefore uses chess.js (BSD-2-Clause) for full rules validation and an original Minimax/Alpha-Beta AI written in `js/chess-game.js`. No remote service and no language model is involved in move validation.

Keep all upstream copyright and license notices when updating these assets.
