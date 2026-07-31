import { Basepage } from "./Basepage";

export class Login extends Basepage{
    constructor(page){
        super(page)
    }
    emailField = '[data-qa="login-email"]'
    passwordField = '[data-qa="login-password"]'
    LoginField = '[data-qa="login-button"]'

    async loginWebsite(email,password){
        await this.page.locator(this.emailField).fill(email)
        await this.page.locator(this.passwordField).fill(password)
        await this.page.locator(this.LoginField).click()


    }
}