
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

    playGame(choice);

});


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
            console.log(`Congrats, You won; Human: ${humanScore} vs Computer ${computerScore}`);
            resetGame();
            break;
        
        case (computerScore === 3 || (computerScore > humanScore && gamesPlayed == 5)):
            console.log(`Sorry, You lost; Human: ${humanScore} vs Computer ${computerScore}`);
            resetGame();
            break;
        
        case (gamesPlayed == 5) :
            console.log(`It's a tie; Human: ${humanScore} vs Computer ${computerScore}`);
            resetGame();
            break;
    }
}

//Game

function playGame(humanSelection) {

    const computerSelection = getComputerChoice();
    
    console.log(gamesPlayed);
    playRound(humanSelection, computerSelection);


    // switch (true) {

    //     case (humanScore == 3 || computerScore == 3):

    //         declareWinner();
    //         resetGame();
    //         console.log(gamesPlayed);

    //         break;

    //     case (gamesPlayed == 5):

    //         declareWinner();
    //         resetGame();
    //         console.log(gamesPlayed);
    //         break;

    //     default:
    // }

}
