const { test, expect } = require('@playwright/test');

test('@Web Client App login', async ({ page }) => {

    // Test data
    const email = "anshika@gmail.com";
    const productName = 'ZARA COAT 3';

    // All products
    const products = page.locator(".card-body");

    // Open application
    await page.goto("https://rahulshettyacademy.com/client");

    // Login
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();

    // Wait for page load
    await page.waitForLoadState('networkidle');

    // Wait for products
    await page.locator(".card-body b").first().waitFor();

    // Print all product titles
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    // Product count
    const count = await products.count();

    // Add specific product to cart
    for (let i = 0; i < count; ++i) {

        if (await products.nth(i).locator("b").textContent() === productName) {

            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    // Open cart
    await page.locator("[routerlink*='cart']").click();

    // Wait for cart items
    await page.locator("div li").first().waitFor();

    // Verify product visible in cart
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();

    expect(bool).toBeTruthy();

    // Checkout
    await page.locator("text=Checkout").click();

    // Enter country
    await page.locator("[placeholder*='Country']")
        .pressSequentially("ind", { delay: 150 });

    // Dropdown
    const dropdown = page.locator(".ta-results");

    await dropdown.waitFor();

    // Dropdown count
    const optionsCount = await dropdown.locator("button").count();

    // Select India
    for (let i = 0; i < optionsCount; ++i) {

        const text = await dropdown.locator("button").nth(i).textContent();

        if (text.trim() === "India") {

            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    // Verify email
    await expect(
        page.locator(".user__name [type='text']").first()
    ).toHaveText(email);

    // Place order
    await page.locator(".action__submit").click();

    // Verify success message
    await expect(page.locator(".hero-primary"))
        .toHaveText(" Thankyou for the order. ");

    // Get order ID
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted")
        .textContent();

    console.log(orderId);

    // Open orders page
    await page.locator("button[routerlink*='myorders']").click();

    // Wait for table
    await page.locator("tbody").waitFor();

    // All rows
    const rows = page.locator("tbody tr");

    // Find matching order
    for (let i = 0; i < await rows.count(); ++i) {

        const rowOrderId = await rows.nth(i).locator("th").textContent();

        if (orderId && rowOrderId && orderId.includes(rowOrderId)) {

            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    // Verify order details
    const orderIdDetails = await page.locator(".col-text").textContent();

    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});

test.only('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
 
    //locator(css)

 
});