
// 3)შექმენით ობიექტი computer, რომელსაც ექნება შემდეგი Key-ები:
// - brand
// - model
// - "processor name"
// - "RAM capacity"
// - "storage size"
// - price
// - "is gaming"
// - "screen size"
// - color
// დავალება:
// 1. გამოიტანეთ კომპიუტერის ბრენდი და მოდელი.
// 2. გამოიტანეთ პროცესორის სახელი.
// 3. გამოიტანეთ RAM-ის მოცულობა.
// 4. გამოიტანეთ მეხსიერების მოცულობა.
// 5. გამოიტანეთ კომპიუტერის ფასი.
// 6. გამოიტანეთ არის თუ არა Gaming კომპიუტერი.
// 7. ყველა მნიშვნელობა გამოიტანეთ შესაბამისი Notation-ის გამოყენებით.

let computer = {
    brand: "dell",
    model: "XPS",
    "processor name": "Intel",
    "RAM capacity": ["8gb", "16gb", "32gb"],
    "storage size": [ "64 GB", "128 GB", "256 GB", "512 GB", "1 TB", "2 TB", "4 TB"],
    price: "$341.99",
    "is gaming": true,
    "screen size": "27-inch",
    color: "black"

}


console.log(computer.brand)
console.log(computer.model)
console.log(computer.price)
console.log(computer.color)

console.log(computer["processor name"])
console.log(computer["RAM capacity"])
console.log(computer["storage size"])
console.log(computer["is gaming"])
console.log(computer["screen size"])

console.log(computer["brand"])
console.log(computer["model"])
console.log(computer["price"])
console.log(computer["color"])


