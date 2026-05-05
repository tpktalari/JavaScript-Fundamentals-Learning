// call back: a CB function is a function that is passed as an argument to another function which will be called later.

// call by value
// call by obj reference
// call by function : call back 

let sayHi = function() {
    console.log("Hi");
}

function greet(callback){
    callback();
}

greet(sayHi); // Hi

console.log("================================");

function greet1(name){
    console.log("Hi, " + name);
}

function processUser(username, callback){
    console.log("Processing.....");
    callback(username);
}

processUser("John", greet1); // Hi John


console.log("================================");

//Utility Functions
let add = (a, b) => a + b;
let sub = (a, b) => a - b;
let mul = (a, b) => a * b;
let div = (a, b) => a / b;

// Core Function: End user function
function calculator(num1, num2, callbackoperation){
    let result = callbackoperation(num1, num2);
    console.log(result);
} 

calculator(10, 20, add);
calculator(10, 20, sub);
calculator(10, 20, mul);
calculator(10, 20, div);

console.log("=========================");

function initDriver(browserName){
    console.log('browser name' , browserName);

    switch (browserName.trim().toLowerCase()) {
        case 'chrome':
            console.log('Initializing Chrome driver');
            return true;
        case 'firefox':
            console.log('Initializing Firefox driver');
            return true;
    
        default:
            console.log("please pass the right browser", browserName);
            return false;
    }

};

function enterURL(browserName, url, callback){
    console.log("Statring the test case execution");
    if (callback(browserName)){
        console.log("Enter the URL", url);
    }
    
}

enterURL("FIREFOX", "https://www.google.com", initDriver);

console.log("=========================");

function mycalci(num1, num2, callback){
    return callback(num1, num2);
}
    
let result = mycalci(10, 20, (a, b) => a + b);
console.log(result);
