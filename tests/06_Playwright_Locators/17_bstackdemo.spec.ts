import{test,expect}from'@playwright/test';
test('bstackdemo test',async({page})=>{
    await page.goto('https://bstackdemo.com/signin');
    await expect(page).toHaveTitle(/StackDemo/);
      await page.locator('div').filter({ hasText: /^Select Username$/ }).nth(1).click();
  await page.getByText('demouser', { exact: true }).click();
  await page.getByText('Select Password').click();
  await page.getByText('testingisfun99', { exact: true }).click();
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.waitForTimeout(3000);
  await page.locator('[id="1"]').getByText('Add to cart').click();

  await page.getByText('Checkout').click();
    await page.getByLabel('First Name').fill('John');
    await page.getByLabel('Last Name').fill('Doe');
    await page.getByLabel('Address').fill('123 Main Street');
    await page.getByLabel('State/Province').fill('California');
    await page.getByLabel('Postal Code').fill('12345');
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.waitForTimeout(3000);
    const confirmationMessage = await page.locator("#confirmation-message");
    await expect(confirmationMessage).toHaveText('Your Order has been successfully placed.');


});
