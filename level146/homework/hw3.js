let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]


let newArray = scores.filter(item => item > 60)
let add = scores.map(item => item + 10)
scores.forEach(item =>{
    if (item >= 50)
        console.log("Passed")
    else
        console.log("Failed")
})

let index = scores.findIndex(item => item === 100)





console.log(index)
console.log(newArray)
console.log(add)
