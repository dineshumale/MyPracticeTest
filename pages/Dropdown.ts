import { Page, Locator, expect } from '@playwright/test';

export class myDropdown {
    private readonly page: Page;
    private readonly dropdownlist: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dropdownlist = page.locator('#dropdown');
    }

    async selectByLabel(label: string) {
        await this.dropdownlist.selectOption({ label });
    }

    async selectByValue(value: string) {
        await this.dropdownlist.selectOption({ value });
    }

    async verifySelectedValue(value: string) {
        await expect(this.dropdownlist).toHaveValue(value);
    }
}
