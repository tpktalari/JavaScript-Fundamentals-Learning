let num = [10, 20, 30, 40]; // 0-3 , l=4

// to print all the elements in the array

for(let i = 0; i<=num.length-1; i++) {
    console.log(num[i]);
}

for(let i = 0; i<num.length; i++) {
    console.log(num[i]);
}


console.log("==============================");
// for of loop - ES6  

for(let element of num) {
    console.log(element);
}

console.log("===============================");

// for in loop - ES6

for(let index in num) {
//    console.log(index);
    console.log(index + " : " + num[index]);
}

console.log("===============================");

let empData = ["pavan", 1696, "SDET1", "regular", "Band5", 2023];

for(let element of empData) {
    console.log(element);
        if(element === "SDET1") {
            console.log("12% hike");
            break;
        }
}

// print the elements in reverse order
for(let i = empData.length-1; i >= 0; i--) {
    console.log(empData[i]);
}

