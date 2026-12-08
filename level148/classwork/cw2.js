let scores = [
  45, 82, 67, 95, 38,
  100, 73, 55, 88, 29,
  91, 64, 77
]

scores.forEach(score => console.log(score))

let plusFive = scores.map(score => score + 5)

let aboveSeventy = scores.filter(score => score > 70)

let FiftyIndex = scores.findIndex(score => score < 50)

let NinetyScore = scores.find(score => score > 90)

let HundredScore = scores.some(score => score === 100)

let AboveTwenty = scores.every(score => score > 20)


console.log(plusFive)
console.log(aboveSeventy)
console.log(FiftyIndex)
console.log(NinetyScore)
console.log(HundredScore)
console.log(AboveTwenty)

