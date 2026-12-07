# Repository Agent Instructions

These instructions apply to every task in this repository. Read this file before inspecting or changing code.

## Mission
Deliver correct, tested, safely integrated changes to the live Algebra 1 learning website. Editing or committing code alone does not complete a task. Preserve the existing site, content, visual design, and working features unless the user explicitly requests a change.

## 1. Understand before editing
- Inspect the current branch, working tree, latest main commit, relevant files, and existing workflows before starting.
- Read the complete relevant implementation and its callers before changing it.
- Trace HTML elements, IDs, selectors, imports, data registrations, routes, assets, and event handlers affected by the change.
- Do not assume an element or file exists. Check for null DOM references and handle optional elements safely.
- Identify possible regressions and dependencies before editing.
- Do not introduce a new framework, build system, dependency, or package manager unless the task requires it.

## 2. Git safety
- Never commit directly to main. Create a focused task branch from the latest main.
- Keep changes small and limited to the requested scope. Do not overwrite unrelated work or blindly merge divergent branches.
- Review the complete diff before opening a PR. Remove accidental files, generated artifacts, secrets, and unrelated edits.
- Open a PR targeting main and verify its base/head and mergeability.
- Do not force-push, rewrite shared history, delete branches, or bypass failing checks.
- Create a backup branch before risky migrations or broad refactors.
- Merge only after required checks pass and the diff has been reviewed. If checks fail, diagnose and fix the cause; never weaken or delete a test merely to obtain a green result.

## 3. Required checks before merge
Use the checks that actually exist in this repository; do not claim a build command exists when no package/build configuration is present.

At minimum, when application code or site content changes:
1. Run JavaScript syntax checks on affected JS files (and the repository-wide syntax check where available).
2. Run the existing MathKit test suite when relevant; preferably run all existing automated tests.
3. Run the Playwright UI smoke suite.
4. Test the changed feature and nearby user flows.
5. Check browser console errors and failed network requests.
6. Check desktop and mobile layouts, including horizontal overflow.
7. Check for missing assets, broken links, invalid selectors, missing DOM elements, and runtime initialization failures.
8. Review the final diff and ensure no unrelated files changed.

For HTML/CSS/content-only changes, run the browser smoke suite and relevant link/content checks. For workflow/configuration changes, validate the workflow syntax and inspect the Actions run.

If a test cannot be run, state exactly why and leave the PR unmerged unless the user explicitly authorizes a documented exception.

## 4. Regression checklist
Choose checks relevant to the change, and protect existing functionality:
- Welcome screen, name input, and start button.
- Homepage cards and navigation/menu.
- Chapter 1 and Chapter 2 fiches, exercises, QCM, and flashcards.
- Calculator, MathKit, and tools.
- PDF links and existing learning content.
- Desktop and mobile responsive behavior.
Do not state that unrelated features were tested unless they were actually tested.

## 5. Deployment and live verification
- After merge, verify the GitHub Pages deployment workflow/run and its final status.
- Open the production site at https://baouyouness2001-pixel.github.io/Unesstudy/.
- Verify that the deployed commit includes the intended change and test the affected feature on production.
- Check production console/network errors when browser access is available.
- A successful deployment only proves deployment completed; it does not prove the website is functionally correct.
- If production verification fails, investigate and fix through a new branch, then redeploy and verify again.

## 6. Honesty and completion criteria
Never say "fixed", "tested", "merged", or "deployed" unless the corresponding action/result has been verified. Never invent test results.
A task is complete only when the implementation is reviewed, required tests pass, the PR is safely merged, deployment succeeds, and the live change is verified. If any step remains incomplete, report the task as incomplete and name the blocker.

## 7. Final report
For every task, report:
- What changed and which files changed.
- Branch and PR link.
- Exact checks run and pass/fail/skipped status.
- Whether desktop/mobile browser tests passed.
- Whether merge and deployment succeeded.
- Whether the production website was verified.
- Any remaining risks or blockers.

## 8. Project-specific constraints
- This is a static website hosted on GitHub Pages. Do not assume npm scripts or a package.json exist; inspect the repository first.
- Keep the existing plain HTML/CSS/JavaScript architecture unless explicitly asked to change it.
- Preserve the French QCM and flashcards and existing chapter content.
- Never expose credentials, tokens, private user data, or secrets in source code, logs, commits, or reports.
