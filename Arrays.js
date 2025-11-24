//Arrays:-It is a collection of similar type of item.
//It is mutable in javascript.property is a which we get some output.Method is a doing something work in javascript.
//let marks=[34,23,45,66,98,67,87,45];
//console.log(marks);
//console.log(marks.length);

//Looping over an array:-print all elements of array
let stringname=["rahul","mahsi","abba","bob","hdfc","ici","jay"];
for(let i=0;i<stringname.length;i++){
    console.log(stringname[i]);
}

let cities=["pune","mumbai","vadadora","ahmadabad","rajkot","delhi"];
for(let city of cities){
    console.log(city.toUpperCase());
}

//question:-find the average marks of the student.
let marks=[23,67,87,97,91,92,93,94,95,34,21,32,23,45,54];
let sum=0;
for(let mark of marks){
    sum += mark;
}
avg=sum/marks.length;
console.log("the average marks of the studnet is:",avg);

//Arrays methods:-1)push-it add item from the end.
//2)pop:-It delete item from the end.
//3)tostring:-it convert to any item into an array.
let fooditems=["potato","bhindi","karela","chips","litchi"];
fooditems.push("mango");
console.log(fooditems);
console.log(fooditems.toString());
//4)concat:-it add to arrays and return the new result.
let dc=["mango","apple","banana","fruit"];
let ac=["virat","rohit","dhoni","pant","hardik"];
let pc=dc.concat(ac);
console.log(pc);
//5)unshift:-it add element to the starting of the element.works like a push
let computer=["virat","pant","argentina"];
computer.unshift("instgram");
console.log(computer);
console.log("----------");
//6)shift:-it works to delete item from the starting .
let src=["tony","bony","mony","dog"];
let val=src.shift();
console.log(src);
console.log("----------");
//7)slice:-return a piece of array.slice(startindx,endindx)
let zx=["mango","apple","banana","fruit"];
console.log(zx.slice(1,4));
//8)splice:-change to original of array.splice(startindx,delindx,newel).
let arr=[2,4,5,6,7,8,98,56,45,34];
arr.splice(2,3,101,110,120);
console.log(arr);
console.log("----------");
console.log("----------");

//question:-create an array to store [bloomberg,microsoft,uber,google,ibm,netflix].
//a)remove the first company from the array.b)remove uber and add ola in its place.c)add amazon at the end.
let arrays=["bloomberg","microsoft","uber","google","ibm","netflix"];
arrays.shift();
console.log(arrays);
arrays.splice(1,1,"ola");
console.log(arrays);
console.log("----------");
arrays.push("amazon");
console.log(arrays);






















