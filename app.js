let choice = document.querySelectorAll(".choice")
let resetButton = document.querySelector(".reset-btn")
let playerScore = document.querySelector("#player-score")
let computerScore = document.querySelector("#computer-score")

let userScore = 0;
let compScore = 0;

let recordComputerMove = () => {
    let randomMoveNumber = Math.floor(Math.random() * (2 - 0 + 1)) + 0;
    return choice[randomMoveNumber];
};

// this function will uodate scores after every move 
let calculateScore = (userSelection , computerSelection) => {
    if(userSelection!=computerSelection){

        if(userSelection == "rock"){
            if(computerSelection == "scissors"){
                userScore++;
            }else {
                compScore++;
            }
      
        }

        if(userSelection == "paper"){
            if(computerSelection =="rock"){
                userScore++;
            }else {
                compScore++;
            }
        }

        if(userSelection == "scissors"){
            if(computerSelection == "paper"){
                userScore++;
            }else {
                compScore++;
            }
        }

        playerScore.innerText = userScore;
        computerScore.innerText = compScore;
    }
};

let blockMoves = () => {
    choice.forEach(c => {
        c.disabled = true;
    });
}

let unblockMoves = () => {
    choice.forEach(c => {
        c.disabled = false;
    });
};

// this function will reflect user and computer's move
let reflectMoves = (userMove , computerMove) => {

    if(userMove.id == computerMove.id) {
        userMove.style.background = "#8f988f";
       
        blockMoves();
       
        setTimeout(() => {
            userMove.style.backgroundColor = "#ffffff20";
            unblockMoves();
        }, 2000);

    }else {
        userMove.style.background = "#80b918";
        computerMove.style.background = "#f95738";

        setTimeout(() => {
            userMove.style.backgroundColor = "#ffffff20";
            computerMove.style.backgroundColor = "#ffffff20";
            unblockMoves();
        }, 2000);
    }

}


let recordMove = (choice) => {
    let computerMove = recordComputerMove();
    let computerMoveId = computerMove.id ;

    let userMove = choice;
    let userMoveId  = choice.id;
    
    reflectMoves(userMove,computerMove);

    calculateScore(userMoveId , computerMoveId);
    
};

// ==== LISTNERS ====

choice.forEach(c => {
    c.addEventListener("click", ()=> recordMove(c));
});

resetButton.addEventListener("click",()=>{
    userScore = 0;
    compScore = 0
    playerScore.innerText = userScore;
    computerScore.innerText = compScore;
});


