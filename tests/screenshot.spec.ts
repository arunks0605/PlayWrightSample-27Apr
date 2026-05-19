import {test, expect} from '@playwright/test'

test.describe('screenshot tests', ()=>{
    test.beforeEach(async ({page})=> {
        await page.goto('https://testautomationpractice.blogspot.com')
    })

    test('sample screenshot test', async({ page })=>{

        await page.screenshot({ path: './screenshots/fullpage.png', fullPage: true})
        await page.screenshot({ path: './screenshots/viewpage.png'})
        await page.locator('#colors').screenshot({ path: './screenshots/element.png'})

    })

    test.use({
        locale: 'en-US',
        permissions: ['geolocation'],
        geolocation: {longitude: -81.515755, latitude: 27.664827, accuracy: 100},
    })

    test('Geolocation test', async( {page}) => {
        await page.goto('https://my-location.org')
        await page.waitForTimeout(5000)
        await expect(page.locator('#address')).toContainText('FL 33825, United States')
    })

})