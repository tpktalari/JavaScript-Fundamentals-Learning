let num = [
    [1, 2, 3],
    [10, 20, 30],
    [100, 200, 300]
];
// 3x3 Array -balanced 2D Array [rows][columns] 

// console.log(num[0] [0]); // 1
// console.log(num[0] [1]); // 2

// index - normal loop
for(let i = 0; i< num.length; i++){
    for(let j = 0; j<num[i].length; j++){
        console.log(num[i][j]);
    }   
}


for(let i = 0; i< num.length; i++){
    for(let j = 0; j<num[i].length; j++){
        process.stdout.write(num[i][j] + " ");
    }   
    console.log(); // newline after each row
}

console.log (num);

console.log("==============================");

//jagged Array
let jaggedArr = [
    [1, 2, 3],
    [10],
    [100, 200, 300, 400],
    [90, 80]
];

for(let i = 0; i< jaggedArr.length; i++){
    for(let j = 0; j<jaggedArr[i].length; j++){
        process.stdout.write(jaggedArr[i][j] + " ");
    }
    console.log(); // newline after each row
}



// Reverse array without indexing
let nums= [1, 2, 3, 4, 5];

for(let e of nums){
    let count = nums.length - nums.indexOf(e) - 1;
    console.log(nums[count]);
}

console.log("==============================");

let counter = nums.length-1;
for (let e in nums){
    e = counter;
    console.log(nums[e]);
    counter--;  
}