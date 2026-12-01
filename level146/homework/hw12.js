let numbers = [12, 7, 25, 40, 33, 18, 9, 50]

let evensum = numbers.reduce((acc, curr)=>{
    if (curr % 2 === 0){
        return acc + curr

    }
    return acc
        
}, 0)

console.log(evensum)