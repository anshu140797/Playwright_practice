import {test,expect} from '@playwright/test'
import { Home } from '../automationExercise/Home'
import { Signup } from '../automationExercise/SignUp';
import { AccountInfo } from '../automationExercise/AccountInfo';
import { Product } from '../automationExercise/Product';
import { Login } from '../automationExercise/Login';
import { Cart } from '../automationExercise/Cart';
import { checkout } from '../automationExercise/checkout';
import { Payment } from '../automationExercise/Payment';


test('Practise', async ({page})=>{
    const home = new Home(page);
    const signupp = new Signup(page);
    const accinfo = new AccountInfo(page);
    const prod = new Product(page);
    const log = new Login(page);
    const cart = new Cart(page);
    const checkOut = new checkout(page);
    const payment = new Payment(page)



    //Home Page
    await home.navigate("https://automationexercise.com/")
    await home.waitForPageLoad();
    await expect(page.locator('text=Home')).toBeVisible();
    const logoText = await page.locator('text=Home').innerText()
    console.log(logoText);
    await home.clickLogin()
    await expect(page).toHaveURL("https://automationexercise.com/login");


    //Login
     await log.loginWebsite('divyamishra34@abc.com','qwerty')

    //Sign up
    // await signupp.signup1('divya1','divyamishra34@abc.com')
    // await expect(page).toHaveURL("https://automationexercise.com/signup")

    //Sign Up account
    // await accinfo.selectgender();
    // await accinfo.selectpassword('qwerty')
    // await accinfo.selectfirstname('Divya')
    // await accinfo.selectlastname('mishra')
    // await accinfo.selectaddress('Pune')
    // await accinfo.selectstate('Pune')
    // await accinfo.selectcity('pune')
    // await accinfo.selectzipcode('12345')
    // await accinfo.selectmobnum('1234567')
    // await accinfo.clickCreateAcc()
    // const isAcc = await accinfo.isAccCreatePresent();
    // expect (isAcc).toBeTruthy();
    // await accinfo.selectContinue();
    // await expect(page).toHaveURL("https://automationexercise.com/")
    // const logoutbutton = await accinfo.logoutbuttonpresent();
    // await expect (logoutbutton).toBeTruthy()
    // console.log(logoutbutton);
    // await page.waitForTimeout(3000)

    //Products
    await prod.selectProductsIcon();
    await expect(page).toHaveURL("https://automationexercise.com/products")
    await prod.selectProduct("Madame Top For Women");
    await prod.isAddedVisible()
    await prod.clickonCart()
     await page.waitForTimeout(3000)

  //Cart
  const prodname = await cart.productDescriotion()
  expect (prodname).toBe("Madame Top For Women")
  await cart.proceedToCheckout()
  await page.waitForTimeout(3000)
  await expect(page).toHaveURL("https://automationexercise.com/checkout")
  
 //CheckOut
 await expect(page.getByRole('heading' , {name:'Address Details'})).toBeVisible();
 await expect(page.locator("#address_delivery h3")).toHaveText('Your delivery address');
 await checkOut.clickOnPlaceOrder()
 await expect(page).toHaveURL("https://automationexercise.com/payment")
 

 //Payment
 await payment.makePayment('Divya','123','121', '12' , '2028' )
 
 await expect(page).toHaveURL(/payment_done/)
 await expect (page.locator(".title.text-center")).toHaveText('Order Placed!')
 await payment.continueShopping()

})

