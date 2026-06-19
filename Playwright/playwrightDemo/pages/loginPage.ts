import {Locator, Page} from "@playwright/test"

export class loginPage{
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly submit: Locator;
    readonly invalidText: Locator;



    constructor(page: Page) {
        this.page = page;
        this.username = page.locator("//input[@placeholder='Username']");
        this.password = page.locator("//input[@placeholder='Password']");
        this.submit = page.locator("//button[@type='submit']");
        this.invalidText = page.getByText('Invalid credentials');
    }

    async enterUsername(username: string) {
        await this.username.fill(username);
    }

    async enterPassword(password: string) {
        await this.password.fill(password);
    }

    async clickLogin() {
        await this.submit.click();
    }
}