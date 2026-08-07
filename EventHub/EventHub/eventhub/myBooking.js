import { basepage } from "./basepage";

export class myBooking extends basepage{
    constructor(page){
        super(page)
    }

    mybookingText = this.page.getByRole('heading',{name: 'My Bookings'})
    bookingCount = "#booking-card"

    async allbookingCount(){
        const booknumber = await this.page.locator(this.bookingCount).count();
        console.log(booknumber)
    }



}