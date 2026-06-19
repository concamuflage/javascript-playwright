import { test, expect } from "../fixture/auth.fixture.ts";
import { dashboardPage } from "../pages/dashboardPage";



test('add user', async ({ page}) => {
    const dashboard = new dashboardPage(page);

    await dashboard.clickAdmin();
    await dashboard.clickAdd();

    await expect(page.url()).toBe("https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser");

});

test('view my info', async({ page }) => {
    const dashboard = new dashboardPage(page);
    await dashboard.clickMyInfo();
    await expect(dashboard.personalDetail).toBeVisible();
})