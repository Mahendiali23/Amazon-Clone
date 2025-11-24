//1)Attributes:-giving the infromation to all the tags using id,class,tag etc..
let div1=document.querySelector("div");
console.log(div1);
//Attribute have two method:- 1)get attribute.
let id=div.getAttribute("id");
console.log(id);
//2)Set attribute:-
let paras=document.querySelector("p");
console.log(paras.setAttribute("class","newclass"));
//3)style:-how we can change style in css using javascript..
 let div=document.querySelector("div");

 div.backgroundColor="purple";
 div.fontSize="25px";
 div.innerText="hello!";
 console.log(div);

//                  dom manipulation properties:-insert delete main two types.
//1)insert:-
 let btn=document.createElement("button");
 btn.innerText="click me!";
 btn.fontSize="25px";
 console.log(btn);

 let div=document.querySelector("p");
 div.after(btn); //append,prepend,before,after...

//2)remove:- div.remove();

//question1:-create a new button element.give it a text "click me!",background color of red & textcolor of white.         insert the button at the first element inside the body tag
let btn=document.createElement("button");
 btn.innerText="click me!";
 btn.style.backgroundColor="red";
 btn.style.color="white";
console.log(btn);
document.querySelector("body").prepend(btn);