import { Page, expect } from "@playwright/test";

export class TodoPage{
    public page: Page;
    public titletask: string;
    public btnaddTask: string;
    

    constructor(page: Page){
        this.page =page;
        this.titletask = "//input[@id='new-task']";
        this.btnaddTask ="//button[@id='add-task']";
        
    }
    async goto(){
        this.page.locator("//a[@href='03-xpath-todo-list.html']").click();
    }
    async addTask(){
    for (let i = 0; i < 100; i++) {
      await this.page.locator(this.titletask).fill(`task number ${i}`);
      await this.page.locator(this.btnaddTask).click();
    }
    };
    async acpectDiaLog(){
        this.page.on('dialog', async dialog => {
            await dialog.accept();
        });
    }
    async removeOddTask(){
         for (let i = 1; i < 100; i += 2){
            await this.page.locator(`//button[@id='task-number-${i}-delete']`).click();
         }
    }
    getTodo(index:number){
        return this.page.locator(`text= task number ${index} `)
    }
    async checkTaskNumber90(){
        const todoNumber = this.getTodo(90);
        await todoNumber.scrollIntoViewIfNeeded();
        await expect(todoNumber).toBeInViewport();
    }
    async checkTask21NotInReport(){
        await expect(this.getTodo(21)).toHaveCount(0);
    }
}
