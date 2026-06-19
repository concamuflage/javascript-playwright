import {chromium, test} from "@playwright/test"



test("Login test demo", async () => {
    const browser = await chromium.launch({
        headless: false
    });  //create a browser engine
    const context = await browser.newContext();  //create an isolated browser session
    const page = await context.newPage(); //create a new tab

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("//input[@name = 'username']").fill("Admin");
    
    await page.fill("//input[@name = 'password']", "admin123");
    await page.locator("//button").click();

    await page.waitForTimeout(5000);
})