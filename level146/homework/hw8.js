let names = ["Giorgi", "Ana", "Alexander", "Nika","Mariam", "Luka", "Gabrieli", "Dato","Sandro", "Elene"]

let newArray = names.filter(item => item.length > 5)
let newArray1 = names.map(item => item.toUpperCase())
let newArray2 = newArray1.filter(item => item.startsWith("A"))
names.forEach(item => {
    console.log(item, item.length)
})
let index = names.findIndex(item => item.length < 4)




console.log(newArray)
console.log(newArray1)
console.log(newArray2)
console.log(index)


