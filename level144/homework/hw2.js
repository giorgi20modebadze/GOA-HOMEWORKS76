let numbers = [5, 12, 18, 7, 25, 30, 9, 40]

for (let i = 0; i < numbers.length; i++){
    if (numbers[i] === 30){
        break
    }
        
    if (numbers[i] > 10){
        console.log(numbers[i])
    }
}

