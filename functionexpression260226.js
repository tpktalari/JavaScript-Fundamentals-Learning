// function expression

let cart = function addToCart(productName){
      console.log("Add To Cart", productName);
      return true;
}
console.log(cart); // function definition output-[Function: addToCart]

// function expression name: cart
//actual function name: addToCart

// addToCart(); // This will cause an error because addToCart is not defined in the global scope. It is only accessible through the variable cart.

// call the function: 
let n1 = cart("iphone");
console.log(n1);








