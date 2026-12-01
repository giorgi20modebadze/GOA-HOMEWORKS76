let numbers = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]

let newArray = numbers.filter(item => item % 3 === 0 || item % 5 === 0)
let newArray1 = newArray.map(item => item * 4)
let newArray2 = newArray1.filter(item => item > 100)

newArray2.forEach(item => {
  console.log(item)
})

let index = numbers.findIndex(item => item > 100)

console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(index)