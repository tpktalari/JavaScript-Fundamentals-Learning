let user = {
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

// for in loop - iterating over object properties
for(let key in user){
    console.log(key, ":", user[key]);
}

console.log(user.devices.length);

