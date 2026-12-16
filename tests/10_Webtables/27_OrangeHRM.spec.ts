import { test, Page, expect, Locator } from '@playwright/test';

function randomAlphaName(length: number): string {
    const letters = "abcdefghijklmnopqrstuvwxyz"
    let result = ""
    for (let index = 0; index < length; index++) {
        result += letters.charAt(Math.floor(Math.random() * letters.length))
    }
    return result
}
test("Add Employee", async ({page}) => {

    let inputFirstName : string = randomAlphaName(5)
    let inputMiddleName : string = randomAlphaName(5)
    let inputLastName : string = randomAlphaName(5)
    let fullName = `${inputFirstName} ${inputLastName} ${inputMiddleName}`
    await page.goto("https://opensource-demo.orangehrmlive.com/")

    let username : Locator = page.getByRole("textbox", {name : "Username", exact : true})
    let password : Locator = page.getByRole("textbox", {name : "Password", exact : true})
    let login : Locator = page.getByRole("button", {name : "Login"})
    let menuItem : Locator = page.getByRole("listitem").filter({hasText : /PIM/})
    let add : Locator = page.getByRole("button", {name : "Add"})
    let firstName : Locator = page.getByRole("textbox", {name : "First Name", exact : true})
    let middleName : Locator = page.getByRole("textbox", {name : "Middle Name", exact : true})
    let lastName : Locator = page.getByRole("textbox", {name : "Last Name", exact : true})
    let employeeId : Locator = page.locator("//label[text()='Employee Id']/../..//input")
    let save : Locator = page.getByRole("button", {name : "Save"})
    let contactDetails : Locator = page.getByRole('link', { name: 'Contact Details' })
    let searchBox : Locator = page.locator("//label[text()='Employee Name']/../..//input")
    let displayed_value : Locator = page.getByRole("option", {name : fullName})
    let search : Locator = page.getByRole("button", {name : "Search", exact : true})

    let yesDelete : Locator = page.getByText("Yes, Delete")

    await username.fill("Admin")
    await password.fill("admin123")
    await login.click()

    await menuItem.click()
    await add.click()

    await firstName.fill(inputFirstName)
    await lastName.fill(inputMiddleName)
    await middleName.fill(inputLastName)
    let empid_value = await employeeId.inputValue()
    await save.click()
    await page.waitForLoadState("load")
    await contactDetails.waitFor({state : "visible"})


    await menuItem.click()    
    await searchBox.fill(fullName)
    await displayed_value.first().click()
    await search.click()

    console.log(`Full Name : ${fullName}`)
    console.log(`Employee Id : ${empid_value}`)
    

    let entireRow : Locator = page.getByRole("row")
                                    .filter({hasText : empid_value})
    await entireRow.waitFor({state : "visible"})
    let checkbox : Locator = entireRow.locator("i[class*='oxd-checkbox-input-icon']")
    let deletIcon : Locator = entireRow.locator("//i[contains(@class, 'bi-trash')]/parent::button")
    
    await checkbox.check()
    await deletIcon.click()
    await yesDelete.click()
});

