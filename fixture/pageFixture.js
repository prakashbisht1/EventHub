import {AddEventPage} from '../pages/AddEventPage.js'
import {RegistrationPage} from '../pages/RegistrationPage.js'
import {Booking} from '../pages/Booking.js'

export const eventFixture = async({page},use)=>
{
     const eventpage = new AddEventPage(page)
     await use(eventpage)

}

export const registerFixture = async({page},use)=>
{
     const registerpage = new RegistrationPage(page)
     await use(registerpage)

}

export const bookingFixture = async({page},use)=>
{
     const booking = new Booking(page)
     await use(booking)

}


export {AddEventPage, RegistrationPage}
