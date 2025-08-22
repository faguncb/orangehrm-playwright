import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { Logger } from '../utils/logger';

const VALID_USERNAME = process.env.ORANGEHRM_USERNAME || 'Admin';
const VALID_PASSWORD = process.env.ORANGEHRM_PASSWORD || 'admin123';

test.describe('OrangeHRM Login', () => {
  test('Valid login then logout', async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.navigateTo();
    await login.login(VALID_USERNAME, VALID_PASSWORD);
    await dashboard.expectLoaded();

    await dashboard.logout();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  });

  test('Invalid login shows error', async ({ page }) => {
    const login = new LoginPage(page);

    await login.navigateTo();
    await login.login('wrongUser', 'wrongPass');
    await login.expectInvalidCredentialsError();
  });
});

