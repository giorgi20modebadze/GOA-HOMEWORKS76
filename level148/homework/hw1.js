let products = [
  "Laptop",
  "Phone",
  "Tablet",
  "Headphones",
  "Monitor",
  "Keyboard",
  "Mouse",
  "Smartwatch"
]

let prices = [2500, 1200, 800, 150, 900, 100, 50, 300]

let quantities = [5, 12, 3, 20, 0, 15, 30, 8]

products.forEach((item, index) => {
    console.log(`${item}; ${prices[index]}; ${quantities[index]}`)
})

let newPrices = prices.map(item => item * 1.15)
let newArray = products.filter((item, index) => prices[index] > 500)
let newArray1 = products.filter((item, index) => quantities[index] > 5)
let newArray2 = products.find((item,index) => prices[index] > 1000)
let newArray3 = quantities.findIndex(item => item === 0)
let newArray4 = prices.some(item => item > 2000)
let newArray5 = quantities.every(item => item > 0 )

console.log(newPrices)
console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(newArray3)
console.log(newArray4)
console.log(newArray5)





