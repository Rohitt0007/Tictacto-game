let turn = 'O';
let total_moves = 0;

let winner = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],  
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

let bord_array = new Array(9).fill('E');

function checkWinner() {

  for (let [index0, index1, index2] of winner) {

    if (
      bord_array[index0] === bord_array[index1] &&
      bord_array[index1] === bord_array[index2] &&
      bord_array[index0] !== 'E'
    ) {
      return 1;  
    }

  }

  return 0;  
}


const printer =  (event) => {

  const element = event.target;
  if(bord_array[element.id] === 'E'){

    total_moves++;
  if (turn === 'O') {

    element.innerHTML = 'O';
    bord_array[element.id] = 'O';

    if (checkWinner()) {
      document.getElementById('winningMessage').innerHTML = 'O is the Winner!';
      board.removeEventListener('click',printer);
    }

    turn = 'X';

  }
  else if (turn === 'X') {

    element.innerHTML = 'X';
    bord_array[element.id] = 'X';   // ✔ FIXED (pehle missing tha)

    if (checkWinner()) {
      document.getElementById('winningMessage').innerHTML = 'X is the Winner!';
      board.removeEventListener('click',printer);
      return
    }

    turn = 'O';
  }
 
  if(total_moves === 9){
    document.getElementById('winningMessage').innerHTML = "It's a Draw!";
  }
  
}

}



const board = document.querySelector('.board');
board.addEventListener('click',printer);

const resetButton = document.getElementById('restartButton');

resetButton.addEventListener('click', () => {
  const cell = document.getElementsByClassName('cell');


  Array.from(cell).forEach(value => {
    value.innerHTML = '';
  });


turn = 'O';
total_moves = 0;
bord_array = new Array(9).fill('E');
document.getElementById('winningMessage').innerHTML = '';
document.getElementById('winningMessage').innerHTML = '';
board.addEventListener('click',printer);


});

