function gameBoard(){
    const board = Array(9).fill(null);
    const game_board =()=> board.slice();
    const getcell = (position)=> board[position];
    const setcell = (position,mark)=> { board[position]=mark; };
    const reset = ()=> { board.fill(null) };
    return { game_board,getcell,setcell,reset };
};
function createPlayer(name,value){
    let wins = 0;
    let mark= value;
    const getWin = ()=> wins;
    const addWin = ()=> { wins++; };
    return { name,mark,getWin,addWin };   
}
const gameController= (() => {
    const gb=gameBoard();
    let turn=0;
    const player1 = createPlayer("Virat",'X');
    const player2 = createPlayer("Dhoni",'O');

    function play(position){
        if( (gb.getcell(position) === 'X') || gb.getcell(position) === 'O'){
        console.log("Invalid move");
        return;
        }
        let current= (turn %2 ==0)? player1:player2;
        gb.setcell(position,current.mark);
        turn +=1;
        console.log(gb.game_board());
        if(turn>4){
            let win=result(turn);
            if(win === "Draw"){
                console.log("Damn! Its a tie guys");
            }else if(win){
                current=( win === player1.mark) ? player1 : player2 ;
                current.addWin();
                console.log(`Mr ${current.name}!,You Won SON.`);
                gb.reset();

            }
        }
    }
    function result(turn){
        for(let i=0;i<9;i+=3){
            if( gb.getcell(i) && (gb.getcell(i) === gb.getcell(i+1)) && (gb.getcell(i) === gb.getcell(i+2))){
                return gb.getcell(i);
            }
        }
        for(let i=0;i<3;i++){
            if( gb.getcell(i) && (gb.getcell(i) === gb.getcell(i+3)) && (gb.getcell(i) === gb.getcell(i+6))){
                return gb.getcell(i);
            }
        }
        if( gb.getcell(0) && (gb.getcell(0) === gb.getcell(4)) && (gb.getcell(0) === gb.getcell(8))){
            return gb.getcell(0);
        }
        if( gb.getcell(2) && (gb.getcell(2) === gb.getcell(4)) && (gb.getcell(2) === gb.getcell(6))){
            return gb.getcell(2);
        }
        return (turn == 9)? "Draw" : null ;
    }
    function reset(){
        gb.reset();
        turn = 0;
        console.log(gb.game_board());
    }
    return { play,reset };
})();