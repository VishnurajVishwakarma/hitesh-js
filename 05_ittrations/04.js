const myObject = {
    'game1': "NFS",
    'game2': "GTA"
}

for (const key in myObject) {
    console.log(myObject[key])
    console.log(`${key} - ${myObject[key]}`)
}

let myArray = ["ironman","superman","batman"]
for (const element in myArray) {
    console.log(myArray[element])
}

const map = new Map()
map.set('IN',"India")
map.set('USA',"United States of Amarica")
map.set(`FA`,`France`)
//console.log(map)
//map is not itrables 
for (const key in map) {
    console.log(key)
}