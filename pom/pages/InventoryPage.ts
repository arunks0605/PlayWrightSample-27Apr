import { Page, Locator, expect } from '@playwright/test';
import { InventoryLocators } from '../locators/InventoryLocators';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly burgerMenuButton: Locator;
  readonly logoutLink: Locator;

  static readonly URL = 'https://www.saucedemo.com/inventory.html';

  constructor(page: Page) {
    this.page             = page;
    this.pageTitle        = page.locator(InventoryLocators.pageTitle);
    this.burgerMenuButton = page.locator(InventoryLocators.burgerMenuButton);
    this.logoutLink       = page.locator(InventoryLocators.logoutLink);
  }

  async openMenu(): Promise<void> {
    await this.burgerMenuButton.click();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async assertPageLoaded(timeout?: number): Promise<void> {
    await expect(this.page).toHaveURL(InventoryPage.URL, { timeout });
    await expect(this.pageTitle).toHaveText('Products');
  }
}