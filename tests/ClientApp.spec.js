
//const {test} = require('@playwright/test');
//const {expect} = require('../playwright.config');

/*********when require remove********** 
const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../pageobjects/LoginPage');
const {DashboardPage} = require('../pageobjects/DashboardPage');

test('second plywright test', async ({ browser }) => {
    const contex = await browser.newContext();
    const page = await contex.newPage();
    

    const firstName = page.locator("input#firstName");
    const lastName = page.locator("input#lastName");
    const email = page.locator("input#userEmail");
    const moBile = page.locator("input#userMobile");
    const dropDown = page.locator("[formcontrolname='occupation']");
    const genDer = page.locator("[value='Male']");
    const passWord = page.locator("[placeholder='Passsword']");
    const confirmPassword = page.locator("[placeholder='Confirm Passsword']");
    const checkBox = page.locator("[type='checkbox']");
    const subMit = page.locator("[type='submit']");
    const success = page.locator(".headcolor");
    const login = page.locator(".btn.btn-primary");
    const email2 = page.locator("#userEmail");
    const pass = page.locator("#userPassword");
    const sub = page.locator("#login");
    const cardTitles = page.locator(".card-body");

    await page.goto("https://rahulshettyacademy.com/client/#/auth/register");

    await firstName.fill("Soham");
    await lastName.fill("Patankar");
    await email.fill("soham.patankar101@xoriant.com");
    await moBile.fill("1234567891");
    await dropDown.selectOption({ label: "Engineer" });
    await genDer.check();
    await passWord.fill("Simple@1234#");
    await confirmPassword.fill("Simple@1234#");
    await checkBox.click();
    await subMit.click();
    await page.waitForLoadState("networkidle");
    console.log(await success.textContent());
    await expect(success).toContainText('Account');
    await login.click();
    await email2.fill("soham.patankar11@xoriant.com");
    await pass.fill("Simple@1234#");
    await sub.click();
    console.log(await cardTitles.first().textContent());

    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});

//E2E Flow of woo-commerrce application
test.only('third plywright test', async ({ browser }) => {
    const contex = await browser.newContext();
    const page = await contex.newPage();
    
    const productName = 'ZARA COAT 3';
    const loginEmail = "soham.patankar@xoriant.com";
    const password = "Simple@1234#";

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.validLogin(loginEmail, password);
    await loginPage.buttonClick();

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();   

    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    await expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();
    await page.locator("[placeholder='Select Country']").pressSequentially('ind');

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const dropDownoptions = await dropdown.locator("button").count();

    let country = "";
    for (let i = 0; i < dropDownoptions; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") {
            country = text;
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    await expect(page.locator(".user__name [type='text']").nth(0)).toHaveText(loginEmail)

    // CVV
    await page.locator(".field.small")
        .filter({ hasText: "CVV Code" })
        .locator("input")
        .fill("123");

    // Name on Card
    await page.locator(".field")
        .filter({ hasText: "Name on Card" })
        .locator("input")
        .fill("Soham Patankar");

    // Coupon
    await page.locator("input[name='coupon']").fill("rahulshettyacademy");
    await page.locator("button:has-text('Apply Coupon')").click();

    //order submit
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    const orderId = await page.locator("label[class='ng-star-inserted']").textContent();
    console.log(orderId);
    //console.log(await orderId.trim("|")[2]);

    //const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const id = orderId.split("|")[1].trim();
    console.log(id);

    await page.locator("button[routerlink*='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const orderIde = await rows.locator("th").nth(i).textContent();
        if (id === orderIde) {
            await rows.nth(i).locator("button").first().click();
            break;
        }

    }

    //verify order id on view page
    const oId = await page.locator(".col-text").textContent();
    await expect(id.includes(oId)).toBeTruthy();
    console.log("orderpage:" + oId);

    const billing = page.locator(".address").first();
    const delivery = page.locator(".address").last();

    // Billing Address
    await expect(billing).toContainText(loginEmail);
    await expect(billing).toContainText(`Country - ${country}`);

    // Delivery Address
    await expect(delivery).toContainText(loginEmail);
    await expect(delivery).toContainText(`Country - ${country}`);

console.log("last" + country); 

 //await page.pause();

 
});

*/