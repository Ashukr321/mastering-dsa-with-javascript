// 2. Fill A Partially Filled 9x9 Sudoku Board So Every Row, Column And 3x3 Box Contains 1-9 Exactly Once

/**
 * Pattern Used: Constraint Satisfaction Backtracking
 * Why this pattern: Tries digits 1-9 in each empty cell, validates the
 * row/column/3x3-box constraints before committing a digit, and backtracks
 * the moment a placement makes the rest of the board unsolvable.
 *
 * Interview Scenario:
 * "Common 'hard' backtracking interview question: given a 9x9 Sudoku board
 * with some cells pre-filled, fill in the remaining empty cells in place so
 * the board satisfies all Sudoku rules."
 *
 * Example:
 *   Input:  board = [
 *     ["5","3",".",".","7",".",".",".","."],
 *     ["6",".",".","1","9","5",".",".","."],
 *     [".","9","8",".",".",".",".","6","."],
 *     ...
 *   ]
 *   Output: board mutated in place into a fully solved, valid 9x9 Sudoku grid
 */

// Approach 1: Backtracking With Validity Check
// Time: O(9^m), m = empty cells | Space: O(m)
function solveSudoku(board) {
  function isValid(r, c, ch) {
    const br = 3 * Math.floor(r / 3);
    const bc = 3 * Math.floor(c / 3);
    for (let i = 0; i < 9; i++) {
      if (board[r][i] === ch || board[i][c] === ch) return false;
      if (board[br + Math.floor(i / 3)][bc + (i % 3)] === ch) return false;
    }
    return true;
  }

  function solve() {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] !== '.') continue;
        for (let d = 1; d <= 9; d++) {
          const ch = String(d);
          if (!isValid(r, c, ch)) continue;
          board[r][c] = ch;
          if (solve()) return true;
          board[r][c] = '.';
        }
        return false; // no digit fits this cell: backtrack
      }
    }
    return true;
  }

  solve();
  return board;
}

const sudokuInput = () => [
  ['5', '3', '.', '.', '7', '.', '.', '.', '.'],
  ['6', '.', '.', '1', '9', '5', '.', '.', '.'],
  ['.', '9', '8', '.', '.', '.', '.', '6', '.'],
  ['8', '.', '.', '.', '6', '.', '.', '.', '3'],
  ['4', '.', '.', '8', '.', '3', '.', '.', '1'],
  ['7', '.', '.', '.', '2', '.', '.', '.', '6'],
  ['.', '6', '.', '.', '.', '.', '2', '8', '.'],
  ['.', '.', '.', '4', '1', '9', '.', '.', '5'],
  ['.', '.', '.', '.', '8', '.', '.', '7', '9'],
];

console.log(solveSudoku(sudokuInput()).map((row) => row.join('')));
// ["534678912","672195348","198342567","859761423","426853791","713924856","961537284","287419635","345286179"]

// Approach 2: Backtracking With Constraint Sets
// Time: O(9^m), O(1) per check | Space: O(m)
function solveSudokuSets(board) {
  const rows = Array.from({ length: 9 }, () => new Set());
  const cols = Array.from({ length: 9 }, () => new Set());
  const boxes = Array.from({ length: 9 }, () => new Set());
  const empties = [];
  const boxOf = (r, c) => 3 * Math.floor(r / 3) + Math.floor(c / 3);

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const ch = board[r][c];
      if (ch === '.') {
        empties.push([r, c]);
      } else {
        rows[r].add(ch);
        cols[c].add(ch);
        boxes[boxOf(r, c)].add(ch);
      }
    }
  }

  function solve(i) {
    if (i === empties.length) return true;
    const [r, c] = empties[i];
    const b = boxOf(r, c);
    for (let d = 1; d <= 9; d++) {
      const ch = String(d);
      if (rows[r].has(ch) || cols[c].has(ch) || boxes[b].has(ch)) continue;
      board[r][c] = ch;
      rows[r].add(ch);
      cols[c].add(ch);
      boxes[b].add(ch);
      if (solve(i + 1)) return true;
      board[r][c] = '.';
      rows[r].delete(ch);
      cols[c].delete(ch);
      boxes[b].delete(ch);
    }
    return false;
  }

  solve(0);
  return board;
}

console.log(solveSudokuSets(sudokuInput()).map((row) => row.join(''))); // same solved grid
