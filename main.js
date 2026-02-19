const gameBoard = (function () {
    const board = Array(9).fill(null);
    const game_board = () => board.slice();
    const getcell = (position) => board[position];
    const setcell = (position, mark) => { board[position] = mark; };
    const reset = () => { board.fill(null) };
    return { game_board, getcell, setcell, reset };
})();
function createPlayer(name, value) {
    let wins = 0;
    let mark = value;
    const getWin = () => wins;
    const addWin = () => { wins++; };
    return { name, mark, getWin, addWin };
}
const gameController = (() => {
    let countGame = 0;
    let turn = 0;
    const getTurn = () => turn;
    function play(position) {
        if ((gameBoard.getcell(position) === 'X') || gameBoard.getcell(position) === 'O') {
            console.log("Invalid move");
            return;
        }
        let current = (turn % 2 == 0) ? player1 : player2;
        gameBoard.setcell(position, current.mark);
        turn += 1;
        console.log(gameBoard.game_board());
        if (turn > 4) {
            let win = result(turn);
            if (win === "Draw") {
                countGame++;
                console.log("Damn! Its a tie guys");
                //function to stop the dom to listen the cells
                displayController.dontListen();
            } else if (win) {
                countGame++;
                current = (win === player1.mark) ? player1 : player2;
                current.addWin();
                console.log(`Mr ${current.name}!,You Won SON.`);
                //function to stop the dom to listen the cells
                displayController.dontListen();
            }
        }
    }
    function result(turn) {
        for (let i = 0; i < 9; i += 3) {
            if (gameBoard.getcell(i) && (gameBoard.getcell(i) === gameBoard.getcell(i + 1)) && (gameBoard.getcell(i) === gameBoard.getcell(i + 2))) {
                return gameBoard.getcell(i);
            }
        }
        for (let i = 0; i < 3; i++) {
            if (gameBoard.getcell(i) && (gameBoard.getcell(i) === gameBoard.getcell(i + 3)) && (gameBoard.getcell(i) === gameBoard.getcell(i + 6))) {
                return gameBoard.getcell(i);
            }
        }
        if (gameBoard.getcell(0) && (gameBoard.getcell(0) === gameBoard.getcell(4)) && (gameBoard.getcell(0) === gameBoard.getcell(8))) {
            return gameBoard.getcell(0);
        }
        if (gameBoard.getcell(2) && (gameBoard.getcell(2) === gameBoard.getcell(4)) && (gameBoard.getcell(2) === gameBoard.getcell(6))) {
            return gameBoard.getcell(2);
        }
        if (countGame % 2 == 0) {
            return (turn == 9) ? "Draw" : null;
        } else {
            return (turn == 10) ? "Draw" : null;

        }
    }
    function restart() {
        gameBoard.reset();
        turn = (countGame % 2 == 0) ? 0 : 1;
        console.log(gameBoard.game_board());
    }
    function reset() {
        gameBoard.reset();
        countGame = 0;
        turn = 0;
        console.clear();
    }
    return { play, restart, reset, getTurn };
})();

const displayController = (() => {

    let article = document.querySelector(".article");
    let container = document.querySelector(".container");
    let cells = document.getElementsByClassName("cell");
    // flag indicates a game is running or not
    let flag, p1_win = 0, p2_win = 0;
    // Updates the Ui
    function renderDisplay() {
        // Updating the gameboard (UI)
        for (let i = 0; i < 9; i++) {
            if (gameBoard.getcell(i)) {

                cells[i].textContent = gameBoard.getcell(i);
                if(cells[i].textContent == 'O'){
                    cells[i].style.color="cyan";
                }
            } else {
                cells[i].textContent = "";
            }
        }
        // Updating the scoreboard (UI)
        let p1score = document.querySelector(".p1_score");
        let p2score = document.querySelector(".p2_score");
        let p1name = document.querySelector(".p1_name");
        let p2name = document.querySelector(".p2_name");
        p1score.textContent = player1.getWin();
        p2score.textContent = player2.getWin();
        p1name.textContent = player1.name;
        p2name.textContent = player2.name;
        // Updating the screen
        let screen = document.querySelector(".screen");

        if (flag) {
            if (gameController.getTurn() % 2 == 0) {
                screen.textContent = ` ${player1.name}'s turn`;
            } else {
                screen.textContent = ` ${player2.name}'s turn`;
            }
        } else {
            if (p1_win < player1.getWin()) {
                screen.textContent = `GAME OVER-> ${player1.name} WON!`;
                p1_win = player1.getWin();
            } else if (p2_win < player2.getWin()) {
                screen.textContent = `GAME OVER-> ${player2.name} WON!`;
                p2_win = player2.getWin();
            } else {
                screen.textContent = `Damn! it's a TIE.`;
            }
        }
    }

    // functions to add and remove listener from cells for win case..
    function listen() {
        // add listener if not listening
        if( !flag ){
            container.addEventListener("click", playerMove);
        }
        flag = true;
    }
    function dontListen() {
        container.removeEventListener("click", playerMove);
        flag = false;
    }
    // play moves through gameController by user interaction
    function playerMove(event) {
        if (event.target.classList.contains("cell")) {
            for (let i = 0; i < 9; i++) {

                if (event.target === cells[i]) {
                    gameController.play(i);
                    renderDisplay();
                }
            }
        }
    }
    // Implimenting form inside dialog
    let dialog = document.getElementById("myDialog");
    let cancel = document.getElementsByClassName("cancel");
    let myForm = document.getElementById("myForm");

    cancel[0].addEventListener("click", () => {
        dialog.close();
    })
    // Take the player details and create the players after form is submit
    myForm.addEventListener("submit", (event) => {

        event.preventDefault();
        let name1 = myForm.querySelector('[name="player1"]').value;
        let name2 = myForm.querySelector('[name="player2"]').value;
        // create the player objects
        // gameController.addPlayer(name1, name2);
        player1 = createPlayer(name1, 'X');
        player2 = createPlayer(name2, 'O');
        myDialog.close();
        myForm.reset();
        // rsest the previous game
        gameController.reset();
        // add listener to cells
        listen();
        // update UI
        renderDisplay();
    })
    // listener for buttons using event delegation
    article.addEventListener("click", (current) => {
        // restart button
        if (current.target.classList.contains("restart")) {
            // reset the gameboard but keep the score 
            gameController.restart();
            listen();
            renderDisplay();
        }
        // New Gamw button
        if (current.target.classList.contains("start")) {
            // open dialog to take player details
            myDialog.showModal();
        }
    })

    return { renderDisplay, dontListen };
})()