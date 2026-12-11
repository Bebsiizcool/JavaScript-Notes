// 1. print numbers 1 to 10
for (let i = 1; i<=10; i++){
    console.log(i)
}

// 2. print nubmers from 10-1 using while loop 
let i = 10
while(i>=1){
    console.log(i)
    i--
}

// 3. print even numbers from 1-20 using a for loop 
for(let i=1; i<=20; i++){
   if(i%2 === 0){
    console.log(i)
   }
}

// 4. print odd numbers from 1-15 using a while loop 
let e = 1 
while(e<=15){
    if(e%2 != 0){
        console.log(e)
    }
    e++
}

// 5. print the table of 5 
for (let i = 1; i<=10; i++){
    console.log(5 * i)
}

// 6. find the sum of number from 1-100 using a loop 
let sum = 0
for(let i= 1; i<=100; i++ ){
    sum = sum + i
}
console.log(sum)

// 7. print all numbers from 1-50 that are divisible by 3 
for(let i=1; i<=50; i++){
    if(i%3 ===0){
        console.log(i)
    }
}

// 8. ask the user for a number and print whether each number from 1 to that number is even or odd 
let val = prompt("give a number")

for(let i=1; i<=val; i++){
    if(i%2===0){
        console.log(`${i} is even`)
    }
    else{
        console.log(`${i} is odd`)
    }
}

// 9. count how many numbers between 1-100 are divisible by both 3 and 5 
for(let i = 1; i<=100; i++){
    if(i%3 ===0 && i%5 ===0){
        console.log(i)
    }
}

// 10. stops at multiple of 7 using break 
for(let i=10; i<=100; i++){
    console.log(i);
    if(i%7===0){
        break
    }
    
}

// 11. skip multiple of 3 using continue 
for(let i =1; i<20; i++){
    if(i%3 ===0){
        continue
    }
    console.log(i)
}

// 12. print firdt 5 odd numbers only 
let count = 0
for(let i = 1; i<=100; i++){
    if(i%2===1){
        count++
        console.log(i)
    }
    if(count === 5){
        break
    }
}