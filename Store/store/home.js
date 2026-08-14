import { basepage } from "./basepage";

export class homepage extends basepage{
    constructor(page){
        super(page)
    }

    productstorelogo = '#nava'
    categoryLogo = "#cat"
    hometext = this.page.getByRole('link',{name:'Home'})
    productsCount= ".col-lg-4.col-md-6.mb-4"


    async productCountOnScreen(){
        return await this.page.locator(this.productsCount).count()
    }

    async selectProduct(item){
        const products= await this.page.locator(".card-title")
        const count = await products.count()
        for(let i =0;i<count;i++){
            const text = await products.nth(i).textContent()
            console.log(`Product ${i}: ${text}`);
            if(text.trim() === item){
                await products.nth(i).click()
                break;
            }
            
        }
       
    }


    
}