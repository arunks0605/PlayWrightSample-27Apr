import {test, expect} from '@playwright/test'

test.use (
    {
        screenshot: 'on',
        trace: 'off'

    }
)

test('sample locator test', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com');
    const pwLink = page.getByRole('link', { name: 'PlaywrightPractice' })
    pwLink.click
    await expect(page).toHaveTitle(/PlaywrightPractice/)

    const inptBox = page.getByRole('textbox', { name: 'Enter Name' })
    expect(await inptBox.inputValue()).toBe('TestUser')

})

test('Locators using filters', async( {page} )=>{
    await page.goto('https://demoblaze.com');
    await page.waitForTimeout(10000)
    
    await expect(page.getByRole('heading', {name: 'Samsung galaxy s6'})).toBeVisible()
    const itemsLink = page.locator('.card-block a')
    const itemsCount = await itemsLink.count()
    expect(itemsCount).toBe(9)

    await expect(itemsLink).toHaveCount(9)
    console.log('Getting the text of all the items: ',await itemsLink.allInnerTexts())

    for (let i=0; i<=itemsCount; i++) {
        const itemText = await itemsLink.nth(i).textContent()
        console.log('Item Text: ',itemText)
        if(itemText?.trim() === 'Samsung galaxy s6') {
            await itemsLink.nth(i).click()
            break
        }
    }

    await page.waitForTimeout(2000)

    //Method 2: To get all text and  select an item
    // const texts = await itemsLink.evaluateAll(list =>
    //     list.map(item => item.textContent)
    // )

    // console.log('All texts: ',texts)
    // await itemsLink.nth(0).click()
    // await page.waitForTimeout(2000)

    //Method 3: Using filter to select and item
    await itemsLink.filter ({ hasText: 'Samsung galaxy s6'}).click()
    await page.waitForTimeout(2000)

    await expect(page.getByRole('heading', {name: 'Samsung galaxy s6'})).toBeVisible()

})