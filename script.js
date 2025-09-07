const board = Array(9).fill('');
const human = 'X';
const ai = 'O';
let gameOver = false;

const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const resetBtn = document.getElementById('reset');

cells.forEach(cell => cell.addEventListener('click', humanMove));
resetBtn.addEventListener('click', resetGame);

function humanMove(e) {
    const index = e.target.dataset.index;
    if (board[index] === '' && !gameOver) {
        makeMove(index, human);
        if (!gameOver) {
            const aiIndex = bestMove();
            makeMove(aiIndex, ai);
        }
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    if (checkWinner(board, player)) {
        message.textContent = player === human ? "You Win!" : "AI Wins!";
        gameOver = true;
    } else if (!board.includes('')) {
        message.textContent = "It's a Draw!";
        gameOver = true;
    }
}

function checkWinner(b, player) {
    const winCond = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    return winCond.some(cond => cond.every(i => b[i] === player));
}

// Minimax Algorithm
function bestMove() {
    let bestScore = -Infinity;
    let move;
    for (let i = 0; i < 9; i++) {
        if (board[i] === '') {
            board[i] = ai;
            let score = minimax(board, 0, false);
            board[i] = '';
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}

function minimax(b, depth, isMaximizing) {
    if (checkWinner(b, ai)) return 1;
    if (checkWinner(b, human)) return -1;
    if (!b.includes('')) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (b[i] === '') {
                b[i] = ai;
                let score = minimax(b, depth + 1, false);
                b[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (b[i] === '') {
                b[i] = human;
                let score = minimax(b, depth + 1, true);
                b[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function resetGame() {
    for (let i = 0; i < 9; i++) {
        board[i] = '';
        cells[i].textContent = '';
    }
    message.textContent = '';
    gameOver = false;
}
