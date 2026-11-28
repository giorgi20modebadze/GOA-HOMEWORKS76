let prices = [15, 25, 10, 40, 30, 50, 20]
let sum = 0

for (let i = 0; i < prices.length; i++) {
  sum += prices[i]
  if (sum > 100) {
    break
  }
}

console.log(sum)