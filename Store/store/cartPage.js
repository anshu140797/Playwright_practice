import { basepage } from "./basepage";
import { expect } from "@playwright/test";

export class cartPage extends basepage{
    constructor(page){
        super(page)
    }

    productTitle = "tbody tr td:nth-child(2)"
    deleteButton = "tbody tr td:nth-child(4)"
    productsLogo = this.page.getByText("Products")
    placeOrderButton = ".btn.btn-success"
    placeOrderBox = "#orderModalLabel"
    namefield = "#name"
    countryField = "#country"
    cityField = "#city"
    cardField = "#card"
    purchaseButton = this.page.getByText("Purchase")
    thankYouText = this.page.getByText("Thank you for your purchase!")
    confirmButtonOK = ".confirm"


    async validateProduct(selecteditem){
        await this.page.locator('tbody tr').first().waitFor()
        const productsname = await this.page.locator(this.productTitle).allTextContents()
        console.log(productsname)

        await expect(productsname).toContain(selecteditem)
    }

    async validateDelete(){
        await this.page.locator(this.deleteButton).isVisible()
    }

    async validateProductLogo(){
        return await this.productsLogo.textContent()
    }

    async clickPlaceOrder(){
        await this.page.locator(this.placeOrderButton).click()
    }

    async fillPlaceOrderDetails(name,country,city,card){
        await this.page.locator(this.namefield).fill(name)
        await this.page.locator(this.countryField).fill(country)
        await this.page.locator(this.cityField).fill(city)
        await this.page.locator(this.cardField).fill(card)
        await this.purchaseButton.click()

    }

    async confirmButton(){
        await this.page.locator(this.confirmButtonOK).click()

    }








}