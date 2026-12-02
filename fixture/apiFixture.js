
import { test as base, expect } from '@playwright/test';

import { AuthAPI } from '../api/AuthAPI.js';
import { EventAPI } from '../api/EventAPI.js';
import { testData } from '../test-data/testData.js';

// Extend Playwright's default test with custom API fixtures
export const test = base.extend({

    // =================================================
    // FIXTURE 1: NORMAL API FIXTURE (WITHOUT LOGIN)
    // =================================================
    authAPI: async ({ request }, use) => {

        // Create AuthAPI object using Playwright request
        const authAPI = new AuthAPI(request);

        // Provide AuthAPI object to the test
        // No automatic login happens here
        await use(authAPI);

        // Teardown: Runs after the test finishes
        // Add cleanup logic here if required
    },


    // =================================================
    // FIXTURE 2: AUTHENTICATED API FIXTURE (WITH LOGIN)
    // =================================================
    authenticatedAPI: async ({ request }, use) => {

        // STEP 1: Create AuthAPI object
        const authAPI = new AuthAPI(request);

        // STEP 2: Login using valid credentials
        const loginResponse = await authAPI.login({
            email: testData.validLogin.user,
            password: testData.validLogin.pass
        });

        // STEP 3: Validate login response
        if (loginResponse.status() !== 200) {
            throw new Error(
                `API Login Failed. Status: ${loginResponse.status()}`
            );
        }

        // STEP 4: Extract authentication token
        const loginData = await loginResponse.json();
        const token = loginData.token;

        // STEP 5: Validate token
        if (!token) {
            throw new Error('Authentication token not received');
        }

        // STEP 6: Set token in AuthAPI
        authAPI.setToken(token);

        // STEP 7: Create EventAPI object
        const eventAPI = new EventAPI(request);

        // STEP 8: Set authentication token in EventAPI
        eventAPI.setToken(token);

        // STEP 9: Provide authenticated EventAPI object to the test
        await use(eventAPI);

        // STEP 10: Teardown
        // Runs after the test finishes
        // Add logout or cleanup logic here if your API supports it
    }

});

// Export expect so test files can import test and expect from this fixture
export { expect };
