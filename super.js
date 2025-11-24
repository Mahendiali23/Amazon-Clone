//SUPER KEYWORD:-THE SUPER KEYWORD IS USED TO CALL THE CONSTRUCTOR OF ITS PARENT CLASS TO ACCESS THE PARENT'S PROPERTIES AND METHODS.
//SUPER(ARGS)------------- SUPER.PARENTMETHOD(ARGS)
class person {
    constructor(name) {
        //console.log("enter parent constructor");
        this.species = "homo sapiens";
        this.name = name;
    }
    eat() {
        console.log("the person is eating");
    }
    sleeping() {
        console.log("the person is sleeping");
    }
}
class engineer extends person {
    constructor(name) {
      //  console.log("enter child constructor");
        super(name);
        this.eng = "quick learner";
      //  console.log("exist child constructor");
    }
    work() {
        console.log("the engineer is working");
    }
}
let masi = new engineer("mahediali"); 

//          ERROR HANDLING:-
//TRY & CATCH:- generally we have n number of code and we have error in line number 3 or so from onwards the code will not be exexuted from line number 3 onwards .
let a =5;
let b = 7;
console.log("a =",a);
console.log("b =",b);
console.log("a+b =", a+b);
console.log("a+b =", a+b);
try {
    console.log("a+b =", a+c);
} catch(err){
    console.log(err);
}
console.log("a+b =", a+b);
console.log("a+b =", a+b);
console.log("a+b =", a+b);
console.log("a+b =", a+b);

//try:-jaha hamko pata hai kii error aa sakta hai that statement we can put in in try block
//catch:-where it handles error.