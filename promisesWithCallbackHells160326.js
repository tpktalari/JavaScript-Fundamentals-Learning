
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


startMachine()  
        .then(() => grindBeans())
        .then(() => boilWater())
        .then(() => brewCofee())
        .then(() => pourCofee())
        .then(() => console.log("Machine stopped"))
        .finally(() => console.log("go back to your desk"))