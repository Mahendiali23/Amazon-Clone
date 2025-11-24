//function:-A function is a block of code which performs a specific task,can be invoked whenever needed.
//console.log("hello");
//"abc".toUpperCase();--->>this some function like log, touppercase,push etc is a function perform some work and gives output. 
//[1,2,3].push(4);
//function mahediali(){
//console.log("welcome to apna collage");          //function and functioncalling
//}
//mahediali();

     //parameter and argument

// function masi(msg){  -->> parameter??? input
//    console.log(msg);
//}
//masi("i love js");  -->>argument

             //function return statement.
/*function sum(a,b){
    s=a+b;          ~function parameter are act like a local variable in a function
    return s;
}
let val=sum(2,6);
console.log(val); */

//question:-create a function using the 'function' keyword that takes as a string as an argument & returns the numebr of vowels in the string.
function countvowels(str){
    count=0;
    for(const char of str){
        if(char==="a" || char==="e" || char==="i" || char==="o" || char==="u"){
            count ++;
        }
    }
    console.log(count);
}

//note:- Higher order function is a function or method that either takes function  as a parameter or an return another function..imp................










