import { Basepage} from "./Basepage";

export class Product extends Basepage{
    constructor(page){
        super(page)
    }

    productpage = 'a[href="/products"]'
    productList = '.single-products'
    productname = '.productinfo p'
    addToCart = '.product-overlay .add-to-cart'
    viewcart='a[href="/view_cart"]'




    async selectProductsIcon(){
        await this.page.locator(this.productpage).click();
    }

    async selectProduct(productByName){
        
        const productNumber = await this.page.locator(this.productList).count()
        console.log(productNumber)
        const productNamenumber = await this.page.locator(this.productname).count()
        console.log(productNamenumber)

        for(let i=1;i<productNumber;i++){
        //  const productActualName = await this.page.locator(this.productList).nth(i).locator(this.productname).innerText()
        //  console.log(productActualName)
        const productCard = this.page.locator(this.productList).nth(i);
        const productActualName = await productCard.locator(this.productname).innerText();
        console.log(productActualName)

         if(productActualName==productByName){

            //hover to make overlay
            await productCard.hover();

            await productCard.locator(this.addToCart).click();

            break;
         }
        }
    }
    async isAddedVisible(){
        return await this.page.locator('h4.modal-title').innerText()
    }

    async clickonCart(){
        await this.page.getByText('View Cart').click()
    }

}