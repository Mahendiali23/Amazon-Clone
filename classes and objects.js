//                PROTOTYPE IN JAVASCRIPT:-REFERENCE TO AN OJECT OR ELSE NULL

//NOTE:-CREATE 10 PERCENT TAX OF THE EMPLOYEE FROM THE SALARY THEN CREATE THE OBJECT OF THE EMPLOYEE AND WE HAVE 10 PERCENT TAX USING THE PROTO YOU HAVE TO CREATE THE DIFFERNET OBJECT OF THE EMPLOYEE .__PROTO__

//A javascript object is an entity having state and behaviour (properties and method)
//javascript object has a special properties called prototype.
//WE can set prototype using __proto__
let student = {
    name : "mahediali",
    stu_id :45,
};
const employee = {
    caltax() {
        console.log("your tax is 10%");
    },
};
const karanArjun = {
    salary : 500000, 
    //if object and prototype have same method,object method will be used.......then this 20tax will be used.......
    caltax () {
        console.log("your tax is 20%");
    }, 
};
karanArjun.__proto__ = employee

//                            CLASSES:-

//classes:- template of an object or blueprint of an object..
//we have made one template in javscript and based on them creating all the methods.. for example we have made 1 template for employee detail in a compnay and based on them all the detail should be mention over there.....
class toyatocar {
    start(){
        console.log("start");
    }

    stop(){
        console.log("stop");
    }
}
let fortuner = new toyatocar();

//CONSTRCTOR:- Is a special type of method which gets automatically called when object of class is created. It initiliaze the object.
//NOTE:-let object = new myclass(); so basically this new keyword find the constructor in the program.
class thar  {
    constructor(brand,mileage) {
        console.log("creating new object");
        this.brand = brand;
        this.mileage = mileage;
    }
       start() {
        console.log("start");
       }  
       stop() {
        console.log("stop");
       }
}
let fortuner1 = new thar("fortuner", 10);
console.log(fortuner);