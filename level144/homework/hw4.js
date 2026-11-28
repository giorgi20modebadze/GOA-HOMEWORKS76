let code = prompt("enter the code: ")
let attempts = 0

for (let i = 0; i < 4; i++) {
  if (Number(code) === 2026) {
    console.log("Access Granted!")
    break
  }
  
  attempts++
  
  if (attempts === 4) {
    console.log("Access Denied!")
  }
}
