import { test, expect } from '@playwright/test';
import { allProducts } from './helpers/catalogue';

const API_URL = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

type Category = { id: string; name: string; sub_categories?: Category[] };

// S7, risk 3. Source: the brief (R2, filter by category).
// The category is picked from the API at run time, so no id is hard-coded.
test('S7: API filter by one category returns only products in that category', async ({ request }) => {
  const treeResponse = await request.get(`${API_URL}/categories/tree`);
  expect(treeResponse.status()).toBe(200);
  const tree: Category[] = await treeResponse.json();

  const subcategories = tree.flatMap((main) => main.sub_categories ?? []);
  expect(subcategories.length).toBeGreaterThan(0);

  // Use the first subcategory that has products
  let chosen: Category | undefined;
  let products: { name: string; category: { id: string } }[] = [];
  for (const category of subcategories) {
    products = (await allProducts(request, { by_category: category.id, is_rental: 'false' })) as any;
    if (products.length > 0) {
      chosen = category;
      break;
    }
  }
  expect(chosen, 'a subcategory with at least one product').toBeDefined();
  console.log(`Category: ${chosen!.name}, ${products.length} products`);

  const wrongCategory = products
    .filter((product) => product.category.id !== chosen!.id)
    .map((product) => product.name);
  expect(wrongCategory, `Products not in ${chosen!.name}`).toEqual([]);
});
