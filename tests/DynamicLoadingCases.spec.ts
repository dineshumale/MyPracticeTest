import { test, expect } from '@playwright/test'
import { DynamicLoading } from '../pages/DynamicLoading'

test.describe('IN-07-DynamicLoading', () => {

    let dl: DynamicLoading

    test.beforeEach(async ({ page }) => {
        dl = new DynamicLoading(page)
        await page.goto('/dynamic_loading')
    })

    test('Example 1: hidden element becomes visible', async () => {
        await dl.open_element1()

        // Before Start: the element is already on the page, but hidden
        await expect(dl.finishText).toHaveCount(1)
        await expect(dl.finishText).toBeHidden()

        await dl.open_start()
        await dl.verifyHelloWorldVisible()
    })

    test('Example 2: element added after loading', async () => {
        await dl.open_element2()

        // Before Start: the element is not on the page at all
        await expect(dl.finishText).toHaveCount(0)

        await dl.open_start()
        await dl.verifyHelloWorldVisible()
    })
})
