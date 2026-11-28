let scores = [45, 90, 67, 32, 100, 78, 55, 88]

let newArray = scores.map(item =>{
    return item + 10
})

let passedCount = 0
let failedCount = 0

scores.forEach((item) => {
  if (item > 100) {
    console.log(100)
    passedCount += 1
  } else if (item >= 70) {
    console.log("Passed")
    passedCount += 1
  } else {
    console.log("Failed")
    failedCount += 1
  }
})


console.log("Passed: " + passedCount)
console.log("Failed: " + failedCount)