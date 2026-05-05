let u1 = {
    name: "John",
    age: 30,
    city: "hyderaabad"
};

let u2 = {
    name: "Tom",
    age: 29,
    city: "delhi"
};

let u3 = {
    name: "Jack",
    age:40,
    city: "vizag"
};

console.log(u1);
console.log(u2);
console.log(u3);

console.log("================================");
u1 = u2; // u1 is now pointing to the same object as u2

console.log(u1);
console.log(u2); 
console.log(u3);

console.log("================================");
u2 = u3; // u2 is now pointing to the same object as u3

console.log(u1);
console.log(u2); 
console.log(u3);

console.log("================================");
u3 = u1; // u3 is now pointing to the same object as u1 and u2

console.log(u1);
console.log(u2); 
console.log(u3);


