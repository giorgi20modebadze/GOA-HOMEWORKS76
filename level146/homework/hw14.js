let numbers = [15, -8, 23, -12, 40, -5, 30, -20]

let positiveSum = numbers.reduce((acc,curr)=> {
    if (curr > 0)
        return acc + curr
    else
        return acc
}, 0)

let negativeSum = numbers.reduce((acc, curr)=>{
    if (curr < 0)
        return acc + curr
    else
        return acc
}, 0)

console.log(positiveSum)
console.log(negativeSum)


