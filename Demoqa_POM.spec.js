import {test,expect} from '@playwright/test';

test('locators demo',async ({page})=>{

    await page.goto('https://demoqa.com/automation-practice-form')
    await page.getByRole('textbox',{name:'First Name'}).fill('Dilini')
    await page.getByRole('textbox',{name:'Last Name'}).fill('Hanshika');
    await page.getByPlaceholder('name@example.com').fill('dilini@example.com');
    await page.getByText('Female',{exact:true}).click();
    await page.getByPlaceholder('Mobile Number').fill('0715555555');
    await page.getByLabel('Date of Birth').click();
    await page.getByText('Select State').click();
    const listbox = page.locator('[id^="react-select"]');
    await listbox.getByText('NCR',{exact:true}).click();
})


