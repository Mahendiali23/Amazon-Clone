//            STARTER CODE---- 
//NOTE:- -----TO CONNECT THE CSS FILE WITH HTML IT SHOULD BE LIKE THIS.
//<link rel="stylesheet" href="style.css" />
//---------TO CONNECT THE JAVASCRIPT FILE WITH HTML IT SHOULD BE LIKE THIS.
//<script src="___.js"></script>
//console.log("hello mahediali");
//alert("apnacollage")

//Window object:-the window object represents an open window in a browser.It's a browser object not javascript & it's automaticallly by browser.
//it's a global properties & methods...

//            DOM Stands--Document Object Model---THE WAY OF ACCESSING THE HTML CODE IN YOUR WEBPAGE USING JAVASCRIPT
//when a web page is loaded,the browser creates the document object model.
//NOTE:-you can access your html code in javascript using window--document-body--code 
//<!--console.log(window.document) and console.dir(window.document.body)--/>
console.log(document.body.childNodes[0]);

//NOTE:-INSIDE YOUR HTML CODE IN YOUR BROWSER THERE ARE DIFFERENT TYPES OF CODE IS THERE LIKE A <H1>,<P>,<DIV> ETC.. SO,HOW YOU CAN CHANGE THIS THINGS LET'S SEE.....
//1)ACCESS THE (H1 TAG USING ID):---the ID must be unique

//let heading=document.getElementsById("heading");
//console.log(heading);

//2)ACCESS THE (ALL TAGS USING CLASS):-CLASS CAN HAVE THE SAME NAME OF MULTIPLE ITEMS.
//let headings=document.getElementsByClassName("classname");//then print
//console.log(heading);

//NOTE:-If there is no id found & you are trying to print the element of id then if shows (NULL) and in case of class is not found and you are trying to print the element of class then it shows (HTML COLLECTION).

//3)access element by tag name:-
//let parags=document.getElementsByTagName("p");
//console.log(parags);

//                        QUERY SELECTOR:
// Document.querySelector("myid\myclass\mytag");
// document.query.SelctorAll("myid\ myclass\ tag");
//let firstele=document.querySelector("#heading4");
//console.dir(firstele);  

//question1:-create A h2 tag with text javascript and append the new text "from spna collage students".
// let h2=document.querySelector("h2");
// console.dir(h2);
// h2.innerText=h2.innerText + "from apna collage students";

//question2:-create three divs with same class name & Access Them and add some unique content in it.
// let introduction=document.querySelectorAll(".intro");
// console.dir(introduction);
// introduction[0].innerText="new unique value 1";
// introduction[1].innerText="new unique value 2";
// introduction[2].innerText="new unique value 3";
// // to understand:-
// let idx=1;
// for(div of introduction){
//     div.innerText=`new unique value ${idx1}`;
//     idx++;
// }


//                        Used the html in javascript:-
/* <h1 id="heading">hello this is a javascript</h1>
    <h2>hello javascript</h2>
    <p>i love js</p>
    <P>I Love programming language</P>
    <h4 id="heading4">hyy</h4>
    <div class="intro">masi</div>
    <div class="intro">mahediali</div>
    <div class="intro">from kanai</div> */


















