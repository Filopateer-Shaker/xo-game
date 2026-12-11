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