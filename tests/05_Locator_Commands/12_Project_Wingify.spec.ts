//Task1 : https://wingify.com/free-trial/ enter business email, click on start free trial button, capture the error message and verify.

import {test,  expect, Locator} from '@playwright/test';
test('Verify the error message in the wingify free trial ', async ({page})=>{
    await page.goto("https://wingify.com/free-trial/");
    let businessEmailInput:Locator = page.locator("#free-trial-step1-email");
    await businessEmailInput.fill("abc@gmail.com");
    let gdprCheckBoxInput:Locator = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
    await gdprCheckBoxInput.check();
    let termsCheckBoxInput:Locator = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
    await termsCheckBoxInput.check();
    let startFreeTrialInput:Locator = page.getByRole('button', {name: 'Create a Free Trial Account'});
    await startFreeTrialInput.click();
    await page.waitForTimeout(3000);
    const errorElement = page.locator('.invalid-reason').first();
    await expect(errorElement).toContainText("gmail.com doesn't look like a business domain. Please use your business email.");
});
