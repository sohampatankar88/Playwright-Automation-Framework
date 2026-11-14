const { test: baseTest, expect } = require('@playwright/test');

const { LoginFlow } = require('../flows/LoginFlow');
const { DashboardFlow } = require('../flows/DashboardFlow');

const test = baseTest.extend({

    loginFlow: async ({ page }, use) => {
        const loginFlow = new LoginFlow(page);
        await use(loginFlow);
    },

    dashboardFlow: async ({ page }, use) => {
        const dashboardFlow = new DashboardFlow(page);
        await use(dashboardFlow);
    }

});

module.exports = { test, expect };