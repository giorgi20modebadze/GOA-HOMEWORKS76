// 4)შექმენით ობიექტი profile.

// ობიექტს უნდა ჰქონდეს მინიმუმ 12 Key:
// - 6 მარტივი Key.
// - 6 რთული Key.
// გამოიყენეთ შემდეგი მონაცემები:
// - სახელი და გვარი
// - ასაკი
// - ქალაქი
// - მეგობრების რაოდენობა
// - გამომწერების რაოდენობა
// - "profile name"
// - "profile picture"
// - "account type"
// - "is verified"
// - "last active"
// - "total posts"
// - "email address"
// დავალება:

// გამოიტანეთ ყველა მნიშვნელობა console.log()-ის გამოყენებით.

// მარტივი Key-ებისთვის გამოიყენეთ Dot Notation, რთული Key-ებისთვის კი Bracket Notation.


let profile = {
    name:"giorgi",
    surname: "modebadze",
    age: 22,
    friendCount:389,
    followers: 890,
    "profile name": "modebadze_giorgi",
    "profile picture": "none",
    "account type": "public",
    "is verified": false,
    "last active": "2 hours ago",
    "total posts": 13,
    "email address": "giorgimodebadze000@gmail.com"


}

console.log(profile.name)
console.log(profile.surname)
console.log(profile.age)
console.log(profile.friendCount)
console.log(profile.followers)

console.log(profile["profile name"])
console.log(profile["profile picture"])
console.log(profile["account type"])
console.log(profile["is verified"])
console.log(profile["last active"])
console.log(profile["email address"])
console.log(profile["total posts"])

console.log(profile["name"])
console.log(profile["surname"])
console.log(profile["age"])
console.log(profile["friendCount"])
console.log(profile["followers"])