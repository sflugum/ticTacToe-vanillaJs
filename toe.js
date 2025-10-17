//~~~~~~~~~~~~~~~~~~
//~~~ GAME LOGIC ~~~
//~~~~~~~~~~~~~~~~~~

class Game {
    constructor() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.winningCombos = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        this.turn = 'X';
    }

    updateBoard(index) {
        if (this.board[index] === '') {
            this.board[index] = this.turn;
            return true;
        } else {
            console.log('Cell is already in play!');
            return false;
        }
    }

    checkForWin() {
        for (let combo of this.winningCombos) {
            const [a, b, c] = combo;
            if (
                this.board[a] !== '' &&
                this.board[a] === this.board[b] &&
                this.board[b] === this.board[c]
            ) {
                return this.board[a];
            }
        }
        return null;
    }

    checkForTie() {
        return this.board.every(cell => cell !== '');
    }

    switchTurn() {
        this.turn = this.turn === 'X' ? 'O' : 'X';
    }

    resetBoard() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.turn = 'X';
    }

}


//~~~~~~~~~~~~~~~~~~
//~~~ CONTROLLER ~~~
//~~~~~~~~~~~~~~~~~~

class GameController {
    constructor() {
        this.game = new Game();
        this.cells = document.getElementsByClassName('cell');
        this.showTurn = document.getElementById('showTurn');
        this.restartButton = document.getElementById('restartButton');

        this.updateTurn();
        this.addListeners();
    }

    addListeners() {
        for (let i = 0; i < this.cells.length; i++) {
            this.cells[i].dataset.index = i;
            this.cells[i].addEventListener('click', (event) => this.playMove(event));
        }

        if (this.restartButton) {
            this.restartButton.addEventListener('click', () => this.restartGame());
        }
    }

    playMove(event) {
        const index = event.target.dataset.index;
        const validMove = this.game.updateBoard(index);

        if (!validMove) return;

        event.target.textContent = this.game.turn;

        const winner = this.game.checkForWin();
        const tie = this.game.checkForTie();

        if (winner) {
            this.showTurn.textContent = `${winner} wins!`;
            this.stopBoard();
        } else if (tie) {
            this.showTurn.textContent = "It's a tie!";
            this.stopBoard();
        } else {
            this.game.switchTurn();
            this.updateTurn();
        }
    }

    updateTurn() {
        this.showTurn.textContent = `It's ${this.game.turn}'s turn!`;
    }

    stopBoard() {
        for (let cell of this.cells) {
            cell.style.pointerEvents = 'none';
        }
    }

    startBoard() {
        for (let cell of this.cells) {
            cell.style.pointerEvents = 'auto';
            cell.textContent = '';
        }
    }

    restartGame() {
        this.game.resetBoard();
        this.startBoard();
        this.updateTurn();
    }
}

let gameController = new GameController();










