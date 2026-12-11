const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');

let board = Array(9).fill('');
let current = 'X';
let gameOver = false;

function placeMark(index) {
  board[index] = current;
  cells[index].textContent = current;
  cells[index].classList.add(current.toLowerCase());
}

function isCellFree(index) {
  return board[index] === '' && !gameOver;
}


function switchTurn() {
  current = current === 'X' ? 'O' : 'X';
  statusEl.textContent = `Player ${current}'s turn`;
}

function handleClick(event) {
  const index = Number(event.currentTarget.dataset.index);
  if (!isCellFree(index)) return;
  placeMark(index);
  finishMove();
}

cells.forEach(cell => cell.addEventListener('click', handleClick));


const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

function getWinningLine() {
  return WIN_LINES.find(([a, b, c]) =>
    board[a] !== '' && board[a] === board[b] && board[a] === board[c]
  ) || null;
}

function isDraw() {
  return board.every(cell => cell !== '');
}

function finishMove() {
  const line = getWinningLine();
  if (line) {
    gameOver = true;
    statusEl.textContent = `Player ${current} wins!`;
    highlightLine(line);
    return;
  }
  if (isDraw()) {
    gameOver = true;
    statusEl.textContent = "It's a draw!";
    return;
  }
  switchTurn();
}


function highlightLine(line) {
  line.forEach(index => cells[index].classList.add('win'));
}