# Setup Guide

## Local setup

1. Install Node.js 20 or 22 and Git.
2. Clone the repository and open its root folder.
3. Run `npm install`. Commit the generated `package-lock.json` so later installs can use reproducible `npm ci`.
4. Run `npx playwright install`.
5. Copy `.env.example` to `.env`.
6. Run `npm run typecheck`.
7. Run `npm test`.

## Run a focused test

```bash
npx playwright test tests/smoke/login.spec.ts --project=chromium
npx playwright test tests/regression/cart.spec.ts --headed
```

## Add a new test

1. Identify a user-visible business scenario.
2. Add or reuse a page object under `pages/`.
3. Use semantic locators (`getByRole`, `getByLabel`, `getByPlaceholder`) where possible.
4. Add an independent test under `tests/`.
5. Add `@smoke` or `@regression` tag.
6. Run the test alone, then run the relevant suite.
7. Review the trace if it fails.

## Add CI secrets

In GitHub repository Settings → Secrets and variables → Actions, create `E2E_USERNAME` and `E2E_PASSWORD`. These are public practice-site account values for this sample only. Do not put real credentials in the repository.

## Notes

- `npm install` creates/updates package-lock.json. Commit that generated lockfile so CI can use reproducible `npm ci`.
- Do not commit `.env`.
- Public demo sites can be unavailable or change. A failure caused by the external practice site should be identified separately from a framework defect.
