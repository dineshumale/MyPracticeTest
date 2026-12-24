import { Page, Locator, expect } from '@playwright/test'
export class DynamicLoading {
    readonly page: Page;
    private readonly element1: Locator
    readonly startBtn: Locator
    readonly finishText: Locator;
    private readonly element2: Locator

    constructor(page: Page) {
        this.page = page;
        this.element1 = page.getByRole('link', { name: 'Example 1: Element on page that is hidden' })
        this.startBtn = page.locator('#start button')
        this.finishText = page.locator("#finish h4")
        this.element2 = page.getByRole('link', { name: 'Example 2: Element rendered after the fact' })
    }

    async open_element1() {
        await this.element1.click()
    }

    async open_element2() {
        await this.element2.click()
    }

    async open_start() {
        await this.startBtn.click()
    }

    // The loader takes about 5 seconds, so allow 10 seconds instead of the default 5.
    async verifyHelloWorldVisible() {
        await expect(this.finishText).toBeVisible({ timeout: 10_000 })
        await expect(this.finishText).toHaveText('Hello World!')
    }
}
