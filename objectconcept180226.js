// object are non premtive data type in js
// reference
// object is a collection of key value pair

let user = {
    name: "john",
    age: 30,
    isAdmin: true,
    "likes js": true,
    adress : {
        city: "new york",
        country: "usa",
        zip: 12345
    },
    name: "pavan"  // if we try to add a property that already exists, it will overwrite the existing property
};

console.log(user);
console.log(user.name);
console.log(user.tel); // if we try to access a property that does not exist, it will return undefined

// we can also use square bracket notation to access the properties of an object
console.log(user["name"]);
console.log(user["likes js"]);

//get the keys of an object
console.log(user.adress);
console.log(user.adress.city);
console.log(user.adress.country);
console.log(user.adress["zip"]);

// adding a new property to an object
user.email = "john@example.com";
console.log(user);

// deleting a property from an object
// delete user.age; // delete operator is used to delete a property from an object
delete user["likes js"];
console.log(user);

