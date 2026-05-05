// Arrow function : =>
// no name : anonymous function
// used in call back functions, promise, async await, array methods : map, filter, reduce etc

// 1. no param arrow function

let print = () => console.log("Hello Arrow function");
print();

// 2. single param arrow function 

let printName = (name) => console.log(name);
printName("pavan");

console.log("--------");

let printValue = (a) => console.log(a+10); // if only one line in the body of the function, we can skip the curly braces and the return keyword. it will automatically return the value.
printValue(10);

console.log("--------");

let printTotal = (num) => console.log(`total number ${num+100}`); 
printTotal(50);

console.log("-----------");
let printSum = total => console.log(total + 90); // if only one parameter is there, we can skip the parenthesis around the parameter.
printSum(1000);

console.log("--------------");

let printBilling = (billing) => {
    console.log(billing+90);
    console.log("billing is done");
    console.log("bye!!");
}
printBilling(200);

console.log("------------");
let sum = (a) => a + 4;
let r1 = sum(10);
console.log(r1);

console.log("----------");
/**
 * 
 * @param {string} str 
 * @returns 
 */
let doLoweCase = (str) => str.toLowerCase();
let r2 = doLoweCase("HELLO WORLD");
console.log(r2);

console.log("----------------");
let add = (a, b) => a + b;
let r3 = add(10, 20);
console.log(r3);

console.log("-------------");

let initBrowser = (browserName) => {
    
    switch(browserName.trim().toLowerCase()){
        case "chrome":
            console.log("Initiating chrome driver");
            return true;
        case "firefox":
            console.log("Initiating firefox driver");
            return true;
        case "edge":
            console.log("Initiating edge driver");
            return true;
        default:
            console.log("Please pass the correct browser name");
            return false;
    }
}

let flag= initBrowser("chrome");
console.log(flag);

console.log("---------------------");

let printDetails = (...details) => {
    console.log(details);
    console.log(details.length);
} 

let s1 = printDetails("pavan", "kumar", 30) ;