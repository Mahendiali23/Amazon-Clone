//synchronous:-sequence of step to execute a particular instruction line by line
//console.log(1);
//console.log(2);
//console.log(3);
//Asynchronous:- we have total five step in which in 3 step it might take a time to execute its instruction so you don't have to wait for 4 and 5 step you can eaisly use this asynchronous method.
//4s = 4000 milisecond;
/*console.log("himmatnagar");
console.log("ahmadabad");
setTimeout( () => {
    console.log("hello how are you");
},1000);
console.log("gandhinagar");
console.log("bangaluru");*/

//CALLBACK:-A CALLBACK IS A FUNCTION PASSED AS AN ARGUMENT TO ANOTHER FUNCTION.
/*function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sumcallback){
      sumcallback(a,b);
}
calculator(2,4,sum);

const hello = () => {
    console.log("its good weather today");
}
setTimeout(hello,1000); // 4s=4000 ms;

function getdata(getid){
    setTimeout(() => {
        console.log("data",getid);
    },1000)
}

//callback hell:-it is prompt not writing the good way of the code
function getdata(dataid,getnextdata){
    setTimeout(() => {
        console.log("data",dataid);
        if(getnextdata){
            getnextdata();
        }
       },1000);
}

getdata(1,() => {
    console.log("getting data 2---");
    getdata(2, () => {
        console.log("getting data 3----");
        getdata(3);
    });
})*/

//promises:-resolve and reject are provided by javascript.
/*const getpromise = ()=> {
    return new Promise((resolve,reject)=> {
        console.log("i am a promise");
        resolve("you problem solved")
       //reject("some type 404error");
    })
}
let promise = getpromise();
promise.then ((res)=> {
    console.log("promise fullfilled",res);
})
promise.catch((err)=>{
    console.log("you didn't received your parcel",err);
})*/

//chain-promise in javascript:-
/*function asynfun1 (){
    return new Promise((resolve,reject)=> {
        setTimeout(()=> {
            console.log("you promise i know");
            resolve("promise fullfilled")
        },3000)
    })
}
function asynfun2 (){
    return new Promise((resolve,reject)=> {
        setTimeout(()=> {
            console.log("you promise i know");
            resolve("promise fullfilled")
        },3000)
    })
}
let p1 = asynfun1();
console.log("fetching data 1----");
p1.then((res)=> {
    console.log("satisfied with you product",res);
    console.log("fetching data 2----");  //note:-direct you can call your function does not need to create the variable.
    let p2 = asynfun2();
    p2.then(()=> {
        console.log("5star rate product");
    })
})*/

//async-await:- always return the promise.{async function myfun(){.....}};
//await pausesthe execution of surrounding async function until the promise is settled..
function api() {
    return new Promise((resolve,reject)=> {
        setTimeout(()=> {
            console.log("wheather data");
            resolve("success")
        },2000)
    })
}
async function getwheatherdata() {
    await api();
    await api();
}

//second example:
function amazon() {
    return new Promise((resolve,reject)=> {
    setTimeout(()=> {
        console.log("you ordered in amazon parcel");
        resolve("success")
   },2000)
})
}
async function getalldata(){
    await amazon("parecle1");
    await amazon ("the next day parcel");
}