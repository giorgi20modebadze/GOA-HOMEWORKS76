let products = [
  "Laptop",
  "Phone",
  "Tablet",
  "Headphones",
  "Keyboard",
  "Mouse",
  "Monitor",
  "Camera"
]

let products1 = products.find(item => item.length > 6)

let products2 = products.some(item => item.startsWith("H"))

let products3 = products.every(item => item.length >= 5)

console.log(products1)
console.log(products2)
console.log(products3)
