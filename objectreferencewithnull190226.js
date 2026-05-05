let user = {
    name: "John",
    age: 30,
    city: "Vizag",
    isActive: true,
};

// user = null; // object reference with null value
// console.log(user.name); // TypeError: Cannot read properties of null (reading 'name')

let u1 = {
    name: "pavan",
    age: 30,
    city: "pune",
};

user = u1; // object reference with another object value

// garbage collection : unreferenced objects are automatically removed from memory by JS engine
// 'user' object is now eligible for garbage collection as it is no longer referenced by any variable.