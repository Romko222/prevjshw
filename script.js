// task 1

let arr = [1, 3, 4, 5, 488]
console.log(arr[1], "це друге значення масиву")

arr[1] = 10
console.log(arr[1], "це те саме друге значення масиву")


console.log("") //task 2

let arra = ["string1", "string2", "string3"]
arra[3] = "string 4"
console.log(arra)


console.log("") //task 3

let sum = 0
let a = [2, 3, 5]
for (let i = 0; i < a.length; i++) {
    sum = sum + a[i]
}

console.log(a)
console.log(sum)


console.log("") //task 4

let array = [1, 2, 3, 4, 5]

for (let j = 0; j < array.length; j++) {
    console.log(array[j])
}


console.log("") //task 5

let strarray = ["string", "striing", "str3", "str4", "stringggg"]

for (j = 0; j < strarray.length; j++) {
    if(strarray[j].length >= 5) {
        console.log(strarray[j])
    }
}


console.log("") //task 6

let arrnum = [1, 2, 3, 4, 5, 10, 7, 8, 9, 6]
let d = 0

for (i = 0; i < arrnum.length; i++) {
    if(d < arrnum[i]) {
        d = arrnum[i]
    }
}

console.log(d)


console.log("") //task 7

let tnum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (i = 0; i < tnum.length; i++) {
    if(tnum[i] % 2 == 0) {
        console.log(tnum[i])
    }
}