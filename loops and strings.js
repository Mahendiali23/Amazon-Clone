//Loops:-are used to execute a piece of code again and again..
//1) for(let i=0;i<=1000;i++){
//    console.log("apna collage");
//}

//To print the sum of N numbers:- using for loop
//infintie loop:-A loop that never ends always remember never use infinte loop in your code.
// let sum=0;
// let n = prompt("enter the value of n:");
// for(let i=0;i<=n;i++){
//     sum += i;
// }
//console.log("sum:",sum);
//2)while loop:-in while loop the condition should be checked first.
let i=1;
while(i<=5){
    console.log("apna collage");
    i++;
}

//3)do-while:-in do-while loop the condition should be checked at last..
let j=1;
do{
    console.log("hello mahediali");
    j++;
}while(j<=12);

//NOTE:-the main difference between while and do-while is do-while loop execute at-least once..
//there are other loop also which include:-for-of, for-in

//4)for-of loop:-It is used to find the length of strings easily.
let str="mahediali";
let length=0;
for(let k of str){
    console.log("k=",k);
    length++;
}
console.log("length of string=",length);

//5)for-in loop:-It is used to find the key value pair 
let student ={
    name: "masi",
    rollno:234,
    ispass:"true",
    cgpa:7.8,
};
for(let key in student){
    console.log("key=",key,"value=",student[key]);
}

            //Strings:-----string are immutable in javascript..
//Strings is a sequence of character used to represent text.It has some properties.
//length,indices string[0],string[1] etcc..
let string="apnacollage";            

//1)TEMPLATE LITERALS IN JAVASCRIPT:-A way to have embedded expression in string.
// `stringtext ${expression} stringtext`--string interpolation
let obj={
    item:"pen",
    price:10,
};
let output=`the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);
 

//basic understanding of template literals:
let specialstring=`the template of string ${1+2+3}`;
console.log(specialstring);

//ESCAPE CHARACTER:-\n-it is used to print the string in next line.
let name="mahediali\nmasi";
console.log(name);
console.log(name.length);

//String methods:-these are built-in function to manipulate a string.
//1)str.touppercase()
let ustring="Mumbai";
let newu=ustring.toUpperCase();
console.log(newu);
//2)str.tolowercase()
/*let ustring="Mumbai";
let newu=ustring.toLowerCase();
console.log(newu);*/
//3)str.trim()..trim method is used to remove the whitespace.
let mstring="     pune is a good city      ";
console.log(mstring.trim());
//4)str.slice(start,end?) -- return part of string.
let masi="paruluniversity";
console.log(masi.slice(5,15));
//5)str1.concat(str2) --join string2 with string1
let k="baroda";
let q="city";// using + sign also 
let res=k.concat(q);
console.log(res);
//6)str.replace- replace the string.
let mainstring="hello";
console.log(mainstring.replace("h","y"));  
//7)str.charAt(idx)
//8)includes in string or not : return true or false 










