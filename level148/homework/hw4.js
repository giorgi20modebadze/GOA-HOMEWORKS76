let teams = [
  "Real Madrid",
  "Barcelona",
  "Manchester City",
  "Liverpool",
  "Arsenal",
  "Bayern",
  "PSG",
  "Inter"
]

let points = [75, 68, 82, 70, 65, 77, 60, 73]

let goals = [60, 55, 72, 58, 49, 63, 52, 57]

let wins = [24, 21, 26, 22, 20, 23, 18, 22]

teams.forEach((item, index) => {
  console.log(`${item}; ${points[index]}; ${goals[index]}; ${wins[index]}`)
})

let newPoints = points.map(item => item + 3)
let newArray = teams.filter((item, index) => points[index] > 70)
let newArray1 = teams.filter((item, index) => goals[index] > 60)
let newArray2 = teams.find((item, index) => points[index] > 75)
let newArray3 = points.findIndex(item => item )
let newArray4 = wins.some(item => item > 25)
let newArray5 = goals.every(item => item > 50)
let newArray6 = wins.every(item => item >= 18)

console.log(newPoints)
console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(newArray3)
console.log(newArray4)
console.log(newArray5)
console.log(newArray6)