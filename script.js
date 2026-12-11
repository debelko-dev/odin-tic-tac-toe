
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

        const message = document.querySelector('#result');

        if(this.playerOne.sign === sign){
            console.log(`${this.playerOne.name} win!`)
            this.playerOne.increaseScore();
            message.textContent = `${this.playerOne.name} wins!`;
        } else if (this.playerTwo.sign === sign){
            console.log(`${this.playerTwo.name} win!`)
            this.playerTwo.increaseScore();
            message.textContent = `${this.playerTwo.name} wins!`;
        }

        this.playerOne.showScore();
        this.playerTwo.showScore();
        
        this.resetGameBoard();
        this.displayBoard();

    }
    
    this.checkWinner = function(){

        document.querySelector('#result').textContent = ''; // reset result field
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
                document.querySelector('#result').textContent = 'TIE';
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
    updateNamesAndScores();
    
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

function updateNamesAndScores(){
    const firstNameScore = document.querySelector('#player-one');
    const secondNameScore = document.querySelector('#player-two');

    firstNameScore.textContent = `${playerOne.name}: ${playerOne.score}`;
    secondNameScore.textContent = `${playerTwo.name}: ${playerTwo.score}`;

    if(playerOne.isYourTurn === true){
        firstNameScore.classList.add('your-turn');
        secondNameScore.classList.remove('your-turn');
    } else {
        firstNameScore.classList.remove('your-turn');
        secondNameScore.classList.add('your-turn');
    }

}



const playerOne = new Player('Player 1', 'X', true);
const playerTwo = new Player('Player 2', 'O', false);
updateNamesAndScores();

const game = new Game(playerOne, playerTwo);

const gameBoard = document.querySelector('#game-board');
const cells = document.querySelectorAll('#game-board > div');

gameBoard.addEventListener('click', makeTurn);


// add dialog for Players name
const dialog = document.querySelector('dialog');
const showButton = document.querySelector('#new-game');
const cancelButton = document.querySelector('#cancel');
const form = document.querySelector('form');

showButton.addEventListener('click', () => {
    dialog.showModal();
})

cancelButton.addEventListener('click', (e) => {
    e.preventDefault();
    dialog.close();
})

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstPlayerName = document.querySelector('#first-name');
    const secondPlayerName = document.querySelector('#second-name');

    playerOne.name = firstPlayerName.value;
    playerTwo.name = secondPlayerName.value;
    playerOne.resetScore();
    playerTwo.resetScore();
    playerOne.isYourTurn = true;
    playerTwo.isYourTurn = false;
    updateNamesAndScores();
    dialog.close();
})