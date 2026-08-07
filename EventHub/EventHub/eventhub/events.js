import { basepage } from "./basepage";
import { expect } from '@playwright/test';

export class events extends basepage{
    constructor(page){
        super(page)
    }
    upcomingEventLogo = ".text-3xl.font-bold.text-gray-900" //ID
    searchEventsField = this.page.getByPlaceholder("Search events, venues…") //locator
    eventTextField1 = this.page.getByText("Hollywood Monsoon Night — Los Angeles") //locator
    eventTextField2 = this.page.getByText("World Tech Summit") // loactor
    bookNowButton = this.page.getByText("Book Now")

    async checkUpcomingEventLogo(){
        await expect(this.page.locator(this.upcomingEventLogo)).toBeVisible()
    }

    async searchEvents(eventname){
        await this.searchEventsField.fill(eventname); //locator can be used directly

    }
    async validateEventText(){
        await expect(this.eventTextField1).toBeVisible()
         await expect(this.eventTextField2).toBeVisible()
    }

    async booknowticket(){
       // Click Book Now and wait for navigation to the event booking page
       await Promise.all([
           this.page.waitForNavigation({ waitUntil: 'networkidle' }),
           this.bookNowButton.first().click()
       ])
      console.log('Navigated to:', this.page.url())

    }


}