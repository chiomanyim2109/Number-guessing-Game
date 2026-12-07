// Number Guessing Game
// Developed by OLUFEMI BOLUWATIFE IFEOLUWA (240404010067)
// Virtual Programming Environment - Group 6

const MIN = 1;
const MAX = 100;
const MAX_ATTEMPTS = 10;

let secretNumber;
let attemptsLeft;
let gameOver;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const messageEl = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");
const bestEl = document.getElementById("best");
const guessList = document.getElementById("guessList");

function getBestScore() {
  try {
    return localStorage.getItem("bestScore");
  } catch (e) {
    return null;
  }
}

function saveBestScore(score) {
  try {
    localStorage.setItem("bestScore", score);
  } catch (e) {
    /* storage unavailable, ignore */
  }
}

function setMessage(text, type = "") {
  messageEl.textContent = text;
  messageEl.className = "message " + type;
}

function startGame() {
  secretNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
  attemptsLeft = MAX_ATTEMPTS;
  gameOver = false;

  attemptsEl.textContent = attemptsLeft;
  guessList.innerHTML = "";
  guessInput.value = "";
  guessInput.disabled = false;
  guessBtn.disabled = false;
  restartBtn.classList.add("hidden");
  setMessage("Make your first guess!");

  const best = getBestScore();
  bestEl.textContent = best ? best + " tries" : "–";

  guessInput.focus();
}

function endGame() {
  gameOver = true;
  guessInput.disabled = true;
  guessBtn.disabled = true;
  restartBtn.classList.remove("hidden");
}

function handleGuess() {
  if (gameOver) return;

  const guess = Number(guessInput.value);

  if (guessInput.value === "" || !Number.isInteger(guess) || guess < MIN || guess > MAX) {
    setMessage(`Please enter a whole number between ${MIN} and ${MAX}.`, "error");
    return;
  }

  attemptsLeft--;
  attemptsEl.textContent = attemptsLeft;

  const li = document.createElement("li");
  li.textContent = guess;
  guessList.appendChild(li);

  if (guess === secretNumber) {
    const used = MAX_ATTEMPTS - attemptsLeft;
    setMessage(`🎉 Correct! You got it in ${used} ${used === 1 ? "try" : "tries"}!`, "win");

    const best = getBestScore();
    if (!best || used < Number(best)) {
      saveBestScore(used);
      bestEl.textContent = used + " tries";
    }
    endGame();
  } else if (attemptsLeft === 0) {
    setMessage(`😢 Game over! The number was ${secretNumber}.`, "lose");
    endGame();
  } else if (guess < secretNumber) {
    setMessage("📉 Too low! Try a higher number.", "low");
  } else {
    setMessage("📈 Too high! Try a lower number.", "high");
  }

  guessInput.value = "";
  guessInput.focus();
}

guessBtn.addEventListener("click", handleGuess);
restartBtn.addEventListener("click", startGame);
guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});

startGame();