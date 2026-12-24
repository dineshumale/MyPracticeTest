import { Page, Locator, expect } from '@playwright/test'

export class Dynamic {
    readonly page: Page;
    readonly checkboxForm: Locator;
    readonly toggleBtn: Locator;
    readonly checkbox: Locator;
    readonly showMsg: Locator;
    readonly inputExample:Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkboxForm = page.locator("#checkbox-example")
        this.toggleBtn = this.checkboxForm.getByRole('button')
        this.showMsg = page.locator("#message")
        this.checkbox = page.locator("#checkbox")
        this.inputExample=page.locator("#input-example")

    }

    async verifyAddControl() {
        await this.toggleBtn.click()
        await expect(this.checkbox).toBeHidden()
        await expect(this.showMsg).toContainText("It's gone!")
        await expect(this.toggleBtn).toHaveText('Add')

    }

    async verifyRemoveControl() {
        await this.toggleBtn.click()
        await expect(this.checkbox).toBeVisible()
        await expect(this.showMsg).toContainText("It's back!")
        await expect(this.toggleBtn).toHaveText('Remove')

    }

    async verifyInput()
    {
        
    }

    
}