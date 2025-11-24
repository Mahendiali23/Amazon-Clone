/*question1:ball pen prodcut detail
const product= {
    name:"ball-pen",
    rating:5,
    offer:60,
    price:400,
};
//console.log(product);
//question2:-instgram profile infromation
const profile={
    username:"@patel",
    isfollow:false,
    followers:90,
    following:30,
};
console.log(profile);
console.log(typeof profile["username"]);

//note:-single line comment in javascript:-//
//     multiple line comment in javascript:-/*   */

//question3:-number is divisible by 5 or not using user input
//alert("hello"); one time popup
/*Prompt is used to take the user input..
let name=prompt("hello");
console.log(name);*/
/*let num=prompt("enter a number");
if(num%5==0){
    console.log("number is divisible is by 5");
}else {
    console.log("number is not divisible by 5");
}

//question4:-give the grade to students as per their marks. 
let score=prompt("enter your marks");
if(score>=90 && score<=100){
    console.log("you received A GRADE");
}else if (score>=70 && score<=89) {
    console.log("you received B grade");
}else if(score>=60 && score<=69){
    console.log("you received C grade");
}else if(score>=50 && score<=59){
    console.log("you receuved D grade");
}else if (score>=0 && score<=49) {
    console.log("sorry you try your best");
}

//question5:-print all the even numbers from 0 to 100..
//if you want to print the odd number then !== thats it...
for(let i=0;i<=100;i++){
    if(i%2!==0){
        console.log("i=",i);
    }
}
//questuon6:-Create a game where you start with any random game number.ask the user to keep gussing the game number until the user enters the correct value:
let gamnum=25;
let usernum=prompt("guess the game number");
while(gamnum != usernum){
    usernum=prompt("the number you have attend is incorrect. guess again!");
}
console.log("congraluation you have entered correct number");*/
//1 thi 26-27
//question7:-prompt the user to enter the fullname.Generate the username based on the input.Starting username with @, followed by thier fullname and ending with the fullname length..
/*let username="@";
let user=prompt("enter thee username");
let calculate=user.length;
let c=username + user + calculate;
console.log(c);

//question8:-for a given array of numbers,print the square of each value using the for each loop.
let nums=[2,4,5,7,8,9];
nums.forEach((num) => {
    console.log(num*num);
});*/

//question 8:- you are creating a website for your collage.create a class user with two properties name & email.it also have a method called viewdata() that allows user to view website data..
let data = "secret information";
class user {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    viewdata(){
        console.log("data =",data);
    }
}
class admin extends user {
    constructor(name,email){
        super();
        this.name = name;
        this.email = email;
    }
   editdata(){
    data = "you can change value of student and faculty";
   }
}
let student1 = new user("mahediali","abc@gmail.com");
let student2 = new user("aman","123@gmail.com");
let faculty = new user("dean","dean123@gmail.com");
let admin1 = new admin("admin","admin@collage.com");