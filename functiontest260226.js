//duplicate functions can be written but the latest will be called and the previous ones will be ignored. This is because JavaScript does not support function overloading like some other programming languages.
// Function overloading is not supported in JavaScript.

function search(){
    console.log("hello search1");
}

function search(productName){
    console.log('hello search2', productName);
}

function search(productName,price){
    console.log('hello search3', productName,price);
}
search("laptop", 50000);

