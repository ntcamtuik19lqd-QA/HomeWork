import { test, expect } from "@playwright/test";
import { Basepage } from "./base/Base-page";
import { RegisterPage } from "./base/register-page";

test("register user successfully", async ({ page }) => {
  const homePage = new Basepage(page);
  const registerPage = new RegisterPage(page);
  const userName = "Cẩm Tú";
  const email = "ntcamtuik19lqd@gmail.com";
  const interest = "technology";
  const country = "usa";

  await homePage.goto();
  await registerPage.goto();
  await registerPage.register(userName, email, interest, country);
  await registerPage.verifyInfo(userName, email, "female", "traveling");
});
