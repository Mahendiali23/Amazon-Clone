/*     fetch api:- hotel(request,response)
NOTES:- 1)the fetch api provides an interface for fetching (sending/receiving) resources.
2)it uses request and response objects.
3)the fetch method  is used to fetch a resource(data).
4)let promise = fetch(url,[option])*/
const url = "link"
const getfacts = async()=> {
console.log("getting data")
    let response = await fetch(url);
console.log(response.status);
};
//json:-javascript object notation


name = "masi";
age = 21;
console.log(`my name is ${name} and i am ${age} years old`);