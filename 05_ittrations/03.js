// for of
//["","",""]
//[{},{},{}]

const arr = [1,2,3,4,5]
for (const element of arr) {
    console.log(element)
}
const greetings = "Hello World"
for (const great of greetings) {
    console.log(great)
}

//Maps
const map = new Map()
map.set('IN',"India")
map.set('USA',"United States of Amarica")
map.set(`FA`,`France`)
console.log(map)

for (const [element,value] of map) {
    console.log(element," - ",value)
}

const myObject = {
    'game1': "NFS",
    'game2': "GTA"
}

// for (const [element,value] of map) {
//     console.log(element," - ",value)
// }