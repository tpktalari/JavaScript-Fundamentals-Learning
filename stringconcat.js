// concat -- merge -- add
let a = 10;
let b = 20;
let c = a + b;
console.log(c); // 30

console.log("Hello " + "World"); // Hello World
console.log("Hello " + "World" + "!!!"); // Hello World!!!

let x = "Hello";
let y = "Autmation";
console.log(a + b + x + y); // 30HelloAutomation
console.log(x + y + a + b); // Hello automation1020

console.log(x + y + (a + b)); // Hello automation30
console.log(a + b + x + y + a + b); // 30HelloAutomation1020

console.log('the value of a is ' + a ); // the value of a is 10
console.log('the value of b is ' + b ); // the value of b is 20 
console.log('the sum of a and b is ' + (a + b) ); // the sum of a and b is 30