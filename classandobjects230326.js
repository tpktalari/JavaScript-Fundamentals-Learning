
class Employee {

    //class variables: global variables for the class
    name;
    age;
    salary;
    isPerm;

    //constructor: to initialize the class variables
    //only one constructor is allowed in a class
    constructor(name, age, salary, isPerm) {
        this.name = name;
        this.age = age;
        this.salary = salary;
        this.isPerm = isPerm;
    };

    //methods
    study() {
        console.log(`${this.name} is studying here...`);
    }

    getInfo() {
        console.log(`${this.name}, ${this.age}, ${this.salary}, ${this.isPerm}`);
    }

};

//creating objects for the class using new keyword
let emp1 = new Employee("John", 30, 50000, true);

console.log(emp1.name, emp1.age);
emp1.study();
emp1.getInfo();

let emp2 = new Employee("pavan", 29, 1042000, false);
console.log(emp2.name, emp2.age);
emp2.study();
emp2.getInfo();