import {AddEventPage} from '../pages/AddEventPage.js'
import {RegistrationPage} from '../pages/RegistrationPage.js'
import {SearchPage} from '../pages/SearchPage.js'

export const eventFixture = async({page},use)=>
{
     const eventpage = new AddEventPage(page)
     await use(eventpage)

}

export const registerFixture = async({page},use)=>
{
     const registerpage = new RegistrationPage(page)
     await use(registerpage)

}

export const searchFixture = async({page},use)=>
{
     const searchpage = new SearchPage(page)
     await use(searchpage)

}


export {AddEventPage, RegistrationPage}
