// 1. simple function: no input no return

function test(){ // 0 input , no return
    console.log("Hello Function");
    // no output- no return - void
}

// calling the function
test();

// 2. no input but return value

function getTrainerName(){
    console.log("get trainer name");
    let trainerName = "Naveen";
    return trainerName; // return value
}

let name = getTrainerName(); // we can store the return value in a variable
console.log(name); // Naveen

console.log(getTrainerName()); // we can also directly print the return value without storing it in a variable

// 3. function with input and return value
    /**
     * 
     * @param {number} a 
     * @param {number} b 
     * @returns 
     */
function add(a, b){
    console.log("add function");
    let c = a + b;
    return c; // return value
}

let result = add(10, 20); // 30
console.log(result);

// call by value
// parameters means variable that we define in the function definition 
// arguments means value that we pass to the function when we call it.

// 4. 
    // Acceptance criteria: Create function, which will calculate student marks... range 1 - 100
    // input param: studentName (string)
    // return marks of that student (number)
    // if student name is not found, return -1
/**
 * 
 * @param {string} studentName 
 * @returns 
 */
function getStudentMarks(studentName){
    console.log("Getting marks for student : ", studentName);

    if(studentName === "ravi"){
        return 90;
    }
    else if(studentName === "uday"){
        return 80;
    }
    else if(studentName === "ankit"){
        return 100;
    }
    else{
        console.log(`${studentName} is not found`);
        return -1;
    }
}

let marks = getStudentMarks("pavan");
console.log(marks);

console.log("--------------------");

/**
 * 
 * @param {string} studentName 
 * @returns 
 */
function getMarks(studentName){
    console.log("Getting marks for student : ", studentName);
    switch (studentName.trim().toLowerCase()) {
        case "ravi":
            return 90;
        case "uday":
            return 80;
        case "ankit":
            return 100;
        case "pavan":
            return 95;
        default:
            console.log(`${studentName} is not found`);
            return -1;
    }}

let marks2 = getMarks("pavan");
console.log(marks2);

console.log("--------------------");

function getTotalBilling(price,tax,lateFee){
    console.log("calculating the final billing");
    let total = price + tax + lateFee;
    return total;
}

let amount = getTotalBilling(1000, 100, 50); // 1150
console.log(amount);
console.log(typeof getTotalBilling);

console.log(getTotalBilling.name);
console.log(getTotalBilling.length);