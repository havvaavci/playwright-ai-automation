import { test, expect } from "@playwright/test";

test("SauceDemo: login, add first product to cart, verify cart", async ({
  page,
}) => {
  // Navigate
  await page.goto("https://www.saucedemo.com/");

  // Login using data-test attributes
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();

  // Verify inventory page opened
  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(page.locator(".inventory_list")).toBeVisible();

  // Add the first product to the cart (use data-test prefix)
  await page.locator('button[data-test^="add-to-cart-"]').first().click();

  // Open the cart and verify the product is visible
  await page.locator(".shopping_cart_link").click();
  await expect(page).toHaveURL(/.*cart.html/);
  await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
});
