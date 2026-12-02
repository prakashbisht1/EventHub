import { test, expect } from '../../fixture/customFixture.js';

test('Find given event and book now', async({page, testdata, searchpage})=>
{
    await page.goto('/events');
    await searchpage.bookEvent(testdata.SearchEvent.eventName);
});

