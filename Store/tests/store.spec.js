import {test,expect} from "@playwright/test"
import { pageObjectManager } from "../store/pageObjectManager"
import { acceptDailog } from "../utils/dailogUtil"
import testData from "../testData/storeData.json"

test('store' , async({page})=>{

const pom = new pageObjectManager(page)

//base
await pom.home.navigate(testData.url)
await pom.home.timeload()

//home
await expect(page.locator(pom.home.productstorelogo)).toBeVisible()
await expect(page.locator(pom.home.categoryLogo)).toBeVisible()
const categoryLogoPrint = await page.locator(pom.home.categoryLogo).textContent()
console.log(categoryLogoPrint)

await expect(page).toHaveTitle(testData.pageTitle)
await expect(pom.home.hometext).toBeVisible()
console.log(await (pom.home.hometext).textContent());


await page.waitForSelector(pom.home.productsCount);
// const prodNum = await (page.locator(home.productsCount).count())
// console.log(prodNum)
//console.log(await home.productCountOnScreen())

await pom.home.selectProduct(testData.productName)
await expect(page).toHaveURL(testData.expectedURL)

//Itempage
const prod = await page.locator(pom.item.productname).textContent()
console.log(prod)
await expect(prod).toBe(testData.productName)
//utils/Dailog
await acceptDailog(page,testData.dailogMessage)

await pom.item.addToCart()
await pom.item.clickOnCartPage()


//Cartpage
console.log(await pom.cart.productTitle)
await pom.cart.validateProduct(testData.productName)
await pom.cart.validateDelete()
await pom.cart.validateProductLogo()
await pom.cart.clickPlaceOrder()
await expect(page.locator(pom.cart.placeOrderBox)).toBeVisible();
await pom.cart.fillPlaceOrderDetails(testData.orderDetails.name,testData.orderDetails.country , 
    testData.orderDetails.city , testData.orderDetails.card)
await expect(pom.cart.thankYouText).toBeVisible()
await pom.cart.confirmButton()
//await page.waitForLoadState("networkidle")
//await expect(page.locator(pom.home.productstorelogo)).toBeVisible()
//await expect(page).toHaveURL("https://www.demoblaze.com/index.html")



await page.pause(300)

}
)

