const boxes = document.querySelectorAll(`.box`);
const resultDisplay = document.getElementById(`resultDisplay`);
const resetBtn = document.getElementById(`resetBtn`);

let turnO = true;

let winPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener(`click`, () => {
    if (turnO) {
      box.innerText = `O`;
      turnO = false;
    } else {
      box.innerText = `X`;
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const showWinner = (winner) => {
  resultDisplay.textContent = `Congratulation's The winner is ${winner}`;
};

const checkWinner = () => {
  let isDraw = true;
  for (pattern of winPattern) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    if (pos1Val !== `` && pos2Val !== `` && pos3Val !== ``) {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        boxes.forEach((box) => (box.disabled = true));
        isDraw = false;
        return;
      }
    }
  }
  for (let box of boxes) {
    if (box.innerText === ``) {
      isDraw = false;
      break;
    }
  }
  if (isDraw) {
    resultDisplay.textContent = `Game ended in a Draw!`;
  }
};

resetBtn.addEventListener(`click`, () => {
  boxes.forEach((box) => {
    box.innerText = ``;
    box.disabled = false;
  });
  resultDisplay.textContent = ``;
  turnO = true;
});
