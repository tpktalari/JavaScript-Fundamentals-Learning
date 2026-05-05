 let name = 'John';

 function add(a, b){
    return a + b;
}


 function test(){
    console.log("test started");
}

export default function print(){
    console.log("default function");
}

export let user = {
    name : 'Alice',
    age : 25,
    city : 'Los Angeles'
}

let addTwoNums = (a, b) => a + b;

// console.log('name');
// console.log(add(10, 20));

// Until now we called the methods and various within the same file, but in real time we will be calling the methods and variables across different files.
// we can perform this by using export and import keywords in js.

// export : we can export the variables and methods from one file to another file using the export keyword in js.

// import : we can import the variables and methods from one file to another file using the import keyword in js.


// we can write export keyword before the variable and method declaration to export them from the file. we can also write export keyword at the end of the file to export multiple variables and methods together from the file.

export { name, add, test, addTwoNums };


// multiple default export : we can have only one default export in a file. if we write multiple default export in a file it will throw an error. 
// default export will not be applicable for object destructuring.