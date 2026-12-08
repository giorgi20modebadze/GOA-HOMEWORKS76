let numbers = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]

let newArray = numbers.filter(item => item % 2 === 0 || item % 3 === 0)
let newArray1 = newArray.map(item => item ** 2)
let newArray2 = newArray1.filter(item => item > 1000)
let newArray3 = newArray2.map(item => item - 500)
let newArray4 = newArray3.filter(item => item % 2 === 0)

newArray4.forEach(item => {
  console.log(item)
})

let index = numbers.findIndex(item => item > 100)

console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(newArray3)
console.log(newArray4)
console.log(index)


