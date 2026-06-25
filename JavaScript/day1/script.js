// Functions

function myFun(a, b) {
    console.log(a-b);
}

const fun = function (a, b) {
    console.log(a+b);
}

// const fun = (a, b) => {
//     return a+b
// }

// const fun = (a, b) => a+b;

fun(3, 1)

// Arrays

let data1 = [10, 314, 2445, "Jyothi", false, null]

let data2 = [120, 1324, 524]

let newData = [32, 23, ...data1, ...data2]
console.log(newData)

let data = [10, 314, 2445, "Jyothi", false, null]
for (let i = 0; i < data.length; i++) {
    console.log(data[i])
}

data.push(100)
data.pop()

data.unshift(200)
data.shift()

// Objects

let arr = [
    {
        id: 101,
        name: "Jyothi",
        age: 20,
        city: ["Hyderabad","Chirala","Vijayawada"]
    },
    {
        id: 102,
        name: "Mounika",
        age: 22
    },
    {
        id: 103,
        name: "Pavani",
        age: 23
    },
    {
        id: 104,
        name: "Geetha",
        age: 21
    }
]

console.log(arr[0].city[1])

