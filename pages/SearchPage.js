import {expect} from '@playwright/test'

export class SearchPage{
   
      constructor(page){
 
      this.eventCard =  page.locator('#event-card')
     
       }
    
    async bookEvent(eventName)
    {    
         await this.eventCard
            .filter({ hasText: eventName })
            .getByTestId('book-now-btn')
            .click();
    }
    
    
}