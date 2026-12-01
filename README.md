# FutureTech Playwright E-commerce Sample Project

A beginner-friendly, hands-on browser automation project built with **Playwright Test and TypeScript**. Use it to practise a realistic e-commerce journey, understand Page Object Model (POM), run tagged test suites, and explore a starter GitHub Actions workflow.

**Practice application:** [SauceDemo](https://www.saucedemo.com/)  
**Automation stack:** Playwright Test · TypeScript · Node.js · npm  
**CI starter:** GitHub Actions

> **Learning project:** This repository is designed for practice and education. It is not a production-ready framework. SauceDemo is a public practice application, so its availability, interface and demo accounts may change. Only run tests against this practice site or systems you are authorised to test.

---

## What you will practise

| Area | Practice coverage |
|---|---|
| Login | Successful login and login validation scenarios |
| Products | Product catalogue and price sorting |
| Shopping cart | Add an item, verify the cart and remove an item |
| Checkout | Required-field validation |
| Test organisation | Smoke and regression tags |
| Maintainable design | Page Object Model (POM) |
| Execution | Headed, UI and command-line test runs |
| CI basics | Run Playwright tests using GitHub Actions |

## 1. Prerequisites

Install the following before starting:

- **Node.js 20 or 22** (use a compatible version locally and in CI)
- npm (installed with Node.js)
- Git
- Visual Studio Code or another code editor

Check your installations:

```bash
node --version
npm --version
git --version
```

## 2. Get the project running

### Step 1 – Open the project

Clone the repository or download the ZIP from GitHub. Extract it, then open the `FutureTech_Playwright_Sample_Project` folder in VS Code.

In VS Code, open **Terminal → New Terminal**. Make sure the terminal is at the project root — the folder containing `package.json`.

### Step 2 – Install dependencies

```bash
npm install
```

### Step 3 – Install the Playwright browser

```bash
npx playwright install chromium
```

### Step 4 – Create your local environment file

Copy `.env.example` to a new file named `.env`.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS/Linux:**

```bash
cp .env.example .env
```

The example values are public SauceDemo practice credentials only. They are not private credentials and must never be reused for real accounts. Keep `.env` local; do not commit it.

### Step 5 – Run a first test

```bash
npm run test:smoke
```

If the browser opens and the test completes, your local setup is working.

## 3. Test commands

Run commands from the project root.

| Command | Purpose |
|---|---|
| `npm test` | Run the full test suite |
| `npm run test:smoke` | Run the smoke tests |
| `npm run test:regression` | Run the regression tests |
| `npm run test:headed` | Run tests with a visible browser |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run report` | Open the HTML report |

Run one test file:

```bash
npx playwright test tests/regression/cart.spec.ts
```

Run the Chromium project explicitly:

```bash
npx playwright test --project=chromium
```

If a command is not recognised, check the `scripts` section of `package.json` and use the command defined there.

## 4. Project structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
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
│   │   ├── login.spec.ts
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

**Where to start:**

- `tests/` – read the test scenarios and assertions.
- `pages/` – see how page-specific locators and actions are organised.
- `playwright.config.ts` – review browser, timeout, reporter and diagnostic settings.
- `test-data/` and `.env.example` – understand example test data and configuration.
- `.github/workflows/playwright.yml` – see how the tests are run in GitHub Actions.

## 5. How the tests are organised

The project uses `@smoke` and `@regression` tags to separate quick confidence checks from broader regression coverage.

- **Smoke tests** check a key journey, such as a practice user signing in.
- **Regression tests** cover login validation, product catalogue and sorting, cart operations, and checkout validation.

Review each test file before changing the application URL, test data or expected behaviour.

## 6. GitHub Actions – CI starter

The workflow is located at:

```text
.github/workflows/playwright.yml
```

To use it in your own GitHub repository:

1. Open the repository on GitHub and select **Settings → Secrets and variables → Actions**.
2. Add the repository secrets expected by the workflow:
   - `E2E_USERNAME`
   - `E2E_PASSWORD`
3. Use the public SauceDemo practice account values shown in the project's example configuration, if you are running against SauceDemo.
4. Open the **Actions** tab and inspect the Playwright workflow run after a push or pull request.

The workflow is a learning example. Check its YAML and the current GitHub Actions run output if your repository settings or workflow triggers differ.

**Credential safety:** Never commit real usernames, passwords, access tokens or production secrets. Use approved test accounts and your organisation's secret-management process for non-demo systems.

## 7. Reports and debugging

The Playwright configuration is set up to produce test diagnostics.

- **HTML report:** `playwright-report/`
- **Test output and traces:** `test-results/`

Open the HTML report:

```bash
npm run report
```

Open a trace archive when you have its path:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

When a test fails, inspect the error, locator and trace before changing the test. Avoid adding fixed waits such as `waitForTimeout()` or increasing timeouts without identifying the cause.

Before sharing reports, screenshots or traces, check that they do not expose sensitive page content or test data.

## 8. Beginner practice exercises

Try these exercises after the supplied tests run successfully:

1. **Login:** Add a test for another documented SauceDemo practice-user scenario.
2. **Products:** Add an assertion for a product name or displayed price.
3. **Sorting:** Add a test for another available sorting option.
4. **Cart:** Add two products and verify the cart item count.
5. **Checkout:** Add a validation test for another required field.
6. **POM:** Add a small reusable method to the appropriate page object, then call it from a test.
7. **Debugging:** Intentionally use an incorrect locator, run the test, and inspect the failure and trace. Restore the correct locator afterwards.

For every exercise, keep the test independent and use clear test names and meaningful assertions.

## 9. Adapting the project to another application

Only adapt this project to an application and environment you are authorised to test.

1. Set the appropriate `BASE_URL` in your local environment configuration.
2. Use approved non-production test accounts and synthetic test data.
3. Update page objects to use the target application's accessible roles, labels and stable test IDs.
4. Review assertions so they reflect the target application's expected behaviour.
5. Check CI secrets, permissions, test-data handling and artifact retention before enabling the workflow.

## 10. Troubleshooting

Start with the guide in `docs/troubleshooting.md`.

Common first checks:

- Confirm the terminal is open at the folder containing `package.json`.
- Run `npm install` if dependencies are missing.
- Run `npx playwright install chromium` if the browser is not installed.
- Confirm `.env` exists locally and contains the expected practice configuration.
- Inspect the exact failing test, locator message and trace before changing code.

---

## About FutureTech

**FutureTech QA Consultancy**  
Practical learning resources for software testing professionals.

This sample project accompanies the FutureTech Playwright Automation Starter Toolkit. It is intended to help learners practise the concepts in the toolkit through a working example.

**Use responsibly:** This is an independently prepared educational example. Do not add employer-owned source code, confidential business information, customer data or credentials to this repository.
