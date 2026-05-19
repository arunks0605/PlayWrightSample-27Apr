import { test, expect} from '@playwright/test'

test.describe('Popup window test', ()=>{

    test.beforeEach(async ({ page})=>{
        await page.goto('https://testautomationpractice.blogspot.com')
    })

    test('Double click Test', async({ page })=>{
        await page.getByRole('button', { name: 'Copy Text' }).dblclick()
        await expect(page.locator('#field2')).toHaveValue('Hello World!')
        await page.locator('#field2').click({button: 'right'})
    })

      test('Move to element and click test', async({ page })=>{
        await page.getByRole('button', { name: 'Point Me' }).hover()
        await page.getByRole('link', { name: 'Laptops' }).click()
      })

      test('Scroll to element test', async({ page })=>{
        await page.mouse.wheel(0, 1200)
        await page.waitForTimeout(2000)
      })


       test('Drag and Drop', async({ page })=>{

            const source = page.locator('#draggable');
            const target = page.locator('#droppable');

            // Perform the drag and drop
            await source.dragTo(target);
      })

      


})