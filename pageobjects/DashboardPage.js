class DashboardPage {
    constructor(page) {
        this.page = page;   
        this.products = page.locator(".card-body");
        this.productName = page.locator(".card-body b");
        this.cartButton = page.locator("[routerlink*='cart']");
    }

    async searchProductAddCart(productName) {
    console.log(await this.productName.first().waitFor());
    console.log(await this.productName.first().textContent());
    console.log(await this.productName.nth(1).textContent());
    const allTitles = await this.productName.allTextContents();
    console.log(allTitles);
    const count = await this.products.count();
    console.log(count);

    for (let i = 0; i < count; i++) {
        if (await this.products.nth(i).locator("b").textContent() === productName) {
            //add product to cart
            await this.products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    }

    async navigateToCart() {
        await this.cartButton.click();
        await this.page.locator("div li").first().waitFor();
    }

}   



module.exports = {DashboardPage};