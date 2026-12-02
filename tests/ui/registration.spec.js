import { test, expect } from '../../fixture/customFixture.js';

test.use({ storageState: { cookies: [], origins: [] } });

test('Register as first time user', async({loginpage, registerpage, testdata})=>
{

        await loginpage.goto()
    
        await registerpage.registerUser(
        testdata.firstTimeRegister.user,
        testdata.firstTimeRegister.pass,
        testdata.firstTimeRegister.confirmPass
    )

     await registerpage.verifyUserRegisteredSuccessfully(testdata.firstTimeRegister.user)


})

test('Register user with already registered email', async({loginpage, registerpage, testdata})=>
{

       await loginpage.goto()
    
        await registerpage.registerUser(
        testdata.alreadyRegistered.user,
        testdata.alreadyRegistered.pass,
        testdata.alreadyRegistered.confirmPass
        )

       await registerpage.verifyUserIsAlradyRegistered(testdata.firstTimeRegister.user)

})
