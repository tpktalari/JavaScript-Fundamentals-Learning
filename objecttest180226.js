let u1 = {
    name: "John",
    age: 30,
    city: "hyderaabad"
};

let u2 = {
    name: "Tom",
    age: 29,
    city: "delhi",
    country: "india"
};
console.log(u1.country); // undefined

u1 = u2; // u1 is now pointing to the same object as u2

console.log(u1.name); // Tom
console.log(u1.age); // 29
console.log(u1.country); // india

console.log(typeof u1);

let u3 = {};    
console.log(u3); // {}
u3 = u1; // u3 is now pointing to the same object as u1 and u2
console.log(u3); // { name: 'Tom', age: 29, city: 'delhi', country: 'india' }