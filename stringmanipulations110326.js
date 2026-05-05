let str = "hello"; // 0-4: 5
console.log(str.length);

console.log(str.indexOf('h'));
console.log(str.indexOf('p'));
console.log(str.indexOf('l'));

console.log(str.lastIndexOf('l'));

console.log(str.includes('ell')); // true
console.log(str.startsWith('he'));
console.log(str.endsWith('lo'));

//slice -- > also supports negative indexing
console.log(str.slice(1,3)); // el :excludess 3
console.log(str.slice(-3)); // llo : starts from -3 to end
console.log(str.slice(1)); // ello : starts from 1 to end
console.log(str.slice(-1)); // o : last character
console.log(str.slice(0)); // hello : starts from 0 to end
console.log(str.slice(-5)); // hello : starts from -5 to end

console.log(str.slice(-4, -1)); // ell : starts from -4 to -1 (excludes -1)
console.log(str.slice(-3 , -1)); // ll : starts from -3 to -1 (excludes -1)
console.log(str.slice(-5, -3)); // he : starts from -5 to -3 (excludes -3)
console.log(str.slice(-4 , 4)); // ell : starts from -4 to 4 (excludes 4)
console.log(str.slice(-5 , 3)); // hel : starts from -5 to 3 (excludes 3)

console.log(str.slice(0,-5)); // nothing : starts from 0 to -5 (excludes -5)

// sbstring --> same as slice but does not support negative indexing
console.log(str.substring(1,3));    // el : excludes 3
console.log(str.substring()); // hello : if no arguments are provided, it returns the entire string


//chatAt --> returns the character at the specified index
let st = "playwright";
console.log(st.charAt('5'));

// ASCII value of character 65-90 : A-Z
// ASCII value of character 97-122 : a-z
// ASCII value of character 48-57 : 0-9

console.log("A".charCodeAt());
console.log("a".charCodeAt());
console.log("0".charCodeAt());
console.log(" ".charCodeAt()); //32 : ASCII value of space character

console.log("abc".charCodeAt(2)); // 99 : ASCII value of 'c'

console.log("===========================");

console.log(st.toLowerCase());
console.log(st.toUpperCase());

console.log("  hello    ".trim());
console.log("  hello    ".trimStart());
console.log("  hello    ".trimEnd());

console.log("===========================");

//Replace
let s = "hello world";
console.log(s.replace('o', 'x')); // replaces only the first occurrence of 'o' with 'x'
console.log(s.replaceAll('o','x')); // replaces all occurrences of 'o' with 'x' (available in ES2021 and later)

let dob = "12-05-1990";
console.log(dob.replaceAll('-','/'));

//concat
let s1 = "hello";
let s2 = "world";
console.log(s1.concat(' ', s2));

//padding 
let num = "5";
console.log(num.padStart(3, '0')); // 005 : pads the string with '0' at the start until the total length is 3
console.log(num.padEnd(3, '0')); // 500 : pads the string with '0' at the end until the total length is 3

//repeat : repeats the string a specified number of times
console.log("abc".repeat(3)); // abcabcabc

// split : splits the string into an array of substrings based on a specified separator
let sentence = "Hello world, welcome to JavaScript";
let re = sentence.split(' ');
console.log(re); // ["Hello", "world,", "welcome", "to", "JavaScript"]
console.log(re[0]);






