// ** Async/Await **
// async function: async keyword as a prefix
// it will always return a promise (generally)
// inside the async function body: we have to write multiple await(asynchronous/promises) steps

// async/await is a syntactic sugar over promises, it makes the code look more cleaner and easier to read and understand
// it is used to handle asynchronous operations in a more elegant way and avoid callback hell

// calling a method/anystep which is returning the promise : we have to use await keyword to get the result of that promise and assign it to a variable and use that variable for further processing
// await keyword can only be used inside the async function body

function fetchdata(){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            resolve("User Data");
        }, 3000);  
    })
}

async function getData(){
    console.log("Fetching Data.....");
    let result = await fetchdata();
    console.log(result);
    console.log("Data fetching done.....");
}

getData();


console.log("========================");



// All are asynchronous functions
function startMachine(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Machine started");
            resolve();
        }, 5000);
    })
}

function grindBeans(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Grinding the cofee beans");
            resolve();
        }, 3000);
    })
}

function boilWater(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Boiling the water");
            resolve();
        }, 2000);
    })
};

function brewCofee(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Brewing the cofee");
            resolve();
        }, 3000);
    })
};

function pourCofee(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Serving the Coffe into a cup");
            resolve();
        }, 1000);
    })
}

async function makeCofee(){
    await startMachine();
    await grindBeans();
    await boilWater();
    await brewCofee();
    await pourCofee();
    console.log("COfee ready");
};

makeCofee();



