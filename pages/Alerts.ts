import {Page,Locator} from '@playwright/test'

export class AlertsTest
{
    private readonly page:Page;
    private readonly jsAlert:Locator;
    private readonly jsConfirm:Locator;
     readonly res:Locator
     private readonly jsPrompt:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.jsAlert=page.getByRole('button',{name:'Click for JS Alert'})
        this.jsConfirm=page.getByRole('button',{name:'Click for JS Confirm'})
        this.res=page.locator("#result")
        this.jsPrompt=page.getByRole('button',{name:'Click for JS Prompt'})

    }

    async openJS_Alert()
    {
        let message=''
        this.page.once('dialog',async(dialog)=>{
            message=dialog.message()
            await dialog.accept()
            
        })
        await this.jsAlert.click()
        return message;
    }

        async openJS_Confirm(accept:boolean)
    {
        let message=''
        this.page.once('dialog',async(dialog)=>{
            message=dialog.message()
            if(accept)
            {
                await dialog.accept()
            }
            else
            {
                await dialog.dismiss()
            }

         
        })
                await this.jsConfirm.click()
                return message;
    }

    async open_jsPrompt(mytest:string)
    {
        let message=''

         this.page.once('dialog',async(dialog)=>{
            message=dialog.message()
            await dialog.accept(mytest)
        })
        await this.jsPrompt.click();
        return message;

    }
}