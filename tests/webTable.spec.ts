import {test, expect} from '@playwright/test'

test.describe('dropdown test', ()=>{
    test.beforeEach(async ({page}) =>{
        await page.goto('https://the-internet.herokuapp.com/tables')
    })

    test('Getting number of rows and columns test', async ({ page }) => {
        const tableRows = await page.locator('table#table1 tbody tr').all()
        console.log('No of rows.....'+tableRows.length)
        tableRows.forEach(async (rows) =>{
            console.log('No of columns.....', await rows.locator('td').count())
        })
    })

    test('To get data from row', async ({ page }) => {
        const table1 = page.locator('table#table1 tbody')
        const firstRow = await table1.locator('tr').nth(1).allTextContents()
        firstRow.forEach ((txt)=> {
            console.log(txt)
        })
    })

    test('To get details of a user', async ({ page }) => {
        const table1 = page.locator('table#table1 tbody')
        const rowData = table1.getByRole('row', {name: 'Jason'})
        const txts = await rowData.evaluateAll( cols => 
            cols.map(element => element.textContent));
        console.log('All column values....',txts)    
        })
    })