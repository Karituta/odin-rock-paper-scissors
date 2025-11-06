// create a function "getComputerChoice"
// the function should call get random and then based on that, it needs to pick one of three choices (probably use a switch statement)
// return the choice

// create a function "getHumanChoice"
// use a prompt to get the human choice and return that

// create a play game function that calls the other two functions and stores the result, figure out who wins and log that

function getComputerChoice () {
    const computerChoice = Math.random() * 100;

    if (computerChoice >= 0 && computerChoice < 33) {
        return "rock";
    } else if (computerChoice >= 33 && computerChoice < 66) {
        return "paper";
    } else {
        return "scissor";
    }
}

let humanScore = 0;
let computerScore = 0;
let round = 0;

const action = document.querySelector("#action");

function playRound (humanChoice) {
  
    computerChoice = getComputerChoice();

    if (computerChoice == "rock") {
        switch (humanChoice) {
            case "rock":
                action.textContent = "Computer: Rock | Human: Rock -> Draw";
                break;
            case "paper":
                action.textContent = "Computer: Rock | Human: Paper -> You WIN!";
                humanScore += 1;
                break;
            case "scissor":
                action.textContent = "Computer: Rock | Human: Scissor -> You LOSE...";
                computerScore += 1;
                break;
        }
    } else if (computerChoice == "paper") {
        switch (humanChoice) {
            case "rock":
                action.textContent = "Computer: Paper | Human: Rock -> You LOSE...";
                computerScore += 1;
                break;
            case "paper":
                action.textContent = "Computer: Paper | Human: Paper -> Draw";
                break;
            case "scissor":
                action.textContent = "Computer: Paper | Human: Scissor -> You WIN!";
                humanScore += 1;
                break;
        }
    } else {
        switch (humanChoice) {
            case "rock":
                action.textContent = "Computer: Scissor | Human: Rock -> You WIN!";
                humanScore += 1;
                break;
            case "paper":
                action.textContent = "Computer: Scissor | Human: Paper -> You LOSE...";
                computerScore += 1;
                break;
            case "scissor":
                action.textContent = "Computer: Scissor | Human: Scissor -> Draw";
                break;
        }
    } 
}


function checkWin() {
    if (humanScore > computerScore) {
        return `You win with a score of ${humanScore} to ${computerScore}`;
    } else if (computerScore > humanScore) {
        return `You loss with a score of ${humanScore} to ${computerScore}`;
    } else {
        return `Its a draw with a score of ${humanScore} to ${computerScore}`;
    }
}

const score = document.querySelector("#score");
score.textContent = `Human: ${humanScore} vs Computer ${computerScore}`;

const input = document.querySelector("#input");
input.addEventListener("click", (e) => {

    console.log(round);

    if (round == 4) {
        action.textContent = checkWin();
        round = 0;
        humanScore = 0;
        computerScore = 0;
    }else{
        const humanChoice = e.target.id;
        playRound(humanChoice);
        score.textContent = `Human: ${humanScore} vs Computer ${computerScore}`;
        round++;
    }
});
