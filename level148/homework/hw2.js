let students = [
  "Goga",
  "Nika",
  "Saba",
  "Dachi",
  "Ana",
  "Luka",
  "Mariam",
  "Giorgi"
]

let scores = [95, 67, 42, 88, 100, 55, 73, 35]

let attendance = [90, 75, 60, 95, 100, 80, 85, 50]

students.forEach((item, index) => {
  console.log(`${item}; ${scores[index]}; ${attendance[index]}%`)
})

let newScores = scores.map(item => item + 5)
let newArray = students.filter((item, index) => scores[index] > 70)
let newArray1 = students.filter((item, index) => attendance[index] > 80)
let newArray2 = students.find((item, index) => scores[index] > 90)
let newArray3 = scores.findIndex(item => item < 50)
let newArray4 = scores.some(item => item === 100)
let newArray5 = scores.every(item => item > 50)
let newArray6 = attendance.every(item => item > 60)

console.log(newScores)
console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(newArray3)
console.log(newArray4)
console.log(newArray5)
console.log(newArray6)
