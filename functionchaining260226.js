function login(){
    console.log("Login to app");
    search();
}

function search(){
    console.log("Perform search");
    addToCart();
}

function addToCart(){
    console.log("Add to cart");
    //login(); // This will cause an infinite loop because login() calls search(), which calls addToCart(), which calls login() again, and so on.
    // stack overflow error will occur due to infinite recursion.
}

login();

console.log("---------------------");

// Recursive function example
function billing(){
    console.log("Billing Function");
    let x = 10;
    let y = x + 10;
    console.log(y);
    billing(); // recursive call to billing function, which will cause an infinite loop and eventually lead to a stack overflow error.
}

// billing();



//factorial number : recursive