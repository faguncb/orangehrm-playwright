# OrangeHRM Playwright (TypeScript, POM)

## Prerequisites
- Node.js 18+

## Install
```bash
npm ci || npm install
npx playwright install
```

## Run
- Headless Chromium:
```bash
npx playwright test --project=chromium --headed=false
```
- Headed Chromium:
```bash
npx playwright test --project=chromium --headed
```
- View report:
```bash
npx playwright show-report
```

## Environment
Copy `.env.example` to `.env` and adjust as needed.
- BASE_URL default `https://opensource-demo.orangehrmlive.com/`
- ORANGEHRM_USERNAME default `Admin`
- ORANGEHRM_PASSWORD default `admin123`

## Structure
```
root
├─ src
│  ├─ pages            # POM classes
│  ├─ tests            # Test specs
│  └─ utils            # Logger and helpers
├─ temp_codegen        # MCP-generated reference test(s)
├─ test-data           # Optional data files
├─ .github/workflows   # CI
├─ playwright.config.ts
├─ tsconfig.json
└─ .env / .env.example
```

## Design Notes
- Page Object Model for maintainability.
- Custom logger prints STEP/ACTION/ASSERT messages.
- Each test independent; valid flow logs out to avoid session carry-over.

## Scaling
- Add more page objects in `src/pages`.
- Add fixtures or test-data for broader coverage.
- Use `projects` array to expand browsers/devices.
