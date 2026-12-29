const codding = ["js","java","rubby","python"]

// codding.forEach( function (val) {
//     console.log(val)
// })

// codding.forEach( (val) => {
//     console.log(val)
// })
// function printMe (iterm){
//     console.log(iterm)
// }

// codding.forEach(printMe)

// codding.forEach( (iterm,index,arr) =>{
//     console.log(iterm,index,arr)
// })

const myCodding = [{
    lanName:"Python",
    fileTyp:"py"
},
{
    lanName:"javascript",
    fileTyp:"js"
}]

myCodding.forEach( (item) => {
    console.log(item.lanName);
})