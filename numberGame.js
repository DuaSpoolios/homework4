let min = 1;
let max = 100;
let secretNumber = generateNumber();
let maxGuesses= 10;
let guessesLeft = maxGuesses;

function generateNumber() {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.getElementById("guessesRemaining").innerText = `Guesses Remaining: ${guessesLeft}`;

document.getElementById("guessBtn").addEventListener("click", function () {
  const guess = Number(document.getElementById("userGuess").value);
  const feedback = document.getElementById("feedback");

  guessesLeft--;

  if (guess === secretNumber) {
    feedback.innerText = `🎉 Correct! The number was ${secretNumber}. New game started!`;
    adjustDifficulty(true);
    resetGame();
  } 
  else if (guess > secretNumber) {
    feedback.innerText = "Too high!";
  } 
  else {
    feedback.innerText = "Too low!";
  }

  document.getElementById("guessesRemaining").innerText = `Guesses Remaining: ${guessesLeft}`;

  if (guessesLeft <= 0) {
    feedback.innerText = `💀 You lost! The number was ${secretNumber}. New game started!`;
    adjustDifficulty(false);
    resetGame();
  }
});

function resetGame() {
  secretNumber = generateNumber();
  guessesLeft = maxGuesses;
  document.getElementById("guessesRemaining").innerText = `Guesses Remaining: ${guessesLeft}`;
}

function adjustDifficulty(correct) {
  const diffText = document.getElementById("difficultyStatus");

  if (correct) {
    maxGuesses = Math.max(5, maxGuesses - 1);
    max = Math.max(50, max - 10);
    diffText.innerHTML = `🔥 You're good! Range 1-${max} | Guesses: ${maxGuesses}`;
  } else {
    maxGuesses = Math.min(12, maxGuesses + 1);
    max = Math.min(150, max + 10);
    diffText.innerHTML = `😅 Helping you... Range 1-${max} | Guesses: ${maxGuesses}`;
  }
}
