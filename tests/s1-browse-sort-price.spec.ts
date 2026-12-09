import { test, expect } from '@playwright/test';
import { HomePage } from './pages/home-page';
import { mostExpensiveProduct } from './helpers/catalogue';

// S1, risk 1. Source: product owner's answers ("an empty search shows the full catalogue",
// "sort applies to all results") and assumption A6.
// Known defect DEF-01: the home page always sends a price range of 1 to 100 (between=price,1,100),
// even before the shopper touches the slider, so products over 100 are never shown when browsing.
// Today the most expensive product (Workbench with Drawers, 178.20) is missing, and Drawer Tool Cabinet (89.55)
// is shown first. Remove test.fail() when the default range covers every product.
test('S1: browsing sorted by Price (High - Low) shows the most expensive product first', async ({ page, request }) => {
  test.fail(true, 'DEF-01: the default price range of 1 to 100 hides products over 100');
  const expected = await mostExpensiveProduct(request);
  console.log(`Most expensive product in the catalogue: ${expected.name} (${expected.price})`);

  const home = new HomePage(page);
  await home.goto();
  await home.sortBy('Price (High - Low)');

  await expect(home.firstProductName()).toHaveText(expected.name);
});
