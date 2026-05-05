// IIFE : Immediately Invoked Function Expression
// has no name : Anonymous function

(function () {
    console.log("Helloo IIFE");
    console.log(10 + 20);

    //read test data from csv/excel
    //DB connection code
    //start the server

})();


(function (browser) {
    console.log("Helloo IIFE");
    console.log(10 + 20);
    console.log(browser);

    //read test data from csv/excel
    //DB connection code
    //start the server

})('chrome');


