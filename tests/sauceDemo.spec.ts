import { test, expect, Page } from '@playwright/test';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
interface LoginCredentials {
  username: string;
  password: string;
}

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────
const BASE_URL = 'https://www.saucedemo.com';
const INVENTORY_URL = `${BASE_URL}/inventory.html`;
const PASSWORD = 'secret_sauce';

const SELECTORS = {
  username: '#user-name',
  password: '#password',
  loginButton: '#login-button',
  errorMessage: '[data-test="error"]',
  errorCloseButton: '.error-button',
  pageTitle: '.title',
  burgerMenu: '#react-burger-menu-btn',
  logoutLink: '#logout_sidebar_link',
} as const;

// ─────────────────────────────────────────────
// Helper: Login action
// ─────────────────────────────────────────────
async function login(page: Page, credentials: LoginCredentials): Promise<void> {
  await page.locator(SELECTORS.username).fill(credentials.username);
  await page.locator(SELECTORS.password).fill(credentials.password);
  await page.locator(SELECTORS.loginButton).click();
}

// ─────────────────────────────────────────────
// Helper: Assert successful login
// ─────────────────────────────────────────────
async function assertLoginSuccess(page: Page, timeout?: number): Promise<void> {
  await expect(page).toHaveURL(INVENTORY_URL, { timeout });
  await expect(page.locator(SELECTORS.pageTitle)).toHaveText('Products');
}

// ─────────────────────────────────────────────
// Helper: Assert error message
// ─────────────────────────────────────────────
async function assertErrorMessage(page: Page, expectedText: string): Promise<void> {
  const error = page.locator(SELECTORS.errorMessage);
  await expect(error).toBeVisible();
  await expect(error).toContainText(expectedText);
}

// ─────────────────────────────────────────────
// Setup: Navigate to login page before each test
// ─────────────────────────────────────────────
test.beforeEach(async ({ page }: { page: Page }) => {
  await page.goto(BASE_URL);
  await expect(page).toHaveTitle('Swag Labs');
});

// ─────────────────────────────────────────────
// 1. Successful Login
// ─────────────────────────────────────────────
test('TC01 - Successful login with standard_user', async ({ page }: { page: Page }) => {
  await login(page, { username: 'standard_user', password: PASSWORD });
  await assertLoginSuccess(page);
  console.log('✅ TC01 Passed: Standard user logged in successfully');
});

// ─────────────────────────────────────────────
// 2. Locked Out User
// ─────────────────────────────────────────────
test('TC02 - Locked out user sees error message', async ({ page }: { page: Page }) => {
  await login(page, { username: 'locked_out_user', password: PASSWORD });
  await assertErrorMessage(page, 'Sorry, this user has been locked out');
  console.log('✅ TC02 Passed: Locked out user error displayed');
});

// ─────────────────────────────────────────────
// 3. Invalid Username
// ─────────────────────────────────────────────
test('TC03 - Invalid username shows error', async ({ page }: { page: Page }) => {
  await login(page, { username: 'invalid_user', password: PASSWORD });
  await assertErrorMessage(page, 'Username and password do not match');
  console.log('✅ TC03 Passed: Invalid username error displayed');
});

// ─────────────────────────────────────────────
// 4. Invalid Password
// ─────────────────────────────────────────────
test('TC04 - Invalid password shows error', async ({ page }: { page: Page }) => {
  await login(page, { username: 'standard_user', password: 'wrong_password' });
  await assertErrorMessage(page, 'Username and password do not match');
  console.log('✅ TC04 Passed: Invalid password error displayed');
});

// ─────────────────────────────────────────────
// 5. Empty Username
// ─────────────────────────────────────────────
test('TC05 - Empty username shows error', async ({ page }: { page: Page }) => {
  await page.locator(SELECTORS.password).fill(PASSWORD);
  await page.locator(SELECTORS.loginButton).click();
  await assertErrorMessage(page, 'Username is required');
  console.log('✅ TC05 Passed: Empty username error displayed');
});

// ─────────────────────────────────────────────
// 6. Empty Password
// ─────────────────────────────────────────────
test('TC06 - Empty password shows error', async ({ page }: { page: Page }) => {
  await page.locator(SELECTORS.username).fill('standard_user');
  await page.locator(SELECTORS.loginButton).click();
  await assertErrorMessage(page, 'Password is required');
  console.log('✅ TC06 Passed: Empty password error displayed');
});

// ─────────────────────────────────────────────
// 7. Both Fields Empty
// ─────────────────────────────────────────────
test('TC07 - Both fields empty shows error', async ({ page }: { page: Page }) => {
  await page.locator(SELECTORS.loginButton).click();
  await assertErrorMessage(page, 'Username is required');
  console.log('✅ TC07 Passed: Both fields empty error displayed');
});

// ─────────────────────────────────────────────
// 8. Problem User Login
// ─────────────────────────────────────────────
test('TC08 - Problem user can log in', async ({ page }: { page: Page }) => {
  await login(page, { username: 'problem_user', password: PASSWORD });
  await assertLoginSuccess(page);
  console.log('✅ TC08 Passed: Problem user logged in successfully');
});

// ─────────────────────────────────────────────
// 9. Performance Glitch User Login
// ─────────────────────────────────────────────
test('TC09 - Performance glitch user logs in (with extended timeout)', async ({ page }: { page: Page }) => {
  await login(page, { username: 'performance_glitch_user', password: PASSWORD });
  await assertLoginSuccess(page, 10000);
  console.log('✅ TC09 Passed: Performance glitch user logged in successfully');
});

// ─────────────────────────────────────────────
// 10. Successful Logout after Login
// ─────────────────────────────────────────────
test('TC10 - User can log out after login', async ({ page }: { page: Page }) => {
  await login(page, { username: 'standard_user', password: PASSWORD });
  await expect(page).toHaveURL(INVENTORY_URL);

  await page.locator(SELECTORS.burgerMenu).click();
  await page.locator(SELECTORS.logoutLink).click();

  await expect(page).toHaveURL(`${BASE_URL}/`);
  await expect(page.locator(SELECTORS.loginButton)).toBeVisible();
  console.log('✅ TC10 Passed: User logged out successfully');
});

// ─────────────────────────────────────────────
// 11. Error Message Dismissed on Close
// ─────────────────────────────────────────────
test('TC11 - Error message can be dismissed', async ({ page }: { page: Page }) => {
  await page.locator(SELECTORS.loginButton).click();

  const error = page.locator(SELECTORS.errorMessage);
  await expect(error).toBeVisible();

  await page.locator(SELECTORS.errorCloseButton).click();
  await expect(error).not.toBeVisible();
  console.log('✅ TC11 Passed: Error message dismissed successfully');
});

// ─────────────────────────────────────────────
// 12. Password Field Masked
// ─────────────────────────────────────────────
test('TC12 - Password field is masked (type=password)', async ({ page }: { page: Page }) => {
  const passwordField = page.locator(SELECTORS.password);
  await expect(passwordField).toHaveAttribute('type', 'password');
  console.log('✅ TC12 Passed: Password field is correctly masked');
});