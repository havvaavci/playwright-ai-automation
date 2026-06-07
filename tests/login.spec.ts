import { test, expect } from "@playwright/test";

test("Swag Labs Login Test", async ({ page }) => {
  // Adım 1: https://www.saucedemo.com adresine git
  await page.goto("https://www.saucedemo.com/");

  // Adım 2: Sayfanın yüklendiğini doğrula
  await expect(page).toHaveURL("https://www.saucedemo.com/");

  // Adım 3: Kullanıcı adı ve şifre gir
  await page.fill('input[placeholder="Username"]', "standard_user");
  await page.fill('input[placeholder="Password"]', "secret_sauce");

  // Adım 4: Giriş butonuna tıkla
  await page.click("text=Login");

  // Adım 5: Ürün listesi sayfasına geçildiğini doğrula
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page.locator("text=Products")).toBeVisible();
});
