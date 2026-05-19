import { chromium, test, expect } from "@playwright/test";

test('Launch context test', async({page})=>{
    const browser = await chromium.launch({
        headless: false
    })

    const contextOne = await browser.newContext()
    const pageOne = await contextOne.newPage()
    await pageOne.setViewportSize({width: 800, height: 720})
    await page.waitForTimeout(9000)
    await page.goto('https://jqueryui.com/autocomplete/')
    contextOne.close()

    const contextTwo = await browser.newContext()
    const pageTwo = await contextTwo.newPage()
    await pageTwo.setViewportSize({width: 1080, height: 820})
    await page.waitForTimeout(9000)
    await page.goto('https://testautomationpractice.blogspot.com')
    contextTwo.close()

    const contextThree = await browser.newContext()
    const pageThree = await contextThree.newPage()
    await pageThree.setViewportSize({width: 800, height: 500})
   // await page.waitForTimeout(9000)
    await page.goto('https://jqueryui.com/tooltip/')
    contextThree.close()



})