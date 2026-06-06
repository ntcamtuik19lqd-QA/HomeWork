import { test, expect } from "@playwright/test";
test("exercise 1", async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/");
  await test.step("click on lesson1:Register page", async () => {
    await page.locator("//a[@href='01-xpath-register-page.html']").click();
    ///input  name
    await page.locator("//input[@id='username']").fill("Nguyen Thi Cam Tu");
    //input email
    await page.locator("//input[@id='email']").fill("testemail@gmail.com");
    ///// select gender
    await page.locator("//input[@id='male']").check();
    //select hobbies
    await page.locator("//input[@id='reading']").check();
    await page.locator("//input[@id='traveling']").check();
    //select interest
    await page
      .locator("//select[@id='interests']")
      .selectOption(["technology", "science", "music"]);
      //select country
    await page.locator("//select[@id='country']").selectOption("usa");
    //input date
    await page.locator("//input[@id='dob']").fill("2026-06-06");
    //upload image
    await page.locator("//input[@id='profile']").setInputFiles("fileInput/profileImage.png");
      //add bio
    await page.locator("//textarea[@id='bio']").fill(
        "Every morning, I start my day by drinking a cup of coffee and checking my schedule. I usually spend the first few hours working on important tasks that require concentration. During lunch, I like to take a short walk to get some fresh air and clear my mind. In the afternoon, I attend meetings and collaborate with my teammates on different projects. Technology plays an important role in my daily work and helps me stay productive. When I encounter a problem, I try to analyze it carefully before looking for a solution. Learning new skills is something I enjoy because it helps me grow both personally and professionally. After work, I often read books, watch videos, or practice coding to improve my knowledge. Spending time with family and friends is also an important part of maintaining a healthy work-life balance. At the end of the day, I review what I have accomplished and prepare for the next day.",
      );
  });

  await test.step("click register button", async() =>{
    await page.locator("//button[@type='submit']").click()
  })
});
