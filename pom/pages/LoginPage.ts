import { Page, Locator, expect } from '@playwright/test';
import { LoginLocators } from '../locators/LoginLocators';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorCloseButton: Locator;

  static readonly URL = 'https://www.saucedemo.com';

  constructor(page: Page) {
    this.page             = page;
    this.usernameInput    = page.locator(LoginLocators.usernameInput);
    this.passwordInput    = page.locator(LoginLocators.passwordInput);
    this.loginButton      = page.locator(LoginLocators.loginButton);
    this.errorMessage     = page.locator(LoginLocators.errorMessage);
    this.errorCloseButton = page.locator(LoginLocators.errorCloseButton);
  }

  async goto(): Promise<void> {
    await this.page.goto(LoginPage.URL);
  }

  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async dismissError(): Promise<void> {
    await this.errorCloseButton.click();
  }

  async assertPageLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle('Swag Labs');
    await expect(this.loginButton).toBeVisible();
  }

  async assertErrorVisible(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }

  async assertErrorDismissed(): Promise<void> {
    await expect(this.errorMessage).not.toBeVisible();
  }

  async assertPasswordMasked(): Promise<void> {
    await expect(this.passwordInput).toHaveAttribute('type', 'password');
  }
}