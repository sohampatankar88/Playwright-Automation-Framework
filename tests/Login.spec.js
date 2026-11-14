
const { test, expect } = require('../fixtures/testFixtures');

/*
//we added fixtures so removed below 2 lines of code and added above one line
const { test, expect } = require('@playwright/test');
const { LoginFlow } = require('../flows/LoginFlow');
*/

//Read data from json file
//const dataset = JSON.parse(JSON.stringify(require("../testdata/ClientAppPO.test-data.json")));

/*
//Read data fron excel file
const { ExcelReader } = require("../utils/ExcelReader");
const dataset = ExcelReader.getData("LoginData")[0];   // for CSV Read
*/

// Read credentials from .env file
const dataset = {

 baseURL: process.env.ENV === 'UAT'
        ? process.env.UAT_BASE_URL
        : process.env.QA_BASE_URL,

username: process.env.APP_USERNAME,
password: process.env.APP_PASSWORD
}


// Login Test
test('@web Verify user can login successfully', async ({ page, loginFlow }) => {
    
    /*
    // craeated fixture thats the reasion we have removed below 3 lines of code
    // Create a new isolated browser context
    const context = await browser.newContext();

    // Open a new browser page
    const page = await context.newPage();

    // Create Login Flow object
    const loginFlow = new LoginFlow(page);

    */
   
    // Perform Login
    await loginFlow.login(dataset.baseURL, dataset.username, dataset.password);
 //await loginFlow.login(dataset.baseURL, dataset.username, dataset.password);    // for JSON Read


    // Verify Login Successful
    await expect(page).toHaveURL(/dashboard/);

    //console.log(dataset);

});
