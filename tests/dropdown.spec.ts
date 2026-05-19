import {test, expect} from '@playwright/test'

test.describe('dropdown test', ()=>{
    test.beforeEach(async ({page}) =>{
        await page.goto('https://testautomationpractice.blogspot.com')
    })

    test('Single select dropdown test', async ({ page }) => {
     const singleSel = page.locator('#country')
     singleSel.scrollIntoViewIfNeeded()
    // await singleSel.selectOption({index: 9})
    // await page.waitForTimeout(9000)
    // expect(await singleSel.inputValue()).toBe('india')

    // //using call back and checking the option
    // await page.selectOption('#country', {label: 'Germany'}).then((dropdownValue)=>{

    //     expect(dropdownValue).toEqual(['germany'])

    // })
    })


    // test('Multi dropdown test', async ({ page }) => {
    //  const mulSel = page.locator('#animals')
    //  singleSel.scrollIntoViewIfNeeded()
    //  await mulSel
    //  [{label: 'Cheetah'},
    //   {index: 4},
    //   {value: 'lion'}  
    //  ]).then
    // })

})
