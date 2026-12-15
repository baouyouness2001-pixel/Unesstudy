# Uness Tools — locally hosted dependencies

These files are vendored for the static GitHub Pages site. The browser does not fetch these libraries from a CDN at runtime.

- Versions and selected license options: [VERSIONS.txt](VERSIONS.txt)
- Third-party license notices: [licenses/](licenses/)
- Project attribution: [CREDITS.md](../../CREDITS.md)

The UI lazy-loads each library only when its tool is used. Tesseract language data is limited to Arabic (ara), French (fra), and English (eng). KaTeX is already stored separately in `vendor/katex/`; MathJax is an optional second renderer.

Do not remove worker files, PDF.js CMaps/standard fonts, Tesseract WASM/core files, or OCR trained-data files without updating and testing the corresponding tool. Keep all upstream copyright and license notices when updating these assets.
