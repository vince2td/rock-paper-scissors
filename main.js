
const userOptionsBtn = document.querySelector(".options");

const option = ["rock", "paper", "scissors"];
let humanScore = 0;
let computerScore = 0;
let gamesPlayed = 0;

// computer logic

function getComputerChoice() {

    const computerChoice = Math.floor(Math.random() * 3);

    return option[computerChoice];

}

// Human Choice

userOptionsBtn.addEventListener('click', (e) => {

    let choice;
    gamesPlayed++;

    const target = e.target;

    switch (target.id) {
        case 'rock':
            choice = "rock";
            break;
        case 'paper':
            choice = "paper";
            break;
        case 'scissors':
            choice = "scissors";
            break;
        
    }
    
});

function getHumanChoice() {
    // const choice = prompt("Rock, Paper, Scissors shoot...", "");
    
    if (choice === null) {
        alert('Okay, maybe next time.');
    }
    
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

        default:
            console.log(`A Draw, ${humanChoice} is the same ${computerChoice}`);
            console.log(`Human: ${humanScore} vs Computer: ${computerScore}`);
            break
    }

}



//Game

function playGame() {

    //cancel game

    for (i = 0; i < 5; i++) {

        const humanSelection = getHumanChoice;
        const computerSelection = getComputerChoice();

        if (humanScore == 3) {
            break;
        } else if (computerScore == 3) {
            break;
        } else {
            playRound(humanSelection, computerSelection);
        }

    }

    //declare winner
    if (humanScore === 3 || humanScore > computerScore) {
        console.log(`Congrats, You won; Human: ${humanScore} vs Computer ${computerScore}`);

    } else if (computerScore === 3 || computerScore > humanScore) {
        console.log(`Sorry, You lost; Human: ${humanScore} vs Computer ${computerScore}`);

    } else {
        console.log(`It's a tie; Human: ${humanScore} vs Computer ${computerScore}`)
    }
}

// playGame();