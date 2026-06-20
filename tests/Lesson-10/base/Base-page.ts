import {Page} from "@playwright/test";

export class Basepage{
    constructor(private page:Page){ };
    async goto(){
        await this.page.goto('https://material.playwrightvn.com/');
    }
}