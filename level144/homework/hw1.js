let sum = 0

for (let i = 1; i <= 50; i++){
  if (i % 2 !== 0) {
    sum += i
    if (sum > 100) {
      break
    }
  }
}

console.log(sum)