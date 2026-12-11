
function Game(playerOne, playerTwo) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.gameBoard = [[],
                      [],
                      []];
    this.playerOne = playerOne;
    this.playerTwo = playerTwo;

    this.displayBoard = function(){
        console.log(game.gameBoard[0]);
        console.log(game.gameBoard[1]);
        console.log(game.gameBoard[2]);
    }

    this.resetGameBoard = function(){
        this.gameBoard = [[],
                          [],
                          []];
    }

    this.turn = function (x, y){
        let sign; 
        
        if (this.gameBoard[x][y] !== 'X' && this.gameBoard[x][y] !== 'O'){
            if (this.playerOne.isYourTurn){
                sign = this.playerOne.sign;
                this.playerOne.isYourTurn = false;
                this.playerTwo.isYourTurn = true;
            } else {
                sign = this.playerTwo.sign;
                this.playerOne.isYourTurn = true;
                this.playerTwo.isYourTurn = false;
            }
            this.gameBoard[x][y] = sign;
            this.displayBoard();
            console.log(this.checkWinner());
            
        }
    }

    this.winner = function (sign){
        if(this.playerOne.sign === sign){
            console.log(`${this.playerOne.name} win!`)
            this.playerOne.increaseScore();
        } else if (this.playerTwo.sign === sign){
            console.log(`${this.playerTwo.name} win!`)
            this.playerTwo.increaseScore();
        }

        this.playerOne.showScore();
        this.playerTwo.showScore();
        
        this.resetGameBoard();
        this.displayBoard();

    }
    
    this.checkWinner = function(){
        // Horisontal line winner checking
        for(let i of this.gameBoard){
            if(i[0] === i[1] && i[1] === i[2]){
                if (this.playerOne.sign === i[0]){
                    this.winner(this.playerOne.sign);
                    return this.playerOne;
                } else if (this.playerTwo.sign === i[0]){
                    this.winner(this.playerTwo.sign);
                    return this.playerTwo;
                }
            }
        }
        // Vertical line winner checking
        for (let i = 0; i < 3; i++){
            if (this.gameBoard[0][i] === this.gameBoard[1][i]
                && this.gameBoard[1][i] === this.gameBoard[2][i]
            ){
                if (this.playerOne.sign === this.gameBoard[0][i]){
                    this.winner(this.playerOne.sign);
                    return this.playerOne;
                } else if (this.playerTwo.sign === this.gameBoard[0][i]){
                    this.winner(this.playerTwo.sign);
                    return this.playerTwo;
                }
            }
        }
        // Diagonal line winner checking
        if ((this.gameBoard[0][0] === this.gameBoard[1][1]
                && this.gameBoard[1][1] === this.gameBoard[2][2])
            || (this.gameBoard[2][0] === this.gameBoard[1][1] 
                && this.gameBoard[1][1] === this.gameBoard[0][2])
        ){
            if (this.playerOne.sign === this.gameBoard[1][1]){
                    this.winner(this.playerOne.sign);
                    return this.playerOne;
                } else if (this.playerTwo.sign === this.gameBoard[1][1]){
                    this.winner(this.playerTwo.sign);
                    return this.playerTwo;
                }
        }
        // If tie
        if (this.gameBoard[0][0] !== undefined
            && this.gameBoard[0][1] !== undefined
            && this.gameBoard[0][2] !== undefined
            && this.gameBoard[1][0] !== undefined
            && this.gameBoard[1][1] !== undefined
            && this.gameBoard[1][2] !== undefined
            && this.gameBoard[2][0] !== undefined
            && this.gameBoard[2][1] !== undefined
            && this.gameBoard[2][2] !== undefined
            ){
                this.resetGameBoard();
            }
    }
}

function Player(name, sign, isYourTurn){
    this.name = name;
    this.score = 0;
    this.sign = sign;
    this.isYourTurn = isYourTurn;

    this.resetScore = function (){
        this.score = 0;
    }

    this.increaseScore = function (){
        this.score++;
    }

    this.showScore = function (){
        console.log(`${this.name} score is ${this.score}`);
    }

}

function printBoard(array){
    for(let cell of cells){
        if(cell.id === 'one') {cell.textContent = array[0][0];}
        if(cell.id === 'two') {cell.textContent = array[0][1];}
        if(cell.id === 'three') {cell.textContent = array[0][2];}
        if(cell.id === 'four') {cell.textContent = array[1][0];}
        if(cell.id === 'five') {cell.textContent = array[1][1];}
        if(cell.id === 'six') {cell.textContent = array[1][2];}
        if(cell.id === 'seven') {cell.textContent = array[2][0];}
        if(cell.id === 'eight') {cell.textContent = array[2][1];}
        if(cell.id === 'nine') {cell.textContent = array[2][2];}
    }
}

function makeTurn(e){
    console.log(e.target);
    if(e.target.id === 'one') game.turn(0,0);
    if(e.target.id === 'two') game.turn(0,1);
    if(e.target.id === 'three') game.turn(0,2);
    if(e.target.id === 'four') game.turn(1,0);
    if(e.target.id === 'five') game.turn(1,1);
    if(e.target.id === 'six') game.turn(1,2);
    if(e.target.id === 'seven') game.turn(2,0);
    if(e.target.id === 'eight') game.turn(2,1);
    if(e.target.id === 'nine') game.turn(2,2);
    printBoard(game.gameBoard);
}



const playerOne = new Player('Player 1', 'X', true);
const playerTwo = new Player('Player 2', 'O', false);

const game = new Game(playerOne, playerTwo);

const gameBoard = document.querySelector('#game-board');
const cells = document.querySelectorAll('#game-board > div');

gameBoard.addEventListener('click', makeTurn);
console.log(cells);

printBoard(game.gameBoard);