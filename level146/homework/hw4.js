let numbers = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]

let newArray = numbers.filter(num => num % 5 === 0)

let newArray1 = newArray.map(num => num ** 2)

numbers.forEach(num => {
  console.log(num * 3)
})

let Index = numbers.findIndex(num => num > 20)


console.log(index)
console.log(newArray)
console.log(newArray1)


