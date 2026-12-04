import { test as apiTest, expect } from './apiFixture.js';
import { loginFixture } from '../fixture/loginFixture.js';
import { testDataFixture } from '../fixture/testDataFixture.js';
import { eventFixture, registerFixture, bookingFixture } from '../fixture/pageFixture.js';

export const test = apiTest.extend({

    loginpage: loginFixture,
    testdata: testDataFixture,
    eventpage: eventFixture,
    registerpage: registerFixture,
    booking: bookingFixture
});

export { expect };