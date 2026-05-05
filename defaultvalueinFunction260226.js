// default value in function

// In JavaScript, you can assign default values to function parameters. This means that if a parameter is not provided when the function is called, it will take on the default value specified in the function definition.

/**
 * 
 * @param {*} username 
 * @param {*} password 
 * @param {*} role 
 * @param {*} status 
 */
function login(username , password, role = "admin", status = "active"){
    console.log(username, password, role, status);
}

login("pavan", "pwd@123"); // role will take the default value "admin"

login("pavan", "pwd@123", "seller"); // role will take the value "seller" provided in the function call