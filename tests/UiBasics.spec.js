const { test, expect } = require('@playwright/test');

test('Browser context playwright test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/", { waitUntil: 'domcontentloaded' });
    //get title - assertion
    console.log(await page.title());
    await userName.type("rahulshetty");
    await page.locator("[type= 'password']").type("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //type - fil
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    //console.log(await page.locator(".card-body a").nth(0).textContent());
    //console.log(await cardTitles.first().textContent());
    const allTitles = (await cardTitles.allTextContents());
    console.log(allTitles);
});

test.only('UI Controls', async ({ page }) => {
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userName = page.locator('#username');
const signIn = page.locator("#signInBtn");
//link variable
const documentLink =page.locator("[href*='documents-request']");
//dropdown
const dropdown = page.locator("select.form-control");
await dropdown.selectOption("consult");
//radiobutton
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();
//assertion
console.log(await page.locator(".radiotextsty").last().isChecked());
await expect(page.locator(".radiotextsty").last()).toBeChecked();

//checkbox
await page.locator("#terms").click();
await expect(page.locator("#terms")).toBeChecked();
//uncheck
await page.locator("#terms").uncheck();
expect(await page.locator("#terms").isChecked()).toBeFalsy();
await expect(documentLink).toHaveAttribute("class","blinkingText");


//await page.pause();

    //get title - assertion
    //console.log(await page.title());
    //await expect(page).toHaveTitle("Google")

    //child window
    test.only('Child windows hadl', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink =page.locator("[href*='documents-request']");
    documentLink.click();

});