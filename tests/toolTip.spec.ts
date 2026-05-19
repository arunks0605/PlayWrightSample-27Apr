import {test, expect}  from '@playwright/test'

test('iFrame and tool tip test', async ({page}) => {
    await page.goto('https://jqueryui.com/tooltip/')
    const frameOne = page.frameLocator('.demo-frame')
    const ageInp = frameOne.locator('#age')
    await ageInp.hover()
    const toolTip = frameOne.getByRole('tooltip')
    console.log(await toolTip.textContent())
    expect(await toolTip.textContent()).toContain('We ask for your age only for statistical purpose')
})

test('Autocomplete Tests', async ({page})=>{
    const expText = 'JavaScript'
    await page.goto('https://jqueryui.com/autocomplete/')
    const frameOne = page.frameLocator('.demo-frame')
    const autoInp = frameOne.locator('#tags')
    await autoInp.fill('as')
    const suggestList = frameOne.locator('ul#ui-id-1 li')
    await page.waitForTimeout(9000)
    expect(suggestList).toHaveCount(4)
    const suggestCount = await suggestList.count()
    console.log('suggest list count: ', suggestCount)

    for (let i=0; i<suggestCount; i++) {
        const suggestText = await suggestList.nth(i).textContent()
        if(suggestText?.trim() === expText) {
            await suggestList.nth(i).click()
            break
        }
    }
 //   await expect(autoInp).toHaveValue(expText)
    await expect(autoInp).toHaveText(expText) 
}) 