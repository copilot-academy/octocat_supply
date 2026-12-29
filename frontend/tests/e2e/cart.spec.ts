import { test, expect } from '@playwright/test';

test.describe('Cart', () => {
  test('shows an empty cart and links back to products', async ({ page }) => {
    await page.goto('/cart');

    await expect(page.getByRole('heading', { name: 'My Cart' })).toBeVisible();
    await expect(page.getByText('Your cart is empty')).toBeVisible();
    await page.getByRole('link', { name: 'Browse Products' }).click();
    await expect(page).toHaveURL(/\/products$/);
  });

  test('renders cart items, updates quantities, and applies a coupon', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'octocat-cart',
        JSON.stringify([
          {
            productId: 1,
            name: 'Solar Panel',
            price: 89,
            imgName: 'feeder.png',
            quantity: 1,
          },
        ]),
      );
    });

    await page.goto('/cart');

    await expect(page.getByText('Solar Panel').first()).toBeVisible();
    await expect(page.getByText('$99.00')).toBeVisible();

    await page.getByRole('button', { name: 'Increase quantity of Solar Panel' }).first().click();
    await expect(page.getByText('$188.00')).toBeVisible();

    await page.getByLabel('Coupon code').fill('SAVE5');
    await page.getByRole('button', { name: 'Apply Coupon' }).click();
    await expect(page.getByText('Coupon applied')).toBeVisible();
  });
});
