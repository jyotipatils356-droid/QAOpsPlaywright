const { test, expect } = require('@playwright/test');

test('Screenshot & Visual comparison', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // verify visible
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'partialScreenshot.png'});

    // take full page screenshot
    await page.screenshot({
        path: 'screenshot.png',
        fullPage: true
    });

    // hide textbox
    await page.locator("#hide-textbox").click();

    // verify hidden
    await expect(page.locator("#displayed-text")).toBeHidden();

});

//screenshot //store // screenshot
test.only('visual', async ({ page }) => {

    await page.goto("https://www.flightaware.com/");

    await expect(page).toHaveScreenshot('landing.png');

});