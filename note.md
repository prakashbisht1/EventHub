//**How to create custome fixture**//

import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

export const test = base.extend({

    loginpage: async ({ page }, use) => {

        const loginpage = new LoginPage(page);

        await use(loginpage);
    }
});

export { expect } 

//******************************************************//