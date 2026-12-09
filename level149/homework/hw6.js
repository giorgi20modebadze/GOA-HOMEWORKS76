// შექმენით ობიექტი car, რომელსაც ექნება მინიმუმ 15 განსხვავებული Key.

// პირობები:
// - გამოიყენეთ მინიმუმ 7 მარტივი Key.
// - გამოიყენეთ მინიმუმ 8 რთული Key.
// - მნიშვნელობებად გამოიყენეთ String, Number და Boolean ტიპები.
// - ყველა Key-ს მიანიჭეთ შესაბამისი მნიშვნელობა.
// დავალება:
// 1. გამოიტანეთ ავტომობილის ბრენდი, მოდელი და გამოშვების წელი.
// 2. გამოიტანეთ ძრავის მოცულობა.
// 3. გამოიტანეთ საწვავის ტიპი.
// 4. გამოიტანეთ ავტომობილის ფასი.
// 5. გამოიტანეთ არის თუ არა ავტომობილი ავტომატური გადაცემათა კოლოფით.
// 6. გამოიტანეთ მანქანის ფერი.
// 7. გამოიტანეთ ყველა დარჩენილი მონაცემიც.

let car = {
  brand: "BMW",
  model: "X5",
  year: 2021,
  color: "black",
  price: 42000,
  mileage: 54000,
  doors: 5,
  "engine volume": 3.0,
  "fuel type": "Diesel",
  "is automatic": true,
  "is AWD": true,
  "body type": "SUV",
  "interior color": "brown",
  "has sunroof": true,
  "plate number": "GH-452-KL",
}

console.log(car.brand)
console.log(car.model)
console.log(car.year)
console.log(car["engine volume"])
console.log(car["fuel type"])
console.log(car.price)
console.log(car["is automatic"])
console.log(car.color)


console.log(car.mileage)
console.log(car.doors)
console.log(car["is AWD"])
console.log(car["body type"])
console.log(car["interior color"])
console.log(car["has sunroof"])
console.log(car["plate number"])

