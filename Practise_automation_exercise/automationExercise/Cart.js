import { Basepage } from "./Basepage";

export class Cart extends Basepage{
    constructor(page){
        super(page)
    }
     itemName = ".cart_description h4  a"
     checkoutField = ".btn-default.check_out"
     


    async productDescriotion(){
return (await this.page.locator(this.itemName).first().textContent());

    }

    async proceedToCheckout(){
        await this.page.locator(this.checkoutField).click()
    }

}