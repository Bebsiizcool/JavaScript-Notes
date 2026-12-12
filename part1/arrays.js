let arr = [1,2,3,5,6,7,8]

// we access arrays using index number 
console.log(arr[0])

// modifying arrays 
arr[2] = 13

// arrays method and functions 
arr.push(7000) // it means we are pushing another value on new index 
arr.pop() // means removing last index value from the array
arr.shift() // means removing 1st index value from the array
arr.unshift(10) // adds new value to 0 index of the array 

// splice basically removes the value from the center 
// the first value in parameter is index value and second one tells how many value we want 
// to remove from the array 
arr.splice(2,1)

// slice basically dont edit your actuall array 
// basically it creates a new array and perform action on it 
let newarr = arr.slice(0,4)
console.log(newarr)

// reverse() will reverse your array 
let green = ["red", "yellow", "blue", "pink"]
green.reverse()
console.log(green)

// array sorting assending and desending order 
// sorting arrays in js always require a function 
let numbers = [10,55,25,2,1,8,27]
let sr = numbers.sort(function(a,b){ //always need a variable to use sort method
    return(a-b) //a-b means assending order, b-a means desending order
})
console.log(numbers)

// sort, map, filter, reduce, foreach, these all methods accept a function 
// without function you cant use them 

// foreach loop 
// foreach means for each element of array like every single one of them 
let num = [11,53,67,3,5]
num.forEach(function(val){
console.log(val+5)
})


// mapping also work with fucntion, it also go through every single value of array 
// but every time you see map in js create an empty array in your mind but map array
// have same number of elements as your main array 
let maparray = [1,3,5,6,7]
let answer = maparray.map(function(val){  // you always new to store map in variable 
    return 12 //if you dont use return, you will get undefined for all the 5 values 
})
console.log(answer)


// filter also makes a new array, when you see filter make a new array in your mind 
// what is does, it transfer or copy members from your previous array to it new array 
let lol = [1,2,4,5,6,7,8]
let newanswer = lol.filter(function(val){
    if(val>4) return true   //we only return boolean value in filter either true or false 
})
console.log(newanswer)

// reduce means we want to make one number out of array 
// means we should get only one value of array 
let at = [1,2,4,5,6,7,8]
let b = at.reduce(function(accumulator, val){
    return accumulator + val 
}, 0) // 0 is the accumulator value we can edit this 
console.log(b)

// if you want to find something in arr use find()
let c = at.find(function(val){
    return val === 2
})
console.log(c)

// destructing
// we can get the value in array like we skip the value of 3 which is index 2 
let des = [1,2,3,4,5,6]
let [a, p, , d] = dec

// spreading in arrays 
let brr = [1,5,6,78,9,6,7]
let newbrr = [...br]

console.log(arr)