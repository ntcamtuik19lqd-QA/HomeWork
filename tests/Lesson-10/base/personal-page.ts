import { Page, expect } from "@playwright/test";

export class PersonalPage {
  public page: Page;
  public title: string;
  public content: string;
  public btnAddNote: string;
  public searchKey: string;
  public noteTotal: string;

  constructor(page: Page) {
    this.page = page;
    this.title = "//input[@id='note-title']";
    this.content = "//textarea[@id='note-content']";
    this.btnAddNote = "//button[@id='add-note']";
    this.searchKey = "//input[@id='search']";
    this.noteTotal = "//div[contains(@class,'note-list')]";
  }
  async goto() {
   await this.page.locator("//a[@href='04-xpath-personal-notes.html']").click();
  }
  async addNote(title: string, content: string) {
    await this.page.locator(this.title).fill(title);
    await this.page.locator(this.content).fill(content);
    await this.page.locator(this.btnAddNote).click();
  }
  async add10Note(notes: { title: string; content: string }[]) {
    for (const note of notes) {
      await this.addNote(note.title, note.content);
    }
  }
  async searchNote(keyword: string) {
    await this.page.locator(this.searchKey).fill(keyword);
  }
  async verifyResultSearch(keyword: string) {
    const note = this.page.locator(this.noteTotal);
    const count = await note.count();
    for (let i = 0; i < count; i++) {
      await expect(note.nth(i)).toContainText(keyword);
    }
  }
}
