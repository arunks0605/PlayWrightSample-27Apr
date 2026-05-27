import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { USERS, ERROR_MESSAGES } from '../data/testData';

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.assertPageLoaded();
});

// TC01 - Successful login
test('TC01 - Successful login with standard_user', async ({ page }) => {
  const loginPage     = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(USERS.standard.username, USERS.standard.password);
  await inventoryPage.assertPageLoaded();

  console.log('TC01 Passed');
});

// TC02 - Locked out user
test('TC02 - Locked out user sees error message', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
  await loginPage.assertErrorVisible(ERROR_MESSAGES.lockedOut);

  console.log('TC02 Passed');
});

// TC03 - Invalid username
test('TC03 - Invalid username shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login(USERS.invalid.username, USERS.invalid.password);
  await loginPage.assertErrorVisible(ERROR_MESSAGES.invalidCredentials);

  console.log('TC03 Passed');
});

// TC04 - Invalid password
test('TC04 - Invalid password shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login(USERS.wrongPassword.username, USERS.wrongPassword.password);
  await loginPage.assertErrorVisible(ERROR_MESSAGES.invalidCredentials);

  console.log('TC04 Passed');
});

// TC05 - Empty username
test('TC05 - Empty username shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.fillPassword(USERS.standard.password);
  await loginPage.clickLogin();
  await loginPage.assertErrorVisible(ERROR_MESSAGES.usernameRequired);

  console.log('TC05 Passed');
});

// TC06 - Empty password
test('TC06 - Empty password shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.fillUsername(USERS.standard.username);
  await loginPage.clickLogin();
  await loginPage.assertErrorVisible(ERROR_MESSAGES.passwordRequired);

  console.log('TC06 Passed');
});

// TC07 - Both fields empty
test('TC07 - Both fields empty shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.clickLogin();
  await loginPage.assertErrorVisible(ERROR_MESSAGES.usernameRequired);

  console.log('TC07 Passed');
});

// TC08 - Problem user
test('TC08 - Problem user can log in', async ({ page }) => {
  const loginPage     = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(USERS.problem.username, USERS.problem.password);
  await inventoryPage.assertPageLoaded();

  console.log('TC08 Passed');
});

// TC09 - Performance glitch user
test('TC09 - Performance glitch user logs in', async ({ page }) => {
  const loginPage     = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(USERS.performanceGlitch.username, USERS.performanceGlitch.password);
  await inventoryPage.assertPageLoaded(10000);

  console.log('TC09 Passed');
});

// TC10 - Logout
test('TC10 - User can log out after login', async ({ page }) => {
  const loginPage     = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.login(USERS.standard.username, USERS.standard.password);
  await inventoryPage.assertPageLoaded();
  await inventoryPage.logout();
  await loginPage.assertPageLoaded();
  await expect(page).toHaveURL(LoginPage.URL);

  console.log('TC10 Passed');
});

// TC11 - Dismiss error
test('TC11 - Error message can be dismissed', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.clickLogin();
  await loginPage.assertErrorVisible(ERROR_MESSAGES.usernameRequired);
  await loginPage.dismissError();
  await loginPage.assertErrorDismissed();

  console.log('TC11 Passed');
});

// TC12 - Password masked
test('TC12 - Password field is masked', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.assertPasswordMasked();

  console.log('TC12 Passed');
});