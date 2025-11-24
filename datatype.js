//Data types in javascript:basically two types that is primitive and non-primitive
//primitive datatypes consists of:-number,string,boolean,undefined,null,symbol,biglnt.
//non-primitive datatypes:objects-collection of values.
//1)number
let age=34;
console.log(age)
//in browser console:-age and typeof age
//2)string
let fullname="tonyshark"
//in browser console:-fullname and typeof fullname
//3)boolean:-
let isfollow=true;
//in browser console:-isfollow and typeof isfollow
//4)undefined:-
let x;
//5)null:-
let y=null;
//6)bigint:-
//let z=bigint("123");
//7)symbol:-
let symbol=("hello!");
//non-primitive types:-objects
const student={
    name:"mirnal",
    age:23,
    cgpa:7.5,
    ispass:true,
};
student["age"]=student["age"]+1;
student["name"]="shivom";
console.log(student.name);