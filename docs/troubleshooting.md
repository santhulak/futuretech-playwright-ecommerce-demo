# Project Troubleshooting Notes

| Symptom | First checks |
|---|---|
| `npm ci` fails | Ensure package-lock.json exists and matches package.json. Generate it locally with `npm install`, then commit it. |
| Missing environment variable | Copy `.env.example` to `.env`; check spelling and GitHub Actions secret names. |
| Browser executable missing | Run `npx playwright install`; CI uses `npx playwright install --with-deps chromium`. |
| Locator not found | Inspect current page state and trace. Confirm accessible name, label, placeholder and selector uniqueness. |
| Strict mode violation | Scope locator to the correct card/dialog or use a more specific accessible locator. |
| Timeout | Determine whether the UI is late, absent, blocked or the test data is wrong. Prefer assertions over fixed sleeps. |
| CI-only failure | Compare Node/Playwright versions, secrets, URL, browser dependencies, workers, runner resources and network. |
| Missing report | Check reporter output folder and artifact upload path. The workflow uploads reports even after failure. |

## Useful commands

```bash
npx playwright test --list
npx playwright test --debug
npx playwright test --ui
npx playwright show-report
npx playwright show-trace test-results/<trace-folder>/trace.zip
```

Never print credentials or commit trace files containing sensitive information.
