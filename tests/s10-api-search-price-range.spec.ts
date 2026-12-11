import { test, expect } from '@playwright/test';

const API_URL = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

// S10, risk 4. Source: the product owner's answers ("search, category and price filters all apply together").
// Known defect DEF-02: search ignores the price range. Searching "drill" with between=price,1,100
// still returns Cordless Drill 20V (125.23) and Cordless Drill 18V (119.24).
// Remove test.fail() when search applies the price range.
test('S10: API search for "drill" with a price range of 1 to 100 returns only products in that range', async ({ request }) => {
  test.fail(true, 'DEF-02: search ignores the price range');
  const min = 1;
  const max = 100;
  const response = await request.get(`${API_URL}/products/search`, {
    params: { q: 'drill', between: `price,${min},${max}` },
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  const products: { name: string; price: number }[] = Array.isArray(body) ? body : body.data;

  expect(products.length).toBeGreaterThan(0);
  const outsideRange = products
    .filter((product) => product.price < min || product.price > max)
    .map((product) => `${product.name} (${product.price})`);

  expect(outsideRange, `Products outside ${min} to ${max}`).toEqual([]);
});
