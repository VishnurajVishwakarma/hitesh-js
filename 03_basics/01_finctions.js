// function sayMyName(){
//     console.log("V")
//     console.log("I")
//     console.log("S")
//     console.log("H")
//     console.log("N")
//     console.log("U")
// }

// function addTwoNumber(num1,num2){//parameters
//     console.log(num1+num2)
//     return num1+num2
// }
// function addTwoNumber(num1,num2){//parameters
//     return num1+num2
// }
// const result = addTwoNumber(3,9)//argumants
// console.log("Result ",result)

function loginUserMessage(userName) {
    if(userName === undefined){
        console.log("Plz enter a username")
        return
    }
    return `${userName} just logged in`
}

console.log(loginUserMessage())

function calcalulatedCartPrice(...num1){
    return num1
}
console.log(calcalulatedCartPrice(200,100.400))

const user = {
    userName: "Vishnu",
    price :999
}
function handelObject(anyObject){
    console.log(`Username is ${anyObject.userName} and the Price is ${anyObject.price}`)
}

// handelObject(user)
handelObject({    userName: "raj",
    price :99})

const myNewArray = [100,200,300]
function returnSecondValue(getArray){
    return getArray[1]
}
// console.log(returnSecondValue(myNewArray))
console.log(returnSecondValue([100,200,300]))