import { Page, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export class DashboardPage {
  private readonly page: Page;
  private readonly breadcrumbModule = 'header .oxd-topbar-header-breadcrumb-module';
  private readonly userDropdown = 'span.oxd-userdropdown-tab';
  private readonly logoutLink = 'a[href="/web/index.php/auth/logout"]';

  constructor(page: Page) {
    this.page = page;
  }

  async expectLoaded(): Promise<void> {
    Logger.assert('Verify dashboard is loaded');
    await expect(this.page.locator(this.breadcrumbModule)).toHaveText('Dashboard');
  }

  async logout(): Promise<void> {
    Logger.action('Logging out');
    await this.page.click(this.userDropdown);
    await this.page.click(this.logoutLink);
  }
}

