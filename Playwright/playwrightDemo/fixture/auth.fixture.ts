import { test as base, expect } from "@playwright/test";
import { loginPage } from "../pages/loginPage";

type AuthFixtures = {
  
};

export const test = base.extend<AuthFixtures>({

    page: async ({ page }, use) => {
        const login = new loginPage(page);

        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await login.enterUsername("Admin");
        await login.enterPassword("admin123");
        await login.clickLogin();

        await page.waitForLoadState();
        // await expect(page.url()).toContain("dashboard");

        
        await use(page);

        
        await page.locator("//p[@class = 'oxd-userdropdown-name']").click();
        await page.getByText("Logout").click();
    }
});


export { expect } from "@playwright/test";