# Defects: Toolshop release 2.4 (search, filter, sort)

Tested 10 and 11 December 2026. Known defects are marked in the tests with `test.fail()` and a comment, so the suite stays green and still flags them.

## Defect DEF-01: Sorting by price while browsing hides every product over 100

- **Where:** Home page product list, https://practicesoftwaretesting.com (sort dropdown and price range slider)
- **Environment:** Chromium (Playwright, and checked by hand in Chrome), Windows 11 with WSL Ubuntu, 10 and 11 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com as a guest. Don't touch the filters.
  2. Note the price range slider. It starts at 1 to 100 out of 0 to 200.
  3. In the Sort dropdown, choose "Price (High - Low)".
  4. Look at the first product.
- **Expected:** The most expensive product in the catalogue shows first: Workbench with Drawers (178.20). (Source: product owner answer "Sort applies to all results" and "An empty search shows the full catalogue". The API lists 50 non-rental products, and 5 of them cost more than 100.)
- **Actual:** Drawer Tool Cabinet (89.55) shows first. The page asks for products with `between=price,1,100` by default, so the 5 products over 100 never appear: Random Orbit Sander (100.79), Cordless Drill 18V (119.24), Cordless Drill 20V (125.23), Wooden Workbench (172.52), Workbench with Drawers (178.20). If you move the slider up to 200, Workbench with Drawers shows first, so the sort itself works. The default range is the problem.
- **Evidence:** Test `tests/s1-browse-sort-price.spec.ts` fails 3 out of 3 runs ("Expected: Workbench with Drawers, Received: Drawer Tool Cabinet"). The request body in the browser Network tab shows `"between":"price,1,100"`. `scripts/top-products.sh` lists the 5 products over 100 from the API.
- **Severity:** High. A shopper who browses or sorts never sees the 5 most expensive products, with no message saying they are filtered out. These are the highest-value items, so this costs sales. The workaround (moving the slider) is easy to miss. The product owner did not directly confirm what the default range should be.

## Defect DEF-02: Search ignores the price range

- **Where:** API endpoint `GET /products/search`, https://api.practicesoftwaretesting.com
- **Environment:** Playwright request (Node), Windows 11 with WSL Ubuntu, 10 and 11 December 2026, https://api.practicesoftwaretesting.com
- **Steps to repeat:**
  1. Send `GET https://api.practicesoftwaretesting.com/products/search?q=drill&between=price,1,100`
  2. Look at the price of each product returned.
- **Expected:** Only products priced from 1 to 100 come back. (Source: test plan scenario S10. Release 2.4 says search and filters work together, and `/products` respects `between` the same way.)
- **Actual:** Products outside the range come back, including Cordless Drill 20V (125.23) and Cordless Drill 18V (119.24). The `between` parameter is ignored on search.
- **Evidence:** Test `tests/s10-api-search-price-range.spec.ts` fails 3 out of 3 runs and lists the out-of-range products. The same URL in a browser or curl shows them in the response.
- **Severity:** Medium. Shoppers who search and set a budget see products they can't afford, so the filter can't be trusted. The prices are still shown correctly, though, so nobody is charged the wrong amount.

## Possible defect: An early sort can be replaced by the unsorted list (not confirmed)

- **Where:** Home page product list, https://practicesoftwaretesting.com
- **Environment:** Chromium (Playwright), Windows 11 with WSL Ubuntu, 10 December 2026
- **Steps to repeat:**
  1. Open the home page. In Chrome DevTools, set Network to "Slow 4G" to make it easier to see.
  2. Choose a sort option straight away, before the first product list has loaded.
  3. Look at the order of the products after both lists have loaded.
- **Expected:** The list stays in the sort order that was chosen. (Source: product owner answer "Sort applies to all results". The last choice the shopper made should win.)
- **Actual:** Seen once in an automated run: the sorted list loaded, then the first (unsorted) response arrived late and replaced it. Combination Pliers showed first, not the sorted product. Not yet repeated by hand.
- **Evidence:** An early run of the S1 test failed with "Received: Combination Pliers". It passed once the test waited for the first list to load before sorting.
- **Severity:** Low for now. It needs a slow connection and a fast click, and it is not confirmed. If it is confirmed, it would be Medium, because a shopper would see a list in the wrong order with no warning.
