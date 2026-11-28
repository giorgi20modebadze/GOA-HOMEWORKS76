let names = ["giorgi", "nino", "aleksandre", "luka", "mariami"]

let newArray = names.map((name) =>
  name.length > 5 ? name + " გრძელი სახელია" : name + " mokle saxelia"
)

console.log(newArray)


////////////


let numbers = [1, 2, 3, 4, 5, 6]

let newArray1 = numbers.map((num) => (num % 2 === 0 ? num * 100 : num * 200))

console.log(newArray1)