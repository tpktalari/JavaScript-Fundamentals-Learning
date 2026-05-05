// Collection different or similar data in JS
// Array : [] dynamic

// number array - homogeneous: 1D Array
let num = [10 , 20, 30, 40];

console.log(num); // [10, 20, 30, 40]
console.log(typeof num); // object

console.log(num[-1]); // undefined
console.log(num[0]); // 10 
console.log(num[3]); // 40
console.log(num[4]); // undefined

console.log(num.length); // 4
console.log("lowest index", 0); // 0
console.log("highest index", num.length-1); // 3

num[4] = 50; // add new element at index 5
console.log(num); //
console.log(num.length); // 5

num[10] = 100; // add new element at index 10
console.log(num); // [ 10, 20, 30, 40, 50, <5 empty items>, 100 ]
 console.log(num[8]); // undefined
 console.log(num[9]); // undefined
console.log(num[10]); // 100

num[8] = 100; 
console.log(num); // [ 10, 20, 30, 40, 50, <3 empty items>, 100, <1 empty item>, 100 ]

console.log("-------------------------------");

let sName = ["pavan", "jack"];
console.log(sName); // [ 'pavan', 'jack' ]
 sName[0] = "akhil"; // update existing element
console.log(sName); // [ 'akhil', 'jack' ]

sName[5] = "mohan"; // add new element at index 5
console.log(sName); // [ 'akhil', 'jack', <3 empty items>, 'mohan' ]

console.log("-------------------------------");

// heterogeneous array
let empData = ["pavan", 1696, "SDET1", "regular", "Band5"];
console.log(empData); // [ 'pavan', 1696, 'SDET1', 'regular', 'Band5' ]

console.log("----------------------------");

const arr = [10, 20, 30];
arr[0] = 100;  // update existing element
console.log(arr); // [ 100, 20, 30 ]

//arr = [1,2,3]; // TypeError: Assignment to constant variable.

console.log("----------------------");

// String array - homogeneous
let pNames = ["pavan", "akhil", "mohan", "sai", "kumar"];

console.log("------------------------------");

let ar = Array.of(10, 20, 30); // [10, 20, 30]; // Array.of() method creates a new Array instance with a variable number of arguments, regardless of number or type of the arguments.
console.log(ar); // [ 10, 20, 30 ]

console.log("------------------------------");

let pro = Array.from("pavan"); // [ 'p', 'a', 'v', 'a', 'n' ] // Array.from() method creates a new, shallow-copied Array instance from an array-like or iterable object.
console.log(pro); // [ 'p', 'a', 'v', 'a', 'n' ]

Array.from('12345'); // [ '1', '2', '3', '4', '5' ]
console.log(Array.from(12345)); // Array.from requires an array-like or iterable object - number is not iterable