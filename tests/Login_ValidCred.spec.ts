import { test, expect } from '@playwright/test';
import { Login } from '../pages/LoginPage';
import { env } from '../utils/env';

test.describe('IN-01 test cases', () => {

    let login: Login;

    test.beforeEach(async ({ page }) => {
        login = new Login(page);
        await page.goto('/login');
    });

    test('Valid Login test', async ({ page }) => {
        await login.CombineLogin(env.formUsername, env.formPassword);
        await login.open_Login();
        await expect(page.locator('h2')).toContainText('Secure Area');
        const msg = await page.locator('.subheader').textContent();
        console.log(`text shown after successful login: ${msg}`);
    });

    test('Invalid UserName', async () => {
        await login.CombineLogin('invalidUser', env.formPassword);
        await login.open_Login();
        await expect(login.flashMessage).toContainText('Your username is invalid!');
    });

    test('Invalid Password', async () => {
        await login.CombineLogin(env.formUsername, 'testpass');
        await login.open_Login();
        await expect(login.flashMessage).toContainText('Your password is invalid!');
    });

    test('IN-01 logout after login', async ({ page }) => {
        await login.CombineLogin(env.formUsername, env.formPassword);
        await login.open_Login();
        await login.Verify_Logout();
        await expect(page).toHaveURL('/login');
    });
});
