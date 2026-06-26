const boxes = document.querySelectorAll('.box');
const resetBtn = document.getElementById('reset');
const msg = document.getElementById('msg');

let turnO = true; // O starts
const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // columns
  [0,4,8],[2,4,6]  // diagonals
];

boxes.forEach((box) => {
  box.addEventListener('click', () => {
    if (turnO) {
      box.innerText = 'O';
      box.style.color = '#43a047';
    } else {
      box.innerText = 'X';
      box.style.color = '#e53935';
    }
    box.disabled = true;
    turnO = !turnO;
    checkWinner();
  });
});

function enableBoxes() {
  boxes.forEach(box => {
    box.disabled = false;
    box.innerText = '';
    box.style.color = '#1565c0';
  });
}

function disableBoxes() {
  boxes.forEach(box => box.disabled = true);
}

function checkWinner() {
  for (let pattern of winPatterns) {
    const a = boxes[pattern[0]].innerText;
    const b = boxes[pattern[1]].innerText;
    const c = boxes[pattern[2]].innerText;
    if (a && a === b && b === c) {
      showResult(a + ' Wins!');
      disableBoxes();
      return;
    }
  }
  if ([...boxes].every(box => box.innerText !== '')) {
    showResult('Draw!');
  }
}

function showResult(result) {
  msg.innerText = result;
  msg.classList.remove('hide');
}

function resetGame() {
  turnO = true;
  enableBoxes();
  msg.classList.add('hide');
}

resetBtn.addEventListener('click', resetGame);
