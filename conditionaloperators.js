// if else block
// if if if else
// is elseif else
// nested if 
// switch case

// To mitigate the problem of perfromace and functional issues with the if else and nested if else we can use switch case statement

let browser = " ie    ";

switch (browser.trim().toLowerCase()) {
    case 'chrome':
        console.log("Launch chrome");
        break;
    case 'edge':
        console.log("Launch edge");
        break;
    case 'firefox':
        console.log("Launch firefox");
        break;
    case 'safari':
        console.log("Launch safari");
        break;

    default:
        console.log("Please provide a valid browser name");
        break;
}


console.log("==============================");
// use cases of switch case statement
    // cross browser logic
    // months -- jan to dec
    // RBAC: user permissions: admin, seller, partner, vendor, customer
    // multiple environment: dev, staging, test, prod
    // in API: GET, POST, PUT, DELETE, PATCH
    

    //nested switch case statement
    let env = 'qa';
    let username = 'admin';
    switch (env) {
        case 'qa':
                switch (username) {
                    case 'admin':
                        console.log("Admin user in QA environment");
                        break;
                
                    default:
                        break;
                }
            console.log("QA environment");
            break;
        case 'dev':
            console.log("Development environment");
            break;
        case 'staging':
            console.log("Staging environment");
            break;
        case 'prod':
            console.log("Production environment");
            break;
        default:
            break;
    }

