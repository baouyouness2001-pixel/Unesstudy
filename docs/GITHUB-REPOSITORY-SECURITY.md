# GitHub repository security settings

Repository: `baouyouness2001-pixel/Unesstudy`

The repository workflows now request read-only contents access, disable persisted checkout credentials, pin the checkout/setup-node actions to full commit SHAs, and cancel superseded runs. Dependabot checks GitHub Actions dependencies weekly.

## Owner-side settings still required

These controls live in GitHub repository settings and cannot be committed as files:

1. Open **Settings → Rules → Rulesets** (or **Branches** for classic protection).
2. Create a branch ruleset targeting `main`.
3. Require a pull request before merging (at least one approval if another reviewer is available).
4. Require these status checks:
   - `MathKit tests / mathkit`
   - `UI smoke tests / browser-smoke`
5. Require conversation resolution; block force pushes and branch deletion.
6. Restrict direct updates to `main` where the available plan/settings permit it.
7. In **Settings → Code security and analysis**, enable Dependabot alerts, Dependabot security updates, and secret scanning / push protection when available.
8. Review **Settings → Actions → General** and allow only trusted actions; keep the default token permission read-only.

Do not mark these settings as enabled until they have been saved and verified in GitHub.

## Verification

Check that the ruleset targets `main`, that required checks match the actual workflow job names, and that a pull request cannot merge while a required check is failing.
