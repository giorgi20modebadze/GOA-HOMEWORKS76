let names = ["Giorgi","Ana","Nika","Alexander","Mariam","Luka","Gabrieli"]

let newArray = names.filter(item => item.length > 5)
let newArray1 = names.map(item => item.toUpperCase())
names.forEach(item => {
    console.log(item, item.length)
})

let index = names.findIndex(item => item === "Mariam"

)



console.log(newArray)
console.log(newArray1)
console.log(index)

