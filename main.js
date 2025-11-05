const option = ["Rock", "Paper", "Scissors"];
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

    return choice;
}

function playRound(humanChoice, computerChoice) {

}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();