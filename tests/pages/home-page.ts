import { Page, Locator, Response, expect } from '@playwright/test';

// The Toolshop home page: the product list with its sort, filter and search controls.
export class HomePage {
  readonly page: Page;
  readonly sortDropdown: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortDropdown = page.getByRole('combobox', { name: 'sort' });
    this.productNames = page.getByRole('heading', { level: 5 });
  }

  // Opens the home page and waits until the first product list has arrived and is shown.
  // The product cards appear empty while loading, so waiting for the cards alone isn't enough:
  // a sort chosen too early is overwritten when the first list arrives late.
  async goto() {
    const firstList = this.page.waitForResponse(
      (response: Response) => response.url().includes('/products') && response.request().method() === 'QUERY',
    );
    await this.page.goto('/');
    await firstList;
    await expect(this.productNames.first()).not.toHaveText(/^\s*$/);
  }

  // Chooses a sort option and waits for the sorted products to come back from the API.
  // The site asks for products with the HTTP method QUERY, which sends its parameters
  // in the request body, not the URL, so the body is checked for "sort".
  async sortBy(optionName: string) {
    const sortedResponse = this.page.waitForResponse((response: Response) => {
      const request = response.request();
      const sentSort = (request.postData() ?? '').includes('sort') || request.url().includes('sort=');
      return request.url().includes('/products') && sentSort;
    });
    await this.sortDropdown.selectOption({ label: optionName });
    await sortedResponse;
  }

  firstProductName(): Locator {
    return this.productNames.first();
  }
}
