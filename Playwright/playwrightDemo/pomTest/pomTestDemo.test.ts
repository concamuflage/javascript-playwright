import {test, expect} from "@playwright/test";
import {loginPage} from "../pages/loginPage";
import { dashboardPage } from "../pages/dashboardPage";

//positive case
test("demo test1", async ({page, baseURL}) => {
    const login = new loginPage(page);
    const dashboard = new dashboardPage(page);

    await page.goto('/web/index.php/auth/login');
    await login.enterUsername("Admin");
    await login.enterPassword("admin123");
    await login.clickLogin();
    console.log(page.url());

    expect(page.url()).toBe("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");

    await dashboard.clickAdmin();
    await dashboard.clickAdd();

    console.log(page.url());
    expect(page.url()).toBe("https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser");
})



//negative case
test("demo test2", async ({page, baseURL}) => {
    const login = new loginPage(page);

    await page.goto('/web/index.php/auth/login');
    await login.enterUsername("111");
    await login.enterPassword("222");
    await login.clickLogin();

    
    await page.waitForLoadState();
    
    await expect(page.url()).toBe("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    
    await expect(login.invalidText).toBeVisible();
    await expect(login.invalidText).toContainText("Invalid credentials");
})