import { basepage } from "./basepage";

export class bookingconfirm extends basepage{
    constructor(page){
        super(page)
    }

    bookingconfirmField = this.page.getByText("Booking Confirmed! 🎉")
    myBookingField = this.page.getByText("View My Bookings")

    
     async viewMyBooking(){
        await this.myBookingField.click()
     }
}