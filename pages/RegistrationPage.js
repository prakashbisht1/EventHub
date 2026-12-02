import {expect} from '@playwright/test'

export class RegistrationPage{
   
      constructor(page){

      this.page = page
      this.registerLink = page.getByRole('link', {name:'Register'})
      this.registerEmail = page.locator('#register-email')
      this.registerPassword = page.locator('#register-password')
      this.confirmPassword = page.getByPlaceholder('Repeat your password')
      this.regiserButton = page.locator('#register-btn')
      this.emailDisplay = page.locator('#user-email-display')
      this.alreadyRegisterMessage = page.getByText('Email already registered')

      }

      async registerUser(user, pass, confirmPass)
      { 
         await this.registerLink.click()
         await this.registerEmail.fill(user)
         await this.registerPassword.fill(pass)
         await this.confirmPassword.fill(confirmPass)
         await this.regiserButton.click()
        
      }

      async verifyUserRegisteredSuccessfully(email)
      {
         await expect(this.emailDisplay).toHaveText(email)
      }

       async verifyUserIsAlradyRegistered()
      {
         await expect(this.alreadyRegisterMessage).toBeVisible()
      }

    
    }
 