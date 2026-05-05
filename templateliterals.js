// template literal strings -- feature.
// can implements this using backticks (` `) to define strings that can span multiple lines and include embedded expressions.

let msg = `pavan kumar`
console.log(msg); // pavan kumar

//instead of using \n for new line we can use backticks
    let para = `learing js
    is fun
    and exiting`;
    console.log(para);

// op- I love 'java script' coding
    console.log('I love \'java script\' coding'); // we can simply use backticks
    console.log(`I love 'java script' coding`); // I love 'java script' coding

    console.log(`the product name is 'samsung f62' and the price is '21000'`); // the product name is 'samsung f62' and the price is '21000'

// Dynamic values
    let username = 'pavantalari';
    console.log('welcome' + username); // welcome pavantalari
    console.log(`welcome ${username}`); // welcome pavantalari --good

    let productName = 'HP Notebook';
    let price = 81000.99;
    console.log(`the product name is ${productName} and the price is ${price}`); // the product name is HP Notebook and the price is 81000.99


    let playerName = 'Virat kohli';
    //button[text()='Virat kohli']
    console.log(`button[text()=${playerName}]`)
    console.log(`button[text()='${playerName}']`)

    let n1=100 , n2=200;
    console.log(`the sum of ${n1} and ${n2} is ${n1+n2}`)

    let emaild = 'test@gmail.com';
    let pwd = 'Test@12345';
    console.log(`username : ${emaild} 
        and password : ${pwd}`);

    console.log(emaild, pwd, 'admin');


    // '' or "" or `` -- which is better?
    // for simple strings we can use '' or "" but for dynamic values we can use `` -- template literals.
    // ${} -- we call it as placeholder.
    