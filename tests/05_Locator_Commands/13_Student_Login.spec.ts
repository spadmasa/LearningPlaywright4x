//Task1 : Navigate to URL: https://app.thetestingacademy.com/playwright/multiple_element_filter Fill Email Address and Password and click on Login to Practice Account Identify the elements using CSS selector.
import { test, expect, Locator } from '@playwright/test';
test('Verify the login functionality with valid credentials', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    let emailInput: Locator = page.locator("#email");
    await emailInput.fill("soujanya.padmasali@gmail.com");
    let passwordInput: Locator = page.locator("#password");
    await passwordInput.fill("Soujanya@123");
    let loginButton: Locator = page.locator("button[class='login-btn']");
    await loginButton.click();
    await page.waitForTimeout(3000);
});
