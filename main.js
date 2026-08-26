
const userOptionsBtn = document.querySelector(".options");
const score = document.querySelector(".score");

const scoreBoard = document.createElement("h3");
const roundUpdate = document.createElement('p');
const gameUpdate = document.createElement('p');

score.appendChild(scoreBoard);
score.appendChild(roundUpdate);
score.appendChild(gameUpdate);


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

    playGame(choice);

});


//round logic

function playRound(humanChoice, computerChoice) {

    const roundOutCome = `${humanChoice} ${computerChoice}`;

    gameUpdate.textContent = "";

    switch (roundOutCome) {

        case "rock scissors":
        case "paper rock":
        case "scissors paper":
            roundUpdate.textContent = `You Won, ${humanChoice} beats ${computerChoice}`;
            humanScore++;
            scoreBoard.textContent = `Human: ${humanScore} vs Computer: ${computerScore}`;
            break;

        case "scissors rock":
        case "rock paper":
        case "paper scissors":
            roundUpdate.textContent = `You lost, ${computerChoice} beats ${humanChoice}`;
            computerScore++;
            scoreBoard.textContent = `Human: ${humanScore} vs Computer: ${computerScore}`;
            break;

        default:
            roundUpdate.textContent = `A Draw, ${humanChoice} is the same ${computerChoice}`;
            scoreBoard.textContent = `Human: ${humanScore} vs Computer: ${computerScore}`;
            break
    }

    declareWinner();

}

//reset game
function resetGame() {
    humanScore = 0;
    computerScore = 0;
    gamesPlayed = 0;
}

function declareWinner() {

    switch (true) {

        case (humanScore === 3 || (humanScore > computerScore && gamesPlayed == 5)) :
            gameUpdate.textContent = `Congrats, You won; Human: ${humanScore} vs Computer ${computerScore}`;
            resetGame();
            break;
        
        case (computerScore === 3 || (computerScore > humanScore && gamesPlayed == 5)):
            gameUpdate.textContent = `Sorry, You lost; Human: ${humanScore} vs Computer ${computerScore}`;
            resetGame();
            break;
        
        case (gamesPlayed == 5) :
            gameUpdate.textContent = `It's a tie; Human: ${humanScore} vs Computer ${computerScore}`;
            resetGame();
            break;
    }
}

//Game

function playGame(humanSelection) {

    const computerSelection = getComputerChoice();
    
    console.log(gamesPlayed);
    playRound(humanSelection, computerSelection);

}
