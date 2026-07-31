import { Basepage } from "./Basepage";

export class Signup extends Basepage{
    constructor(page){
        super(page)
    }

       nameField = '[data-qa="signup-name"]'
       emailField ='[data-qa="signup-email"]'
       signupButton = '[data-qa="signup-button"]'

        async signup1(name,email){
        await this.page.locator(this.nameField).fill(name)
        await this.page.locator(this.emailField).fill(email)
        await this.page.locator(this.signupButton).click()
      }
}