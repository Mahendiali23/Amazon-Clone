// SOME MORE ARRAY METHODS....
//1)maping:-create a new array with the result of some operation. the value its callback returns are used to form new array.
//syntax:- arr.map(callbackfun(value,indx,array))
//let new =arr.map((val) {
//return val;  })
 
/*let num=[2,5,7,98];
let newarr = num.map((val) => {
    return val*val;
})
console.log(newarr);*/

//2)filter:-create a new array of element that give true for a condition/filter.
/*let nums=[1,2,3,4,5,6,7];
let newArr=nums.filter((val) => {
    return val %2==0;   //!==0 means it give all the even numbers.
})
console.log(newArr);*/


//3)reduces method:-perform some operation and reduces the array in a single line.it returns that a single line.
//exampe:- calculates the sum of all the digit.
/*let arr=[1,2,3,4];
const output=arr.reduce((res,curr) =>{
    return res+curr;
})
console.log(output);*/

//question:-we are given an array of marks.filter out the marks of student that scored 90+.
/*let number=[34,56,90,96,98,97,93,87,92,65,55,3,24,24];
let result=number.filter((val) =>{
    return val>=90;
})
console.log(result);*/

//question:-
let n=prompt("enter the value of n");
let array=[];
for(let i=1;i<=n;i++){
    array[i-1]=i;
}
console.log(array);

let sum=array.reduce((pre,curr)=>{
    return pre+curr;
})
console.log("the sum of all numbers:",sum);

let factorial=array.reduce((pre,curr)=> {
    return pre*curr;
})
console.log("the factorial of all the numbers:",factorial);

















