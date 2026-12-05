
const futureEventDate = new Date();
futureEventDate.setDate(futureEventDate.getDate() + 7);
futureEventDate.setHours(12, 0, 0, 0);

const futureEventDateLocal = new Date(
    futureEventDate.getTime() - futureEventDate.getTimezoneOffset() * 60000
).toISOString().slice(0, 16);

export const testData={

firstTimeRegister:{

    user: `test${Date.now()}@gml.com`,
    pass: process.env.REG_PASS,
    confirmPass: process.env.REG_PASS,
},

alreadyRegistered:{

    user: process.env.LOGIN_EMAIL,
    pass: process.env.LOGIN_PASS,
    confirmPass: process.env.LOGIN_PASS,
},

validLogin:{

    user: process.env.LOGIN_EMAIL,
    pass: process.env.LOGIN_PASS,
},

invalidLogin: {
     
    user: 'prah@gmail.com',
    pass: 'incorrect@123'

},

eventDetails:{

    eventName: `${Date.now()}QA Meet 2026`,
    eventDescription: 'Automation Practice',
    eventDate: futureEventDateLocal,
    eventCategory: 'Workshop',
    eventCity: 'Delhi',
    eventVenu: 'ABC Hotel',
    eventPrice: '2000',
    eventSeats: '200'
},

bookingDetails:{

    eventName: "World Tech Summit",
    customerName: `Rakesh-${Date.now()}`,
    customerEmail: `Rakesh@gm.com`,
    customerPhone: Math.floor(1000000000 + Math.random() * 9000000000),
    confirmMsg: "Booking Confirmed! 🎉"

    
}

}