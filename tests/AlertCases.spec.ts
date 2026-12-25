import {test,expect} from '@playwright/test'
import { AlertsTest } from '../pages/Alerts'

test.describe('IN-08-JavaScript alerts',()=>{

    let alrts:AlertsTest;

    test.beforeEach(async({page})=>{
        alrts=new AlertsTest(page)
        await page.goto('/javascript_alerts')
    })

    test('Simple Alert',async({page})=>{

        const message=await alrts.openJS_Alert()
        expect(message).toBe('I am a JS Alert')
        await expect(alrts.res).toHaveText('You successfully clicked an alert')

    })

    test('Confirm Alert-accept',async({page})=>{

        const message=await alrts.openJS_Confirm(true)
        expect(message).toBe('I am a JS Confirm')
        await expect(alrts.res).toHaveText('You clicked: Ok')

    })

    test('confirm alert -dismiss',async({page})=>{

        const message=await alrts.openJS_Confirm(false)
        
         await expect(alrts.res).toHaveText('You clicked: Cancel')
    })

     test('Prompt Alert',async({page})=>{

        await alrts.open_jsPrompt('Dinesh')
        await expect(alrts.res).toHaveText('You entered: Dinesh')

    })
})