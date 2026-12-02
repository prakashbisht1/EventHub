import { test, expect } from '../../fixture/apiFixture.js';

test('Get user profile', async ({ authenticatedAPI }) => {

    const response = await authenticatedAPI.getProfile();

    expect(response.status()).toBe(200);

    const userData = await response.json();
    
    console.log(userData);

    expect(userData.user.email).toBe("prakash@gmail.com");
    expect(userData.user.userId).toBe(39255)
});