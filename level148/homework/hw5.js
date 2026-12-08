let games = [
  "Minecraft",
  "GTA V",
  "Fortnite",
  "FIFA",
  "Valorant",
  "Roblox",
  "Cyberpunk",
  "The Witcher"
]

let prices = [30, 40, 0, 50, 0, 0, 60, 45]

let ratings = [9.0, 9.5, 8.2, 7.8, 8.7, 7.5, 8.9, 9.3]

let downloads = [1000, 950, 2000, 800, 1500, 3000, 600, 750]

games.forEach((item, index) => {
  console.log(`${item}; ${prices[index]}; ${ratings[index]}; ${downloads[index]}`)
})

let newRatings = ratings.map(item => item + 0.5)
let newArray = games.filter((item, index) => ratings[index] > 8.5)
let newArray1 = games.filter((item, index) => prices[index] === 0)
let newArray2 = games.filter((item, index) => downloads[index] > 1000)
let newArray3 = games.find((item, index) => ratings[index] > 9)
let newArray4 = prices.findIndex(item => item === 0)
let newArray5 = downloads.some(item => item > 2500)
let newArray6 = ratings.every(item => item > 7)
let newArray7 = downloads.every(item => item > 500)

console.log(newRatings)
console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(newArray3)
console.log(newArray4)
console.log(newArray5)
console.log(newArray6)
console.log(newArray7)