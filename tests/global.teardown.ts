import {test, expect} from '@playwright/test'

test.beforeEach(async ({page})=>{
    await page.goto('https://www.demoblaze.com')
})

test ('logout from demoblaze', async({page})=>{
    await page.waitForTimeout(10000)

    const logoutlink = page.getByRole('link', {name: 'Log out'})
    await expect(logoutlink).toBeVisible()
    await logoutlink.click()
    await page.waitForTimeout(5000)
})