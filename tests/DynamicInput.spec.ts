import {test} from '@playwright/test'
import { dynamicInput } from '../pages/InputPage';

test('Dynamic Controls',async({page})=>{

    let dynamic2=new dynamicInput(page)

    await page.goto('/dynamic_controls');
    await dynamic2.verifyInput()
    await dynamic2.verifyInput2()
    })