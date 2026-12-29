const user = {
    username: "vishnu",
    price: 99,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`)
        console.log(this)
    }
}

//user.welcomeMessage()

// user.username = "raj"

// user.welcomeMessage()
// console.log(this)//window object is found in Brouser 

// function cahi(){
//     let userName = "vishnu"
//     console.log(this.userName) //this can not be used in function works in objects
// }
// cahi()

// const cahi = function (){
//     let userName = "vishnu"
//     console.log(this.userName)
// }
const cahi =  () =>{
    let userName = "vishnu"
    console.log(this.userName)
}

cahi()

//const addOne = (num1,num2) => num1+num2
const addOne = (num1,num2) => ({username:"vishnu"})

console.log(addOne(3,4))