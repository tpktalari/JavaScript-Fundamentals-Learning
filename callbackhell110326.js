// callback hell : pyramid of doom
// callback hell means that we have multiple nested callbacks, which can make our code difficult to read and maintain.
// multiple asynchronous operations/tasks , depend on each other --- nested callbacks/indented callbacks

//example : coffe machine
// start the machine: 4sec
// Grind the coffee beans: 2sec
// Boil the water: 3sec
// Brew the coffee: 5sec
// Serve the coffee: 1sec
/*
setTimeout(() => {
    console.log("Hi");
}, 3000 );          // after 3 seconds, it will print "Hi"


setTimeout((name) => {
    console.log("Hi", name);
}, 3000 , 'pavan');     */     // after 3 seconds, it will print "Hi pavan"


function startMachine(callback) {
    setTimeout(() => {
        console.log("Machine started");
        callback();
    }, 5000);
};

function grindCoffeeBeans(callback) {
    setTimeout(() => {
        console.log("Grinding the coffee beans");
        callback();
    }, 2000);
}

function boilWater(callback) {
    setTimeout(() => {
        console.log("Boiling the water");
        callback();
    }, 3000);
}

function brewCoffee(callback) {
    setTimeout(() => {
        console.log("Brewing the coffee");
        callback();
    }, 5000);   
}

function serveCoffee(callback) {
    setTimeout(() => {
        console.log("Serving the coffee");
        callback();
    }, 1000);
}   


// calling the functions
startMachine(() => {
    grindCoffeeBeans(() => {
        boilWater(() => {
            brewCoffee(() => {
                serveCoffee(() => {
                    console.log("Coffee is ready!");
                });
            });
        });
    });
});

// To get rid of callback hell, we can use Promises or async/await. These techniques allow us to write asynchronous code in a more synchronous and readable manner, avoiding the deeply nested structure of callbacks.
