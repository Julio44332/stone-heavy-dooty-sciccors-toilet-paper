// Select HTML elements
const playerChoiceDisplay = document.getElementById('player-choice');
const computerChoiceDisplay = document.getElementById('computer-choice');
const gameResultDisplay = document.getElementById('game-result');
const choiceButtons = document.querySelectorAll('.choice-btn');

// Function for computer to choose
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * choices.length); // 0, 1, or 2
    return choices[randomNumber];
}

// Function to play a single round of the game
function playGame(playerChoice) {
    const computerChoice = getComputerChoice(); // Get computer's choice
    computerChoiceDisplay.textContent = computerChoice; // Display computer's choice on screen

    let result;
    if (playerChoice === computerChoice) {
        result = "It's a draw!";
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You win!";
    } else {
        result = "You lose!";
    }
    gameResultDisplay.textContent = result; // Display the game result
    console.log("Game result:", result); // Log the result to console
}

// Event listeners for player choices (calls playGame when a button is clicked)
choiceButtons.forEach(button => button.addEventListener('click', (e) => {
    const playerChoice = e.currentTarget.id; // Get player's choice from button ID
    playerChoiceDisplay.textContent = playerChoice; // Display player's choice on screen
    console.log('Player chose:', playerChoice); // Log player's choice to console

    playGame(playerChoice); // Run the game for this round
}));

// Basic test to confirm script is linked
console.log("script.js is loaded!");
