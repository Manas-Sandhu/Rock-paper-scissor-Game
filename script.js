let userScore = 0;
let compScore = 0;
let gameOver = false;

const log = document.getElementById("log");
const userScoreSpan = document.getElementById("userScore");
const compScoreSpan = document.getElementById("compScore");

document.getElementById("rock").addEventListener("click", () => play("rock"));
document.getElementById("paper").addEventListener("click", () => play("paper"));
document
  .getElementById("scissor")
  .addEventListener("click", () => play("scissor"));

function play(userMove) {
  if (gameOver) return;

  const moves = ["rock", "paper", "scissor"];
  const computerMove = moves[Math.floor(Math.random() * 3)];

  let resultText = "";

  if (userMove === computerMove) {
    resultText = "⚖ Draw round";
  } else if (
    (userMove === "rock" && computerMove === "scissor") ||
    (userMove === "paper" && computerMove === "rock") ||
    (userMove === "scissor" && computerMove === "paper")
  ) {
    userScore++;
    userScoreSpan.innerText = userScore;
    resultText = "✅ You win this round";
  } else {
    compScore++;
    compScoreSpan.innerText = compScore;
    resultText = "❌ AI wins this round";
  }
  log.innerHTML = `
    <div>You chose: <b>${userMove}</b></div>
    <div>AI chose: <b>${computerMove}</b></div>
    <br>
    <div>${resultText}</div>
  `;

  checkWinner();
}

function checkWinner() {
  if (userScore === 3) {
    gameOver = true;
    log.innerHTML = `<h2 style="color:#00ff99;">🏆 YOU WON THE MATCH!</h2>`;
    setTimeout(resetGame, 3000);
  } else if (compScore === 3) {
    gameOver = true;
    log.innerHTML = `<h2 style="color:#ff4b4b;">💀 AI WON THE MATCH!</h2>`;
    setTimeout(resetGame, 3000);
  }
}

function resetGame() {
  userScore = 0;
  compScore = 0;
  gameOver = false;
  userScoreSpan.innerText = 0;
  compScoreSpan.innerText = 0;
  log.innerHTML = "First to 3 wins the match!";
}
