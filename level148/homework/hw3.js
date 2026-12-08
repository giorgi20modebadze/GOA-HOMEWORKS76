let movies = [
  "Interstellar",
  "Inception",
  "Avatar",
  "Titanic",
  "Joker",
  "Gladiator",
  "Coco",
  "Batman"
]

let prices = [25, 20, 30, 15, 18, 22, 12, 28]

let availableSeats = [0, 12, 5, 20, 8, 3, 15, 0]

let ratings = [9.2, 8.8, 7.9, 7.5, 8.4, 8.6, 8.1, 9.0]

movies.forEach((item, index) => {
  console.log(`${item}; ${prices[index]}; ${availableSeats[index]}; ${ratings[index]}`)
})

let newPrices = prices.map(item => item * 1.2)
let newArray = movies.filter((item, index) => ratings[index] > 8.5)
let newArray1 = movies.filter((item, index) => availableSeats[index] > 5)
let newArray2 = movies.find((item, index) => prices[index] < 20)
let newArray3 = availableSeats.findIndex(item => item === 0)
let newArray4 = ratings.some(item => item > 9)
let newArray5 = prices.every(item => item > 10)
let newArray6 = availableSeats.every(item => item > 0)

console.log(newPrices)
console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(newArray3)
console.log(newArray4)
console.log(newArray5)
console.log(newArray6)