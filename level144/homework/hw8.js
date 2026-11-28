let attempts = 0
let age = prompt("enter your age: ")

for (let i = 0; i < 5; i++) {
  if (Number(age) >= 18 && Number(age) <= 60) {
    console.log("Valid Age!")
    break
  } else {
    console.log("Invalid Age!")
  }
  
  attempts++
  
  if (attempts === 5) {
    console.log("Attempts Finished!")
  }
}
