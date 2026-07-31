import { Basepage } from "./Basepage";

export class Payment extends Basepage{
    constructor(page){
        super(page)
    }
        NameOnCardField = '[data-qa="name-on-card"]'
        CardNumberField = '[data-qa="card-number"]'
        CVCField='[data-qa="cvc"]'
        expirationField='[data-qa="expiry-month"]'
        expireYearField = '[data-qa="expiry-year"]'
        payField = '[data-qa="pay-button"]'
        continue = '[data-qa="continue-button"]'


        async makePayment(cardName,number,cvc,date,year){
            await this.page.locator(this.NameOnCardField).fill(cardName)
            await this.page.locator(this.CardNumberField).fill(number)
            await this.page.locator(this.CVCField).fill(cvc)
            await this.page.locator(this.expirationField).fill(date)
            await this.page.locator(this.expireYearField).fill(year)
            await this.page.locator(this.payField).click()
        }
        
        async continueShopping(){
            await this.page.locator(this.continue).click()
        }
}