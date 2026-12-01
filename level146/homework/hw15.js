let numbers = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]

let sum = numbers.reduce((acc, curr) => acc + curr)
let evenSum = numbers.reduce((acc, curr)=> curr % 2 === 0? acc + curr: acc, 0)
let oddsSum = numbers.reduce((acc, curr) => curr % 2 !== 0? acc+ curr : acc, 0)
let more50 = numbers.reduce((acc, curr) => curr > 50? acc + curr: curr, 0)
let average = sum / numbers.length

console.log(sum)
console.log(evenSum)
console.log(oddSum)
console.log(more50)
console.log(average)