# Defects: Toolshop release 2.4, search, filter and sort

Tested on the live site (practicesoftwaretesting.com) and its API, standing in for the release.

## DEF-01: Browsing hides every product over 100

- **Severity:** Major (broken by default, but there's a workaround)
- **Scenario:** S1 (risk 1). Test: `tests/s1-browse-sort-price.spec.ts`, marked `test.fail()`
- **Source of the expected result:** the product owner's answers: "an empty search shows the full catalogue" and "sort applies to all results"

**Steps to reproduce**
1. Open https://practicesoftwaretesting.com. Don't touch the price slider.
2. Sort by **Price (High - Low)**.
3. Look at the first product.

**Expected:** the most expensive product in the catalogue comes first: Workbench with Drawers, 178.20.
**Actual:** Drawer Tool Cabinet, 89.55, comes first. 5 of the 50 non-rental products cost more than 100 and never appear.

**Evidence**
- The page's request body always includes `"between":"price,1,100"`, before the shopper touches the slider (DevTools → Network → products → Payload).
- `./scripts/top-products.sh` lists the full catalogue: Workbench with Drawers 178.2, Wooden Workbench 172.52, Cordless Drill 20V 125.23.
- Moving the slider's top end to 200 makes Workbench with Drawers appear first, so sorting works and the default range is the cause.
- Failed 3 out of 3 runs. API tests S3 and S4 pass, so the API sorts correctly.

**Workaround:** the shopper moves the price slider up.
**Related risk:** the slider stops at 200, so a product priced over 200 would stay hidden even with the slider at its maximum.
**Note:** the product owner didn't directly say what the default price range should be (question Q6). If 1 to 100 is intended, this becomes a usability issue: the page should show that a price filter is on.

## DEF-02: Search ignores the price range

- **Severity:** Major (filters can't be combined with search, as the product owner requires)
- **Scenario:** S10 (risk 4). Test: `tests/s10-api-search-price-range.spec.ts`, marked `test.fail()`
- **Source of the expected result:** the product owner's answers: "search, category and price filters all apply together"

**Steps to reproduce**
1. Send `GET https://api.practicesoftwaretesting.com/products/search?q=drill&between=price,1,100`.
2. Look at the prices returned.

**Expected:** only drills priced between 1 and 100.
**Actual:** Cordless Drill 20V (125.23) and Cordless Drill 18V (119.24) are returned too.

**Evidence**
- The test failed 3 out of 3 runs, listing the same two products each time.
- In the UI, searching "drill" also shows both drills over 100, while browsing applies the 1 to 100 range.

**Note:** if the API documentation doesn't list `between` for `/products/search`, the API was never built to combine search with a price range. Either way, it doesn't meet the product owner's requirement.

## Possible defect, not yet confirmed: an early sort can be replaced by the unsorted list

Found while building S1. If a sort is chosen before the page has finished loading, the first, unsorted product list can arrive after the sorted one and replace it. The dropdown then says Price (High - Low), but the list isn't sorted. Seen in an automated run only. To confirm by hand on a slow connection (DevTools → Network → Slow 4G).
