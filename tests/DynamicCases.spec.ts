import {test} from '@playwright/test'
import { Dynamic } from '../pages/DynamicControls'

test('Dynamic Controls',async({page})=>{

    let dynamic=new Dynamic(page)

    await page.goto('/dynamic_controls');
    await dynamic.verifyAddControl()
    await dynamic.verifyRemoveControl()
   

    }) 
  
