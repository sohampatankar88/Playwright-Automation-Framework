const { LoginPage } = require("../pageobjects/LoginPage");
const { logger } = require("../utils/Logger");

class LoginFlow {

    constructor(page) {

        this.loginPage = new LoginPage(page);
    }
    async login(baseURL, username, password) {

         try {
        logger.info("Login process started");

        logger.info("Opening application URL");
        await this.loginPage.goto(baseURL);

        logger.info("Entering username");
        await this.loginPage.enterUsername(username);

        logger.info("Entering password");
        await this.loginPage.enterPassword(password);

        logger.info("Clicking on Login button");
        await this.loginPage.buttonClick();

        logger.info("Login process completed successfully");
         
        } catch (error) {
           logger.error(`Login failed: ${error.message}`);
            throw error;
         }
    }
}

module.exports = { LoginFlow };