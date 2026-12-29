//var c = 300
let a = 100 // global Scope
if (true){
    let a = 10
    const b = 20
    //var c = 30 // problem
    console.log(a)//10 local Scope or block Scope
}
// console.log(a)
// console.log(b)
// console.log(c)

function one(){
    const username = "vishnu"
    function two(){
        const website = "uTube"
        console.log(username)

    }
    //console.log(website)
    two()
}
one()

if (true){
    const username = "vishnu"
    if (username === "vishnu"){
        const website = "uTube"
        console.log(username+website)
    }
}

//=====================
console.log(addone(5))
function addone(num){
    return num+1
}

addTwo(3)//hosting
const addTwo = function (num){
    return num+2
}
addTwo(3)//hosting
