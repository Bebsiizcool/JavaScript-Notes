// function in js 

// simple function 
function abcd(){
}

// function expression 
let fnc = function(){
}

// fat arrow function 
let yellow = ()=>{
}

// parameters in functions 
function dance(val1){
    console.log(`${val1} is dancing`)
}
dance("horse")
dance("rabbit")
dance("fox")

// addition using parameters and arguments
function add(num1, num2)//parameters
{
    console.log(num1+num2)
}

add(100,100) //arugments

// rest and spread paramters are same, represented by ... 
function prints(...val){
    console.log(val)
}
prints(1,2,4,5,67,8,8,9,9)

// this same thing if we use in function we call it rest 
// and this same thing if we use in arrays or objects its called spread operator

// first class functions - means using fucntions as values or variables 
let green = function(e){
    console.log("yellow")
}

// higher order functions - means a function which returns another function 
// or use another function in its parameters 
function adcdf(val){
    console.log(val)
}
adcdf(function(){
    console.log(yellow)
})

// pure function - a function which do not changes the value outside the function 
// impure function - a function which changes the value outside the function 


// closures - a function which returns another functions and use its parents function variable
function red(){
    let a = 12
    return function(){
        console.log(a)
    }
}
// best example of closure is react components 

// this is what we called iife - immediately envoke function expression 
(function(){
}) ()

// Hoisting -- using a function before its decelaration and defination
pink()

function pink(){
    console.log("pink")
}