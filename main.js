const gameBoard = (function (){
    const board = Array(9).fill(null);
    const game_board =()=> board.slice();
    const getcell = (position)=> board[position];
    const setcell = (position,mark)=> { board[position]=mark; };
    const reset = ()=> { board.fill(null) };
    return { game_board,getcell,setcell,reset };
})();
function createPlayer(name,value){
    let wins = 0;
    let mark= value;
    const getWin = ()=> wins;
    const addWin = ()=> { wins++; };
    return { name,mark,getWin,addWin };   
}
const gameController= (() => {
    let countGame = 0;
    let turn =0;

    const player1 = createPlayer("Virat",'X');
    const player2 = createPlayer("Dhoni",'O');

    function play(position){
        if( (gameBoard.getcell(position) === 'X') || gameBoard.getcell(position) === 'O'){
        console.log("Invalid move");
        return;
        }
        let current= (turn %2 ==0)? player1:player2;
        gameBoard.setcell(position,current.mark);
        turn +=1;
        console.log(gameBoard.game_board());
        if(turn>4){
            let win=result(turn);
            if(win === "Draw"){
                countGame++;
                console.log("Damn! Its a tie guys");
            }else if(win){
                countGame++;
                current=( win === player1.mark) ? player1 : player2 ;
                current.addWin();
                console.log(`Mr ${current.name}!,You Won SON.`);
                //function to stop the dom to listen the cells
                displayController.dontListen();
            }
        }
    }
    function result(turn){
        for(let i=0;i<9;i+=3){
            if( gameBoard.getcell(i) && (gameBoard.getcell(i) === gameBoard.getcell(i+1)) && (gameBoard.getcell(i) === gameBoard.getcell(i+2))){
                return gameBoard.getcell(i);
            }
        }
        for(let i=0;i<3;i++){
            if( gameBoard.getcell(i) && (gameBoard.getcell(i) === gameBoard.getcell(i+3)) && (gameBoard.getcell(i) === gameBoard.getcell(i+6))){
                return gameBoard.getcell(i);
            }
        }
        if( gameBoard.getcell(0) && (gameBoard.getcell(0) === gameBoard.getcell(4)) && (gameBoard.getcell(0) === gameBoard.getcell(8))){
            return gameBoard.getcell(0);
        }
        if( gameBoard.getcell(2) && (gameBoard.getcell(2) === gameBoard.getcell(4)) && (gameBoard.getcell(2) === gameBoard.getcell(6))){
            return gameBoard.getcell(2);
        }
        if( countGame % 2 == 0 ){
            return (turn == 9 ) ? "Draw" : null ;
        }else{
            return (turn == 10 )? "Draw" : null ;

        }
    }
    function restart(){
        gameBoard.reset();
        turn = ( countGame % 2 == 0 ) ? 0 : 1 ;
        console.log(gameBoard.game_board());
    }
    function reset(){
        gameBoard.reset();
        countGame = 0;
        turn = 0;
        console.log(gameBoard.game_board());
    }
    return { play,restart,reset };
})();
 
const displayController = (()=> {

    let article = document.querySelector(".article");
    let container = document.querySelector(".container");
    let cells = document.getElementsByClassName("cell");

    function renderDisplay(){
        for(let i=0; i < 9 ; i++){
            if(gameBoard.getcell(i)){
        
                cells[i].textContent = gameBoard.getcell(i);
            }else{
                cells[i].textContent = "" ;
            }
        }
    }
    // container.addEventListener("click", function move(current) {
    
    //     if(current.target.classList.contains("cell")){
    //         for(let i =0;i<9;i++) {
            
    //             if( current.target === cells[i]){
    //                 gameController.play(i);
    //                 displayController.renderDisplay();
    //             }
    //         }
    //     }
    // })
    function listen(){
        container.addEventListener("click",  playerMove);
    }
    function dontListen(){
        container.removeEventListener("click",  playerMove);
    }
    function playerMove(event){
         if(event.target.classList.contains("cell")){
            for(let i =0;i<9;i++) {
            
                if( event.target === cells[i]){
                    gameController.play(i);
                    displayController.renderDisplay();
                }
            }
        }
    }


    article.addEventListener("click",(current)=> {
        if(current.target.classList.contains("restart")){
            gameController.restart();
            renderDisplay();
            listen();
        }
        // New Gamw button
        if(current.target.classList.contains("start")){
            // take players name as input create player
            gameController.reset();
            renderDisplay();
            listen();
        }
    })
    
    return { renderDisplay,listen,dontListen };
})()
// gameController.play(7);
// gameController.play(8);
// displayController.renderDisplay();