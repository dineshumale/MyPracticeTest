import { test, expect } from '@playwright/test';
import { Login } from '../pages/LoginPage';
import { env } from '../utils/env';

const invalidCases = [
    { name: 'invalid Username', user: 'invalidUser', pass: env.formPassword, error: 'Your username is invalid!' },
    { name: 'invalid password', user: env.formUsername, pass: 'testpass', error: 'Your password is invalid!' },
    { name: 'empty username', user: '', pass: env.formPassword, error: 'Your username is invalid!' },
];

test.describe('S-01-Using for loop', () => {

    let login: Login;

    test.beforeEach(async ({ page }) => {
        login = new Login(page);
        await page.goto('/login');
    });

    for (const data of invalidCases) {
        test(`login failed with ${data.name}`, async () => {
            await login.CombineLogin(data.user, data.pass);
            await login.open_Login();
            await expect(login.flashMessage).toContainText(data.error);
        });
    }
});
