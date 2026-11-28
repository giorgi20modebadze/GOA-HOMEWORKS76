let names = ["giorgi", "nino", "goga", "beqa", "ana", "mari"]

names.forEach((item, index) => {
  item.startsWith("g") ? console.log(item, index) : null
})

///////////

let numbers = [3, 8, 12, 5, 20, 7, 14]

numbers.forEach((num) => {
  console.log(num % 2 === 0 ? num : null)
})

///////////////

let mixed = [10, "nika", false, 45, "tbilisi", undefined, "js", null]

mixed.forEach((item) => {
  console.log(typeof item === "string" ? item : "")
})


