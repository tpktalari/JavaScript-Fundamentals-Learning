// Promise: is used to handle asynchronous operations in JavaScript.(things that take time)
// example : fetching data from an API, reading a file, making a network request, DB query, AJAX(Asynchronous java script) calls

// Insteas of callbacks javascipt introduced promises to handle asynchronous operations in a more elegant way and avoid callback hell


// Promise:
//  you place the order: promice is created
//  preparing the food: pending state/inprogress
// food is delivered: fulfilled state/ resolved state
// restaurant  cancel the order: rejected state/ error

// 3 states of promise : pending, resolved/fulfilled & rejected

let myPromise = new Promise((resolve, reject) => {
    // asynchronous operation
    let isFoodReady = true; // change this to false to see the rejected state
    if (isFoodReady) {
        resolve("Food is ready!");
    } else {
        reject("Food is not ready!");
    }
});

myPromise
        .then((result) => {
        console.log(result); // Food is ready!
        })
        .catch((error) => {
        console.log(error); // Food is not ready!
        });

// 'then' is only for resolved state, 'catch' is only for rejected state

console.log("============================");

// real async operation : setTimeout: 3000s

let dataPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('Data is not receivedd from the server');
    }, 3000);
})

dataPromise
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        })

// real async operation with user data: setTimeout: 3000s

function fetchUSer(){
    return new Promise((resolve, reject) => {
        let flag = true;
        if (flag){
            setTimeout(() => {
                let user = {
                    name : "pavan",
                    company : "APCFSS",
                    Role : "SDET"
                };
                resolve(user);
            }, 5000);
        }
        else{
            setTimeout(() => {
                reject("User not found - 404 NOT FOUND")
            }, 2000);
        }
    })
}

fetchUSer()
        .then((user) => {
            console.log(user);
        })
        .catch((error) => {
            console.log(error);
        })
        .finally(() => {
            console.log("Disconnected with the database");
        })


console.log("===================================");

// Promise Chaining

let p1 = new Promise((resolve, reject) => {
    resolve(5);
})

p1  
    .then((any) => any * 2)
    .then((any) => any * 10)
    .then(result => console.log(result)); // 100