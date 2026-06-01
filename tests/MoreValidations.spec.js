const { test, expect } = require('@playwright/test');

test("Popup validations", async ({ page }) => {

    // Open URL
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // Verify textbox is visible
    await expect(
        page.locator("#displayed-text")
    ).toBeVisible();

    // Click Hide button
    await page.locator("#hide-textbox").click();

    // Verify textbox is hidden
    await expect(
        page.locator("#displayed-text")
    ).toBeHidden();

    // Pause execution for debugging
    await page.pause();

    // Handle popup dialog
    page.on('dialog', dialog => dialog.accept());

    // Click confirm button
    await page.locator("#confirmbtn").click();

    // Hover on mouse hover button
    await page.locator("#mousehover").hover();

    // Switch to iframe
    const framesPage = page.frameLocator("#courses-iframe");

    // Click lifetime access link inside iframe
    await framesPage
        .locator("li a[href*='lifetime-access']:visible")
        .click();

    // Get text from iframe
    const textCheck = await framesPage
        .locator(".text h2")
        .textContent();

    // Print second word from text
    console.log(textCheck.split(" ")[1]);

});