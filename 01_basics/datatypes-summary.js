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