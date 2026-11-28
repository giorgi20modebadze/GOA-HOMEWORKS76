let prices = [120, 450, 80, 600, 250, 1000, 75, 350]

let newArray = prices.map(item => {
    return item * 1,2

})

let expensiveCount = 0
let mediumCount = 0
let cheapCount = 0
let totalSum = 0


prices.forEach((item) => {
  if (item > 500) {
    console.log("Expensive")
    expensiveCount += 1
  } else if (item >= 200) {
    console.log("Medium")
    mediumCount += 1
  } else {
    console.log("Cheap")
    cheapCount += 1
  }
  totalSum += item
})

console.log(expensiveCount)
console.log(mediumCount)
console.log(cheapCount)
console.log(totalSum)



