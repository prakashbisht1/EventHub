import { test, expect } from '../../fixture/customFixture.js';

test('add a new event', async({page, eventpage, testdata})=>
{

    await page.goto('/')
    await eventpage.addEvent(
    testdata.eventDetails.eventName,
    testdata.eventDetails.eventDescription,
    testdata.eventDetails.eventDate,
    testdata.eventDetails.eventCategory,
    testdata.eventDetails.eventCity,
    testdata.eventDetails.eventVenu,
    testdata.eventDetails.eventPrice,
    testdata.eventDetails.eventSeats
    )
    await eventpage.verifyEventCreationMessage()
    

})

