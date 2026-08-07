export class basepage{
    constructor(page){
        this.page = page
    }

    async navigate(url){
        await this.page.goto(url)
    }

    async waitForPageLoad(){
        await this.page.waitForLoadState()
    }
}