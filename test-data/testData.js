
const futureEventDate = new Date();
futureEventDate.setDate(futureEventDate.getDate() + 7);
futureEventDate.setHours(12, 0, 0, 0);

const futureEventDateLocal = new Date(
    futureEventDate.getTime() - futureEventDate.getTimezoneOffset() * 60000
).toISOString().slice(0, 16);

export const testData={

firstTimeRegister:{

    user: `${process.env.reg_email}${Date.now()}@gmail.com`,
    pass: process.env.reg_pass,
    confirmPass: process.env.confirmpass,
},

alreadyRegistered:{

    user: process.env.login_email,
    pass: process.env.login_pass,
    confirmPass: process.env.confirmpass,
},

validLogin:{

    user: process.env.login_email,
    pass: process.env.login_pass,
},

invalidLogin: {
     
    user: 'prah@gmail.com',
    pass: 'Indi@123'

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