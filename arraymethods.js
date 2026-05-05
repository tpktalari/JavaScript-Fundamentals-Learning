let num = [10, 20, 30, 40];
// Array methods: built in functions to perform operations on arrays

// 1. push() - add new element at the end of the array
num.push(50);
console.log(num); // [ 10, 20, 30, 40, 50 ]

num.unshift(5); // add new element at the beginning of the array
console.log(num); // [ 5, 10, 20, 30, 40, 50 ]

num.pop(); // remove the last element from the array
console.log(num); // [ 5, 10, 20, 30, 40 ]

num.shift(); // remove the first element from the array
console.log(num); // [ 10, 20, 30, 40 ]

//splice() - add/remove elements from the array at a specific index

let fruits = ["apple", "banana", "orange", "grapes"];
fruits.splice(0, 1, "mango"); // add new element at index 0 and remove 1 element
console.log(fruits); // [ 'mango', 'banana', 'orange', 'grapes' ]

fruits.splice(3,1); // remove 1 element at index 3
console.log(fruits); // [ 'mango', 'banana', 'orange' ]

// fruits.splice(0 , 2, ['kiwi', 'watermelon']); // add new element at index 0 and remove 2 elements
// console.log(fruits); // [ [ 'kiwi', 'watermelon' ], 'orange' ]

console.log("------------------------------");

let marks = [1, 2, 3, 4, 1, 5, 6, 1];

console.log(marks.indexOf(1)); // 0 - first occurrence of 1
console.log(marks.indexOf(1, marks.indexOf(1)+1)); // 4 - first occurrence of 1 after index 2
console.log(marks.indexOf(1,marks.indexOf(1, marks.indexOf(1)+1)+1)); // 7 - first occurrence of 1 after index 5
console.log(marks.lastIndexOf(1)); // 7 - last occurrence of 1
console.log(marks.indexOf(10)); // -1 - element not found

let myfruits = ["apple", "banana", "orange", "apple", "grapes", "apple", "kiwi", "watermelon"];

console.log(myfruits.indexOf("apple")); // 0 - first occurrence of apple
console.log(myfruits.indexOf("apple", myfruits.indexOf("apple")+1)); // 3 - first occurrence of apple after index 1
let p = myfruits.indexOf("apple", myfruits.indexOf("apple")+1)
console.log(myfruits.indexof("apple", p+1)); // 5 - first occurrence of apple after index 4
console.log(myfruits.lastIndexOf("apple")); // 5 - last occurrence of apple
