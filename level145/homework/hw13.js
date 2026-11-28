let scores = [95, 45, 78, 32, 88, 60]

let newArray = score.map(item => {
    if (item > 90){
        return "Excellent"
    } else if (item >= 70) {
    return "Good"
  } else {
    return "Bad"
  }
})

console.log(newArray)



