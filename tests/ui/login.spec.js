import { test, expect } from '../../fixture/customFixture.js';

test.use({ storageState: { cookies: [], origins: [] } });

test('login with valid credential', async({loginpage, testdata})=>
{
     
      await loginpage.goto()
      await loginpage.validLogin(testdata.validLogin.user, testdata.validLogin.pass)
      await loginpage.verifySuccessMessage(testdata.validLogin.user)
})

test('login with invalid credential', async({loginpage, testdata})=>
{
      
      await loginpage.goto()
      await loginpage.inValidLogin(testdata.invalidLogin.user, testdata.invalidLogin.pass)
    
})
