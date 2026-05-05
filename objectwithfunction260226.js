let user ={
    //properties :key value pair
    name : "pavan",
    age : 30,
    email : "test@gmail.com",
    dept : "QA",
    salary : 50000,
    city : "Vizag",

    //functions : behavior of the object
    // Inside the object, function expression is not allowed. We can only write function definition. dont need to write 'function' keyword while writing function definition inside the object.
    login(username, password){
        console.log(`Logging in as ${username} with password ${password}`);
    },
    coding(){
        console.log("Coding in JavaScript");
    }
}

console.log(user);
console.log(user.name);
user.login("pavan", "pwd@123");
user.coding();



let loginPage ={
    
    username : "pavan@gmail.com",
    password : "pwd@123",
    role : "admin",

    login(){
        console.log("login to the app using the " + this.username);
        this.resetPwd();
    },
    resetPwd(){
        console.log("Reset Password");
    },
    logout(){
        console.log("Logout");
    }
}

loginPage.login(); 