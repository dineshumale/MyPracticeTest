import { Page, Locator } from '@playwright/test';

export class Login {
    private readonly page: Page;
    private readonly userName: Locator;
    private readonly password: Locator;
    private readonly loginBtn: Locator;
    readonly flashMessage: Locator;
    private readonly logoutBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = page.locator('#username');
        this.password = page.locator('#password');
        this.loginBtn = page.locator('button[type="submit"]');
        this.flashMessage = page.locator('#flash');
        this.logoutBtn = page.locator('a[href="/logout"]');
    }

    async CombineLogin(username: string, password: string) {
        await this.userName.fill(username);
        await this.password.fill(password);
    }

    async open_Login() {
        await this.loginBtn.click();
    }

    async Verify_Logout() {
        await this.logoutBtn.click();
    }
}
