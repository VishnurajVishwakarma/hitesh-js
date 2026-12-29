//const codding = ["js","java","rubby","python"]

// const values = codding.forEach((item)=>{
//     console.log(item)
// })

// console.log(values)

const myNum = [1,2,3,4,5,6,7,8,9,10]
// const newNum = myNum.filter ( (num) => {
//     return num>4 //{}i have to user ruturn if scope is defined
// })
//console.log(newNum)

const newNum = []
myNum.forEach( (num) => {
    if(num > 4 ){
        newNum.push(num)
    }
})
console.log(newNum)

