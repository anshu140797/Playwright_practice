import { basepage } from "./basepage";

export class login extends basepage{
    constructor(page){
        super(page)
    }

    emailfield = "#email" //ID
    passwordfield = "#password" //ID
    loginbutton = "#login-btn" //ID

   async loginIntoEventHub(email,password){
   await this.page.locator(this.emailfield).fill(email)
   await this.page.locator(this.passwordfield).fill(password)
   await this.page.locator(this.loginbutton).click()


   }


}