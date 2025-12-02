const option = ["rock", "paper", "scissors"];
let humanScore = 0;
let computerScore = 0;

// computer logic

function getComputerChoice () {
    
    const computerChoice = Math.floor(Math.random() * 3);
    
    return option[computerChoice];

}

// Human Choice

function getHumanChoice(){
    const choice = prompt("Rock, Paper, Scissors shoot...", "");

    return choice.toLowerCase();
}


//round logic

function playRound(humanChoice, computerChoice) {

    const roundOutCome = `${humanChoice} ${computerChoice}`;

    switch (roundOutCome) {
        
        case "rock scissors": 
        case "paper rock":
        case "scissors paper":
            console.log(`You Won, ${humanChoice} beats ${computerChoice}`);
            humanScore++;
            console.log(`Human: ${humanScore} vs Computer: ${computerScore}`);
            break;

        case "scissors rock": 
        case "rock paper":
        case "paper scissors":
            console.log(`You lost, ${computerChoice} beats ${humanChoice}`);
            computerScore++;
            console.log(`Human: ${humanScore} vs Computer: ${computerScore}`);
            break;

        default :
            console.log(`A Draw, ${humanChoice} is the same ${computerChoice}`);
            console.log(`Human: ${humanScore} vs Computer: ${computerScore}`);
            break
    }

}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);