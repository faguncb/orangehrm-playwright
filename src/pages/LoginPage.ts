import { Page, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput = 'input[name="username"]';
  private readonly passwordInput = 'input[name="password"]';
  private readonly loginButton = 'button.orangehrm-login-button';
  private readonly alertError = '.oxd-alert--error .oxd-alert-content-text';

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(): Promise<void> {
    Logger.step('Navigate to login page');
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(this.page.locator(this.loginButton)).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    Logger.action(`Logging in as ${username}`);
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async expectInvalidCredentialsError(): Promise<void> {
    Logger.assert('Expect invalid credentials error');
    await expect(this.page.locator(this.alertError)).toHaveText('Invalid credentials');
  }
}

