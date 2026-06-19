import {Locator, Page} from "@playwright/test";

export class dashboardPage {
    readonly page: Page;
    readonly admin: Locator;
    readonly add: Locator;
    readonly info: Locator;
    readonly personalDetail: Locator;



    constructor(page: Page) {
        this.page = page;
        this.admin = page.locator("//ul[@class = 'oxd-main-menu']/li[1]");
        this.add = page.getByText(" Add ");
        this.info = page.getByText("My Info");
        this.personalDetail = page.locator("//a[text() = 'Personal Details']");
    }

    async clickAdmin() {
        await this.admin.click();
    }

    async clickAdd() {
        await this.add.click();
    }

    async clickMyInfo() {
        await this.info.click();
    }
}