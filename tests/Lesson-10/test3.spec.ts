import { test, expect } from "@playwright/test";
import { Basepage } from "./base/Base-page";
import { TodoPage } from "./base/todo-page";
test("To do page", async ({ page }) => {
    const homePage = new Basepage(page);
    const todoPage = new TodoPage(page);
   await homePage.goto();
   await todoPage.goto();
   await todoPage.addTask();
   await todoPage.acpectDiaLog();
   await todoPage.removeOddTask();
   await todoPage.checkTaskNumber90();
   await todoPage.checkTask21NotInReport();
});