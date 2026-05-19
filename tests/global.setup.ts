import { test as setup,expect } from '@playwright/test'
import { STORAGE_STATE } from '../playwright.config'

setup('Demoblaze valid login test', async({ page })=>{
    await page.goto('https://demoblaze.com')
        await page.getByRole('link', { name: 'Log in' }).click()
        page.waitForLoadState()
//        page.waitForTimeout(9000)
        await expect(page.locator('input#loginusername')).toBeVisible();
        await page.locator('#loginusername').fill('arunks')
        await page.locator('#loginpassword').fill('Test1234')
        await page.getByRole('button', { name: 'Log in' }).click()

        const user = page.locator('a#nameofuser')
        await expect(user).toHaveText('Welcome arunks')

        await page.context().storageState({ path: STORAGE_STATE})
})