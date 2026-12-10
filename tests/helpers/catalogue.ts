import { APIRequestContext, expect } from '@playwright/test';

const API_URL = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

type Product = { name: string; price: number };

// Reads every page of the catalogue (no price range, rentals left out, as the UI does)
// and returns the most expensive product. Nothing is hard-coded, so this works
// whatever the catalogue holds that day.
export async function mostExpensiveProduct(request: APIRequestContext): Promise<Product> {
  const products: Product[] = [];
  let page = 1;
  let lastPage = 1;
  do {
    const response = await request.get(`${API_URL}/products`, {
      params: { is_rental: 'false', page: String(page) },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    products.push(...body.data);
    lastPage = body.last_page;
    page++;
  } while (page <= lastPage);

  expect(products.length).toBeGreaterThan(0);
  return products.reduce((max, product) => (product.price > max.price ? product : max));
}

// Reads every page of GET /products for the given parameters and returns all products in order.
export async function allProducts(
  request: APIRequestContext,
  params: Record<string, string>,
): Promise<Product[]> {
  const products: Product[] = [];
  let page = 1;
  let lastPage = 1;
  do {
    const response = await request.get(`${API_URL}/products`, { params: { ...params, page: String(page) } });
    expect(response.status(), `GET /products page ${page}`).toBe(200);
    const body = await response.json();
    products.push(...body.data);
    lastPage = body.last_page;
    page++;
  } while (page <= lastPage);
  return products;
}
