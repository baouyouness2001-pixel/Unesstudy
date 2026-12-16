# Uness Tools — locally hosted dependencies

These files are vendored for the static GitHub Pages site. The browser does not fetch these libraries from a CDN at runtime.

- Versions and selected license options: [VERSIONS.txt](VERSIONS.txt)
- Third-party license notices: [licenses/](licenses/)
- Project attribution: [CREDITS.md](../../CREDITS.md)

The UI lazy-loads each library only when its tool is used (formula rendering, charts, local file merging, ZIP, CSV merge via PapaParse, QR generation, EXIF reading and course search). KaTeX is stored separately in `vendor/katex/`; MathJax is an optional second renderer. The chess game uses its own bundle at `vendor/chess/` (chess.js, BSD-2-Clause).

Do not remove license files or any library file without updating and testing the corresponding tool. Keep all upstream copyright and license notices when updating these assets.
