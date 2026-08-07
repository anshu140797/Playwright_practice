import { basepage } from "./basepage";

export class bookingpage extends basepage{
    constructor(page){
        super(page)
    }


noOfPeople= ".w-9.h-9.rounded-lg" //CSS
fullnamefield = "#customerName" //ID
emailfield ="#customer-email" //ID
phonenumfield = "#phone"  //ID
booknowfield= "#confirm-booking" //ID


async bookingDetailsandConfirm(fullname,email,phonenum){
//console.log(await this.page.locator(this.noOfPeople).count());
//await this.page.locator(this.noOfPeople).nth(1).click();
// Wait for the booking form to appear before interacting with fields
await this.page.waitForSelector(this.fullnamefield, { state: 'visible', timeout: 15000 });
await this.page.locator(this.fullnamefield).fill(fullname)
await this.page.locator(this.emailfield).fill(email)
await this.page.locator(this.phonenumfield).fill(phonenum)
await this.page.locator(this.booknowfield).click()


}
}