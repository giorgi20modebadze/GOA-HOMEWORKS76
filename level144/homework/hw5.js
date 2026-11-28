let numbers = [12, 25, 8, 34, 17, 50, 9, 60]
let result = "Not Found!"

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 20 && numbers[i] % 3 === 0) {
    result = numbers[i]
    break
  }
}

console.log(result)
