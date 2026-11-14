
class TestHelper {

    // Generate a unique random email
    static generateRandomEmail() {

        const timestamp = Date.now();
        const randomNumber = Math.floor(Math.random() * 10000);

        return `soham${timestamp}${randomNumber}@testmail.com`;
    }

    // Generate random test data
    static generateRandomTestData() {

        return {
            firstName: `Test${Math.floor(Math.random() * 10000)}`,
            lastName: `User${Math.floor(Math.random() * 10000)}`,
            email: this.generateRandomEmail(),
            password: 'Test@12345'
        };

    }

}

module.exports = { TestHelper };
