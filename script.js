function Game(playerOne, playerTwo) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.gameBoard = [[1,2,3],
                      [4,5,6],
                      [7,8,9]];
    this.playerOne = playerOne;
    this.playerTwo = playerTwo;

    this.displayBoard = function(){
        console.log(game.gameBoard[0]);
        console.log(game.gameBoard[1]);
        console.log(game.gameBoard[2]);
    }

    this.resetGameBoard = function(){
        this.gameBoard = [[1,2,3],
                          [4,5,6],
                          [7,8,9]];
    }

    this.turn = function (x, y, player){
        if (this.gameBoard[x][y] !== 'X' && this.gameBoard[x][y] !== 'O'){
            this.gameBoard[x][y] = player.sign;
            this.displayBoard();
            console.log(this.checkWinner());
        }
    }

    this.winner = function (sign){
        if(this.playerOne.sign === sign){
            console.log(`${this.playerOne.name} win!`)
            this.playerOne.increaseScore();
        } else if (this.playerTwo === sign){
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
            && this.gameBoard[1][1] === this.gameBoard[0][2]
            )
        ){
            if (this.playerOne.sign === this.gameBoard[1][1]){
                    this.winner(this.playerOne.sign);
                    return this.playerOne;
                } else if (this.playerTwo.sign === this.gameBoard[1][1]){
                    this.winner(this.playerTwo.sign);
                    return this.playerTwo;
                }
        }
        // Game flow
        while(true){
            break;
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

const playerOne = new Player('Vasya', 'X', true);
const playerTwo = new Player('Oleg', 'O', false);

const game = new Game(playerOne, playerTwo);

game.turn(1,1, playerOne);
