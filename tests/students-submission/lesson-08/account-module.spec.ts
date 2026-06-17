import { test, expect } from '@playwright/test';
 test.describe('ACCOUNT-account', () =>{
    test.beforeEach( async({page})=>{
    await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
    const userName = "betterbytes.academy.admin";
    const passWord = "StrongPass@BetterBytesAcademy";
    await page.locator("//input[@id='user_login']").fill(userName);
    await page.locator("//input[@id='user_pass']").fill(passWord);
    await page.locator("//input[@id='wp-submit']").click();
    await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-admin/');  

    });

    test('@ACC_001-create account with editor permission', async({page})=>{
        const username1 = 'k23-camtu';
        const email1 = 'ntcamtuik19lqd@gmail.com';
        const password1 = 'StrongPass@123';
        await page.locator("(//div[@class='wp-menu-name'])[8]").click();
        await expect(page.locator("//h1[@class='wp-heading-inline']")).toBeVisible();
        await expect(page.locator("//a[@class='page-title-action']")).toBeEnabled();
        await page.locator("//a[@class='page-title-action']").click();
        await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php');
        await page.locator("//input[@id='user_login']").fill(username1);
        await page.locator("//input[@id='email']").fill(email1);
        await page.locator("//input[@id='pass1']").fill(password1);
        await page.locator("//input[@id='first_name']").fill("K23");
        await page.locator("//input[@id='last_name']").fill("Cấm Tú");
        await page.locator("//select[@id='role']").selectOption("editor");
        await page.locator("//input[@id='createusersub']").click()
        const successMessage = await page.locator("//div[@id='message']");
        await expect(successMessage).toContainText( "New user created." );


    //------------------logout----------
    const logout = await page.locator("//span[@class='display-name']");
    await logout.first().hover();
    await page.locator("//a[contains(text(),'Log Out')]").click();
    await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-login.php?loggedout=true&wp_lang=en_US');  
    //---------sign in page by user editor role just create
    await page.locator("//input[@id='user_login']").fill(username1);
    await page.locator("//input[@id='user_pass']").fill(password1);
    await page.locator("//input[@id='wp-submit']").click();
    await expect(page.locator(("//div[text()='Dashboard']"))).toBeVisible();
    await expect(page.locator(("//div[text()='Posts']"))).toBeVisible();
    await expect(page.locator(("//div[text()='Media']"))).toBeVisible();
    await expect(page.locator(("//div[text()='Pages']"))).toBeVisible();
    await expect(page.locator(("//div[text()='Comments ']"))).toBeVisible();
    await expect(page.locator(("//div[text()='Profile']"))).toBeVisible();
    await expect(page.locator(("//div[text()='Tools']"))).toBeVisible();
    await expect(page.locator("//div[text()='Appearance']")).toHaveCount(0);
    await expect(page.locator("//div[text()='Users']")).toHaveCount(0);
    await expect(page.locator("//div[text()='Plugins']")).toHaveCount(0);

    //-------------logout user and login admin
    const logout1 = await page.locator("//span[@class='display-name']");
    await logout1.first().hover();
    await page.locator("//a[contains(text(),'Log Out')]").click();
    await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-login.php?loggedout=true&wp_lang=en_US');
    await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
    await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
    await page.locator("//input[@id='wp-submit']").click();

    //---------------remove user
        await page.locator("(//div[@class='wp-menu-name'])[8]").click();
        await page.locator("//input[@id='user-search-input']").fill("k23-camtu");
        await page.locator("//input[@id='search-submit']").click(); 
        const user = page.locator("//a[text()='k23-camtu']");
        await user.hover();
        await page.locator("//a[@class='submitdelete']").click();
        await page.locator("//input[@id='delete_option0']").check();
        const deleteButton = await page.locator("//input[@id='submit']");
        await deleteButton.click();
        const message= await page.locator("//div[@id='message']");
        await expect(message).toContainText( "User  deleted" );

    });
    test('@ACC_002-create account with subscriber  permission', async({page})=>{
        const username1 = 'k23-camtu_sub permission';
        const email1 = 'ntcamtuik19lqd@gmail.com';
        const password1 = 'StrongPass@123';
        await page.locator("(//div[@class='wp-menu-name'])[8]").click();
        await expect(page.locator("//h1[@class='wp-heading-inline']")).toBeVisible();
        await expect(page.locator("//a[@class='page-title-action']")).toBeEnabled();
        await page.locator("//a[@class='page-title-action']").click();
        await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php');
        await page.locator("//input[@id='user_login']").fill(username1);
        await page.locator("//input[@id='email']").fill(email1);
        await page.locator("//input[@id='pass1']").fill(password1);
        await page.locator("//input[@id='first_name']").fill("K23");
        await page.locator("//input[@id='last_name']").fill("Cấm Tú");
        await page.locator("//select[@id='role']").selectOption("subscriber");
        await page.locator("//input[@id='createusersub']").click()
        const successMessage = await page.locator("//div[@id='message']");
        await expect(successMessage).toContainText( "New user created." );


    //------------------logout----------
    const logout = await page.locator("//span[@class='display-name']");
    await logout.first().hover();
    await page.locator("//a[contains(text(),'Log Out')]").click();
    await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-login.php?loggedout=true&wp_lang=en_US');  
    //---------sign in page by user editor role just create
    await page.locator("//input[@id='user_login']").fill(username1);
    await page.locator("//input[@id='user_pass']").fill(password1);
    await page.locator("//input[@id='wp-submit']").click();
    await expect(page.locator(("//div[text()='Dashboard']"))).toBeVisible();
    await expect(page.locator(("//div[text()='Profile']"))).toBeVisible();
    //check hiden page
     await expect(page.locator(("//div[text()='Posts']"))).toHaveCount(0);
    await expect(page.locator(("//div[text()='Media']"))).toHaveCount(0);
    await expect(page.locator(("//div[text()='Pages']"))).toHaveCount(0);
    await expect(page.locator(("//div[text()='Comments ']"))).toHaveCount(0);
    await expect(page.locator(("//div[text()='Tools']"))).toHaveCount(0);
    await expect(page.locator("//div[text()='Appearance']")).toHaveCount(0);
    await expect(page.locator("//div[text()='Users']")).toHaveCount(0);
    await expect(page.locator("//div[text()='Plugins']")).toHaveCount(0);

    //-------------logout user and login admin
    const logout1 = await page.locator("//span[@class='display-name']");
    await logout1.first().hover();
    await page.locator("//a[contains(text(),'Log Out')]").click();
    await expect(page).toHaveURL('https://pw-practice-dev.playwrightvn.com/wp-login.php?loggedout=true&wp_lang=en_US');
    await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
    await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
    await page.locator("//input[@id='wp-submit']").click();

    //---------------remove user
        await page.locator("(//div[@class='wp-menu-name'])[8]").click();
        await page.locator("//input[@id='user-search-input']").fill("k23-camtu_sub permission");
        await page.locator("//input[@id='search-submit']").click(); 
        const user = page.locator("//a[text()='k23-camtu_sub permission']");
        await user.hover();
        await page.locator("//a[@class='submitdelete']").click();
        const deleteButton = await page.locator("//input[@id='submit']");
        await deleteButton.click();
        const message= await page.locator("//div[@id='message']");
        await expect(message).toContainText( "User  deleted" );

    });
    
 });
  
       

 