// story of let const var:-prefer not to use var v4
const accountId = 1213424
let accountEmail = "hitesh@gmail.com"
var accountPassword = "131425"
accountCity = "jaipur"
console.table([accountId,accountEmail,accountPassword,accountCity])

//datatype:- v6
let score = "323jsdn" //string
//notes:- 33 -->> 33 , "42dsf" -->> Nan(not a number), true -->> 1, false-->> 0.
let isNumber =  Number(score) // convert the string into number
console.log(typeof (isNumber)) 
console.log(isNumber)
let a = 1 // represent as a true
let b = Boolean(a)
console.log(b)
let c = ""
let d = Boolean(c)
console.log(d)

//why string to number is confusion (operation) v7
console.log("2"+2+3)//223
console.log(2+2+"3")//43
console.log((2+3)*56-78+(56+45)-(78-45)) //trick operation give in oarenthisis
console.log(+true)
let x = 45
let y = x++ //prefix and postfix
console.log(y)

//comparison of datatype v8
console.log(null == 0) //false 
console.log(null > 0) //false
console.log(null >= 0) //true
console.log("2" === 2) //because string and number are not equal
//note:- ===(strict check) it is also check the datatype 
console.log(undefined == 0)
console.log(undefined > 0)  //false :all remains to false
console.log(undefined >= 0)
console.log(undefined <= 0)

//stack(primitive) and heap(non-primitive) in javascript:- v10
let youtubemam = "shradha"
let channelname = "apnacollage"
let occupation = "youtube teacher"
occupation = "microsoft"
console.log(youtubemam);
console.log(channelname);
console.log(occupation);

let obj1 = {
    name : "hitesh",
    isworking : "true",
}
let obj2 = obj1;
obj2.email = "hitesh@google.com";
console.log(obj1);
console.log(obj2);

//string in javscript:- v11
name = "hitesh"
age = 23
console.log(`my name is ${name} and i am ${age} years old`);