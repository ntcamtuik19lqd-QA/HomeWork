import { test, expect } from "@playwright/test";
test("exercise 3", async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/");
  await test.step("click on lesson3 :todo page", async () => {
    await page.locator("//a[@href='03-xpath-todo-list.html']").click();
  });
  await test.step("add 100 todo item", async () => {
    for (let i = 0; i < 100; i++) {
      await page
        .locator("//input[@id='new-task']")
        .fill(`add task number ${i}`);
      await page.locator("//button[@id='add-task']").click();
    }
  });
  await test.step("remove with the task have odd number ", async () => {
    for (let i = 1; i < 100; i += 2) {
      page.once("dialog", (dialog) => {
        console.log(dialog.message());
        dialog.accept();
      });
      await page.locator(`//button[@id='add-task-number-${i}-delete']`).click();;
    }
  });
});
