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
const squareIndex = document.querySelectorAll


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

function updateBoard(element, index) {
    for (let i = 0; i < squareEls.length; i++) {
        squareEls[i].innerText = board[i]
    }
    console.log("board", board);
};


function updateMessage() {
    if (winner == false && tie == false) {
        message = "Player "+ turn+ "'s turn";
    } else if (winner == false && tie == true) {
        message ="it's a tie";
    } else {
        message ="Player " + winner+ " wins!";
    }
    messageEl.innerText = message
    console.log("winner " + winner + " tie " + tie)
}

function handleClick(event) {
    squareEls.forEach((sqr) => {
        sqr.addEventListener('click', (event) => {

        })
    })
}

function placePiece(index) {

}

/*----------------------------- Event Listeners -----------------------------*/
 init()


//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.
