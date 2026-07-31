import { Basepage } from "./Basepage";

export class Home extends Basepage{
    constructor(page){
        super(page)
    }

    loginIcon = 'a[href="/login"]'

    async clickLogin(){
        
console.log(
    await this.page.locator('a[href="/login"]').count()
)
        await this.page.locator(this.loginIcon).click()
    }


}