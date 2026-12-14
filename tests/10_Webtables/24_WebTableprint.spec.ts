import { test, expect, Locator } from '@playwright/test';
test("Print name, role , emailid in webtable", async({page}) => {

    let searchName : string = "Luca Greco"

    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable")
    let emailid : string | null = ""
    let name : string | null  = ""
    let role : string | null = ""
    let count : number = 0
    let isRecordExist : boolean = false
    let tableRecords : Locator = page.locator("table[id='employees-table'] tr")
    let nextPage : Locator = page.locator("#next-page")

    do {
        count = await  tableRecords.filter({hasText : searchName }).count()
        if(count === 0) {
         await nextPage.isEnabled() ? await nextPage.click() : isRecordExist = true
        } else {
            isRecordExist = true
        }
     } while(!isRecordExist)

    if(count > 0) {
        emailid = await tableRecords.filter({hasText : searchName }).locator("td[data-col='email']").textContent()
        name = await tableRecords.filter({hasText : searchName }).locator("td[data-col='name']").textContent()
        role = await tableRecords.filter({hasText : searchName }).locator("td[data-col='role']").textContent()
    }

    console.log("Name : ", name)
    console.log("Email : ", emailid)
    console.log("Role : ", role)
});