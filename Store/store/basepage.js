export class basepage{
    constructor(page){
        this.page= page
    }
    async navigate(url){
        await this.page.goto(url)
    }
    async timeload(){
        await this.page.waitForLoadState()
    }
}