// 1)შექმენით ობიექტი user, რომელსაც ექნება შემდეგი მონაცემები:
// - სახელი — "Goga"
// - გვარი — "Chalauri"
// - ასაკი — 21
// - ქალაქი — "Tbilisi"
// - მომხმარებლის სახელი — "goga123"
// - ელფოსტა — "goga@gmail.com"
// - არის თუ არა აქტიური — true
// დავალება:
// 1. ყველა მარტივი Key-ის მნიშვნელობა გამოიტანეთ Dot Notation-ით.
// 2. ყველა რთული Key-ის მნიშვნელობა გამოიტანეთ Bracket Notation-ით.
// 3. იგივე ობიექტიდან გამოიტანეთ ასაკი და ქალაქი Bracket Notation-ის გამოყენებით.

let user = {
    name: "Goga",
    surname: "Chalauri",
    age: 21,
    city: "tbilisi",
    "user name": "goga123",
    email: "goga@gmail.com",
    isActive: true,

}

console.log(user.name)
console.log(user.surname)
console.log(user.age)
console.log(user.city)
console.log(user.email)
console.log(user.isActive)

console.log(user["user name"])

console.log(user["age"])
console.log(user["city"])


