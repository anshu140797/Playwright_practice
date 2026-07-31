export class Basepage{
    constructor(page){
        this.page = page;
    }

    async navigate(url){
        await this.page.goto(url)
    }

    async waitForPageLoad(){
        await this.page.waitForLoadState('load')
    }
}
