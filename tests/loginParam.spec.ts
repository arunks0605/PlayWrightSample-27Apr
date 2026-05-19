import { expect} from '@playwright/test'
import {test} from './paramData.spec'
import {users} from '../testData/users.json'


test('login tests', async({page})=>{
  await page.goto('https://saucedemo.com/')
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="title"]').click();
  await expect(page.locator('[data-test="title"]')).toBeVisible();
})

const usernames = ['standard_user', 'visual_user']
for (const username of usernames) {
    test(`Valid login for ${username}`, async({page})=>{
        await page.goto('https://saucedemo.com/')
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill(username);
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await page.locator('[data-test="title"]').click();
        await expect(page.locator('[data-test="title"]')).toBeVisible();
})
}

test('Parameterize project - valid login', async({page, username})=>{
        await page.goto('https://saucedemo.com/')
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill(username);
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await page.locator('[data-test="title"]').click();
        await expect(page.locator('[data-test="title"]')).toBeVisible();
})

users.forEach((user, index)=> {
    test(`Login into app with ${user.username}`, async({page})=>{
        await page.goto('https://saucedemo.com/')
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill(user.username);
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await page.locator('[data-test="title"]').click();
        await expect(page.locator('[data-test="title"]')).toBeVisible();
})
})