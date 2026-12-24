const boxes = [...document.querySelectorAll('.box')];
const status = document.getElementById('status');
const winPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let turn = 'O';
let finished = false;
boxes.forEach(box => box.addEventListener('click', () => {
  if (finished || box.disabled) return;
  box.textContent = turn;
  box.disabled = true;
  const win = winPatterns.some(pattern => pattern.every(i => boxes[i].textContent === turn));
  if (win || boxes.every(box => box.disabled)) {
    finished = true;
    status.textContent = win ? turn + ' wins!' : 'Draw!';
    boxes.forEach(box => { box.disabled = true; });
  } else {
    turn = turn === 'O' ? 'X' : 'O';
    status.textContent = turn + "'s turn";
  }
}));
document.getElementById('reset').addEventListener('click', () => {
  turn = 'O'; finished = false;
  boxes.forEach(box => { box.textContent = ''; box.disabled = false; });
  status.textContent = "O's turn";
});
