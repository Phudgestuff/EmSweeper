/*
    EMSWEEPER DIFFICULTIES:
    Easy: 9x9 grid 10 mines,
    Medium: 16x16 grid 40 mines,
    Hard: 30x16 grid 99 mines
*/

/** @type {HTMLButtonElement} */
const startButton = document.getElementById("start-game");

/** @type {HTMLSelectElement} */
const difficultySelect = document.getElementById("difficulty-select");

/** @type {HTMLDivElement} */
const gridEl = document.getElementById("game-area");

/** @type {number[][]} */
let grid = [];

/**
 * @param {number} max
 * @param {number} min
 * @returns {number}
 */
function randomInt(max, min) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * @param {number} row 
 * @param {number} col 
 * @returns {boolean}
 */
function isMine(row, col) {
    return grid[row][col] === -1
}

/**
 * @param {number} row 
 * @param {number} col 
 * @param {HTMLDivElement} square 
 */
function squareClick(row, col, square) {
    if (isMine(row, col)) {
        square.style.backgroundColor = "red";
    } else {
        square.style.backgroundColor = "white";
    }
}

function clearGrid() {
    grid = [];
    gridEl.innerHTML = "";
}

function insertMines(rows, cols, mines) {
    for (let row = 0; row < rows; row++) {
        const newRow = []
        for (let col = 0; col < cols; col++) {
            newRow.push(0);
        }
        grid.push(newRow);
    }
    console.log(grid);
    for (let i = 0; i < mines; i++) {
        let duplicate = true;
        let row;
        let col;
        while (duplicate) {
            duplicate = false;
            row = randomInt(0, rows);
            col = randomInt(0, cols);
            if (isMine(row, col)) {
                duplicate = true;
            } else {
                duplicate = false;
            }
        }
        grid[row][col] = -1;
    }
}

/**
 * @param {number} rows 
 * @param {number} cols 
 */
function insertNumbers(rows, cols) {
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            // do some shit here
            // to insert the numbers based on surrounding mines
        }
    }
}

/**
 * @param {number} cols
 * @param {number} rows 
 */
function createGrid(cols, rows) {
    clearGrid();
    let mines;
    if (cols === 9 && rows === 9) {
        mines = 10;
    } else if (cols === 16 && rows === 16) {
        mines = 40;
    } else if (cols === 30 && rows === 16) {
        mines = 99;
    }
    insertMines(rows, cols, mines);
    insertNumbers(rows, cols);
    const squareSize = rows < 16 ? 8 : 4;
    const squareFontSize = rows < 16 ? 80 : 40;
    for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
            const blank = document.createElement("div");
            blank.className = "square";
            blank.id = `square-${col}-${row}`;
            blank.textContent = "";
            blank.style.width = `${squareSize}vh`
            blank.style.height = `${squareSize}vh`
            blank.style.fontSize = `${squareFontSize}px`
            blank.addEventListener('mousedown', () => { squareClick(row, col, blank); });
            gridEl.appendChild(blank);
        }
        gridEl.style.gridTemplateColumns = `repeat(${cols}, ${squareSize}vh)`
        gridEl.style.gridTemplateRows = `repeat(${rows}, ${squareSize}vh)`
    }
}

startButton.addEventListener('click', () => {
    const diff = difficultySelect.value
    switch (diff) {
        case "":
            return;
        case "easy":
            createGrid(9, 9);
            break;
        case "medium":
            createGrid(16, 16);
            break;
        case "hard":
            createGrid(30, 16);
            break;
    }
});