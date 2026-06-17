import { test, expect } from "@playwright/test";

test.describe("AUTH-Authentication", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
  });

  test("@AUTH_001-Login fail", async ({ page }) => {
    const userName = "betterbytes.academy.com"
    await page.locator("//input[@id='user_login']").fill(userName);
    await page.locator("//input[@id='user_pass']").fill("12346");
    await page.locator("//input[@id='wp-submit']").click();
   
    const error = await page.locator("//div[@id='login_error']");
    await expect(error).toHaveText(
      `Error: The username ${userName} is not registered on this site. If you are unsure of your username, try your email address instead.`
    );
  });
  test("@AUTH_002_Login success", async({page})=>{
    const userName = "betterbytes.academy.admin"
    const passWord = "StrongPass@BetterBytesAcademy"
    await page.locator("//input[@id='user_login']").fill(userName);
    await page.locator("//input[@id='user_pass']").fill(passWord);
    await page.locator("//input[@id='wp-submit']").click();
    await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-admin/');  
    const heading1= await page.locator("//h1");
    await expect(heading1).toHaveText("Dashboard");
    await expect(page.locator("//h2[text()='At a Glance']")).toBeVisible();
    await expect(page.locator("//h2[text()='Activity']")).toBeVisible();  
  });
});
