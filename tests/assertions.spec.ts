import {test,expect} from '@playwright/test'

test ('Assertion test', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com')
    await expect(page).toHaveURL(/blogspot/)
    await expect(page).toHaveTitle(/Testing/)
    await expect(page).not.toHaveTitle(/Playwright/)

    await expect.soft(page.locator('h6')).toBeVisible()
    const pageHeader = page.locator('h1')
    await expect(pageHeader).toBeVisible()
    console.log('Page header text', await pageHeader.textContent())
    await expect(pageHeader).toContainText('Automation Testing Practice')

})