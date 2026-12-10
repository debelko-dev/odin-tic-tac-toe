function Game(playerOne, playerTwo) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.gameBoard = [[],
                      [],
                      []];
    this.playerOne = playerOne;
    this.playerTwo = playerTwo;

    this.turn = function (x, y, player){
        if (this.gameBoard[x][y] !== 'X' && this.gameBoard[x][y] !== 'O'){
            this.gameBoard[x][y] = player.sign;
        }
    }
    
    this.checkWinner = function(){
        for(let i of this.gameBoard){
            if(i[0] === i[1] && i[1] === i[2]){
                if (this.playerOne.sign === i[0]){
                    return this.playerOne;
                } else {
                    return this.playerTwo;
                }
            }
        }
    }



}

function Player(name, sign, isYourTurn){
    this.name = name;
    this.score = 0;
    this.sign = sign;
    this.isYourTurn = isYourTurn;

    function resetScore(){
        this.score = 0;
    }

    function increaseScore(){
        this.score++;
    }

}

const playerOne = new Player('Vasya', 'X', true);
const playerTwo = new Player('Oleg', 'O', false);

const game = new Game(playerOne, playerTwo);

game.turn(0,0, playerTwo);
game.turn(0,1, playerTwo);
game.turn(0,2, playerTwo);


console.log(game.gameBoard);
console.log(game.checkWinner());