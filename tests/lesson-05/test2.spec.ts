import { test, expect } from "@playwright/test";
test("exercise 2", async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/");
  await test.step("click on lesson2 :Product page", async () => {
    await page.locator("//a[@href='02-xpath-product-page.html']").click();
  });
  await test.step("add 2 for product1 ", async () => {
    await page.locator("//button[@class='add-to-cart' and @data-product-id='1']").dblclick();
  }); 
  await test.step("add 3 for product2 ", async () => {
    await page.locator("//button[@class='add-to-cart' and @data-product-id='2']").dblclick();
    await page.locator("//button[@class='add-to-cart' and @data-product-id='2']").click();
  });
   await test.step("add 1 for product3 ", async () => {
    await page.locator("//button[@class='add-to-cart' and @data-product-id='3']").click();
  }); 
  
});
