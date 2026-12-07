//Task 1 : URL : https://katalon-demo-cura.herokuapp.com/ Click Make Appointment Fill Form and click Login
//username- JohnDoe  
//password- ThisisNotAPassword
//Verify Make Appointment is present on new page

import { test, expect, Locator } from '@playwright/test';
test('Verify the make appointment functionality', async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    let makeAppointmentButton: Locator = page.locator("#btn-make-appointment");
    await makeAppointmentButton.click();

    let usernameInput: Locator = page.locator("#txt-username");
    await usernameInput.fill("John Doe");
    let passwordInput: Locator = page.locator("#txt-password");
    await passwordInput.fill("ThisIsNotAPassword");
    const loginButton: Locator = page.locator("#btn-login");
    await loginButton.click();
    await page.waitForTimeout(3000);

    const makeAppointmentHeader: Locator = page.locator("h2");
    await expect(makeAppointmentHeader).toHaveText("Make Appointment");

});
