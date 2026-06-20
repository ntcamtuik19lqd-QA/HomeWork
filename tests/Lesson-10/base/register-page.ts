import { Page, Locator, expect } from "@playwright/test";
import { Basepage } from "./Base-page";
export class RegisterPage {
  public page: Page;
  public txtName: string;
  public txtEmail: string;
  public radioMale: string;
  public hobbies: string;
  public interestes: string;
  public country: string;
  public btnRegister: string;

  constructor(page: Page) {
    this.page = page;
    this.txtName = "//input[@id='username']";
    this.txtEmail = "//input[@id='email']";
    this.radioMale = "//input[@id='female']";
    this.hobbies = "//input[@id='traveling']";
    this.interestes = "//select[@id='interests']";
    this.country = "//select[@id='country']";
    this.btnRegister = "//button[@type='submit']";
  }
  goto() {
    this.page.goto(
      "https://material.playwrightvn.com/01-xpath-register-page.html",
    );
  }
  async register(
    txtName: string,
    txtEmail: string,
    interestes: string,
    country: string,
  ) {
    await this.page.fill(this.txtName, txtName);
    await this.page.fill(this.txtEmail, txtEmail);
    await this.page.check(this.hobbies);
    await this.page.check(this.radioMale);
    await this.page.selectOption(this.interestes, interestes);
    await this.page.selectOption(this.country, country);
    await this.page.click(this.btnRegister);
  }
  async verifyInfo(
    username: string,
    email: string,
    gender: string,
    hobbies: string,
  ) {
    const row = this.page.locator("//table/tbody/tr").last();

    await expect(row).toContainText(username);
    await expect(row).toContainText(email);
    await expect(row).toContainText(gender);
    await expect(row).toContainText(hobbies);
  }
}
