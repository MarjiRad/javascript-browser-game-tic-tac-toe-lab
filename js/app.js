/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [0, 4, 5]
]

/*---------------------------- Variables (state) ----------------------------*/

let board = null;
let turn = null;
let winner = null;
let tie = null;



/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');
//const squareIndex = document.querySelectorAll


/*-------------------------------- Functions --------------------------------*/

function init() {
    board = ['', '', '', '', '', '', '', '', ''];
    turn = 'X';
    winner = false;
    tie = false;
    render();
};

function render() {
    updateBoard();
    updateMessage()
    console.log("render");
};

function updateBoard() {
        squareEls.forEach((square, idx) => {
            square.innerText = board[idx];
        });
    console.log("board", board);
};


function updateMessage() {
    if (winner) {
        messageEl.innerText = `Player ${turn} wins!`;
    } else if (tie) {
        messageEl.innerText = `It's a tie!`;
    } else {
        messageEl.innerText = `Player ${turn}'s a turn`;
    }
}


function handleClick(event) {
    const idx = parseInt(event.target.id);
    if (board[idx] !== '' || winner)
        return;
    placePiece(idx);
    checkForWinner();
    checkForTie();
    switchPlayer();
    render();
}



function placePiece(index) {
    board[index] = turn;
}


function checkForWinner() {
    for (let combo of winningCombos) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            winner =true;
            return;
        }
    }
    winner = false;
}


function checkForTie() {
    if(!board.includes('') && !winner) {
        tie = true;
    } else {
        tie = false;
    }
}

function swiychPlayer() {
    if (!winner) {
        turn = turn === 'X' ? 'O' : 'X'
    }
}

/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach(square => {
    square.addEventListener('click', handleClick);
});

//start Game
init();


//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.
