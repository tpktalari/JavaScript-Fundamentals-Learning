//** Interview Questions **
// let p1= Promise.resolve('Task 1 is completed')
// let p2 = Promise.reject('500 error')
// p1.then((result) => console.log(result));
// p2.catch((error) => console.log(error));

//1. promise.all(); : run multiple promises in parallel mode and wait until all of them succeed.
let p1= Promise.resolve('Task 1 is completed')
let p2= Promise.resolve('Task 2 is completed')
let p3= Promise.resolve('Task 3 is completed')

Promise.all( [p1,p2,p3] )
        .then((result) => { 
            console.log(result);
        });

// with wait
let p11 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Display logo on the page') ;
    }, 1000);
});

let p12 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Load the login form') ;
    }, 5000);
});

let p13 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Load the footer of the page') ;
    }, 3000);
});

Promise.all([p11,p12,p13])
        .then((result) => {
            console.log(result);
        })


// one of them rejected /failed (If any one promice failed all promises will be failed using the promise.all() method)

let c11 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Display logo on the page') ;
    }, 1000);
});

let c12 = new Promise((resolve, reject) => {
    setTimeout(() => {
       reject('login form error with loading.....') ;
    }, 2000);
});

let c13 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Load the footer of the page') ;
    }, 3000);
});

Promise.all([c11,c12,c13])
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        });

// 2. promise.race(); : return the first promise that finishes inrrespection of the outcome reject/resolve.
 
let t11 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Display logo on the page') ;
    }, 1000);
});

let t12 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('load login form ') ;
    }, 2000);
});

let t13 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Load the footer of the page') ;
    }, 3000);
});

Promise.race([t11,t12,t13])
        .then((result) => {
            console.log(result);
        });

clg("=================================");

let a11 = new Promise((resolve, reject) => {
    setTimeout(() => {
       reject('Error Display logo on the page') ;
    }, 1000);
});

let a12 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('load login form ') ;
    }, 2000);
});

let a13 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Load the footer of the page') ;
    }, 3000);
});

Promise.race([a11,a12,a13])
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        });
    

// 3. promise.allSettled(); : wait until all the promises are settled (either resolved or rejected) and return the result as an array of objects with status and value/reason.

let s11 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Display logo on the page') ;
    }, 1000);
});

let s12 = new Promise((resolve, reject) => {
    setTimeout(() => {
       reject('error load login form ') ;
    }, 2000);
});

let s13 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Load the footer of the page') ;
    }, 3000);
});

Promise.allSettled([s11,s12,s13])
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        });

// 4. promise.any(); : wait until any one of the promises is resolved and return the result of the first resolved promise. If all promises are rejected, it will return an AggregateError.
// if all promises are resolved it will return the result of the first resolved promise. If all promises are rejected, it will return an AggregateError.

let x11 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('Display logo on the page') ;
    }, 1000);
});

let x12 = new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve('load login form ') ;
    }, 2000);
});

let x13 = new Promise((resolve, reject) => {
    setTimeout(() => {
       reject('Load the footer of the page') ;
    }, 500);
});

Promise.any([x11,x12,x13])
        .then((result) => {
            console.log(result);
        });

clg("=================================");

let y11 = new Promise((resolve, reject) => {
    setTimeout(() => {
       reject('Display logo on the page') ;
    }, 1000);
});

let y12 = new Promise((resolve, reject) => {
    setTimeout(() => {
       reject('load login form ') ;
    }, 2000);
});

let y13 = new Promise((resolve, reject) => {
    setTimeout(() => {
       reject('Load the footer of the page') ;
    }, 500);
});

Promise.any([y11,y12,y13])
        .then((result) => {
            console.log(result);
        }).catch((error) => {
            console.log(error);
        });