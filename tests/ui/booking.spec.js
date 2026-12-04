import { test, expect } from '../../fixture/customFixture.js';

test('User is able to book event', async({page, testdata, booking})=>
{
    await page.goto('/events');
    await booking.bookEvent(
        testdata.bookingDetails.eventName,
        testdata.bookingDetails.customerName,
        testdata.bookingDetails.customerEmail,
        String(testdata.bookingDetails.customerPhone),
        testdata.bookingDetails.confirmMsg          
        );
});



