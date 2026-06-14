let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGame = document.querySelector("#newBtn");
let msg = document.querySelector("#message");
let msgContainer = document.querySelector(".msg-container");
let content = document.querySelector(".content");
let printTurn = document.querySelector("#printTurn");
let turnO = true;
let count = 1;
const winPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function showWinner(winner) {
  msg.innerText = `Congratulations,Winner is ${winner}`;
  msgContainer.classList.remove("remove");
  content.classList.add("remove");
}
function showDraw() {
  msg.innerText = "Game Draw";
  msgContainer.classList.remove("remove");
}
function disableBtn() {
  for (let btn of boxes) btn.disabled = true;
}
function enableBtn() {
  turnO = true;
  count = 1;
  printTurn.innerText = "Game Started Player O's Turn";

  for (let btn of boxes) {
    btn.disabled = false;
    btn.innerText = "";
  }
  msgContainer.classList.add("remove");
  content.classList.remove("remove");

  boxes.forEach((box) => {
    box.style.backgroundColor = "#1a2980d7";
  });
}

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }

    box.style.backgroundColor = "#1a2980ff";
    box.disabled = true;
    checkWinner();
    count++;
  });
});

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText === "O") {
      box.style.color = "Cyan";
      printTurn.innerText = "Player X's Turn";
    } else {
      box.style.color = "Magenta";
      printTurn.innerText = "Player O's Turn";
    }
  });
});

const checkWinner = () => {
  for (let patterns of winPattern) {
    let val1 = boxes[patterns[0]].innerText;
    let val2 = boxes[patterns[1]].innerText;
    let val3 = boxes[patterns[2]].innerText;

    if (val1 !== "" || val2 !== "" || val3 !== "") {
      if (val1 == val2 && val2 == val3) {
        disableBtn();
        showWinner(val1);
      } else if (count === 9) {
        showDraw();
      }
    }
  }
};
resetBtn.addEventListener("click", enableBtn);
newGame.addEventListener("click", enableBtn);
