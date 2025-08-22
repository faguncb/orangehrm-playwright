
import { test } from '@playwright/test';
import { expect } from '@playwright/test';

test('OrangeHRM_2025-08-22', async ({ page, context }) => {
  
    // Navigate to URL
    await page.goto('https://opensource-demo.orangehrmlive.com/', { waitUntil: 'domcontentloaded' });

    // Fill input field
    await page.fill('input[name="username"]', 'Admin');

    // Fill input field
    await page.fill('input[name":"password"]', 'admin123');

    // Fill input field
    await page.fill('input[name="password"]', 'admin123');

    // Click element
    await page.click('button.orangehrm-login-button');

    // Click element
    await page.click('span.oxd-userdropdown-tab');

    // Click element
    await page.click('a[href="/web/index.php/auth/logout"]');

    // Fill input field
    await page.fill('input[name="username"]', 'Admin_bad');

    // Fill input field
    await page.fill('input[name="password"]', 'wrongpass');

    // Click element
    await page.click('button.orangehrm-login-button');
});