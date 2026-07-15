"use strict";

const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const scoreXElement = document.getElementById("score-x");
const scoreOElement = document.getElementById("score-o");
const scoreDrawsElement = document.getElementById("score-draws");

const resetScoreButton = document.getElementById(
  "reset-score-button"
);

const resultScreen = document.getElementById("result-screen");
const resultSymbol = document.getElementById("result-symbol");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");

const newGameButton = document.getElementById(
  "new-game-button"
);

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6]
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameIsActive = true;

let scores = {
  X: 0,
  O: 0,
  draws: 0
};

function handleCellClick(event) {
  const selectedCell = event.currentTarget;
  const cellIndex = Number(selectedCell.dataset.index);

  if (!gameIsActive || board[cellIndex] !== "") {
    return;
  }

  board[cellIndex] = currentPlayer;

  selectedCell.textContent = currentPlayer;
  selectedCell.classList.add(currentPlayer.toLowerCase());

  selectedCell.setAttribute(
    "aria-label",
    `Cell ${cellIndex + 1}, Player ${currentPlayer}`
  );

  checkGameResult();
}

function checkGameResult() {
  const winningCombination = getWinningCombination();

  if (winningCombination) {
    endGameWithWinner(winningCombination);
    return;
  }

  const boardIsFull = board.every((cell) => cell !== "");

  if (boardIsFull) {
    endGameWithDraw();
    return;
  }

  changePlayer();
}

function getWinningCombination() {
  return winningCombinations.find(
    ([first, second, third]) => {
      return (
        board[first] !== "" &&
        board[first] === board[second] &&
        board[first] === board[third]
      );
    }
  );
}

function endGameWithWinner(winningCombination) {
  gameIsActive = false;

  scores[currentPlayer] += 1;
  updateScoreboard();

  statusText.textContent = `Player ${currentPlayer} wins!`;

  winningCombination.forEach((index) => {
    cells[index].classList.add("winner");
  });

  disableAllCells();

  window.setTimeout(() => {
    showWinnerScreen(currentPlayer);
  }, 500);
}

function endGameWithDraw() {
  gameIsActive = false;

  scores.draws += 1;
  updateScoreboard();

  statusText.textContent = "It's a draw!";

  disableAllCells();

  window.setTimeout(() => {
    showDrawScreen();
  }, 350);
}

function showWinnerScreen(player) {
  resultSymbol.textContent = player;

  resultSymbol.className = `result-symbol ${player.toLowerCase()}`;

  resultTitle.textContent = `Player ${player} Wins!`;

  resultMessage.textContent =
    `Congratulations! Player ${player} won the game.`;

  openResultScreen();
}

function showDrawScreen() {
  resultSymbol.textContent = "X O";
  resultSymbol.className = "result-symbol draw";

  resultTitle.textContent = "It's a Draw!";

  resultMessage.textContent =
    "Nobody won this round. Try again!";

  openResultScreen();
}

function openResultScreen() {
  resultScreen.classList.remove("hidden");
  resultScreen.setAttribute("aria-hidden", "false");

  newGameButton.focus();
}

function closeResultScreen() {
  resultScreen.classList.add("hidden");
  resultScreen.setAttribute("aria-hidden", "true");
}

function changePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";

  statusText.textContent =
    `Player ${currentPlayer}'s turn`;
}

function disableAllCells() {
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function startNewGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameIsActive = true;

  statusText.textContent = "Player X's turn";

  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.disabled = false;

    cell.classList.remove(
      "x",
      "o",
      "winner"
    );

    cell.setAttribute(
      "aria-label",
      `Cell ${index + 1}`
    );
  });

  closeResultScreen();

  cells[0].focus();
}

function resetScores() {
  scores = {
    X: 0,
    O: 0,
    draws: 0
  };

  updateScoreboard();
  startNewGame();
}

function updateScoreboard() {
  scoreXElement.textContent = scores.X;
  scoreOElement.textContent = scores.O;
  scoreDrawsElement.textContent = scores.draws;
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

newGameButton.addEventListener(
  "click",
  startNewGame
);

resetScoreButton.addEventListener(
  "click",
  resetScores
);

updateScoreboard();