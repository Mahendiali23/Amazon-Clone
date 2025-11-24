//operators in javascript:-It is used to perform specific task on data.
//1)arithematic operator:-
let a=7;
let b=3;
console.log("a=",a ,"& b=",b);
console.log("a+b=",a+b);//addition
console.log("a-b=",a-b);//minus
console.log("a*b=",a*b);//multiplication
console.log("a/b=",a/b);//division
console.log("a%b=",a%b);//moduls
console.log("a**b=",a**b);//exponetial
console.log("________________________________");

//increament and decreament operator:
// a++(post increament)                a--(post decreament)
// ++a(pre increamnet)                 --a(pre decreament)
let c=10;
let d=5;
console.log("c=",c ,"& d=",d);
console.log(c++)
console.log(c)
console.log(++c);
console.log("----------");

//2)assignment operator:-It is used to assign the values:
// =, +=, -=, *=, %=, **= 

let e=5;
let f=8;
e += 3; //8
e -= 3; //2
e *= 3; //15
console.log(e);
console.log("----------");

//3)comparison operator:-Is used to compare to values.
// ==(equal to), !=(not equal to), ===(equal to & type), !==(not equal to & type)
let g=50;//number
let h="50"; //"50" string >> number >> then comapre to upper number
console.log(g==h);
console.log(g!=h);


//note:-(===)It compare the datatype also and written the value.
console.log(g===h);
console.log(g!==h);
console.log("----------");

//There are other opeator also which included like <, >, <=, >= etc...

//4)Logical opeator:- it include logical and &&, or ||, not ! ..
let i=4;
let j=2;
let cond1=i>j;
let cond2=i===6;
console.log(cond1 && cond2);
console.log(!(i<j));//logical not 
console.log("----------");

//conditional statement:-It is used to check a particular condition and take action according.
//IF statement
let age=25;
if (age>18){
    console.log("you can drive a car");
}
if(age<=18){
    console.log("you can't drive a car");
}
let mode="dark";
let color;
if(mode==="dark"){
    color="black";
}
if(mode==="light"){
    color="white";
}
console.log(color);
console.log("----------");
//IF-ELSE STATEMENT 
let dob=16;
if(dob>18){
    console.log("you can vote");
}else {
    console.log("don't vote");
}
//odd or even number
let n=34;
if(n%2==0){
    console.log("number is even");
}else {
    console.log("number is odd");
}

//SYNTAX:-It is a particular rules to write a code

//else-if:-
let no=23;
if(no===15){
    console.log("hello");
}else if(no===23){
    console.log("hyy");
}else if(no<1){
    console.log("namastee");
}else {
    console.log("bonjour");
}
//ternary operator:-
let value=24;
result=value > 18 ? "adult" : "not adult";//console.log in same line
console.log(result);

//MDN DOCS is a resource you can explore.. switch case statement














