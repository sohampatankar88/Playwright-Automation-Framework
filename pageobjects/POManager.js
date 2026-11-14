
const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./DashboardPage');
const { Cartpage } = require('./Cartpage');
const { CheckoutPage } = require('./CheckoutPage');
const { ConfirmationPage } = require('./ConfirmationPage');
const { OrdersHistoryPage } = require('./OrdersHistoryPage');
const { OrderSummaryPage } = require('./OrderSummaryPage');

class POManager {

    constructor(page) {
        this.page = page
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new Cartpage(this.page);
        this.checkoutPage = new CheckoutPage(this.page);
        this.confirmationPage = new ConfirmationPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
        this.orderSummaryPage = new OrderSummaryPage(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getcartPage() {
        return this.cartPage;
    }

    getcheckoutPage() {
        return this.checkoutPage;
    }

    getconfirmationPage() {
        return this.confirmationPage;
    }

    getordersHistoryPage() {
        return this.ordersHistoryPage;
    }

    getorderSummaryPage() {
        return this.orderSummaryPage;
    }

}
module.exports = { POManager };
