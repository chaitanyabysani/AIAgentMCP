const { test, expect } = require('@playwright/test');

test('Login, buy iPhone X and verify cart', async ({ page }) => {
  // Go to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill credentials (selectors include common variations)
  await page.locator('input[name="username"], #username').fill('rahulshettyacademy');
  await page.locator('input[name="password"], #password').fill('learning');

  // Click Sign In (common id used on this page)
  const signIn = page.locator('#signInBtn, input[type="submit"], button:has-text("Sign In")');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
    signIn.first().click()
  ]);

  // Wait for product cards to appear
  const firstCard = page.locator('.card').first();
  await expect(firstCard).toBeVisible({ timeout: 10000 });

  // Locate the card that has "iphone X" and click its "Add To Cart" button
  const iphoneCard = page.locator('.card', { hasText: 'iphone X' });
  await expect(iphoneCard).toBeVisible({ timeout: 5000 });
  // The product cards show a short "Add" label with an icon (see page snapshot),
  // so click the "Add" button within the product card.
  // Locate the Add button reliably, scroll into view and click (allow some extra timeout)
  const addButton = iphoneCard.locator('button', { hasText: 'Add' }).first();
  await addButton.scrollIntoViewIfNeeded();
  await addButton.click({ timeout: 15000 });

  // Go to Checkout / Cart page by clicking the Checkout/Cart text
  // Try common checkout/cart links
  // Click the Checkout element in the nav (may be a generic element with count)
  const checkoutButton = page.locator('text=Checkout').first();
  await checkoutButton.click({ force: true });

  // On the checkout page, verify that "iphone X" is present
  const cartItem = page.locator('text=iphone X');
  await expect(cartItem).toBeVisible({ timeout: 10000 });
});
