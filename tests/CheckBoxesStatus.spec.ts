import { test } from '@playwright/test';
import { myCheckBoxes } from '../pages/CheckBoxes';

test.describe('IN-03-CheckBoxes', () => {

    let check: myCheckBoxes;

    test.beforeEach(async ({ page }) => {
        check = new myCheckBoxes(page);
        await page.goto('/checkboxes');
    });

    test('Default state: checkbox1 unchecked, checkbox2 checked', async () => {
        await check.verifyStatus();
    });

    test('Check checkbox1 and uncheck checkbox2', async () => {
        await check.checkFirstUncheckSecond();
        await check.verifyToggledStatus();
    });
});
