let numbers = [12, 5, 24, 7, 18, 31, 40, 9]

let newArray = numbers.map(item => {
    return item * 3
})

let sum = 0
numbers.forEach(item => {
    if (item % 2 === 0)
        console.log("Even" + item)
    else if(item % 2 !== 0){
        console.log("odd" + item)
    }
    sum += item
})




console.log(sum)