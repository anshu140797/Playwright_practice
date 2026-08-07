import { expect } from "@playwright/test";
import { basepage } from "./basepage";
import { link } from "node:fs";

export class home extends basepage{
    constructor(page){
        super(page)
    }
     
    eventHubText = ".text-lg.font-bold.text-gray-900"
    homeText="#nav-home"
    browseEvent = this.page.getByRole('link',{name: /Browse Events/}).nth(1)

    

    async validateEventHub(){
        await expect (this.page.locator(this.eventHubText)).toBeVisible();
        await expect (this.page.locator(this.homeText)).toBeVisible()
    }

    async clickBrowseEvent(){
        //console.log(await this.page.locator(this.browseEvent).count())
        await this.browseEvent.click()
    }
}