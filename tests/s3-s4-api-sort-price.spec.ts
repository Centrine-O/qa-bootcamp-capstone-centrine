import { test, expect } from '@playwright/test';
import { allProducts } from './helpers/catalogue';

// S3, S4 and S20, risk 2. Source: the brief (R5), the product owner's answers ("sort applies to all results")
// and the API documentation (sort on GET /products). Same-price order is not checked (A9, not decided).
const directions = [
  { id: 'S3', sort: 'price,asc', label: 'Low - High', inOrder: (before: number, after: number) => after >= before },
  { id: 'S4', sort: 'price,desc', label: 'High - Low', inOrder: (before: number, after: number) => after <= before },
];

for (const direction of directions) {
  test(`${direction.id}: API sort by price ${direction.label} puts every page of results in order`, async ({ request }) => {
    const products = await allProducts(request, { sort: direction.sort, is_rental: 'false' });

    expect(products.length).toBeGreaterThan(0);

    const outOfOrder = products
      .map((product, i) => ({ before: products[i - 1], after: product, position: i }))
      .filter(({ before, after }) => before && !direction.inOrder(before.price, after.price))
      .map(({ before, after, position }) => `${before.name} (${before.price}) then ${after.name} (${after.price}) at position ${position}`);

    expect(outOfOrder, `Products out of order for sort=${direction.sort}`).toEqual([]);
  });
}
