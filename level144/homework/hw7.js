let numbers = [8, 14, 21, 6, 35, 42, 11, 50]
let count = 0

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 30 && numbers[i] % 5 === 0) {
    break
  }
  if (numbers[i] % 2 === 0) {
    count++
  }
}

console.log(count)
