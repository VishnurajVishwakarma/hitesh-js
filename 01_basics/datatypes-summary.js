//premitive
//7 types : String , Numbers ,boolearn,null,undefined,Symbol,BigInt

const score = 100
const socreVlaue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail

const id = Symbol("123")
const anotherId = Symbol("123")

console.log(id== anotherId)

//Reference (Non primitive)
//Array ,Objects, Functions

const heros = ["spiderman","ironman","batman","modi_g"]
let myObj={
    name:"vishnu",
    age:22
}

const bigNumber =22/7

const myFunction = function(){
    console.log("Hello World")
}

console.log(typeof bigNumber)
//********************* */
//Stack (Premitive).Heap (Non-Primitive)
let myName = "vishnu"
let anotherName = myName
anotherName = "raj"
console.log(anotherName)
console.log(myName)

let userOne ={
    email:"user@google.com",
    upi:"user*pytmx"
}

let userTwo = userOne
userTwo.email="vishnu@google.com"
console.log(userTwo.email)
console.log(userOne.email)