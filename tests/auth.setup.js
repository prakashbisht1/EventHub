import { test, expect } from '../fixture/customFixture.js';

test('Authenticate user', async ({ page,loginpage,testdata }) => {

      await loginpage.goto()
      await loginpage.validLogin(testdata.validLogin.user, testdata.validLogin.pass)
      await loginpage.verifySuccessMessage(testdata.validLogin.user)
   
    await page.context().storageState({
        path: 'auth/user.json'
    });

});