import { test } from '@playwright/test';
import { myDropdown } from '../pages/Dropdown';

test.describe('IN-04-Dropdown', () => {

    test('Select Option 1 by label, then Option 2 by value', async ({ page }) => {
        const drop = new myDropdown(page);
        await page.goto('/dropdown');

        await drop.selectByLabel('Option 1');
        await drop.verifySelectedValue('1');

        await drop.selectByValue('2');
        await drop.verifySelectedValue('2');
    });
});
