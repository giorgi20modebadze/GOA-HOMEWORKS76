
let words = ["apple", "banana", "kivi", "lemon"]

let longWords = words.filter(item => {
    if (item.length > 5) {
        return item
    }
})

console.log(longWords)

///////////////

let numbers = [5, 15, 20, 30, 55, 50, 60]

let filteredNumbers = numbers.filter(item => {
    if (item % 3 === 0 && item % 5 === 0) {
        return item
    }
})

console.log(filteredNumbers)

////////////

let mixedData = ["hellow", 25, true, 100, "GOA", false, 48]

let onlyNumbers = mixedData.filter(item => {
    if (typeof item === "number") {
        return item
    }
})

console.log(onlyNumbers)