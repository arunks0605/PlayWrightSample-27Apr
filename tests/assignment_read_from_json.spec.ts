import { expect} from '@playwright/test'
import {test} from './assignparamData.spec'
import {phones} from '../testData/demoblaze.json'

test.describe('Assignment test', ()=>{

    test.beforeEach(async ({ page})=>{
        await page.goto('https://demoblaze.com')
        await page.getByRole('link', { name: 'Log in' }).click()
        page.waitForTimeout(9000)
        await expect(page.locator('input#loginusername')).toBeVisible();
        await page.locator('#loginusername').fill('arunks')
        await page.locator('#loginpassword').fill('Test1234')
        await page.getByRole('button', { name: 'Log in' }).click()

        const user = page.locator('a#nameofuser')
        await expect(user).toHaveText('Welcome arunks')

    })  

    phones.forEach((phones, index)=> {

        test(`Login into app and add to cart`, async({ page })=>{      

        await expect(page.locator('#tbodyid')).toBeVisible();

      //  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click()
        await page.getByRole('link', { name: `${phones.phone_samusung}` }).click()

        await expect(page.locator('div.description.description-tabs')).toBeVisible();

        await page.getByRole('link', { name: 'Add to cart' }).click()

        page.on('dialog', async(PromptAlert) =>{
            const alertText = PromptAlert.message()
            expect(alertText).toBe('Product added.')
            await PromptAlert.accept()
        })

        await page.getByRole('link', { name: 'Home (current)' }).click()

        await expect(page.locator('#tbodyid')).toBeVisible();

     //   await page.getByRole('link', { name: 'Nokia lumia' }).click()
        await page.getByRole('link', { name: `${phones.phone_nokia}` }).click()


        await expect(page.locator('div.description.description-tabs')).toBeVisible();

        await page.getByRole('link', { name: 'Add to cart' }).click()

        page.on('dialog', async(PromptAlert) =>{
            const alertText = PromptAlert.message()
            expect(alertText).toBe('Product added.')
            await PromptAlert.accept()
        })

        await page.getByRole('link', { name: 'Home (current)' }).click()

        await expect(page.locator('#tbodyid')).toBeVisible();

     //   await page.getByRole('link', { name: 'Nexus' }).click()
        await page.getByRole('link', { name: `${phones.phone_nexus}` }).click()

        await expect(page.locator('div.description.description-tabs')).toBeVisible();

        await page.getByRole('link', { name: 'Add to cart' }).click()

        page.on('dialog', async(PromptAlert) =>{
            const alertText = PromptAlert.message()
            expect(alertText).toBe('Product added.')
            await PromptAlert.accept()
        })

        await page.getByRole('link', { name: 'Home (current)' }).click()

        await expect(page.locator('#tbodyid')).toBeVisible();

        await page.getByRole('link', { name: 'Cart' }).click()

        await page.waitForTimeout(9000);

        await page.locator('tr.success', { hasText: `${phones.phone_nexus}` }).locator('a:text("Delete")').click();

//        await page.getByRole('link', { name: 'Delete' }).nth(2).click()
  
    })
})

    
})
