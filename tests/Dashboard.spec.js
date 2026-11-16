
const { test, expect } = require('../fixtures/testFixtures');

/* implimented custom page fixtures thats the reasion we have removed below 3 lines of code
const {test, expect} = require('@playwright/test');
const {DashboardFlow} = require('../flows/DashboardFlow');
const {LoginFlow} = require('../flows/LoginFlow');
*/

/*
//Read data from json file
const dataset = JSON.parse(JSON.stringify(require("../testdata/ClientAppPO.test-data.json")));
*/

// Read credentials from .env file
const dataset = {

 baseURL: process.env.ENV === 'UAT'
        ? process.env.UAT_BASE_URL
        : process.env.QA_BASE_URL,

username: process.env.APP_USERNAME,
password: process.env.APP_PASSWORD
}



test('@verify user can search product and add to cart', async ({ page, loginFlow, dashboardFlow }) => {
   // const context = await browser.newContext();
   // const page = await context.newPage();

//const loginFlow = new LoginFlow(page);
    await loginFlow.login(dataset.baseURL, dataset.username, dataset.password);
    await expect(page).toHaveURL(/dashboard/);

    //const dashboardFlow = new DashboardFlow(page);
    await dashboardFlow.searchProductAddCart(dataset.productName);
   // console.log(dataset);
    //await page.pause();
});
