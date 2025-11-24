//EVENTS NOTES:-the change in the state of an object is known as event.
//--MOUSE EVENTS:-(click,double click etc..) div onmouseover="console.log('inside div')"
//KEYBOARD EVENTS:-(keypress,keyup,keydown)
//--FORM EVENTS:-(submit etc..)

//           EVENTS ARE HANDLED USING JAVASCRIPT.
let btn1=document.querySelector("#btn1");
btn1.onclick = (e) => {
    //console.log(e); e.type,e.target(button or any other tag),e.clientX,e.clientY..
    console.log("button was clicked");
    let a=25;
    a++;
    console.log(a);
}
let div=document.querySelector("div");
div.onmouseover = () => {
    console.log("you are inside div");
}

//NOTE:-the event that you handled in both html and javascript will given priority to javascript code..

//events that we handled till now:-1)inline handled 2)javascript handled 3)event listeners. so this event listeners are more appropriate..

//EVENT LISTENERS:- add and removing event hamdeler basic example
let btn2=document.querySelector("#btn2");
btn2.addEventListener("click",() => {
    console.log("btn2 was clicked -- handler1");
    //console.log(e.type);
    //console.log(e.target);
})
btn2.addEventListener("click",() => {
    console.log("btn2 was clicked -- handler2");
})

//removing handler3 by making and storing it into the variable
const handler3 = () => {
    console.log("btn2 was clicked -- handler3")
}
btn2.addEventListener("click",handler3);

btn2.addEventListener("click",() => {
    console.log("btn2 was clicked -- handler4");
})

//removing event handler using and storing it into the variable...
btn2.removeEventListener("click",handler3);


//QUESTION1:-create a toogle button that changes the screen to dark mode when clicked & light-mode when clicked again?
let btn3 = document.querySelector("#mode");
//document.querySelector("body");
let currmode = "light"; 
btn3.addEventListener("click",() => {
    if (currmode === "light"){
        currmode = "dark";
        document.querySelector("body").style.backgroundColor="black";
        //body.ClassList.add("dark");
        //body.Classlist.remove("light");
    }else {
        currmode = "light";
        document.querySelector("body").style.backgroundColor ="white";
        //body.ClassList.add("light");
        //body.ClassList.remove("dark");
    }
    console.log(currmode);
})












