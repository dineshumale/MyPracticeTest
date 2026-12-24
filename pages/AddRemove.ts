import { Page, Locator, expect } from '@playwright/test'

export class AddRemove {
    readonly page: Page;
    private readonly addBtn: Locator;
     readonly deleteAddedBtn:Locator
     readonly deleteBtns:Locator;


    constructor(page: Page) {
        this.page = page;
        this.addBtn = page.locator('button[onclick="addElement()"]')
        this.deleteAddedBtn=page.locator('#elements').getByRole('button',{name:'Delete'})
        this.deleteBtns=page.locator('#elements button')

    }

    async verifyAdd(count: number) {
        //let count= await this.addremoveBtn.count()
        for (let i = 0; i < count; i++) {
            await this.addBtn.click()


        }
    }

    async verifyDeleteButton(expected:number)
    {
        await expect(this.deleteAddedBtn).toHaveCount(expected)
    }

    async verifyDeleteElements(count:number)
    {
        for(let i=0;i<count;i++)
        {

            await this.deleteBtns.first().click()
        }
        

    }


}