
// 5)შექმენით ობიექტი product, რომელსაც ექნება:
// - id
// - name
// - category
// - price
// - color
// - "product name"
// - "product category"
// - "old price"
// - "new price"
// - "discount percent"
// - "in stock"
// - "product code"
// დავალება:
// 1. შექმენით ობიექტი ყველა მოცემული Key-ით.
// 2. გამოიტანეთ ყველა მარტივი Key-ის მნიშვნელობა Dot Notation-ით.
// 3. გამოიტანეთ ყველა რთული Key-ის მნიშვნელობა Bracket Notation-ით.
// 4. ცალკე გამოიტანეთ პროდუქტის ძველი და ახალი ფასი.


let product = {
    id: 101,
  name: "Wireless Headphones",
  category: "Electronics",
  price: 120,
  color: "black",
  "product name": "Wireless Headphones Pro",
  "product category": "Audio & Electronics",
  "old price": 150,
  "new price": 120,
  "discount percent": 20,
  "in stock": true,
  "product code": "WHP-101-BLK"
}

console.log(product.id)
console.log(product.name)
console.log(product.category)
console.log(product.price)
console.log(product.color)

console.log(product["product name"])
console.log(product["product category"])
console.log(product["old price"])
console.log(product["new price"])
console.log(product["discount percent"])
console.log(product["in stock"])
console.log(product["product code"])

console.log(product["id"])
console.log(product["name"])
console.log(product["category"])
console.log(product["price"])
console.log(product["color"])


console.log(product["old price"])
console.log(product["new price"])