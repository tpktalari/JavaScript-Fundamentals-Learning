//JS object --> JSON : serialization, stringification(marshalling)
// JSON --> JS object : deserialization, parsing(unmarshalling)
// JSON : JavaScript Object Notation

//API Automation :
//POST call: url, json payload, headers
//user object in JS --> JSON string --> send in POST call
//api responce : JSON string --> JS object --> read values

let user = {
    name: "John",
    age: 30,
    city: "hyderaabad",
    isActive: true
}

//JS object --> JSON string (serialization, stringification(marshalling))
let userJson = JSON.stringify(user , null, 2) // JS object --> JSON string
console.log(userJson);
console.log(typeof userJson);

//JSON string --> JS object (deserialization, parsing(unmarshalling))
let parsedUser = JSON.parse(userJson) // JSON string --> JS object
console.log(parsedUser);
console.log(typeof parsedUser);

console.log(user.name === parsedUser.name);

console.log("==========================");

let user1 = {
    name: "John",
    age: 30,
    city: "hyderaabad",
    isActive: true,
    address: {
        street: "123 Main St",
        zip: "12345"
    },
    devices : ["laptop", "phone", "tablet"]
};

let user1Json = JSON.stringify(user1 , null, 2) // JS object --> JSON string
console.log(user1Json);
console.log(typeof user1Json);

let parsedUser1 = JSON.parse(user1Json);
console.log(parsedUser1);
console.log(typeof parsedUser1);

console.log(user1.devices.length === parsedUser1.devices.length);