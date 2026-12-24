import {Page,Locator, expect} from '@playwright/test'
export class dynamicInput
{
    private readonly page:Page;
    private readonly inputExample:Locator
    private readonly enableBtn:Locator
    private readonly showMsg:Locator

    constructor(page:Page)
    {
        this.page=page;
        this.inputExample=page.locator("#input-example")
        this.enableBtn=this.inputExample.getByRole('button')
        this.showMsg=page.locator("#message")

    }

    async verifyInput()
    {
        await this.enableBtn.click()
        await expect(this.showMsg).toHaveText("It's enabled!")
        await expect(this.enableBtn).toHaveText('Disable')
    }

    async verifyInput2()
    {
        await this.enableBtn.click()
        await expect(this.showMsg).toHaveText("It's disabled!")
        await expect(this.enableBtn).toHaveText('Enable')
    } 
}