# The Internet – Playwright Tests

Playwright + TypeScript practice project for **https://the-internet.herokuapp.com**.

The scenarios to automate, a recommended order and a progress tracker are in [docs/TheInternet-Practice-Scenarios.docx](docs/TheInternet-Practice-Scenarios.docx).

## Setup

```bash
npm install
cp .env.example .env        # demo credentials; .env is git-ignored
npx playwright test         # run everything
npm run report              # open the HTML report
```

## Project structure

```
pages/       page objects: locators + actions
fixtures/    custom fixtures (test.extend)
utils/       helpers (table reader, ...)
tests/       test specs: assertions live here
test-data/   JSON test data and files to upload
docs/        practice scenarios document
```

## CI

GitHub Actions ([.github/workflows/playwright.yml](.github/workflows/playwright.yml)) runs on every push and pull request to `main` and every night.
Add these repository secrets (Settings → Secrets and variables → Actions): `FORM_USERNAME`, `FORM_PASSWORD`, `BASIC_AUTH_USERNAME`, `BASIC_AUTH_PASSWORD`.
