let firstGroup = [12, 45, 67, 80, 23]
let secondGroup = [90, 34, 56, 100, 15]

let mixed = firstGroup.concat(secondGroup)

let newArray = mixed.filter(item => item > 40)
let newArray1 = newArray.map(item => item * 3)
let newArray2 = newArray1.filter(item => item < 150)

newArray2.forEach(item => {
  console.log(item)
})

let index = mixed.findIndex(item => item > 50)

console.log(mixed)
console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(index)






