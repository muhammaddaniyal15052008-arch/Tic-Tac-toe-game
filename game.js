let boxes = document.querySelectorAll(".box");

let turnO = true;

const winPatterns = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [2,4,6],
  [2,5,8],
  [3,4,5],
  [6,7,8],
];

boxes.forEach((box) =>{
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    
    checkWinner();
  });
});

const checkWinner = () => {
  for (let patterns of winPatterns) {

    let pos1val = boxes[patterns[0]].innerTex;
    
    let pos2val = boxes[patterns[1]].innerTex;
    
    let pos3val = boxes[patterns[2]].innerText;
    
    if (pos1val != "" && pos2val != "" &&  pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
       console.log("Winner");
      }
    }
  }
}
