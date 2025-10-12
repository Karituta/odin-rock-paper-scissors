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

function getHumanChoice () {
    const humanChoice = prompt("Rock, Paper, or Scissor?").toLowerCase();

    switch (humanChoice) {
        case "rock":
            return "rock";
        case "paper":
            return "paper";
        case "scissor":
            return "scissor";
    }
}

function playGame () {

    let humanScore = 0;
    let computerScore = 0;

    const playRound = function playRound () {
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice();

        if (computerChoice == "rock") {
            switch (humanChoice) {
                case "rock":
                    console.log("Computer: Rock\nHuman: Rock");
                    console.log("Draw");
                    break;
                case "paper":
                    console.log("Computer: Rock\nHuman: Paper");
                    console.log("You WIN!");
                    humanScore += 1;
                    break;
                case "scissor":
                    console.log("Computer: Rock\nHuman: Scissor");
                    console.log("You LOSE...");
                    computerScore += 1;
                    break;
            }
        } else if (computerChoice == "paper") {
            switch (humanChoice) {
                case "rock":
                    console.log("Computer: Paper\nHuman: Rock");
                    console.log("You LOSE...");
                    computerScore += 1;
                    break;
                case "paper":
                    console.log("Computer: Paper\nHuman: Paper");
                    console.log("Draw");
                    break;
                case "scissor":
                    console.log("Computer: Paper\nHuman: Scissor");
                    console.log("You WIN!");
                    humanScore += 1;
                    break;
            }
        } else {
            switch (humanChoice) {
                case "rock":
                    console.log("Computer: Scissor\nHuman: Rock");
                    console.log("You WIN!");
                    humanScore += 1;
                    break;
                case "paper":
                    console.log("Computer: Scissor\nHuman: Paper");
                    console.log("You LOSE...");
                    computerScore += 1;
                    break;
                case "scissor":
                    console.log("Computer: Scissor\nHuman: Scissor");
                    console.log("Draw");
                    break;
            }
        } 
    };

    for (let i = 0; i < 5; i++) {
        playRound();
    }

    if (humanScore > computerScore) {
        console.log(`You win with a score of ${humanScore} to ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`You loss with a score of ${humanScore} to ${computerScore}`);
    } else {
        console.log(`Its a draw with a score of ${humanScore} to ${computerScore}`);
    }
}

playGame();