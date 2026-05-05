import {Car, BMW, audi} from "./cardesign230326.js";


let bmw1 = new BMW();
bmw1.start(); //overridden method: method with same name and same parameters in parent and child class
bmw1.stop(); //inherited from car class
bmw1.refuel(); //inherited from car class
bmw1.autoPark(); //defined in BMW class

console.log("================");

let audi1 = new audi(); 
audi1.start(); //inherited from car class
audi1.stop(); //inherited from car class
audi1.refuel(); //inherited from car class
audi1.theftSafety(); //defined in audi class
//audi1.autoPark(); //error: autoPark is not defined in audi class

console.log("=================");
let car1 = new Car();
car1.start();
car1.stop();
car1.refuel();
//car1.autoPark(); //error: autoPark is not defined in car class   

console.log(Car.wheels);
console.log(bmw1.min_Speed); 
console.log(audi1.min_Speed);

console.log(car1.getPassword());
car1.getEngineDetails();

// 1. inheritance: allowed
// 2. method overriding: allowed
// 3. object/class: allowed
// 4. encapsulation: allowed using private variables and methods
// 5. public/private: allowed
// 6. abstraction/interface: not allowed
// 7. method/constructor overloading: not allowed


