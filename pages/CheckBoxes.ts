import { Page, Locator, expect } from '@playwright/test';

export class myCheckBoxes {
    private readonly page: Page;
    private readonly checkboxes: Locator;
    private readonly checkbox1: Locator;
    private readonly checkbox2: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkboxes = page.locator('#checkboxes').getByRole('checkbox');
        this.checkbox1 = this.checkboxes.nth(0);
        this.checkbox2 = this.checkboxes.nth(1);
    }

    async verifyStatus() {
        await expect(this.checkbox1).not.toBeChecked();
        await expect(this.checkbox2).toBeChecked();
    }

    async checkFirstUncheckSecond() {
        await this.checkbox1.check();
        await this.checkbox2.uncheck();
    }

    async verifyToggledStatus() {
        await expect(this.checkbox1).toBeChecked();
        await expect(this.checkbox2).not.toBeChecked();
    }
}
