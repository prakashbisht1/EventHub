import { test, expect } from '../../fixture/customFixture.js';

test('Verify API created event in UI', async ({
  page,
  authenticatedAPI
}) => {
  const eventPayload = {
    title: `Tech Summit ${Date.now()}`,
    description: 'A premier technology conference.',
    category: 'Conference',
    venue: 'Bangalore International Centre',
    city: 'Bangalore',
    eventDate: '2027-06-15T09:00:00.000Z',
    price: 1500,
    totalSeats: 500,
    imageUrl: 'https://example.com/banner.jpg'
  };

  const response = await authenticatedAPI.createEvent(eventPayload);
  expect(response.status()).toBe(201);
  const responseBody = await response.json();
  expect(responseBody.data.title).toBe(eventPayload.title);

  await page.goto('/events');

  const eventCard = page
    .locator('#event-card')
    .filter({ hasText: responseBody.data.title });

  await expect(eventCard).toBeVisible();
});