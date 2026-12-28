const tinderUser = new Object()//sigleton object 
const tinderUser1 = {}

tinderUser.id = "123abc"
tinderUser.name = "Vishnu"
tinderUser.isLoggedIn = false
console.log(tinderUser)

const regularUser ={
    email: "somename@gmail.com",
    fullName:{
        userFullname:{
            firstName:"Vishnu",
            LastName:"Vishwakarma"
        }
    }
}

console.log(regularUser.fullName.userFullname.firstName)

const obj1 = {1:"a",
    2:"b"
}

const obj2 = {3:"a",
    4:"b"
}
let obj4 = {5:"a",
    6:"b"
}
//let obj3={obj1,obj2}
//console.log(obj3)
//obj3 =Object.assign({},obj1,obj1,obj4)

let obj3 = {...obj1, ...obj2, ...obj4}
console.log(obj3)

const user = [
    {
        id : 1,
        email : "ur@email.com"
    },
        {
        id : 2,
        email : "ur@email.com"
    },
        {
        id : 3,
        email : "ur@email.com"
    },
        {
        id : 4,
        email : "ur@email.com"
    },
]

user[1].email
console.log(tinderUser)

console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser))
console.log(tinderUser.hasOwnProperty("isLoggedIn"))
console.log(tinderUser.hasOwnProperty("LoggedIn"))

const course = {
    courseName: "JS hindi",
    price: "999",
    courseTeacher: "Hitesh"
}

// Object Destructuring
const { courseTeacher : Teacher } = course

//console.log(courseTeacher)
console.log(Teacher)

