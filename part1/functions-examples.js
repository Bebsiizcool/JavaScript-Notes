// 1. difference between function decelaration and expression in terms of hosting 
// function declaration can be hoist 
// function expression cant be hoist 

// converting in arrow function 
const multiply = (a,b)=>{
    return a * b 
}

// 2. use rest parameters to accept any number of scores and return the total
// function add (...val){
//     let total = 0
//     val.forEach(function(e){
//         total = total + e
//     })

//     return total
// }

// console.log(add(1,2,3,4,5,6,7))

// 3.fixing this using early reutrns 
// function checkage(age){
//     if(age<18) return console.log("too young");
//     if(age>18) return console.log("allowed");
    
// }

// checkage(19)

// 4. can you assin a function to a variable and then calll it? 
// let a = function(){
//     console.log("hello")
// }
// a()

// 5. pass a function into another function and execute inside 
// function pass(val){
//     val()
// }

// pass(function(){
//     console.log("yellow")
// })

// convert this function into iife 
(function(){
    console.log("initialized")
})()