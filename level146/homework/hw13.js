let names = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]

let totalLength = names.reduce((acc, curr) => {
  return acc + curr.length
}, 0)

console.log(totalLength)