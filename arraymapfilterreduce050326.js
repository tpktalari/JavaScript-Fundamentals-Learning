// 1. map: transform every element of the given array
    //returns a new array with the transformed elements

let number = [1, 2, 3, 4, 5];

 let num = number.map(e => e * 2);
 console.log(num);
console.log(number);

let square = number.map(e => e * e);
console.log(square);
console.log(number);

let empNames = ["pavan", "kumar", "reddy", "sai"];
let upperCaseNames = empNames.map(e => e.toUpperCase());
console.log(upperCaseNames);
console.log(empNames);

// 2. filter: filter the elements based on the given condition
// returns a new array with the filtered elements

let numbers = [1, 22, 3, 48, 5, 68, 7, 84, 9, 10];
let filteredNumbers = numbers.filter(n => n > 30);
console.log(filteredNumbers);
console.log(numbers);

let evenNumbers = numbers.filter(n => n % 2 === 0);
console.log(evenNumbers);
console.log(numbers);

let oddNumbers = numbers.filter(n => n % 2 !== 0);
console.log(oddNumbers);
console.log(numbers);


let names = ["pavan", "kumar", "reddy", "sai", "test", "js", "java", "python"];
let filteredNames = names.filter(n => n.length > 3);
console.log(filteredNames);
console.log(names);

let productNames = ["apple laptop", "applemobile", "tablet", "monitor", "keyboard", "samsung", "apple iph", "dell"];
let filteredProductNames = productNames.filter(p => p.startsWith("apple")).filter(p => p.includes("iph"));
console.log(filteredProductNames);


// 3. reduce: reduce the given array to a single value based on the given condition
// returns a single value

let numData = [10, 20, 30, 40, 50];
let sum = numData.reduce((sum , n) => sum + n , 0); // 0 is the initial value of the sum
console.log(sum);

let empAdress = ["123 Main St", "456 Oak Ave", "789 Pine Rd", "USA"];
let combinedAddress= empAdress.reduce((adress, word) => adress + word + " ", "");
console.log(combinedAddress);

//chain map, filter, reduce
// number array: even --> square them --> sum of the squares

let numArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let result = numArray.filter(n => n % 2 === 0).map(n => n * n).reduce((sum, e) => sum + e, 0 );
console.log(result);
