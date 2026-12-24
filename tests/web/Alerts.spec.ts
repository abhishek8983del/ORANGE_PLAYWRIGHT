import { test, expect } from '@playwright/test'

test('Simple Dialog', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', dialog => {
        // console.log(dialog.type())
        expect(dialog.type()).toContain('alert')
        // console.log(dialog.message())
        expect(dialog.message()).toContain('I am an alert box')
        dialog.accept()
    })
    await page.locator('#alertBtn').click();
    
})

test('Confirmational Dialog', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', dialog => {
        // console.log(dialog.type())
        expect(dialog.type()).toContain('confirm')
        // console.log(dialog.message())
        expect(dialog.message()).toContain('Press a button')
        dialog.dismiss()
    })
    await page.locator('#confirmBtn').click();
    await expect(page.locator('#demo')).toHaveText('You pressed Cancel!');
    

})

test('Prompt Dialog', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', dialog => {
        // console.log(dialog.type())
        expect(dialog.type()).toContain('prompt')
        // console.log(dialog.message())
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter');

        dialog.accept('John')
    })
    await page.locator('#promptBtn').click();
    // const text:string=await page.locator('#demo').innerText();
    await expect(page.locator('#demo')).toHaveText('Hello John! How are you today?');
    

})

 