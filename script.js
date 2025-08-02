let Userscore=0;
let Compscore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#mssg");
const userscorePara = document.querySelector("#User-score");
const compscorePara = document.querySelector("#Comp-score");


const genCompChoice = () => {
    const options =["Rock","Paper","Scissors"];
    const randIdx = Math.floor(Math.random() *3);
    return options[randIdx];
}

const drawGame = () => {
    msg.innerText="Game was Draw, Play Again."
    msg.style.backgroundColor="#081b31";

}

const showWinner = (userWin, userChoice,compChoice) => {
    if(userWin){
        Userscore++;
        userscorePara.innerText = Userscore;
        msg.innerText=`You Win! Your ${userChoice} bests ${compChoice}`;
        msg.style.backgroundColor="green";
    }else{
        Compscore++;
        compscorePara.innerText = Compscore;
        msg.innerText=`You lose. ${compChoice} bests your ${userChoice}`;
        msg.style.backgroundColor="red";

    }
}    
 
const playGame = (userChoice)=>{
    const compChoice = genCompChoice();

    if (userChoice===compChoice){
        drawGame();
    } else{
        let userWin = true;
        if(userChoice==="Rock"){
            userWin = compChoice === "Paper" ? false: true;
        }else if (userChoice ==="Paper"){
            userWin = compChoice === "Scissors" ? false: true;
        }else {
            userWin = compChoice === "Rock" ? false: true;
        }
        showWinner(userWin, userChoice,compChoice);
    }
      
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        playGame(userChoice);
        
    })
})