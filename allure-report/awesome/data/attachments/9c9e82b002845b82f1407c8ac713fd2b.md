# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoBlazelogin.spec.ts >> Valid login
- Location: tests\demoBlazelogin.spec.ts:5:9

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import { expect} from '@playwright/test'
  2  | import {test} from './assignparamData.spec'
  3  | import {phones} from '../testData/demoblaze.json'
  4  | 
  5  |     test ('Valid login',async ({ page})=>{
  6  |         await page.goto('https://demoblaze.com')
  7  |         await page.getByRole('link', { name: 'Log in' }).click()
> 8  |         page.waitForTimeout(9000)
     |              ^ Error: page.waitForTimeout: Test ended.
  9  |         await expect(page.locator('input#loginusername')).toBeVisible();
  10 |         await page.locator('#loginusername').fill('arunks')
  11 |         await page.locator('#loginpassword').fill('Test1234')
  12 |         await page.getByRole('button', { name: 'Log in' }).click()
  13 | 
  14 |         const user = page.locator('a#nameofuser')
  15 |         await expect(user).toHaveText('Welcome arunks')
  16 | 
  17 |     })  
  18 | 
```