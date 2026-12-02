import {expect} from '@playwright/test'

export class AddEventPage {

    constructor(page){
    this.page = page
    this.exploreEventsButton = page.getByRole('button', { name: 'Explore All Events' })
    this.AddNewEventButton = page.getByRole('button', { name: 'Add New Event' })
    this.EventTitle = page.locator('#event-title-input')
    this.EventDescription = page.getByPlaceholder('Describe the event…')
    this.EventCategory = page.locator('#category')
    this.EventCity = page.locator('#city')
    this.EventVenu = page.locator('#venue')
    this.EventDate = page.locator('#event-date-\\&-time')
    this.EventPrice = page.locator('[id="price-($)"]')
    this.EventTotalSeats = page.locator('#total-seats')
    this.AddEventButton = page.getByRole('button', { name: 'Add Event' })
    this.EventCreationMessage = page.getByText('Event created!')

     }

    async addEvent(eventName,eventDescription,eventDate,eventCategory,eventCity,eventVenu,eventPrice,eventSeats)
     {

       await this.exploreEventsButton.click()
       await this.AddNewEventButton.click()
       await this.EventTitle.fill(eventName)
       await this.EventDescription.fill(eventDescription)
       await this.EventCategory.selectOption(eventCategory)
       await this.EventCity.fill(eventCity)
       await this.EventVenu.fill(eventVenu)
       await this.EventDate.fill(eventDate)
       await this.EventPrice.fill(eventPrice)
       await this.EventTotalSeats.fill(eventSeats)
       await this.AddEventButton.click()

     }

     async verifyEventCreationMessage()
     {
       await expect(this.EventCreationMessage).toBeVisible()
     }



}