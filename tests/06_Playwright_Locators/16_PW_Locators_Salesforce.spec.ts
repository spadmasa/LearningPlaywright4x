import {test, expect} from "@playwright/test";
test("Verify the error message in the salesforce login ", async({ page})=>{
    await page.goto("https://login.salesforce.com/?login=1");
    let username = page.getByRole('textbox', { name: 'Username' });
    await username.fill("souj");
    await page.getByRole('button', { name: 'Log In', exact: true }).click();
    

});