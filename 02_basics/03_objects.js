//sigleton
//Object.create
//object literals

const mySym = Symbol("key1")

const jsUser = {
    name: "Vishnu",
    "full name": "Vishnuraj",
    mySym: "I am a String Key",
    [mySym]: "I am a Symbol Key",
    age: 22,
    location: "Mumbai",
    email: "vishnu@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

console.log(jsUser.email)
// Dot notation

console.log(jsUser["email"])
// Bracket notation

console.log(jsUser["full name"])
// Bracket notation is required because the key contains a space

console.log(jsUser[mySym])
// I am a Symbol Key

console.log(jsUser.mySym)
// I am a String Key

console.log(jsUser["mySym"])
// I am a String Key

console.log(typeof jsUser[mySym])
// string (Data type of the value)

console.log(typeof jsUser.mySym)
// string (Data type of the value)

console.log(typeof mySym)
// symbol (Data type of the key)

console.log(Object.getOwnPropertySymbols(jsUser))
// [Symbol(key1)]

jsUser.greeting = function (){
    console.log("Hello Vishnu")
}

jsUser.greeting2 = function (){
    console.log(`Hello JS user, ${this.name}`)
}
console.log(jsUser.greeting())
console.log(jsUser.greeting2())