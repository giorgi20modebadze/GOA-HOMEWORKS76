let prices = [120, 450, 80, 900, 250, 1500, 60, 700]

let newArray = prices.filter(item => item > 200)
let newArray1 = prices.map(item => item + 50)
prices.forEach(item => {
    if (item > 500)
        console.log(item + "Expensive")
    else
        console.log(item + "cheap")
})
let index = prices.findIndex(item => item === 900)



console.log(index)
console.log(newArray)
console.log(newArray1)

