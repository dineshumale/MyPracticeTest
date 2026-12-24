import {test,expect} from '@playwright/test'
import { AddRemove } from '../pages/AddRemove'

test('Add remove cases',async({page})=>{

    await page.goto('/add_remove_elements/')
    let add=new AddRemove(page)
    await add.verifyAdd(5)
    await add.verifyDeleteButton(5)
    //await  expect(add.deleteAddedBtn).toHaveCount(5)
    await add.verifyDeleteElements(2)
    await expect(add.deleteBtns).toHaveCount(3)
})