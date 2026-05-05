
class Car{

    static wheels = 4; //static property
    min_Speed = 100; //instance property

    //private var/methods
    #password = "1234"; //private variable //# is used to declare private variable

    getPassword(){
        return this.#password;
    }

    //private method
    #getEngine(){
        console.log('getting engine details');
    }

    getEngineDetails(){
        this.#getEngine();
    }

    start(){
        console.log('starting a car');
        console.log(this.#password);
    }

    stop(){
        console.log('stopping a car');
    }

    refuel(){
        console.log('refueling a car');
    }
}

class BMW extends Car {
    
    min_Speed = 250; //overriding the instance property of parent class

    start(){
        console.log('starting a BMW car');
    }

    autoPark(){
        console.log('auto parking a BMW car');
    }
    
}

class audi extends Car {
    
    theftSafety(){
        console.log('theft safety for audi car');
    }
}

export { BMW, audi, Car };

/*let bmw1 = new BMW();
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
//car1.autoPark(); //error: autoPark is not defined in car class   */





