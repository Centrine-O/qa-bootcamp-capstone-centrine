# QA Bootcamp Capstone: Toolshop release 2.4 (search, filter, sort)

Playwright tests (TypeScript) for search, filter and sort on the Toolshop practice site, https://practicesoftwaretesting.com, and its API, https://api.practicesoftwaretesting.com.

## How to run

You need Node.js (the current LTS version) and Git. On WSL or Linux, install Node with nvm. The browser install may ask for your sudo password.

```bash
npm ci
npx playwright install --with-deps chromium
cp .env.example .env && npm test
```

A good run ends with **8 passed**. Two tests show a red ✘ but still count as passed: they are known defects, marked with `test.fail()` (see below).

To see the HTML report: `npx playwright show-report`. CI runs the same tests on every push to `main` (see the Actions tab).

## What the suite covers

| Test | What it checks | How |
|---|---|---|
| smoke | The home page loads | UI |
| S1 | Browsing sorted by Price (High - Low) shows the most expensive product first | UI |
| S3, S4 | API sort by price, low to high and high to low, is in order across every page | API |
| S7 | API filter by one category returns only that category | API |
| S10 | API search with a price range returns only products in that range | API |
| S14, S24 | API search ignores capital letters and spaces at the start and end | API |
| S23 | A search with no results shows a clear message | By hand, see `docs/evidence/` |

## What it doesn't cover

- The other scenarios in `docs/test-plan.md` (see "What was built")
- Browsers other than Chromium, mobile and accessibility
- Performance, security and load
- Rental products, sort by name, and paging in the UI

## Known defects (expected failures)

| Test | Defect |
|---|---|
| S1 | DEF-01: the default price range of 1 to 100 hides every product over 100 when browsing |
| S10 | DEF-02: search ignores the price range |

Full reports are in `docs/defects.md`. When a defect is fixed, the test will start passing and Playwright will report it as unexpected. Then remove its `test.fail()` line.

## Folders

| Folder | What it is for |
|---|---|
| `tests/` | The tests |
| `tests/pages/` | Page object for the home page |
| `tests/helpers/` | API helpers that read every page of products |
| `scripts/` | `check.ts` checks your setup (`npm run check`). `top-products.sh` lists the most expensive products from the API |
| `docs/` | Test plan, defects, evidence and release recommendation |

Never commit `.env`. It is in `.gitignore`.
