class LoginPage{

    // login page object - handles login page element and actions
constructor(page){
this.page = page;
 this.userEmail = page.locator("#userEmail");
 this.userPassword = page.locator("#userPassword");
 this.loginButton = page.locator("#login");    
}


async goto(baseURL){
    await this.page.goto(baseURL);
}

 async enterUsername(username) {
        await this.userEmail.fill(username);
    }

    async enterPassword(password) {
        await this.userPassword.fill(password);
    }

async buttonClick(){
await this.loginButton.click();
await this.page.waitForLoadState('networkidle');
}


}

module.exports = {LoginPage};