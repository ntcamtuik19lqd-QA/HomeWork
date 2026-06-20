import { Page, Locator, expect } from "@playwright/test";

export class ProductPage{
    public page: Page;
    public product1: string;
    public product2: string;
    public product3: string;
    public cardrow: string;
    public totalAmount: string

    constructor(page: Page){
        this.page = page;
        this.product1 = "//button[@class='add-to-cart' and @data-product-id='1']";
        this.product2 = "//button[@class='add-to-cart' and @data-product-id='2']";
        this.product3 = "//button[@class='add-to-cart' and @data-product-id='3']";
        this.cardrow ="//tbody/tr";
        this.totalAmount ="//td[@class='total-price']"

    }
    async goto(){
        await this.page.goto("https://material.playwrightvn.com/02-xpath-product-page.html" );
    }

     async addProduct1(quantity: number) {
        for (let i = 0; i < quantity; i++) {
            await this.page.click(this.product1);
        }
    }

    async addProduct2(quantity: number) {
        for (let i = 0; i < quantity; i++) {
            await this.page.click(this.product2);
        }
    }

    async addProduct3(quantity: number) {
        for (let i = 0; i < quantity; i++) {
            await this.page.click(this.product3);
        }
    }

    async verifyNumberInCard(productName:string, quanlity:number){
        const row= this.page.locator(this.cardrow).filter({hasText: productName});
        await expect(row).toContainText(quanlity.toString());
    };
    async verifyTotalAmount(expectTotal: string){
        await expect(this.page.locator(this.totalAmount)).toHaveText(expectTotal);
    };
}