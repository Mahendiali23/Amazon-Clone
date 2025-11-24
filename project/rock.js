let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice"); 
const msgp =document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const showWinner = (userWin,userChoice,compChoice)  => {
    if(userWin) {
        userScore++;
        userscorepara.innerText = userScore;
       // console.log("you win");
        msgp.innerText = "you win";
        msgp.style.backgroundColor = "green";
    } else {
        compScore++;
        compscorepara.innerText = compScore;
        //console.log("you lose");
        msgp.innerText = "you lose";
        msgp.style.backgroundColor = "red";
    }
}

const drawGame = () => {
   // console.log("game was drawn");
    msgp.innerText = "game drawn";
    msgp.style.bckgroundColor = "yellow";
}

const gencomputerChoice = () => {
    const options = ['rock','paper','scissors'];
    const idx= Math.floor(Math.random() * 3);
    return options[idx];
}

const playGame = (userChoice) => {
    console.log("usercoice=",userChoice);
    //computer choice starting from here.--modula
    const compChoice = gencomputerChoice();
    console.log("computer choice=",compChoice);

    if(userChoice === compChoice){
        //draw game
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock"){
            // paper,scissors
            userWin = compChoice === "paper" ? false : true ;
        } else if(userChoice === "paper") {
            //rock,paper
            userWin = compChoice === "scissors" ? false : true;
        } else {
            //paper,scissors 
            userWin = compChoice === "rock" ? false : true;
        }   
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach(choice => {
   // console.log(choice);
    choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
     //   console.log("choice was clicked",userChoice);
        playGame(userChoice);
    });
});