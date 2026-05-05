// 10 is equal to 10
//pavan equal to pavan

// == -- equality operator  (Loose equality)
// === -- strict equality operator

console.log(10 == 10); // true
console.log(10 == '10'); // true 
console.log(10 == "10"); // true

console.log(10 === 10); // true
console.log(10 === '10'); // false 
console.log(10 === "10"); // false

console.log('10' === "10"); // true -- because both are string and have same value

//true = 1
//false = 0
console.log(true == 1); // true
console.log(1 == true); // true

consolelog(true === 1); // false
console.log(1 === true); // false

console.log("pavan" == "Pavan"); // false -- because of case sensitivity
console.log("pavan" === "Pavan"); // false -- because of case sensitivity

