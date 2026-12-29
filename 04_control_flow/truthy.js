const userEmail = "cishnu@gmail.com"

if(userEmail){
    console.log("Got User")
}else{
    console.log("Dont got user ")
}

//falsy value 
//false,0,-0,BigInt 0n,"",null,undefined,NaN
//truthy value
//"0" ,'false'," ",[],{},function(){}

//Nullish Coalescing Oprator (??) : null undefiened 
let val1
//val1 = 5 ?? 10
//val1 = null ?? 10
//val1 = undefined ?? 10
//val1 = null ?? 10 ?? 10
console.log(val1)

//Ternary oprator
//condition ? true : false

const iceTeaPrce = 100
iceTeaPrce >= 80 ? console.log("less then 80") :console.log("more then 80") 