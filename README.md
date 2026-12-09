# Levr test import samples

Two small test projects that show how to send automated test results to [Levr](https://levr.one):

- [`playwright/`](playwright/): Playwright tests in TypeScript.
- [`selenium-pytest/`](selenium-pytest/): Selenium WebDriver tests in Python, run with pytest.

Both test the same practice sign-in page, in [`app/`](app/), which they serve on your own machine. Each project writes a JUnit XML report, and the `levr` CLI pushes that report to Levr. The [GitHub Actions workflows](.github/workflows/) run both projects on every push.

Step-by-step guides:

- Playwright in CI: https://doc.levr.one/runs/playwright-in-ci
- Importing Selenium results: https://doc.levr.one/runs/importing-selenium-results

## Sign in to Levr once

Install the `levr` CLI (it needs Node.js 18 or later) and sign in through your browser. The CLI stores the login and reuses it on every push:

```bash
npm install -g @levr-one/cli
levr auth login
```

## Playwright

You need Node.js 18 or later.

```bash
cd playwright
npm ci
npx playwright install chromium
npx playwright test
```

The three tests run against the sign-in page, and the report is written to `playwright/results/junit.xml`. Push it to Levr from the same folder:

```bash
levr push results/junit.xml --source playwright-sample --artifacts test-results
```

## Selenium with pytest

You need Python 3.10 or later and Google Chrome. Selenium Manager, part of Selenium, fetches the matching browser driver for you.

```bash
cd selenium-pytest
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/pytest
```

`pytest.ini` passes `--junitxml`, so the report is written to `selenium-pytest/results/junit.xml`. Push it to Levr from the same folder:

```bash
levr push results/junit.xml --source selenium-sample
```

On Windows, use `.venv\Scripts\pip` and `.venv\Scripts\pytest` instead.

## What a push does

`levr push` sends the report to your Levr workspace. It creates a run with one result for each test, failed tests included, and files the results under the automation source named by `--source`. Each push with the same source adds a new run to it. In Levr, open your team's **Automations** page and choose the source to see its runs.

A failing Playwright test keeps a screenshot and a trace in `playwright/test-results/`. `--artifacts test-results` uploads them, so they show on the failed result in Levr.

## In CI

The workflows in [`.github/workflows/`](.github/workflows/) run each project, keep the report as a download, and then push it to Levr.

- The push needs a personal access token. Create one in Levr under **Settings → API Tokens**, and add it to your copy of this repository as an Actions secret named `LEVR_TOKEN`.
- `LEVR_TOKEN` is set on the push step only, so the steps that install packages and run tests never see it.
- The push runs when tests fail too (`!cancelled()`), because failures are the results you most want to see.
- Without the secret, as in this repository, the push is skipped and the run shows the notice `Levr push skipped: LEVR_TOKEN is not set`.

## License

[MIT](LICENSE)
