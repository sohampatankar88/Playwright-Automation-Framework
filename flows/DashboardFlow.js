const {DashboardPage} = require('../pageobjects/DashboardPage');
const {logger} = require('../utils/Logger');

class DashboardFlow {

    constructor(page) {
        this.dashboardPage = new DashboardPage(page);
    }

async searchProductAddCart(productName) {

  try {
    logger.info("Dashboard process started");
    logger.info("Search product and add to cart");
    await this.dashboardPage.searchProductAddCart(productName);
    logger.info("Product searched and added to cart successfully");

    } catch (error) {
        {
           logger.error(`Dashboard process failed: ${error.message}`);
            throw error;
         }
}
}
}

module.exports = { DashboardFlow };