let scores = [45, 67, 82, 91, 38, 75, 100, 55]

for (let i = 0; i < scores.length; i++) {
  if (scores[i] === 100) {
    break
  }
  if (scores[i] < 50) {
    console.log("Failed!")
  } else if (scores[i] >= 90) {
    console.log("Excellent!")
  }
}

