import { Basepage } from "./Basepage";

export class checkout extends Basepage{
    constructor(page){
        super(page)
    }

 placeOrdr = ".btn.btn-default.check_out"

     async clickOnPlaceOrder(){
         await this.page.locator(this.placeOrdr).click();

    }
}
