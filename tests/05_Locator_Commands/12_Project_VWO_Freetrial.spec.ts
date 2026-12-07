import {test, expect} from '@playwright/test';
test('Verify the error message in the wingify ', async ({page})=>{
    await page.goto("https://wingify.com/free-trial/",{
        referer: "https://www.google.com",
        waitUntil: 'load'
    });
    let inputbox = page.locator("//input[@id='free-trial-step1-email']");
    await inputbox.fill("abccd");
    await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox").check();
    await page.locator("[data-qa='free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox']").check();
    await page.locator("//button[@data-qa='page-su-submit']").first().click();
    let error_message_xpath_contains = page.locator("//div[text()='The email address you entered is incorrect.']");
    let error_message_text = await error_message_xpath_contains.textContent();
    console.log("Error message is : " + error_message_text);
    expect(error_message_text).toContain("The email address you entered is incorrect.");

});