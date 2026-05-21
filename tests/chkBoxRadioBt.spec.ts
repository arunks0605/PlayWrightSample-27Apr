import {test, expect} from '@playwright/test'

test.use (
    {
        screenshot: 'on',
        trace: 'on'

    }
)
test.describe.configure({mode: 'parallel'})
test.describe('Checkbox and radio button test', ()=>{
 //   test.describe.configure({retries:2})
    test.beforeEach(async ({page}) =>{
        await page.goto('https://testautomationpractice.blogspot.com/')
    })

    test.fail('sample checkbox test',{annotation: {
    type: 'issue',
    description: 'Producing flaky results, want to retry'
}}, async ({ page }) => {
    await page.getByRole('checkbox', {name: 'Sunday'}).check()
    const mondayCheckBox = page.getByRole('checkbox', {name: 'Monday'})
    await mondayCheckBox.check()

    await page.getByRole('checkbox', {name: 'Tuesday'}).check()
    await expect(mondayCheckBox).toBeChecked()
    await mondayCheckBox.check()
    await mondayCheckBox.uncheck()
 //   await expect(mondayCheckBox).not.toBeChecked()

})

//test('sample radio button test',{tag: '@RegressionTest'}, async ({ page }) => {
test.only('sample radio button test phase1', async ({ page }) => {    
  const gender = page.getByLabel('Male', {exact: true})
  await expect(gender).not.toBeChecked()
  await gender.check()
  await expect(gender).toBeChecked()
})

})

