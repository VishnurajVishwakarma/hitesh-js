//if
// const isUserLoggedIn = true
// const temprature = 41
// if(temprature < 50){
//     console.log("Less then 50")
// }else{
//     console.assert.log("Greater then 50")
// }
// console.log("Execute")
// <, >, <=, >=, ==, !=, ===, !==

// const score = 200
// if (score>100){
//     let power =  "fly"
//     console.log(`User Power: ${power}`)
// }
//console.log(`User Power: ${power}`)
//scope 

const balance = 1000
// if(balance > 500) console.log("test"),console.log("test")

// if (balance < 500){
//     console.log(`ur balance is ${balance} Less then 500`)
// }else if (balance < 750){
//     console.log(`ur balance is ${balance} Less then 750`)
// }else if (balance < 900){
//     console.log(`ur balance is ${balance} Less then 900`)
// }else{
//     console.log(`ur balance is ${balance} Less then 1200`)
// }

const isUserLoggedIn = true
const debitCard = true
const loginFromGoogle = true
const loginFromEmail = false

if (isUserLoggedIn && debitCard && 2==3){
    console.log("Allowed ro buy coures")
}

if (loginFromEmail || loginFromGoogle ){
    console.log("USer Logged In ")
}