//Immediately Invoked Funcation Expressions (IIFE)
(function cahi(){
    //named iife
    console.log(`DB Connected`)
})();
//()funcation defenition from firat paranthise 
//()funcation execution from second Paranthise 
// used to avode Global scope Polution 
// ;  Statement terminated is required 
((name)=>{
    //unnamed iife
    console.log(`DB Connected 2 ${name}`)
 })("vishnu");