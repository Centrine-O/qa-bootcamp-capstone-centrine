# Release recommendation: Toolshop release 2.4 (search, filter, sort)

**Recommendation: Hold.** S1 fails: when browsing with no filter, every product over 100 is hidden (DEF-01). My release criteria say that alone means hold. Once DEF-01 is fixed, this becomes **ship with known risks** (DEF-02 open, medium).

This rests on the live practice site matching release 2.4 (assumption A15). That hasn't been confirmed, so the recommendation is conditional on it.

## Evidence

- 8 automated tests ([tests folder](../tests)) (UI and API) run in CI on every push. The latest run is green, with 2 known defects marked as expected failures: [CI runs](https://github.com/Centrine-O/qa-bootcamp-capstone-centrine/actions).
- Sort by price (S3, S4), category filter (S7) and search text handling (S14, S24) pass through the API, across every page of results ([results table](test-plan.md)).
- No results message (S23) passes, tested by hand. [Screenshot](evidence/s23-no-results.png).
- A fresh clone set up using only the README gave the same result as my laptop: 8 passed (screenshot submitted with the fresh-clone check).

## Release criteria

**Hold if any of these is true**

| Criterion | Result | Evidence |
|---|---|---|
| Products are hidden when browsing with no filter (S1 or S2 fails) | **True: S1 fails.** S2 not run | DEF-01, [tests/s1-browse-sort-price.spec.ts](../tests/s1-browse-sort-price.spec.ts), failed 3 out of 3 |
| Sort by price is in the wrong order or swaps directions (S3 or S4 fails) | Not true: S3 and S4 pass | [tests/s3-s4-api-sort-price.spec.ts](../tests/s3-s4-api-sort-price.spec.ts) |
| A category filter shows the wrong category (S7, S8 or S9 fails) | Not true for S7. S8 and S9 not run | [tests/s7-api-category-filter.spec.ts](../tests/s7-api-category-filter.spec.ts) |
| Search misses matching products (S13 or S14 fails) | Not true for S14. S13 not run | [tests/s14-s24-api-search-text.spec.ts](../tests/s14-s24-api-search-text.spec.ts) |
| Any search, filter or sort request returns a 500 | Not seen in any run | The paging helper checks for 200 on every page it reads ([catalogue.ts](../tests/helpers/catalogue.ts)) |

**Ship if**

| Criterion | Met? |
|---|---|
| Every scenario for risks 1 to 5 passes | **No.** S1 fails, and S2, S8, S9 and S13 were not run |
| No high-impact defect is open | **No.** DEF-01 is High |

**Ship with known risks if**

| Criterion | Met? |
|---|---|
| Only medium or low defects are open, each with evidence and a workaround | **No** while DEF-01 is open. After that, yes: DEF-02 (Medium) has evidence, and the workaround is to check prices in the results |
| Any assumption the product owner hasn't confirmed is named | Yes, see below |

## What I found

- **[DEF-01](defects.md) (High):** browsing and sorting by price hides every product over 100, because the default price range is 1 to 100. The 5 most expensive products never show, and nothing tells the shopper they are filtered out. Workaround: move the price slider up to 200.
- **[DEF-02](defects.md) (Medium):** search ignores the price range, so out-of-budget products show up.
- **Possible defect (Low, not confirmed):** choosing a sort before the first list loads can let the unsorted list replace the sorted one.

Full reports are in [defects.md](defects.md).

## What I didn't test

- S2, S8, S9 and S13, which are in the hold criteria, plus the other skipped scenarios in [test-plan.md](test-plan.md)
- Browsers other than Chromium, mobile and accessibility
- Performance, security and load
- Rental products, sort by name, and paging in the UI

## Assumptions the product owner hasn't confirmed

- A15: the live site matches the release
- What the default price range should be (not answered directly)
- A9, A16 (maximum search length) and A17 (mobile and accessibility)

## Biggest remaining risk

Shoppers who browse or sort by price never see the 5 highest-value products. That costs sales, and nobody would notice, because the page shows no error.

## What would change my mind

- **To ship with known risks:** DEF-01 fixed and S1 passing, with S2, S8, S9 and S13 run and passing. DEF-02 accepted as a known risk with a fix planned.
- **To ship:** all of the above, plus DEF-02 fixed and S10 passing.
- **To stay on hold even after the fix:** A15 can't be confirmed, or any of S2, S8, S9 or S13 fails.
