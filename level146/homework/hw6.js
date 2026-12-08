let numbers = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]

let newArray = numbers.filter(item => item % 2 === 0)
let newArray1 = newArray.map(item => item * 2)
let newArray2 = newArray1.filter(item => item > 100)

newArray2.forEach(item => {
  console.log(item)
})

let index = numbers.findIndex(item => item > 70)

console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(index)
