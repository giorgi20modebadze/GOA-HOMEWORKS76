let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]

let newArray = numbers.filter(item => item > 30)

let newArray1 = numbers.map(item => item * 3)

numbers.forEach(item => {
    if (item % 2 === 0)
        console.log(item + "even")
    else
        console.log(item + "odd")
})

let index = numbers.findIndex(item => item === 67)

console.log(index)
console.log(newArray)
console.log(newArray1)










