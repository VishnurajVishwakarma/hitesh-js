const marvel_hereos = ["ironman","thror","spiderman"]
const dc_hereos = ["Superman","flash","batman"]

//marvel_hereos.push(dc_hereos)
//console.log(marvel_hereos)
//console.log(marvel_hereos[3][1])

//const all_hero = marvel_hereos.concat(dc_hereos)
//console.log(all_hero)

const all_hero = [...marvel_hereos,...dc_hereos]
//console.log(all_hero)

const anotherArray = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array = anotherArray.flat(Infinity)
console.log(real_another_array)


console.log(Array.isArray("Vishnu"))
console.log(Array.from("Vishnu"))
console.log(Array.from({name:"vishnu"}))//intresting 

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3))