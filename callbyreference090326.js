let user = {
    name: "pavan",
    age: 30,
    city: "Vizag"
}

/**
 * 
 * @param {object} userObj 
 */
function printUserData(userObj){
    userObj.age = 40;
    console.log(userObj);
}

printUserData(user); // call by reference
console.log(user.age);

