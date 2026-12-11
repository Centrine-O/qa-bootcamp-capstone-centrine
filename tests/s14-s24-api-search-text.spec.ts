import { test, expect, APIRequestContext } from '@playwright/test';

const API_URL = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

async function searchIds(request: APIRequestContext, q: string): Promise<string[]> {
  const response = await request.get(`${API_URL}/products/search`, { params: { q } });
  expect(response.status(), `search "${q}"`).toBe(200);
  const body = await response.json();
  const products: { id: string }[] = Array.isArray(body) ? body : body.data;
  return products.map((product) => product.id).sort();
}

// S14 and S24, risk 5. Source: the product owner's answers ("capital letters don't matter",
// "spaces at the start or end are ignored").
const variants = [
  { id: 'S14', label: 'capital letters', term: 'HAMMER' },
  { id: 'S24', label: 'spaces at the start and end', term: '  hammer  ' },
];

for (const variant of variants) {
  test(`${variant.id}: API search ignores ${variant.label}`, async ({ request }) => {
    const expected = await searchIds(request, 'hammer');
    expect(expected.length).toBeGreaterThan(0);

    const actual = await searchIds(request, variant.term);
    expect(actual).toEqual(expected);
  });
}
