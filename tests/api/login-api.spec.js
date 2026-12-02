import { test, expect } from '../../fixture/apiFixture.js';

test("valid login credential", async({authAPI })=>
{    
     const response = await authAPI.login({
            email: 'student@example.com',
            password: 'secret123'
     })
     expect(response.status()).toBe(200)
     const responseBody = await response.json()
     expect(responseBody.token).toBeTruthy()
     console.log(responseBody)

})

test("invalid login credential", async({authAPI })=>
{    
    
     const response = await authAPI.login({
            email: 'student@example.com',
            password: 'wrongpassword'
     })
     expect(response.status()).toBe(400)  

})

test("non existing credential", async({authAPI })=>
{    
  
     const response = await authAPI.login({
            email: 'unknown@example.com',
            password: 'wrongpassword'
     })
     
     
     expect(response.status()).toBe(400)
    
})