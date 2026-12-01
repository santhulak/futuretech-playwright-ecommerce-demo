# FutureTech Playwright E-commerce Sample Project

A standalone Playwright Test + TypeScript practice project for learning maintainable browser automation and CI execution.

**Practice application:** [SauceDemo](https://www.saucedemo.com/)  
**Scope:** login, product catalogue, sorting, cart operations, and checkout validation.  
**CI starter:** GitHub Actions (pull requests, pushes to `main`, and manual runs).

> This repository is an educational sample, not a production-ready framework. SauceDemo is a public practice site; its availability, UI and test accounts can change. Run only against the practice site or an application/environment you are authorised to test.

## 1. Prerequisites

- Node.js 20 or 22 (use the same major version locally and in CI)
- npm
- VS Code or another editor
- Git

## 2. Install

```bash
npm install
npx playwright install
```

Copy `.env.example` to `.env` and confirm the practice account values. The example values are public SauceDemo practice credentials only; do not use them for real accounts.

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

macOS/Linux:
```bash
cp .env.example .env
```

## 3. Run tests

```bash
npm test
npm run test:smoke
npm run test:regression
npm run test:headed
npm run test:ui
npm run report
```

Run one file:
```bash
npx playwright test tests/regression/cart.spec.ts
```

Run a specific browser:
```bash
npx playwright test --project=chromium
```

## 4. Project structure

```text
.
├── .github/workflows/playwright.yml
├── docs/
│   ├── setup-guide.md
│   └── troubleshooting.md
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── LoginPage.ts
│   └── ProductsPage.ts
├── test-data/
│   └── users.example.json
├── tests/
│   ├── regression/
│   │   ├── cart.spec.ts
│   │   ├── checkout.spec.ts
│   │   └── products.spec.ts
│   └── smoke/
│       └── login.spec.ts
├── utils/
│   └── env.ts
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## 5. Test design

| Area | Example coverage |
|---|---|
| Authentication | Successful login and invalid credentials |
| Product catalogue | Product list and price sorting |
| Cart | Add item, verify item, remove item |
| Checkout | Required-field validation |

Tests are tagged with `@smoke` and `@regression`. The smoke command selects the login smoke test; regression selects the broader suite.

## 6. GitHub Actions setup

The workflow is in `.github/workflows/playwright.yml`.

1. Create a new, independent GitHub repository.
2. Add these repository Actions secrets:
   - `E2E_USERNAME` – SauceDemo practice username, e.g. `standard_user`
   - `E2E_PASSWORD` – SauceDemo practice password, e.g. `secret_sauce`
3. Push the project to the repository's `main` branch.
4. Open **Actions** and inspect the Playwright workflow run.
5. Review the HTML report and trace artifact if a test fails.

These values are public demo-site credentials, not private credentials. Secrets are used to demonstrate secure variable handling. Never commit real credentials or `.env`.

## 7. Reports and diagnostics

- HTML report: `playwright-report/`
- Test output and traces: `test-results/`
- Trace Viewer: `npx playwright show-trace test-results/<test-folder>/trace.zip`

The config captures traces on the first retry, screenshots on failure and videos on failure. Review artifacts before sharing; they may contain sensitive page content.

## 8. Adapting this project

For another authorised application:
1. Change `BASE_URL`.
2. Replace the example account values with approved non-production test credentials.
3. Update page objects to match the application's accessible roles, labels and stable test IDs.
4. Keep tests independent and use isolated test data.
5. Review permissions, data handling and CI artifact retention.

## 9. Troubleshooting

See `docs/troubleshooting.md` for common installation, locator, timing and CI problems. Start with the actual error and trace; avoid adding fixed sleeps or increasing timeouts without evidence.
