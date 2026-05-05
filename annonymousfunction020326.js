// has no name  : Anonymous function    
// Hoiseting not applicable for anonymous function, we need to define the function before calling it. otherwise it will throw an error : ReferenceError: Cannot access 'myFunction' before initialization

let myFunction = function() {
    console.log("annonymous function");
    return 100;
}

console.log(myFunction);
let t1 = myFunction();
console.log(t1);


console.log("--------------");
/**
 * 
 * @param {string} browserName 
 */
let initiateDriver = function(browserName){
    console.log(`browser name is : ${browserName}`);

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

 let isInit= initiateDriver("chrome");
 if (isInit){
    console.log("Driver is initiated successfully, you can start your automation script");
 }

