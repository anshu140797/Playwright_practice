import { basepage } from "./basepage";

export class itempage extends basepage{
    constructor(page){
        super(page)
    }

    productname = '.name'
    addToCartButton = ".btn.btn-success.btn-lg"
    cartPageClick = "#cartur"

    async addToCart(){
        await this.page.locator(this.addToCartButton).click()
    }

    async clickOnCartPage(){
        await this.page.locator(this.cartPageClick).click()
    }

}