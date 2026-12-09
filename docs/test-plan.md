# Test plan: Toolshop release 2.4, product search, filter and sort

## 1. What is being tested
Shoppers finding products on the Toolshop site by searching by name, filtering by category and price range, and sorting by name and price. Testing is done on the live site, practicesoftwaretesting.com, and its API, api.practicesoftwaretesting.com, standing in for the release.

## 2. Requirements
- R1. Search by name: a shopper can type a word and see the products whose name matches it.
- R2. Filter by category: a shopper can narrow the results to one or more categories.
- R3. Filter by price range: a shopper can narrow the results to products between a lowest and highest price.
- R4. Sort by name: a shopper can put the results in alphabetical order.
- R5. Sort by price: a shopper can put the results in price order.
- R6. Accurate: the results shown match the search, filters and sort chosen.
- R7. Quick: results appear fast. (Not defined yet, see A13.)
- R8. Easy to understand: shoppers can tell what they're seeing. (Not defined yet, see A14.)

## 3. In scope
Ranked risks 1 to 9 (see section 6), plus sort by name A to Z and Z to A.

## 4. Out of scope
- Speed testing: "quick" has no number yet. Response times seen during exploration (about 170 to 250 ms) will be noted, but not tested.
- Rental and out-of-stock products: low risk, and the expected behaviour for out-of-stock products isn't defined.
- Logging in, the cart and checkout: not part of this release.
- Other browsers and phones: CI runs Chromium only.
- Accessibility: not in the brief, and needs specialist checks.
- Load and stress testing: the shared live site isn't mine to load-test.
- The release candidate itself: only the live site can be tested.

## 5. Assumptions
Checked against the product owner's answers on Thursday morning.

| # | Assumption | Question |
|---|---|---|
| A1 | Search matches part of a name and ignores capital letters | Q1 |
| A2 | No matches shows a clear "no products found" message. An empty search shows the full list | Q2 |
| A3 | Ticking two categories shows products in either category | Q3 |
| A4 | Ticking a main category includes all its subcategories | Q4 |
| A5 | Both edges of the price range are included | Q5 |
| A6 | With no filter chosen, every in-stock, non-rental product is shown, whatever its price | Q6 |
| A7 | The price range applies to search results the same way as to browsing | Q7 |
| A8 | There are four sort options: name A to Z and Z to A, price low to high and high to low | Q8 |
| A9 | Products with the same price are ordered by name. Tests only check price order until confirmed | Q9 |
| A10 | Sort applies across all pages | Q10 |
| A11 | With no sort chosen, there's no set order | Q11 |
| A12 | Rental products are left out. Out-of-stock products show with a label | Q12 |
| A13 | "Quick" means results within 2 seconds | Q13 |
| A14 | "Easy to understand" means the search term, result count, active filters and a no-results message are visible | Q14 |
| A15 | The release candidate behaves the same as the live site | Q15 |

## 6. Risks
| # | Risk | Likelihood | Impact |
|---|---|---|---|
| 1 | The default price range hides products over 100 | High | High |
| 2 | Sort by price in the wrong order, or directions swapped | Medium | High |
| 3 | The category filter shows wrong products or misses some | Medium | High |
| 4 | Search and browsing apply filters differently | High | Medium |
| 5 | Search misses matching products | Low | High |
| 6 | The edges of the price range are excluded | Medium | Medium |
| 7 | Sort only applies to the current page | Medium | Medium |
| 8 | Paging skips or repeats products | Medium | Medium |
| 9 | The "no results" message is missing or unclear | Medium | Low |
| 10 | Results are slow | Low | Medium |
| 11 | Rental or out-of-stock products shown wrongly | Low | Medium |

## 7. Scenarios
| ID | Scenario | Steps | Expected result | Source | Risk | Automate? |
|---|---|---|---|---|---|---|
| S1 | Browsing with no filter shows every product, whatever the price | Open the home page without touching the slider. Sort Price (High - Low) | The top product is the most expensive in-stock, non-rental product in the catalogue (currently above 100) | A6, R6 | 1 | Yes, API and UI |
| S2 | Price Low - High sorts cheapest first | Sort by Price (Low - High) | Every price is the same as or higher than the one before | R5, A8 | 2 | Yes, API and UI |
| S3 | Price High - Low sorts most expensive first | Sort by Price (High - Low) | Every price is the same as or lower than the one before | R5, A8 | 2 | Yes, API |
| S4 | Name A - Z sorts alphabetically | Sort by Name (A - Z) | Every name comes at or after the one before, ignoring capital letters | R4, A8 | 2 | Yes, API |
| S5 | One category shows only that category's products | Filter by one subcategory | Every product's category is the chosen one, and the count is above 0 | R2 | 3 | Yes, API |
| S6 | A main category includes its subcategories | Tick a main category | Products from its subcategories appear | A4 | 3 | Yes, API |
| S7 | Search ignores capital letters and matches part of a name | Search "hammer", "HAMMER" and "ham" | Every result's name contains the term. "hammer" and "HAMMER" return the same products | R1, A1 | 5 | Yes, API |
| S8 | The price range applies to search | Search "drill" with a range of 1 to 100 | No product over 100 appears | A7 | 4 | Yes, API |
| S9 | A product priced exactly at the edge of the range is included | Set the range to a real product's exact price | That product appears | A5 | 6 | Yes, API |
| S10 | Sort applies across pages | Sort Low - High, compare page 1 and page 2 | The last price on page 1 is the same as or lower than the first price on page 2 | A10 | 7 | Yes, API |
| S11 | Paging doesn't repeat products | Request page 1 and page 2 | No product appears on both | R6 | 8 | Yes, API |
| S12 | No matches shows a clear message | Search "xyzqwe" | A clear "no products found" message | A2, R8 | 9 | No, checked by hand |

## 8. What to automate, and why
To be finished in the "Finish the test plan" block.

## 9. Test data
No product counts or ids are hard-coded. Tests find their data at run time, for example taking a real product's price from the API before testing the price edge.

## 10. Entry and exit criteria
To be finished in the "Finish the test plan" block.
