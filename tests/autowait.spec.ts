import {test, expect} from '@playwright/test'

test.describe('dropdown test', ()=>{
    test.beforeEach(async ({page}) =>{
     //   await page.goto('http://uitestingplayground.com/ajax')
    })

    test('auto waut test', async ({ page }) => {
        await page.goto('http://uitestingplayground.com/ajax')
        await page.locator('#ajaxButton').click()
        const textEle = page.locator('.bg-success')
        const textMsg = await textEle.textContent()
        expect(await textEle.textContent()).toContain('Data loaded with AJAX get request.')
        await page.waitForTimeout(2000)
        })
    })

     test('waiting for network response', async ({ page }) => {
        await page.goto('http://uitestingplayground.com/')
        await page.getByRole('link', {name: 'Load Delay'}).click()
        page.waitForLoadState('documentloaded')
        await page.getByRole('button').click()
        })
