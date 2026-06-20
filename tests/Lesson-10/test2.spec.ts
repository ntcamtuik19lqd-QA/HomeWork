import { test, expect } from "@playwright/test";
import { Basepage } from "./base/Base-page";
import { ProductPage } from "./base/product-page";

test("Product page", async ({ page }) => {
   const homePage =new Basepage(page);
   const productPage = new ProductPage(page);
   await homePage.goto();
   await productPage.goto();
   await productPage.addProduct1(2);
   await productPage.addProduct2(3);
   await productPage.addProduct3(1);
   await productPage.verifyNumberInCard('product 1',2);
   await productPage.verifyNumberInCard('product 2',3);
   await productPage.verifyNumberInCard('product 3',1);
   await productPage.verifyTotalAmount("$110.00")

});