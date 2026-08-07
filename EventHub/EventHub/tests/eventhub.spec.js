import {test,expect} from "@playwright/test"
import { basepage } from "../eventhub/basepage";
import { login } from "../eventhub/login";
import { home } from "../eventhub/home";
import { events } from "../eventhub/events";
import { bookingpage } from "../eventhub/bookingpage";
import { bookingconfirm } from "../eventhub/bookingconfirm";
import { myBooking } from "../eventhub/myBooking";

test('eventhub', async({page})=>{

    const base = new basepage(page);
    const log = new login(page);
    const hom = new home(page);
    const event = new events(page);
    const booking = new bookingpage(page);
    const bookingcon = new bookingconfirm(page);
    const mybook = new myBooking(page);

    //Base
    await base.navigate('https://eventhub.rahulshettyacademy.com/login')
    await base.waitForPageLoad();
    
    //Login
    await log.loginIntoEventHub("anshu.divyaa@gmail.com","Anshu@12345")
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/")
    
    //Home
    await hom.validateEventHub()
    await hom.clickBrowseEvent()
    
 
    //Events
    await event.checkUpcomingEventLogo()
    await event.searchEvents("worl")
    await event.validateEventText()
    await event.booknowticket()

    //bookingpage
    await booking.bookingDetailsandConfirm("Divya Mishra","anshu@gmail.com", "1234567890")
  

    //bookingconfirm
    await expect(bookingcon.bookingconfirmField).toBeVisible();
    await bookingcon.viewMyBooking()
      

      //mybooking
      await expect(mybook.mybookingText).toBeVisible();
      await mybook.allbookingCount()
      
await page.pause(3000)



})