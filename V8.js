let x = 10;
let y = 20;
let z = x + y;
console.log(z) //30


//node --print-bytecode V8.js
//node --trace-opt V8.js

function add(a, b) {
    return a + b;
}


for(let i = 0; i < 100000000; i++) {
    add(2, 3);
}



//java , javascript , python ---> which is faster? java
//java -> bytecode -> JIT -> machine code
//javascript -> AST -> bytecode -> JIT -> machine code
//in java 80% things checked at compile time 20% left during runtime hence java is faster
//in javascript 100% things checked at runtime hence javascript is slower compared to java.

// then why is playwright is faster?
// beacause of playwright architecture.

//Typescript is a compile time language 80% things checked at compile time 20% left during runtime