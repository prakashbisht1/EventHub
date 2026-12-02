
import {LoginPage} from '../pages/LoginPage.js'

export const loginFixture = async({page},use)=>
    {
       //create object of LoginPage class
       const loginpage = new LoginPage(page)
       
       //provide object to test
       await use(loginpage)

    }

export {LoginPage}