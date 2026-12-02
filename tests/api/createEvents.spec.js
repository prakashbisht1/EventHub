import { test, expect } from '../../fixture/apiFixture.js';

test("create a new event", async({authenticatedAPI})=>
{


const response = await authenticatedAPI.createEvent({
                        
  title: "Tech Summit 2027",
  description: "A premier technology conference.",
  category: "Conference",
  venue: "Bangalore International Centre",
  city: "Bangalore",
  eventDate: "2027-06-15T09:00:00.000Z",
  price: 1500,
  totalSeats: 500,
  imageUrl: "https://example.com/banner.jpg"
})

expect(response.status()).toBe(201)
const responseBody = await response.json()
console.log(responseBody)
expect(responseBody.data.title).toBe('Tech Summit 2027')
expect(responseBody.data.description).toBe('A premier technology conference.')
expect(responseBody.data.category).toBe('Conference')
expect(responseBody.data.city).toBe('Bangalore')



      
})

