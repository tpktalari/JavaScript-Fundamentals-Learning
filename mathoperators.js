// addition -- +
console.log(1 + 2); // 3

console.log("1"+1); // 11 -- string concatenation
console.log("1"+"1"); // 11 -- string concatenation


// subtraction -- -
console.log(1 - "1"); // 0 -- string converted to number
console.log("5" - 2); // 3 -- string converted to number
console.log("5" - "2"); // 3 -- string converted to number

console.log("5" - "hellow"); // NaN -- string converted to number but "hellow" cannot be converted to number
console.log("hellow" - 10); // NaN -- string converted to number but "hellow" cannot be converted to number
console.log("hellow" - "10"); // NaN -- string converted to number but "hellow" cannot be converted to number
console.log("hellow" - "world"); // NaN -- string converted to number but "hellow" and "world" cannot be converted to number

//multiplication -- *
console.log(2 * 3); // 6
console.log(-1 + "1" * 1); // 0 -- string converted to number
console.log("2" * 3); // 6 -- string converted to number
console.log(1 + "1" - 2); // 0 -- string concatenation then subtraction

// Division -- /
console.log(10 / "2"); // 5 -- string converted to number
console.log("10" / "2"); // 5 -- string converted to number
console.log(10 + "10" / "2"); // 15 -- string converted to number then division then addition
console.log(10 + "10" + 10); // 101010 -- string concatenation
console.log(10 - "10" - 10); // -10 -- string converted to number then subtraction
console.log(10 + "10" - 10); // 1000 -- string converted to number then subtraction
console.log("10" / "hello"); // NaN -- string converted to number but "hello" cannot be converted to number
console.log("hello" / 2); // NaN -- string converted to number but "hello" cannot be converted to number


// Unary plus operator -- +   string to a number with unary plus operator +
console.log("42"); //string 42
console.log(+"42"); //number 42

let billingAmount = "1000"; // to add 100 to billing amount 
console.log(billingAmount + 100); // 1000100 -- string concatenation
console.log(+billingAmount + 100); // 1100 -- string converted to number then addition

// Unary minus operator -- -   string to a number with unary minus operator - unary negation
console.log("42"); //string 42
console.log(-"42"); //number -42
console.log(-"42" + 10); // -32 -- string converted to number then unary negation then addition
console.log(-billingAmount+200 ); // -800 -- string converted to number then unary negation then addition

console.log(Number.parseInt(billingAmount)+100);

let bmi = "24.5";
console.log(Number.parseFloat(bmi)+1.5); // 26.0

