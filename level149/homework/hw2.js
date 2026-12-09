// შექმენით ობიექტი school, რომელსაც ექნება:
// - name
// - address
// - "school name"
// - "school address"
// - students
// - "students count"
// - "is private"
// - "contact number"
// მიანიჭეთ თითოეულ Key-ს შესაბამისი მნიშვნელობა.

let school = {
    name: "7th public",
    address: "ilia avenue 31",
    "school name": "7th public",
    "school address": "ilia avenue 31",
    students: ["Nino", "Giorgi", "Luka","Mari"],
    "students count": 500,
    "is private": false,
    "contact number": "+995 555 11 22 33",


}

console.log(school.name)
console.log(school.address)
console.log(school.students)
console.log(school["school name"])
console.log(school["school address"])
console.log(school["students count"])
console.log(school["is private"])
console.log(school["contact number"])

console.log(school["name"])
console.log(school["address"])
console.log(school["students"])


