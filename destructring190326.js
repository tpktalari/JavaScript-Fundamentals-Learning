// Destructring : clean way to extract values from arrays and objects and assign them to variables in a single line of code.

let [a, b, c]= [10, 20, 30];
console.log(a, b, c);

let arr = [40, 50, 60];
let [d, e, f] = arr;
console.log(d, e, f);

let [p, ,r] = arr;
console.log(p, r);

let ar = [10];
let [a1, b1=20] = ar;
console.log(a1, b1);

let num = [10, 20, 30, 40, 50];
let [x, y, ...rest] = num;
console.log(x, y);
console.log(rest);  


// Object destructuring : extract values from objects and assign them to variables in a single line of code.

let user = {
    name: 'John',
    age: 30,
    city: 'New York'
};

let {name, age, city} = user;
console.log(name, age, city);

console.log("==============");

let customer = {
    name: 'Alice',
    age: 25,
    city: 'Los Angeles',
    zip: 90001
};

function placeOrder({name, city}) {
    console.log(name, city);
}

placeOrder(customer);

console.log("===========================");

function lauchBrowser({browsername, headless, url}){
    console.log(browsername, headless, url);
}

let page ={
    title : 'Home Page',
    browsername : 'chrome',
    headless : true,
    url : 'https://www.google.com',
    footerOptions : ['About Us', 'Contact Us', 'Privacy Policy']
}

lauchBrowser(page);


// example of destructuring : export and import

