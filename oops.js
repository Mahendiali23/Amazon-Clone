//INHERITANCE:- 
class person {
    constructor() {
        this.magic = "you are playing criket";
    }
    eat() {
        console.log("the person is eating");
    }
    sleep() {
        console.log("the person is sleeping");
    }
    work() {
        console.log("solving problem");
    }
}
//note:-when we have the function same in parent and child class always involked in child function AND IT IS KNOWN AS METHODRIDING.     
class engineer extends person {
    work() {
        console.log("it is a quick learner");
    }
}

let mahedi = new engineer();
//NOTE:-THIS BY DEFAULT CONSTRUCTOR IS AUTOMATICALLY CALLED WHEN OBJECT OF CLASS IS CREATED.IN ENGINEER CLASS ALSO 



