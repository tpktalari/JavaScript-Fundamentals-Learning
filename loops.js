// 1. while loop:
let i = 1;
while(i <= 10){
    console.log(i);
    i++;
}


//2. for loop:
for(let j = 1; j <= 10; j++){
    console.log(j);
};

for(let k = 10; k >= 1; k--){
    console.log(k);
}   

let l = 1
for(; l<=10; l++){
    console.log('hello NaN')  ;
}

let p = 1
for(; p<=10; ){
    console.log('hello NaN')  ;
    p++;
}

console.log("==============================");

for(; ;){
    console.log("Welocme to tajmahal");
}

// do while loop:
let m = 1;
do{
    console.log(m);
    m++;
    
}while(m <= 10);


// use cases
// while loop:  when you don't know the number of iterations in advance, and you want to keep looping until a condition is met.
    // - wait for element on the page
    // - wait for page loading
    // - calendar app: keep asking user for input until they enter a valid date
    // - web table pagination: keep clicking "next" until there are no more pages to load
    // -Infinite scrolling: keep loading more content as the user scrolls down the page until there is no more content to load.
// for loop: when you know the number of iterations in advance, and you want to execute a block of code a specific number of times.
// do while loop: when you want to execute a block of code at least once, and then continue looping until a condition is met.

// for loop: When number of iteration are fixed
    // - drop-down: month :12
    // - date: 1 - 31
    // - arrays: fixed

// do-while loop: when you want to execute a block of code at least once, and then continue looping until a condition is met.
    // - element is already present on the page ... click on the ele---- break the loop


// foreach
// for of
// for in