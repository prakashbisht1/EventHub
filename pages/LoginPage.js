import {expect} from '@playwright/test'

export class LoginPage{
   
      constructor(page){
 
        this.page = page
        this.email = page.locator('#email')
        this.password = page.locator('#password')
        this.singinButton = page.getByRole('button', {name:'Sign In'})
        this.emialDisplay = page.locator('#user-email-display')
        this.successMessage = page.getByText('Invalid email or password')

      }
 
      async goto()
      {
         await this.page.goto('/')
      }

      async validLogin(user, pass)
      {  
         await this.email.fill(user)
         await this.password.fill(pass)
         await this.singinButton.click()
       
      }

      async verifySuccessMessage(user)
      {
         await expect (this.emialDisplay).toHaveText(user)

      }

      async inValidLogin(user, pass)
      {  
        
         await this.email.fill(user)
         await this.password.fill(pass)
         await this.singinButton.click()
         await expect (this.successMessage).toBeVisible()
      }



}