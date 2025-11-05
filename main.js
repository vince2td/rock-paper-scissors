const option = ["Rock", "Paper", "Scissors"];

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

console.log(getHumanChoice());