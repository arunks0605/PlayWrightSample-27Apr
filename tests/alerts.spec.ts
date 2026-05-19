import {test, expect} from '@playwright/test'

test.describe('Various alert tests', ()=>{
    test.beforeEach(async ({page})=> {
        await page.goto('https://testautomationpractice.blogspot.com')
    })

    test('Simple alert test', async({ page })=>{

        page.on('dialog', async(alertBox) =>{
            const alertText = alertBox.message()
            expect(alertText).toBe('I am an alert box!')
            await alertBox.accept()
        })

        await page.getByRole('button', {name: 'Simple alert'}).click()

    })

    test('Simple prompt test', async({ page })=>{

        page.on('dialog', async(PromptAlert) =>{
            const alertText = PromptAlert.message()
            expect(alertText).toBe('Please enter your name:')
            await PromptAlert.accept("Tom")

            const promptAlert = page.getByTestId('demo')
            expect(alertText).toBe('Hello Tom! How are you today?')
        })

        await page.getByRole('button', { name: 'Prompt Alert' }).click()

    })
})