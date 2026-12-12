// 1. create an array with 3 fruits and print the second fruit 
let fruits = ["mango", "grapes", "peach"]
console.log(fruits[1])

// 2. add pineapple at the end and apple at the begining of this array 
fruits.push("apple")
fruits.unshift("pineapple")
console.log(fruits)

// 3. replace peach with kiwi in the array 
fruits.pop()
fruits.push("kiwi")
console.log(fruits)

// 4. remove the last item using a method 
let numbers = [1,2,4,5,6]
numbers.pop()

// 5. insert red and blue at index 1 in this array 
let colors = ["green", "yellow"]
colors.splice(1,0, "red", "green")
console.log(colors)

// 6. extract middle 3 elements from this array 
let items = [1,2,3,4,5,6]
let newitems = items.slice(1, 4)
console.log(newitems)

// 7. sort this array alphabattically and then reverse it 
let names = ["zara", "arjun", "mira", "bavya"]
names.sort() // by defualt it we will sort in alphabatically order
names.reverse()
console.log(names)

// 8. use .map to square each number 
let arr = [1,2,3,4,5]
let newarr = arr.map(function(val){
    return val*val
})
console.log(newarr)

// 9. use filter() to keep numbers greater than 10 
let arr1 = [5,12,8,20,3]
let newarr1 = arr1.filter(function(val){
        return val >10
})
console.log(newarr1)

// 10. use reduce to find the sum of this array 
let arr2 = [10,20,30]
let newarr2 = arr.reduce(function(acc, val){
    return acc+val
},0)
console.log(newarr2)

// 11. use find to get the first number less than 10 
let arr3 = [12,15,3,8,20]

let ans = arr3.find(function(val){
    return val < 10
})
console.log(ans)

// 12. destructure this array to get first and last name 
let fullnames = ["sharma", "harsh"]
let [a,b] = fullnames

// 13 merge 2 arrays using spread operator 
let d = [1,2]
let g = [3,4]

let u = [...d ,...g]
console.log(u)