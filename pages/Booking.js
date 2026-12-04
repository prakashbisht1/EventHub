import {expect} from '@playwright/test'

export class Booking{
   
      constructor(page){
 
      this.eventCard =  page.locator('#event-card')
      this.tktCount = page.locator('.w-9').last()
      this.cusName = page.locator('#customerName')
      this.cusEmail = page.locator('#customer-email')
      this.cusPhone = page.locator('#phone')
      this.submit  = page.locator('[type="submit"]')
      this.confirmMsg = page.locator('[class*="text-xl"]')
     
       }
    
    async bookEvent(eventName, cusName, cusEmail, cusPhone, confirmMsg)
    {    
         await this.eventCard
            .filter({ hasText: eventName })
            .getByTestId('book-now-btn')
            .click();
         
         await this.tktCount.click()
         await this.cusName.fill(cusName)
         await this.cusEmail.fill(cusEmail)
         await this.cusPhone.fill(cusPhone)
         await this.submit.click()
         await expect (this.confirmMsg).toHaveText(confirmMsg)
    }
    
    
}