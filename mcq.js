let x = "Infintiy";
console.log(typeof x);
console.log("-----------1");
let a = {};
let b = [];
let c = () => {};
console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log("-----------2");
let y = 10;
function increase() {
    y += 3;
    console.log(y);
};
increase();
console.log("-----------3");
let str = "baby";
console.log(str.length,str[1]);
console.log("-----------4");
const fruit = ["apple","banana"];
console.log(fruit.length);
console.log("-----------5");
let value = ""; 
if(value){
    console.log("truthyy");
} else {
    console.log("falsy");
}
console.log("-----------6");
let arr1 = [1,2,3,4];
let arr2 =arr1.push(5);
console.log(arr1.length);
console.log("-----------7");
let m=[1,2,3];
let s=m;
s.push(4);
console.log(m === s);
console.log("-----------8");
let n = true + false + true;
console.log(n); 
console.log("-----------9");
let i =[1,2,3];
let p=[4,5,6];
let q=[...i,...p]; //speard opererator merge the two array 
console.log(q);
console.log("-----------10");
let d = 12;
let e = d;
e += 2;
console.log(d,e);
console.log("-----------11");
let age=18;     //prompt("enter your age");
if(age>=18){
    console.log("baby is adult");
} else {
    console.log("baby is cute");
}
console.log("-----------12");
let o = 50;
let f = "baby";
console.log(o && f);
console.log("-----------13");
let j = 10;
let k = "two";
console.log(j/k);//NaN not a number.
console.log("-----------14");
let v = 5;
function changev() {
    v = 10;
}
changev();
console.log(v);
console.log("-----------15");
let ab = [1,2,3];
let cd = [1,2,3];
console.log(ab === cd);
console.log("-----------16");
if("false"){
    console.log("truthy");
} else {
    console.log("falsy");
}
console.log("-----------17");
let bb = 3 - "4" ;
console.log(bb);
console.log("-----------18");
let ss=7;
console.log(ss++);
console.log("-----------19");
console.log(4 + 5 +  "3" + "hello!!");
console.log("-----------20");





























